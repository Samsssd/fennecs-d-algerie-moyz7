type Variant = "dawn" | "day" | "dusk" | "night";

type DuneSceneProps = {
  variant?: Variant;
  className?: string;
  /** Forcer l'affichage du soleil / de la lune. */
  celestial?: boolean;
  /** Forcer l'affichage des étoiles. */
  stars?: boolean;
};

const SKY: Record<Variant, string> = {
  dawn: "bg-gradient-to-b from-[#fbe4c4] via-[#f1bd8f] to-[#dc9166]",
  day: "bg-gradient-to-b from-[#cfe6ea] via-[#ecdcb6] to-[#f3e6cc]",
  dusk: "bg-gradient-to-b from-[#2c3a55] via-[#9c4a2e] to-[#e29874]",
  night: "bg-gradient-to-b from-[#05080d] via-[#0c1119] to-[#161f2e]",
};

const DUNE_COLORS: Record<Variant, string[]> = {
  dawn: ["#e7b98c", "#d99a64", "#bf7444", "#8f5230"],
  day: ["#e6c693", "#d8ab6e", "#c8924f", "#a87238"],
  dusk: ["#7a4a3c", "#5c3528", "#3d241c", "#1f1310"],
  night: ["#1a2230", "#141a26", "#0e131b", "#06090f"],
};

const CELESTIAL: Record<Variant, { kind: "sun" | "moon"; glow: string; core: string; top: string; right: string }> = {
  dawn: { kind: "sun", glow: "rgba(231,176,75,0.55)", core: "#f6d68a", top: "16%", right: "16%" },
  day: { kind: "sun", glow: "rgba(247,219,138,0.6)", core: "#fbe9b0", top: "12%", right: "14%" },
  dusk: { kind: "sun", glow: "rgba(212,122,82,0.6)", core: "#f0a866", top: "30%", right: "18%" },
  night: { kind: "moon", glow: "rgba(253,246,236,0.32)", core: "#f4eedf", top: "14%", right: "15%" },
};

// Étoiles déterministes, réparties dans la moitié haute du ciel.
const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 137.508) % 100,
  y: (i * 53.37) % 58,
  r: ((i * 7) % 3) * 0.45 + 0.45,
  d: (i % 5) * 0.7,
}));

const DUNE_PATHS = [
  "M0,168 C240,118 480,156 720,124 C960,92 1200,150 1440,112 L1440,320 L0,320 Z",
  "M0,206 C300,154 540,214 840,172 C1080,140 1260,202 1440,172 L1440,320 L0,320 Z",
  "M0,244 C260,192 560,252 860,210 C1100,178 1280,240 1440,222 L1440,320 L0,320 Z",
  "M0,282 C280,240 540,292 820,260 C1060,234 1260,286 1440,270 L1440,320 L0,320 Z",
];

/** Décor immersif de dunes sahariennes : ciel, astre, étoiles, strates de sable. */
export function DuneScene({
  variant = "day",
  className = "",
  celestial,
  stars,
}: DuneSceneProps) {
  const colors = DUNE_COLORS[variant];
  const showStars = stars ?? (variant === "night" || variant === "dusk");
  const showCelestial = celestial ?? true;
  const c = CELESTIAL[variant];

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Ciel */}
      <div className={`absolute inset-0 ${SKY[variant]}`} />

      {/* Lueur à l'horizon */}
      <div
        className="absolute inset-x-0 bottom-1/4 h-40 blur-2xl"
        style={{
          background:
            variant === "night"
              ? "radial-gradient(60% 100% at 50% 100%, rgba(86,97,124,0.35), transparent)"
              : "radial-gradient(60% 100% at 50% 100%, rgba(231,176,75,0.4), transparent)",
        }}
      />

      {/* Astre */}
      {showCelestial && (
        <div
          className="absolute h-28 w-28 rounded-full"
          style={{
            top: c.top,
            right: c.right,
            background: `radial-gradient(circle at 38% 38%, ${c.core}, ${c.core} 55%, transparent 70%)`,
            boxShadow: `0 0 90px 30px ${c.glow}`,
          }}
        />
      )}

      {/* Étoiles */}
      {showStars && (
        <div className="absolute inset-0">
          {STARS.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-cream animate-twinkle"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: `${s.r * 2}px`,
                height: `${s.r * 2}px`,
                animationDelay: `${s.d}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Strates de dunes, du lointain au premier plan */}
      <svg
        className="absolute inset-x-0 bottom-0 h-full w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {DUNE_PATHS.map((d, i) => (
          <path key={i} d={d} fill={colors[i]} />
        ))}
      </svg>
    </div>
  );
}

/** Silhouette de dunes isolée, pour séparer des sections claires. */
export function DuneDivider({
  variant = "day",
  className = "",
  flip = false,
}: {
  variant?: Variant;
  className?: string;
  flip?: boolean;
}) {
  const colors = DUNE_COLORS[variant];
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${className}`}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="block h-24 w-full sm:h-32"
      >
        <path
          d="M0,96 C260,48 560,112 860,72 C1100,40 1280,96 1440,80 L1440,160 L0,160 Z"
          fill={colors[2]}
        />
        <path
          d="M0,120 C280,86 540,128 820,104 C1060,84 1260,124 1440,112 L1440,160 L0,160 Z"
          fill={colors[3]}
        />
      </svg>
    </div>
  );
}
