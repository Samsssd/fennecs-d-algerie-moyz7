import { Reveal } from "@/components/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-terracotta-500" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-terracotta-600">
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl ${
          dark ? "text-cream" : "text-sand-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-pretty text-lg leading-relaxed ${
            dark ? "text-cream/60" : "text-sand-600"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
