import { Reveal } from "./Reveal";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={
        align === "center"
          ? "mx-auto mb-12 max-w-2xl text-center sm:mb-16"
          : "mb-12 max-w-2xl sm:mb-16"
      }
    >
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.24em] text-primary-soft">
        {eyebrow}
      </p>
      <h2 className="section-title text-balance text-3xl font-semibold tracking-[-0.04em] text-text sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-pretty text-base leading-7 text-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
