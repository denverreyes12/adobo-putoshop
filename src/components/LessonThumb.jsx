/* Small vector "document thumbnails" for each lesson — pure geometry that
   hints at the lesson's subject, like file previews on an app's Home screen. */
const BG = {
  uiux: ['#E7F2FC', '#C9B8F5'], photoshop: ['#EEE9FF', '#A9D8F5'], tools: ['#FCEDF4', '#AEB8F7'],
  workflow: ['#E8F6F3', '#B9D8F2'], principles: ['#F0EBFE', '#F2C6DA'], tips: ['#E7F2FC', '#B8E4DE'],
  video: ['#EEE9FF', '#F2C6DA'], conclusion: ['#FCEDF4', '#C9B8F5'],
};

export default function LessonThumb({ kind = 'uiux', className = '' }) {
  const [a, b] = BG[kind] || BG.uiux;
  const ink = '#55517B';
  const blue = '#4352CF';
  return (
    <svg className={className} viewBox="0 0 240 150" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`lt-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="240" height="150" fill={`url(#lt-${kind})`} />
      {kind === 'uiux' && (
        <g>
          <rect x="34" y="24" width="96" height="104" rx="10" fill="#fff" />
          <rect x="46" y="38" width="50" height="8" rx="4" fill={ink} />
          <rect x="46" y="54" width="72" height="5" rx="2.5" fill="#CFCAE6" />
          <rect x="46" y="64" width="62" height="5" rx="2.5" fill="#CFCAE6" />
          <rect x="46" y="96" width="44" height="16" rx="8" fill={blue} />
          <circle cx="168" cy="62" r="30" fill="#fff" opacity=".7" />
          <path d="M152 64 l10 10 l20 -22" fill="none" stroke={blue} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M140 108 q28 -18 56 0" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="4 6" />
        </g>
      )}
      {kind === 'photoshop' && (
        <g>
          <rect x="24" y="20" width="192" height="112" rx="10" fill="#fff" />
          <rect x="24" y="20" width="192" height="14" rx="7" fill="#D9DCE5" />
          <rect x="32" y="42" width="14" height="82" rx="5" fill="#EEEBF8" />
          {[48, 62, 76, 90].map((y) => <rect key={y} x="35" y={y} width="8" height="8" rx="2" fill={y === 62 ? blue : '#CFCAE6'} />)}
          <rect x="56" y="42" width="104" height="82" rx="4" fill="#EEEBF8" />
          <rect x="72" y="58" width="72" height="50" rx="4" fill="#fff" />
          <rect x="168" y="42" width="40" height="82" rx="5" fill="#EEEBF8" />
          {[50, 64, 78].map((y) => <rect key={y} x="172" y={y} width="32" height="10" rx="3" fill={y === 50 ? '#C9B8F5' : '#fff'} />)}
        </g>
      )}
      {kind === 'tools' && (
        <g fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 40 l0 44 l12 -12 l10 20 l8 -4 l-10 -20 l17 0 z" fill="#fff" />
          <rect x="120" y="36" width="44" height="34" rx="4" strokeDasharray="6 5" stroke={blue} />
          <path d="M184 92 c-14 -26 26 -40 30 -12 c3 20 -26 22 -30 12z" fill="#fff" />
          <path d="M64 118 h40 M84 118 v-16" stroke={blue} />
          <circle cx="150" cy="110" r="14" fill="#fff" />
        </g>
      )}
      {kind === 'workflow' && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={28 + i * 50} y={56 - i * 6} width="38" height={38 + i * 12} rx="8" fill={i === 3 ? blue : '#fff'} />
              {i < 3 && <path d={`M${68 + i * 50} 75 h8`} stroke={ink} strokeWidth="3" strokeLinecap="round" />}
            </g>
          ))}
          <rect x="28" y="118" width="188" height="6" rx="3" fill="#fff" />
          <rect x="28" y="118" width="120" height="6" rx="3" fill={ink} />
        </g>
      )}
      {kind === 'principles' && (
        <g>
          <rect x="30" y="28" width="86" height="20" rx="4" fill={ink} />
          <rect x="30" y="58" width="60" height="8" rx="4" fill="#fff" />
          <rect x="30" y="72" width="70" height="8" rx="4" fill="#fff" />
          <rect x="30" y="100" width="48" height="20" rx="10" fill={blue} />
          <g stroke="#fff" strokeWidth="2" strokeDasharray="3 4">
            <path d="M24 20 v112" /><path d="M134 20 v112" />
          </g>
          <circle cx="176" cy="54" r="26" fill="#fff" />
          <rect x="150" y="92" width="52" height="34" rx="6" fill="#fff" opacity=".6" />
        </g>
      )}
      {kind === 'tips' && (
        <g>
          {[['Ctrl', 28, 40], ['J', 92, 40], ['Shift', 28, 84], ['T', 120, 84]].map(([k, x, y]) => (
            <g key={k}>
              <rect x={x} y={y} width={k.length > 1 ? 56 : 34} height="32" rx="7" fill="#fff" stroke="#CFCAE6" strokeWidth="2" />
              <rect x={x} y={y + 26} width={k.length > 1 ? 56 : 34} height="6" rx="3" fill="#CFCAE6" />
            </g>
          ))}
          <path d="M180 40 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6 l16 -6z" fill="#fff" />
        </g>
      )}
      {kind === 'video' && (
        <g>
          <rect x="34" y="26" width="172" height="98" rx="12" fill="#151A4A" />
          <circle cx="120" cy="70" r="20" fill="#fff" opacity=".95" />
          <path d="M114 60 l16 10 l-16 10z" fill={blue} />
          <rect x="48" y="108" width="144" height="5" rx="2.5" fill="#fff" opacity=".3" />
          <rect x="48" y="108" width="62" height="5" rx="2.5" fill="#F2C6DA" />
        </g>
      )}
      {kind === 'conclusion' && (
        <g>
          <path d="M70 120 v-82" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <path d="M72 40 h74 l-12 16 l12 16 h-74z" fill="#fff" />
          <circle cx="170" cy="96" r="22" fill="#fff" opacity=".7" />
          <path d="M160 96 l7 7 l14 -15" fill="none" stroke={blue} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
