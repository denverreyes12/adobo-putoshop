/* Tiny looping vector illustrations of what each tool does.
   Pure geometry + CSS animation (paused under reduced motion). */
const INK = '#55517B';
const BLUE = '#4352CF';

export default function ToolDemo({ kind }) {
  return (
    <svg className={`tdemo tdemo--${kind}`} viewBox="0 0 320 200" role="img" aria-label={`Animated illustration: ${kind}`}>
      <defs>
        <pattern id="td-check" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#fff" /><rect width="8" height="8" fill="#F1EFF8" /><rect x="8" y="8" width="8" height="8" fill="#F1EFF8" />
        </pattern>
      </defs>
      <rect width="320" height="200" rx="14" fill="url(#td-check)" />
      {SCENES[kind] || SCENES.select}
    </svg>
  );
}

const Cursor = ({ className = '' }) => (
  <path className={className} d="M0 0 L0 18 L5 13 L9 22 L12 20.5 L8 12 L15 12 Z" fill="#fff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
);

const SCENES = {
  move: (
    <g>
      <rect x="40" y="60" width="90" height="70" rx="10" fill="#F2C6DA" opacity=".35" stroke={INK} strokeDasharray="4 4" />
      <g className="td-move"><rect x="40" y="60" width="90" height="70" rx="10" fill={BLUE} /><g transform="translate(100 100)"><Cursor /></g></g>
      <path d="M150 95 h40" stroke={INK} strokeWidth="2" strokeDasharray="3 5" markerEnd="" />
    </g>
  ),
  select: (
    <g>
      <circle cx="160" cy="100" r="46" fill="#A9D8F5" />
      <rect className="td-ants" x="104" y="44" width="112" height="112" fill="none" stroke="#292B38" strokeWidth="1.5" strokeDasharray="6 4" />
    </g>
  ),
  marquee: (
    <g>
      <rect x="40" y="40" width="240" height="120" rx="8" fill="#C9B8F5" opacity=".5" />
      <rect className="td-ants td-grow" x="80" y="62" width="150" height="80" fill="rgba(67,82,207,.08)" stroke="#292B38" strokeWidth="1.5" strokeDasharray="6 4" />
    </g>
  ),
  lasso: (
    <g>
      <circle cx="140" cy="96" r="40" fill="#B8E4DE" /><rect x="168" y="80" width="60" height="50" rx="12" fill="#F2C6DA" />
      <path className="td-draw td-ants" pathLength="100" d="M92 88 C96 40 182 40 200 70 C240 66 248 140 196 146 C150 160 86 150 92 88 Z" fill="none" stroke="#292B38" strokeWidth="1.6" strokeDasharray="4 3" />
    </g>
  ),
  quick: (
    <g>
      <ellipse cx="160" cy="104" rx="70" ry="54" fill="#AEB8F7" />
      <circle className="td-blob" cx="160" cy="104" r="20" fill="rgba(67,82,207,.15)" stroke="#292B38" strokeWidth="1.5" strokeDasharray="6 4" />
      <circle cx="150" cy="96" r="10" fill="none" stroke={INK} strokeWidth="1.5" />
    </g>
  ),
  shape: (
    <g>
      <rect className="td-pop" x="70" y="70" width="180" height="56" rx="28" fill={BLUE} />
      <text x="160" y="104" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700" fontFamily="Figtree Variable, sans-serif">Get started</text>
      <g fill="#fff" stroke={BLUE} strokeWidth="1.5"><rect x="66" y="66" width="8" height="8" /><rect x="246" y="66" width="8" height="8" /><rect x="66" y="122" width="8" height="8" /><rect x="246" y="122" width="8" height="8" /></g>
    </g>
  ),
  type: (
    <g>
      <text x="56" y="96" fill="#292B38" fontSize="34" fontWeight="800" fontFamily="Figtree Variable, sans-serif" className="td-type">Hello, UI</text>
      <rect className="td-caret" x="222" y="68" width="2.5" height="36" fill={BLUE} />
      <rect x="56" y="118" width="180" height="8" rx="4" fill="#D9DCE5" /><rect x="56" y="134" width="140" height="8" rx="4" fill="#D9DCE5" />
    </g>
  ),
  pen: (
    <g>
      <path className="td-draw" pathLength="100" d="M60 140 C 90 40, 150 40, 170 100 S 250 160, 270 60" fill="none" stroke={BLUE} strokeWidth="3" />
      <g fill="#fff" stroke={INK} strokeWidth="1.5"><rect x="56" y="136" width="8" height="8" /><rect x="166" y="96" width="8" height="8" /><rect x="266" y="56" width="8" height="8" /></g>
      <path d="M140 72 L200 128" stroke={INK} strokeWidth="1" /><circle cx="140" cy="72" r="4" fill={INK} /><circle cx="200" cy="128" r="4" fill={INK} />
    </g>
  ),
  brush: (
    <g>
      <path className="td-draw" pathLength="100" d="M50 130 C 100 60, 140 150, 190 90 S 260 70, 275 110" fill="none" stroke="#C9B8F5" strokeWidth="22" strokeLinecap="round" />
      <path className="td-draw" pathLength="100" d="M50 130 C 100 60, 140 150, 190 90 S 260 70, 275 110" fill="none" stroke="#AEB8F7" strokeWidth="10" strokeLinecap="round" opacity=".7" />
    </g>
  ),
  eyedropper: (
    <g>
      {['#C9B8F5', '#A9D8F5', '#F2C6DA', '#4352CF', '#B8E4DE'].map((c, i) => <rect key={c} x={40 + i * 36} y="70" width="30" height="60" rx="6" fill={c} />)}
      <rect className="td-chip" x="236" y="62" width="48" height="48" rx="10" stroke="#292B38" strokeWidth="1.5" />
      <text x="260" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="Figtree Variable, sans-serif">Foreground</text>
      <g className="td-dropper"><path d="M0 0 l14 -14 l6 6 l-14 14 z" fill="#fff" stroke={INK} strokeWidth="1.5" /><circle cx="-2" cy="2" r="3" fill={INK} /></g>
    </g>
  ),
  crop: (
    <g>
      <rect x="40" y="30" width="240" height="140" rx="6" fill="#B9D8F2" />
      <circle cx="200" cy="90" r="34" fill="#F2C6DA" />
      <path d="M40 30 h240 v140 h-240 z M90 50 v100 h150 v-100 z" fill="rgba(41,43,56,.45)" fillRule="evenodd" className="td-fade" />
      <rect x="90" y="50" width="150" height="100" fill="none" stroke="#fff" strokeWidth="2" />
      <g stroke="#fff" strokeWidth="1" opacity=".7"><path d="M140 50 v100 M190 50 v100 M90 83 h150 M90 116 h150" /></g>
    </g>
  ),
  zoom: (
    <g>
      <g className="td-zoom">
        {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 6 }).map((__, c) => (
          <rect key={`${r}-${c}`} x={100 + c * 20} y={40 + r * 20} width="20" height="20" fill={(r + c) % 3 === 0 ? '#AEB8F7' : (r * c) % 4 === 1 ? '#F2C6DA' : '#C9B8F5'} stroke="#fff" strokeWidth=".5" />
        )))}
      </g>
      <circle cx="252" cy="58" r="20" fill="#fff" stroke={INK} strokeWidth="3" /><path d="M266 72 l14 14" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M244 58 h16 M252 50 v16" stroke={INK} strokeWidth="2.5" />
    </g>
  ),
  hand: (
    <g>
      <g className="td-pan">
        <rect x="20" y="30" width="400" height="140" rx="10" fill="#fff" />
        <rect x="40" y="50" width="120" height="16" rx="8" fill="#C9B8F5" /><rect x="40" y="80" width="160" height="70" rx="10" fill="#A9D8F5" />
        <rect x="220" y="80" width="160" height="70" rx="10" fill="#F2C6DA" />
      </g>
      <path d="M150 120 v-26 a6 6 0 0 1 12 0 v18 v-24 a6 6 0 0 1 12 0 v24 v-20 a6 6 0 0 1 12 0 v24 v-14 a6 6 0 0 1 12 0 v26 c0 18 -14 30 -30 30 c-14 0 -22 -8 -30 -20 l-10 -16 a6 6 0 0 1 10 -6z" fill="#fff" stroke={INK} strokeWidth="2" />
    </g>
  ),
  layers: (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} className={`td-layer td-layer--${i}`}>
          <path d={`M160 ${60 + i * 26} l90 26 l-90 26 l-90 -26 z`} fill={['#4352CF', '#C9B8F5', '#A9D8F5'][i]} opacity={i === 0 ? 1 : 0.9} stroke="#fff" strokeWidth="2" />
        </g>
      ))}
    </g>
  ),
  properties: (
    <g fontFamily="Figtree Variable, sans-serif" fontSize="12" fontWeight="700" fill={INK}>
      <rect x="30" y="30" width="120" height="140" rx="10" fill="#fff" stroke="#E3E0F0" />
      {[['W', '320'], ['H', '200'], ['X', '80'], ['Y', '120']].map(([k, v], i) => (
        <g key={k}><text x="44" y={64 + i * 28}>{k}</text><rect x="62" y={50 + i * 28} width="74" height="20" rx="5" fill="#F4F2FB" /><text x="70" y={64 + i * 28} fontWeight="600">{v} px</text></g>
      ))}
      <rect className="td-radius" x="176" y="50" width="120" height="100" fill="#AEB8F7" />
      <text x="236" y="168" textAnchor="middle" fontSize="11">Corner radius</text>
    </g>
  ),
  artboards: (
    <g fontFamily="Figtree Variable, sans-serif" fontSize="10" fontWeight="700" fill={INK}>
      <text x="30" y="34">Desktop</text><rect x="30" y="40" width="170" height="120" rx="4" fill="#fff" stroke="#CFCAE6" />
      <rect x="40" y="50" width="150" height="12" rx="3" fill="#C9B8F5" /><rect x="40" y="70" width="150" height="40" rx="4" fill="#A9D8F5" />
      <g className="td-pop"><text x="222" y="34">Mobile</text><rect x="222" y="40" width="68" height="130" rx="8" fill="#fff" stroke="#CFCAE6" />
      <rect x="230" y="50" width="52" height="10" rx="3" fill="#C9B8F5" /><rect x="230" y="66" width="52" height="40" rx="4" fill="#A9D8F5" /></g>
    </g>
  ),
  guides: (
    <g>
      <rect x="30" y="30" width="260" height="140" rx="6" fill="#fff" stroke="#CFCAE6" />
      <g className="td-cols">{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={42 + i * 41} y="30" width="32" height="140" fill="rgba(242,198,218,.45)" />)}</g>
      <rect x="42" y="46" width="237" height="14" rx="3" fill="#C9B8F5" />
      <rect x="42" y="72" width="114" height="80" rx="6" fill="#A9D8F5" /><rect x="165" y="72" width="114" height="80" rx="6" fill="#AEB8F7" />
      <path d="M42 30 v140 M279 30 v140" stroke="#00BCD4" strokeWidth="1" />
    </g>
  ),
};
