type FennecMarkProps = {
  className?: string;
  /** Couleur des oreilles internes (par défaut terracotta). */
  innerColor?: string;
  /** Couleur des yeux/truffe (par défaut nuit). */
  detailColor?: string;
};

/**
 * Emblème stylisé du fennec : petite tête, oreilles immenses.
 * Le silhouetage principal utilise `currentColor` pour s'adapter au contexte.
 */
export function FennecMark({
  className,
  innerColor = "#c0623c",
  detailColor = "#0e131b",
}: FennecMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Oreilles — la signature du fennec */}
      <path d="M30 24 L8 4 L22 30 Z" fill="currentColor" />
      <path d="M34 24 L56 4 L42 30 Z" fill="currentColor" />
      <path d="M28 24.5 L12 9.5 L22 28 Z" fill={innerColor} />
      <path d="M36 24.5 L52 9.5 L42 28 Z" fill={innerColor} />
      {/* Tête arrondie */}
      <path
        d="M32 23 C21 23 17 33 18 42 C19 52 25 60 32 60 C39 60 45 52 46 42 C47 33 43 23 32 23 Z"
        fill="currentColor"
      />
      {/* Yeux */}
      <ellipse cx="25.6" cy="40" rx="2.3" ry="3" fill={detailColor} />
      <ellipse cx="38.4" cy="40" rx="2.3" ry="3" fill={detailColor} />
      <circle cx="26.4" cy="39" r="0.8" fill="#fff" opacity="0.85" />
      <circle cx="39.2" cy="39" r="0.8" fill="#fff" opacity="0.85" />
      {/* Truffe */}
      <path d="M32 50.6 L29.3 47.6 L34.7 47.6 Z" fill={detailColor} />
      {/* Moustaches */}
      <g stroke={detailColor} strokeWidth="0.6" strokeLinecap="round" opacity="0.45">
        <path d="M28 49 L17 47" />
        <path d="M28 51 L16 51.5" />
        <path d="M36 49 L47 47" />
        <path d="M36 51 L48 51.5" />
      </g>
    </svg>
  );
}
