/**
 * Numbered approach steps grid.
 * @param {{ steps?: Array<{ title: string, text: string }> }} props
 */
export function ApproachSteps({ steps }) {
  if (!steps?.length) return null;

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-extrabold text-navy">Our Approach</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className="rounded-2xl border border-border bg-white p-5 shadow-xs"
          >
            <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-light-green text-xs font-extrabold text-primary">
              0{idx + 1}
            </span>
            <h3 className="text-base font-bold text-navy">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
