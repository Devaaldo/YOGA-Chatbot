"""
Reproducible training pipeline for the YOGA Chatbot intent classifier.

Produces the five artifacts loaded by :class:`HybridIntentClassifier`:
    tfidf_vectorizer.pickle   main 88->semantic TF-IDF (fitted on TRAIN only)
    tfidf_greeting.pickle     binary-detector TF-IDF   (fitted on TRAIN only)
    svm_model.pkl             main multi-class SVM (probability=True)
    greeting_detector.pkl     binary greeting-vs-rest SVM
    label_encoder.pickle      semantic-intent LabelEncoder
plus ``models/metadata.json`` recording data, versions and metrics.

Why this script exists
----------------------
The original notebook (a) fit the TF-IDF on the *full* corpus before the
train/test split — leaking test vocabulary/IDF and inflating accuracy, (b)
trained on text containing location names while the runtime pipeline replaces
locations with ``[LOKASI]``, and (c) never actually saved fitted artifacts.
This script fixes all three:

  1. Split FIRST (stratified), then augment the TRAIN split only.
  2. Apply the *exact* runtime preprocessing — ``EntityExtractor`` location
     placeholder + ``TextProcessor`` stemming — so training matches inference.
  3. Fit every vectorizer on TRAIN only; report metrics on the untouched test
     split; persist fully fitted artifacts.

Usage
-----
    PYTHONPATH=src python scripts/train.py \\
        --input data/raw/intents_semantic.json
"""

from __future__ import annotations

import argparse
import json
import pickle
import random
import sys
from datetime import date
from pathlib import Path
from typing import Any

import numpy as np
import sklearn
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import accuracy_score, classification_report, f1_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.svm import SVC

# Allow `PYTHONPATH=src` imports and direct `python scripts/train.py` runs.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from yoga_chatbot.nlu.entity_extractor import EntityExtractor  # noqa: E402
from yoga_chatbot.nlu.intent_classifier import GREETING_INTENTS  # noqa: E402
from yoga_chatbot.preprocessing.text_processor import TextProcessor  # noqa: E402

# augment_pattern lives next to this script.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from augment_data import augment_pattern  # noqa: E402

RANDOM_STATE = 42


def _load_patterns(path: Path) -> tuple[list[str], list[str]]:
    with path.open(encoding="utf-8") as f:
        data = json.load(f)
    patterns: list[str] = []
    labels: list[str] = []
    for intent in data["intents"]:
        for pattern in intent["patterns"]:
            patterns.append(pattern)
            labels.append(intent["tag"])
    return patterns, labels


def _preprocess(
    raw: str, extractor: EntityExtractor, processor: TextProcessor
) -> str:
    """Apply the exact runtime transform: location placeholder + stemming."""
    neutral = extractor.replace_with_placeholder(raw)
    return processor.preprocess(neutral)


def _augment(patterns: list[str], labels: list[str]) -> tuple[list[str], list[str]]:
    """Expand a (patterns, labels) set with intent-aware augmentation."""
    out_p: list[str] = []
    out_y: list[str] = []
    for pattern, label in zip(patterns, labels):
        for variant in augment_pattern(pattern, label):
            out_p.append(variant)
            out_y.append(label)
    return out_p, out_y


def cross_validate(
    patterns: list[str],
    labels: list[str],
    extractor: EntityExtractor,
    processor: TextProcessor,
    n_splits: int = 5,
) -> dict[str, float]:
    """Stratified k-fold CV with augmentation applied INSIDE each fold.

    A single 80/20 split leaves only 3-5 test samples in the minority intents,
    so its per-class metrics are noise. CV over the raw patterns — augmenting
    only the training fold each iteration — gives a trustworthy mean ± std and
    keeps augmented variants out of the validation fold.
    """
    from sklearn.model_selection import StratifiedKFold

    patterns_arr = np.array(patterns, dtype=object)
    labels_arr = np.array(labels)
    skf = StratifiedKFold(n_splits=n_splits, shuffle=True, random_state=RANDOM_STATE)

    accs: list[float] = []
    f1s: list[float] = []
    for fold, (tr, te) in enumerate(skf.split(patterns_arr, labels_arr), 1):
        ap, ay = _augment(list(patterns_arr[tr]), list(labels_arr[tr]))
        X_tr_text = [_preprocess(p, extractor, processor) for p in ap]
        X_te_text = [_preprocess(p, extractor, processor) for p in patterns_arr[te]]

        vec = TfidfVectorizer(max_features=2000, ngram_range=(1, 2), min_df=2,
                              max_df=0.9, token_pattern=r"\b\w+\b")
        X_tr = vec.fit_transform(X_tr_text)
        X_te = vec.transform(X_te_text)

        svm = SVC(kernel="linear", C=1.0, class_weight="balanced",
                  random_state=RANDOM_STATE)
        svm.fit(X_tr, ay)
        pred = svm.predict(X_te)
        y_te = list(labels_arr[te])
        accs.append(accuracy_score(y_te, pred))
        f1s.append(f1_score(y_te, pred, average="macro", zero_division=0))
        print(f"  fold {fold}: acc={accs[-1]*100:.2f}%  macroF1={f1s[-1]*100:.2f}%")

    print(f"\n  {n_splits}-fold CV accuracy : {np.mean(accs)*100:.2f}% "
          f"+/- {np.std(accs)*100:.2f}%")
    print(f"  {n_splits}-fold CV macro F1 : {np.mean(f1s)*100:.2f}% "
          f"+/- {np.std(f1s)*100:.2f}%")
    return {
        "cv_accuracy_mean": round(float(np.mean(accs)), 4),
        "cv_accuracy_std": round(float(np.std(accs)), 4),
        "cv_macro_f1_mean": round(float(np.mean(f1s)), 4),
        "cv_macro_f1_std": round(float(np.std(f1s)), 4),
    }


def split_and_augment(
    patterns: list[str], labels: list[str]
) -> tuple[list[str], list[str], list[str], list[str]]:
    """Stratified 80/20 split on raw patterns, then augment the TRAIN side only.

    Re-seeds first so the final model does not depend on whether
    cross-validation (which also draws from `random`) ran before it.
    """
    seed_everything()
    p_train, p_test, y_train_lbl, y_test_lbl = train_test_split(
        patterns, labels,
        test_size=0.2, random_state=RANDOM_STATE, stratify=labels,
    )
    aug_patterns, aug_labels = _augment(p_train, y_train_lbl)
    return aug_patterns, aug_labels, p_test, y_test_lbl


def fit_models(
    train_patterns: list[str],
    train_labels: list[str],
    extractor: EntityExtractor,
    processor: TextProcessor,
) -> dict[str, Any]:
    """Fit the five runtime artifacts on (already augmented) training data."""
    X_train_text = [_preprocess(p, extractor, processor) for p in train_patterns]

    label_encoder = LabelEncoder()
    label_encoder.fit(train_labels)
    y_train = label_encoder.transform(train_labels)

    tfidf_main = TfidfVectorizer(
        max_features=2000, ngram_range=(1, 2), min_df=2, max_df=0.9,
        token_pattern=r"\b\w+\b",
    )
    X_train_main = tfidf_main.fit_transform(X_train_text)

    tfidf_greeting = TfidfVectorizer(
        max_features=500, ngram_range=(1, 2), min_df=1, max_df=0.9,
        token_pattern=r"\b\w+\b",
    )
    X_train_greet = tfidf_greeting.fit_transform(X_train_text)

    main_svm = SVC(kernel="linear", C=1.0, probability=True,
                   class_weight="balanced", random_state=RANDOM_STATE)
    main_svm.fit(X_train_main, y_train)

    # 1 = greeting, 0 = anything else. HybridIntentClassifier reads class 1.
    greeting_codes = set(label_encoder.transform(sorted(GREETING_INTENTS)))
    y_train_bin = np.array([1 if c in greeting_codes else 0 for c in y_train])
    greeting_detector = SVC(kernel="linear", C=1.0, probability=True,
                            class_weight="balanced", random_state=RANDOM_STATE)
    greeting_detector.fit(X_train_greet, y_train_bin)

    return {
        "tfidf_vectorizer.pickle": tfidf_main,
        "tfidf_greeting.pickle": tfidf_greeting,
        "svm_model.pkl": main_svm,
        "greeting_detector.pkl": greeting_detector,
        "label_encoder.pickle": label_encoder,
    }


def evaluate_svm(
    artifacts: dict[str, Any],
    test_patterns: list[str],
    test_labels: list[str],
    extractor: EntityExtractor,
    processor: TextProcessor,
) -> tuple[float, float, np.ndarray, np.ndarray]:
    """Main-SVM metrics on the untouched test split (no greeting gate/fallback)."""
    le = artifacts["label_encoder.pickle"]
    X_test = artifacts["tfidf_vectorizer.pickle"].transform(
        [_preprocess(p, extractor, processor) for p in test_patterns])
    y_test = le.transform(test_labels)
    y_pred = artifacts["svm_model.pkl"].predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    macro_f1 = f1_score(y_test, y_pred, average="macro", zero_division=0)
    return acc, macro_f1, y_test, y_pred


def save_artifacts(
    artifacts: dict[str, Any], model_dir: Path, metadata: dict[str, object]
) -> None:
    model_dir.mkdir(parents=True, exist_ok=True)
    for name, obj in artifacts.items():
        _dump(obj, model_dir / name)
    with (model_dir / "metadata.json").open("w", encoding="utf-8") as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)


def seed_everything() -> None:
    # augment_pattern uses the stdlib `random` module, so without this the
    # augmented set (and therefore the trained model) differs on every run.
    random.seed(RANDOM_STATE)
    np.random.seed(RANDOM_STATE)


def train(input_path: Path, model_dir: Path, kecamatan_path: Path) -> None:
    seed_everything()

    print(f"Loading {input_path} ...")
    patterns, labels = _load_patterns(input_path)
    print(f"  {len(patterns)} patterns across {len(set(labels))} classes")

    extractor = EntityExtractor(kecamatan_path)
    processor = TextProcessor()

    print("\nStratified 5-fold cross-validation (augmentation inside each fold):")
    cv_metrics = cross_validate(patterns, labels, extractor, processor, n_splits=5)

    print("\nFinal model, single 80/20 hold-out:")
    aug_patterns, aug_labels, p_test, y_test_lbl = split_and_augment(patterns, labels)
    print(f"  train after augmentation: {len(aug_patterns)}  test: {len(p_test)}")

    print("Training main SVM + binary greeting detector ...")
    artifacts = fit_models(aug_patterns, aug_labels, extractor, processor)
    acc, macro_f1, y_test, y_pred = evaluate_svm(
        artifacts, p_test, y_test_lbl, extractor, processor)
    label_encoder = artifacts["label_encoder.pickle"]
    print("\n" + "=" * 60)
    print(f"Main SVM test accuracy : {acc * 100:.2f}%")
    print(f"Main SVM macro F1       : {macro_f1 * 100:.2f}%")
    print("=" * 60)
    print(classification_report(
        y_test, y_pred, target_names=label_encoder.classes_, zero_division=0))

    save_artifacts(artifacts, model_dir,
                   build_metadata(input_path, label_encoder,
                                  len(patterns) - len(p_test), len(aug_patterns),
                                  len(p_test), acc, macro_f1, cv_metrics))
    print(f"\nArtifacts written to {model_dir}")


def build_metadata(
    input_path: Path,
    label_encoder: LabelEncoder,
    n_train_raw: int,
    n_train_aug: int,
    n_test: int,
    acc: float,
    macro_f1: float,
    cv_metrics: dict[str, float],
) -> dict[str, Any]:
    root = Path(__file__).resolve().parent.parent
    try:
        dataset_label = str(input_path.resolve().relative_to(root)).replace("\\", "/")
    except ValueError:
        dataset_label = input_path.name
    return {
        "trained_on": str(date.today()),
        "input_dataset": dataset_label,
        "sklearn_version": sklearn.__version__,
        "numpy_version": np.__version__,
        "classes": list(label_encoder.classes_),
        "n_classes": len(label_encoder.classes_),
        "train_samples_pre_aug": n_train_raw,
        "train_samples_post_aug": n_train_aug,
        "test_samples": n_test,
        "test_accuracy": round(float(acc), 4),
        "test_macro_f1": round(float(macro_f1), 4),
        **cv_metrics,
        "random_state": RANDOM_STATE,
    }


def _dump(obj: object, path: Path) -> None:
    with path.open("wb") as f:
        pickle.dump(obj, f)


def _parse_args() -> argparse.Namespace:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path,
                        default=root / "data/raw/intents_semantic.json")
    parser.add_argument("--model-dir", type=Path, default=root / "models")
    parser.add_argument("--kecamatan", type=Path,
                        default=root / "data/knowledge/kecamatan_diy.json")
    return parser.parse_args()


if __name__ == "__main__":
    args = _parse_args()
    train(args.input, args.model_dir, args.kecamatan)
