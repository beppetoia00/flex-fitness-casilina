/** Pacco regalo in SVG: corpo bianco, nastro rosso, coperchio che si alza quando `data-state="open"`. */
export function GiftBoxSvg() {
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="qr-light-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFF6C9" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFF6C9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="qr-box-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D9D9D9" />
        </linearGradient>
      </defs>
      {/* Fascio di luce che esce dal pacco */}
      <polygon className="qr-light" points="70,118 170,118 215,0 25,0" fill="url(#qr-light-grad)" />
      {/* Ombra */}
      <ellipse cx="120" cy="228" rx="88" ry="9" fill="#000" opacity="0.45" />
      {/* Corpo */}
      <rect x="40" y="118" width="160" height="106" rx="6" fill="url(#qr-box-shade)" />
      <rect x="108" y="118" width="24" height="106" fill="#E4151F" />
      <rect x="40" y="118" width="160" height="10" fill="#000" opacity="0.08" />
      {/* Coperchio */}
      <g className="qr-lid">
        <rect x="30" y="90" width="180" height="30" rx="5" fill="#FFFFFF" />
        <rect x="106" y="90" width="28" height="30" fill="#E4151F" />
        {/* Fiocco */}
        <path d="M120 90 C 95 55, 58 62, 74 86 C 84 98, 108 94, 120 90 Z" fill="#E4151F" />
        <path d="M120 90 C 145 55, 182 62, 166 86 C 156 98, 132 94, 120 90 Z" fill="#E4151F" />
        <path d="M120 90 C 103 70, 86 72, 92 84" fill="none" stroke="#B80F18" strokeWidth="3" />
        <path d="M120 90 C 137 70, 154 72, 148 84" fill="none" stroke="#B80F18" strokeWidth="3" />
        <circle cx="120" cy="89" r="9" fill="#B80F18" />
      </g>
    </svg>
  );
}
