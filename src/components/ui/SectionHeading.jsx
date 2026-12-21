import { cn } from "@/lib/utils";

/**
 * Consistent section heading with optional eyebrow badge and subtitle.
 * @param {object} props
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  className,
}) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider",
            light
              ? "bg-white/10 text-light-green"
              : "bg-light-green text-primary"
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl",
          light ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "text-base leading-relaxed",
            light ? "text-white/80" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
