import { useId } from 'react';

/* Original Adobo PutoShop app icon.
   Photoshop's cue: a deep-navy squircle with a two-letter monogram.
   Soft Club treatment: chrome rim, glossy dome highlight, pastel glyph.
   Filipino twist: the tittle is an eight-rayed sun — a nod to the sun on the
   Philippine flag, drawn here as a Y2K sparkle. */
export default function AppIcon({ size = 96, className = '', title = 'Adobo PutoShop' }) {
  const id = useId().replace(/:/g, '');
  const rays = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={title}>
      <defs>
        <linearGradient id={`body${id}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#353C9A" />
          <stop offset="0.55" stopColor="#1C2260" />
          <stop offset="1" stopColor="#12163F" />
        </linearGradient>
        <linearGradient id={`rim${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#D9DCE5" />
          <stop offset="0.55" stopColor="#AEB3C6" />
          <stop offset="1" stopColor="#EEF0F6" />
        </linearGradient>
        <linearGradient id={`glyph${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D6EDFC" />
          <stop offset="1" stopColor="#A9D8F5" />
        </linearGradient>
        <linearGradient id={`gloss${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`glow${id}`} cx="0.5" cy="1" r="0.7">
          <stop offset="0" stopColor="#C9B8F5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#C9B8F5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill={`url(#rim${id})`} />
      <rect x="8" y="8" width="104" height="104" rx="24" fill={`url(#body${id})`} />
      <rect x="8" y="8" width="104" height="104" rx="24" fill={`url(#glow${id})`} />
      <text x="56" y="84" textAnchor="middle" fontFamily="Cageroll, 'Figtree Variable', sans-serif" fontSize="50" fill={`url(#glyph${id})`} letterSpacing="-1">Ap</text>
      {/* eight-rayed sun sparkle */}
      <g transform="translate(91 30)">
        {rays.map((r) => (
          <path key={r} d="M0 -12 L2.2 -3.2 L0 -1.5 L-2.2 -3.2 Z" fill="#F2C6DA" transform={`rotate(${r})`} />
        ))}
        <circle r="4.2" fill="#FBE3EE" />
      </g>
      <path d="M12 34 C12 18 20 12 34 12 L86 12 C100 12 108 18 108 34 C108 44 86 50 60 50 C34 50 12 44 12 34 Z" fill={`url(#gloss${id})`} />
    </svg>
  );
}
