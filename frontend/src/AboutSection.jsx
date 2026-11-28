import { RegionScene } from './Scenes.jsx'

export default function AboutSection({ t, total, onOpenChatPage }) {
  return (
    <section id="about" className="about-sec" aria-labelledby="about-title">
      <div className="about-bg" aria-hidden="true">
        <RegionScene name="Kulon Progo" alt="" className="about-art" />
      </div>
      <div className="about-inner">
        <div className="about-left">
          <p className="sec-kicker">{t.about.label}</p>
          <h2 id="about-title" className="sec-title">
            {t.about.titleLines[0]}
            <br />
            {t.about.titleLines[1]}
          </h2>
          <button type="button" className="link-cta light" onClick={onOpenChatPage}>
            {t.about.cta} &rarr;
          </button>
        </div>
        <p className="about-body">{t.about.body(total)}</p>
      </div>
    </section>
  )
}
