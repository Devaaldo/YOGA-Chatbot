import { REGION_SCENES } from './Scenes.jsx'

// Fixed order: the north and the city first, then the coast, then the west.
const ORDER = ['Sleman', 'Kota Yogyakarta', 'Bantul', 'Gunungkidul', 'Kulon Progo']

export default function Regions({ t, counts, lang, onAsk }) {
  const locale = lang === 'id' ? 'id-ID' : 'en-US'
  return (
    <section id="kabupaten" className="regions" aria-labelledby="regions-title">
      <div className="regions-head">
        <h2 id="regions-title">{t.regions.title}</h2>
        <p>{t.regions.lead}</p>
      </div>
      <ul>
        {ORDER.map((name) => {
          const Scene = REGION_SCENES[name]
          const r = t.regions.items[name]
          return (
            <li key={name} className="region">
              <div className="region-scene"><Scene /></div>
              <div className="region-text">
                <h3>{name}</h3>
                <p className="region-count">
                  {counts[name] != null ? t.regions.count(counts[name].toLocaleString(locale)) : ' '}
                </p>
                <p>{r.about}</p>
                <button className="region-ask" onClick={() => onAsk(r.question)}>{t.regions.ask(name)}</button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
