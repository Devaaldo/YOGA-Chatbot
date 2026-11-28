// Hand-drawn vector scenes of DIY. Each layer is a <g data-depth> so the hero
// can move them at different speeds; everything else draws them still.

const W = 1600

// Catmull-Rom through the points, closed down to the bottom edge.
function ridge(pts, h) {
  let d = `M0 ${h} L${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const [p1, p2] = [pts[i], pts[i + 1]]
    const p3 = pts[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`
  }
  return `${d} L${W} ${h} Z`
}

// Gentle wave band, used for sea and sawah terraces.
function waves(y, amp, len, h) {
  let d = `M0 ${y}`
  for (let x = 0; x <= W; x += len) d += ` q${len / 4} ${-amp} ${len / 2} 0 t${len / 2} 0`
  return `${d} L${W} ${h} L0 ${h} Z`
}

const Sky = ({ id, stops, h }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
      </linearGradient>
    </defs>
    <rect width={W} height={h} fill={`url(#${id})`} />
  </>
)

// Merapi: asymmetric cone, flattened summit, a drifting plume.
const MERAPI = [[0, 640], [260, 600], [520, 470], [690, 330], [760, 262], [800, 250], [846, 258], [930, 330], [1120, 470], [1380, 580], [1600, 620]]
const MERBABU = [[0, 560], [180, 470], [330, 380], [420, 360], [520, 400], [700, 520], [900, 600]]

// Wind carries Merapi's plume east; drawn relative to the summit at (x, y).
function Plume({ x, y, color }) {
  const at = (dx, dy) => `${+x + dx} ${+y + dy}`
  return (
    <path
      fill={color}
      opacity="0.42"
      d={`M${at(-10, 0)} C${at(-30, -50)} ${at(20, -80)} ${at(60, -70)} C${at(80, -110)} ${at(150, -110)} ${at(175, -80)} C${at(210, -100)} ${at(280, -90)} ${at(295, -55)} C${at(340, -55)} ${at(370, -25)} ${at(350, -5)} C${at(300, 0)} ${at(200, -15)} ${at(140, -10)} C${at(90, -5)} ${at(30, 10)} ${at(-10, 0)} Z`}
    />
  )
}

// Erosion gullies running down from the summit, so the cone is not a tent.
function Gullies({ color }) {
  return (
    <g stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.55">
      <path d="M770 280 C740 360 700 420 640 500" />
      <path d="M800 268 C790 360 770 450 740 560" />
      <path d="M830 275 C860 360 900 430 960 500" />
      <path d="M815 272 C830 350 850 420 880 520" />
    </g>
  )
}

// Tugu Pal Putih: tiered plinth, tapered shaft, gold finial.
function Tugu({ x, base, s = 1, ink, gold }) {
  const p = (dx, dy) => `${x + dx * s} ${base + dy * s}`
  return (
    <g>
      <path fill={ink} d={`M${p(-34, 0)} L${p(34, 0)} L${p(34, -14)} L${p(24, -14)} L${p(24, -30)} L${p(14, -30)} L${p(14, -40)} L${p(9, -150)} L${p(12, -156)} L${p(6, -164)} L${p(-6, -164)} L${p(-12, -156)} L${p(-9, -150)} L${p(-14, -40)} L${p(-14, -30)} L${p(-24, -30)} L${p(-24, -14)} L${p(-34, -14)} Z`} />
      <path fill={gold} d={`M${p(-6, -164)} Q${p(-8, -184)} ${p(0, -200)} Q${p(8, -184)} ${p(6, -164)} Z`} />
    </g>
  )
}

// Prambanan-style candi: stepped tiers rising to a pointed crown.
function Candi({ x, base, w, h, fill }) {
  const tiers = 7
  let d = `M${x - w / 2} ${base}`
  for (let i = 0; i < tiers; i++) {
    const half = (w / 2) * (1 - i / tiers)
    const y = base - (h * 0.8 * (i + 1)) / tiers
    d += ` L${x - half} ${y} L${x - half * 0.86} ${y}`
  }
  d += ` L${x} ${base - h}`
  for (let i = tiers - 1; i >= 0; i--) {
    const half = (w / 2) * (1 - i / tiers)
    const y = base - (h * 0.8 * (i + 1)) / tiers
    d += ` L${x + half * 0.86} ${y} L${x + half} ${y}`
  }
  return <path fill={fill} d={`${d} L${x + w / 2} ${base} Z`} />
}

// Joglo / tajug roof over a low wall.
function Joglo({ x, base, w, fill }) {
  const h = w * 0.42
  return (
    <path
      fill={fill}
      d={`M${x - w / 2} ${base} L${x - w / 2} ${base - h * 0.3} L${x - w * 0.6} ${base - h * 0.3} L${x - w * 0.22} ${base - h * 0.62} L${x - w * 0.08} ${base - h} L${x + w * 0.08} ${base - h} L${x + w * 0.22} ${base - h * 0.62} L${x + w * 0.6} ${base - h * 0.3} L${x + w / 2} ${base - h * 0.3} L${x + w / 2} ${base} Z`}
    />
  )
}

function Pines({ xs, base, h, fill }) {
  return (
    <g fill={fill}>
      {xs.map((x, i) => {
        const k = h * (0.75 + ((i * 37) % 10) / 30)
        return <path key={x} d={`M${x} ${base - k} L${x + k * 0.22} ${base - k * 0.45} L${x + k * 0.12} ${base - k * 0.45} L${x + k * 0.3} ${base} L${x - k * 0.3} ${base} L${x - k * 0.12} ${base - k * 0.45} L${x - k * 0.22} ${base - k * 0.45} Z`} />
      })}
    </g>
  )
}

const Layer = ({ depth, children }) => <g data-depth={depth}>{children}</g>

// ---------------------------------------------------------------- scenes

export function HeroScene() {
  const h = 900
  return (
    <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="scene">
      <Sky id="sky-hero" h={h} stops={[[0, '#1b2a63'], [0.45, '#3b4c92'], [0.75, '#8e88b8'], [1, '#e9b97a']]} />
      <circle cx="1180" cy="520" r="70" fill="#f3d39a" opacity="0.9" />
      <Layer depth="0.15"><path fill="#55609c" d={ridge(MERBABU.map(([x, y]) => [x + 40, y + 40]), h)} /></Layer>
      <Layer depth="0.3">
        <Plume x="810" y="252" color="#c9c3e0" />
        <path fill="#2e3c78" d={ridge(MERAPI, h)} />
        <Gullies color="#3c4b8c" />
      </Layer>
      <Layer depth="0.5"><path fill="#253265" d={ridge([[0, 720], [300, 680], [620, 700], [900, 660], [1240, 690], [1600, 650]], h)} /></Layer>
      <Layer depth="0.7">
        <path fill="#1c2652" d={waves(770, 10, 160, h)} />
        <Joglo x={300} base={790} w={180} fill="#141c3d" />
        <Joglo x={1360} base={790} w={150} fill="#141c3d" />
        <Pines xs={[90, 140, 1480, 1530]} base={790} h={90} fill="#141c3d" />
      </Layer>
      <Layer depth="0.85">
        <Tugu x={800} base={800} s={1.25} ink="#0f1631" gold="#e2a11b" />
        <path fill="#0f1631" d={`M0 ${h} L0 800 L${W} 800 L${W} ${h} Z`} />
      </Layer>
    </svg>
  )
}

const H = 700

export const REGION_SCENES = {
  Sleman: () => (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="scene">
      <Sky id="sky-sleman" h={H} stops={[[0, '#2a3a7c'], [0.6, '#7f86bf'], [1, '#efc38a']]} />
      <Plume x="810" y="232" color="#d4cfe6" />
      <path fill="#3a4787" d={ridge(MERAPI.map(([x, y]) => [x, y - 20]), H)} />
      <g transform="translate(0 -20)"><Gullies color="#4a579a" /></g>
      <path fill="#2b3670" d={ridge([[0, 560], [400, 530], [800, 560], [1200, 520], [1600, 550]], H)} />
      <Candi x={1150} base={600} w={150} h={230} fill="#1b2350" />
      <Candi x={1035} base={600} w={80} h={120} fill="#1b2350" />
      <Candi x={1265} base={600} w={80} h={120} fill="#1b2350" />
      <Pines xs={[80, 150, 230, 320, 400]} base={610} h={150} fill="#17204a" />
      <path fill="#121a3d" d={waves(600, 8, 200, H)} />
    </svg>
  ),
  'Kota Yogyakarta': () => (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="scene">
      <Sky id="sky-kota" h={H} stops={[[0, '#10173a'], [0.7, '#283778'], [1, '#55609c']]} />
      <circle cx="1320" cy="150" r="46" fill="#efe3c4" />
      <path fill="#1f2a5e" d={ridge([[0, 520], [500, 500], [1000, 520], [1600, 500]], H)} />
      <Joglo x={360} base={560} w={340} fill="#141c41" />
      <Joglo x={1240} base={560} w={260} fill="#141c41" />
      <Tugu x={800} base={600} s={1.7} ink="#0c1230" gold="#e2a11b" />
      <g fill="#f3cf86">
        {[120, 260, 520, 640, 960, 1080, 1440].map((x) => (
          <g key={x}>
            <rect x={x - 2} y="520" width="4" height="80" fill="#0c1230" />
            <circle cx={x} cy="516" r="8" />
          </g>
        ))}
      </g>
      <path fill="#0c1230" d={`M0 ${H} L0 600 L${W} 600 L${W} ${H} Z`} />
    </svg>
  ),
  Bantul: () => (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="scene">
      <Sky id="sky-bantul" h={H} stops={[[0, '#3b4c92'], [0.55, '#c98d8a'], [1, '#f2c27a']]} />
      <circle cx="420" cy="420" r="80" fill="#f7dca6" />
      <path fill="#4c4f8a" d={ridge([[900, 420], [1100, 330], [1300, 300], [1600, 280]], H)} />
      <path fill="#2f3c7a" d={waves(470, 6, 120, H)} />
      <path fill="#d39a6a" d={ridge([[0, 560], [300, 520], [560, 540], [820, 500], [1100, 540], [1400, 520], [1600, 540]], H)} />
      <path fill="#b97c58" d={ridge([[0, 620], [380, 590], [760, 615], [1150, 585], [1600, 610]], H)} />
    </svg>
  ),
  Gunungkidul: () => (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="scene">
      <Sky id="sky-gk" h={H} stops={[[0, '#26408a'], [0.7, '#7fa3c8'], [1, '#d7e3e6']]} />
      <path fill="#2c4a86" d={waves(420, 8, 140, H)} />
      <path fill="#1f3a70" d={waves(480, 10, 180, H)} />
      <path fill="#c7c2b0" d="M0 300 L120 300 L140 250 L260 250 L290 320 L380 330 L420 420 L470 700 L0 700 Z" />
      <path fill="#a49f8f" d="M1600 280 L1460 280 L1440 330 L1340 330 L1310 400 L1220 420 L1180 520 L1140 700 L1600 700 Z" />
      <path fill="#b3ae9d" d="M760 470 L780 380 L840 360 L900 380 L920 470 Z" />
      <path stroke="#e9e4d6" strokeWidth="3" fill="none" d="M420 360 L780 395" />
      <path fill="#e9e4d6" d={waves(600, 6, 120, H)} opacity="0.9" />
    </svg>
  ),
  'Kulon Progo': () => (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="scene">
      <Sky id="sky-kp" h={H} stops={[[0, '#9aa7cf'], [0.6, '#d9dcec'], [1, '#f3ead6']]} />
      <path fill="#8d97c3" d={ridge([[0, 330], [250, 260], [520, 300], [780, 230], [1050, 290], [1320, 240], [1600, 300]], H)} />
      <path fill="#6874a8" d={ridge([[0, 400], [320, 350], [640, 390], [980, 340], [1300, 380], [1600, 350]], H)} />
      <path fill="#4b5893" d={ridge([[0, 470], [380, 430], [760, 460], [1140, 420], [1600, 450]], H)} />
      <Pines xs={[980, 1030, 1090, 1150]} base={440} h={80} fill="#2f3a73" />
      <path fill="#a9b6d6" d={`M0 520 L${W} 520 L${W} ${H} L0 ${H} Z`} />
      <path fill="#4b5893" opacity="0.35" d={`M0 520 L380 520 Q560 560 760 530 L1140 520 L${W} 520 L${W} 560 L0 560 Z`} />
      <path fill="#2f3a73" d={ridge([[0, 620], [500, 600], [1000, 630], [1600, 600]], H)} />
    </svg>
  ),
}
