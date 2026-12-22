import { CheckCircleIcon } from "@/components/ui/Icons";

/**
 * Grid of service benefits.
 * @param {{ benefits?: Array<{ title: string, text: string }> }} props
 */
export function BenefitsGrid({ benefits }) {
  if (!benefits?.length) return null;

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-extrabold text-navy">Key Benefits</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="flex items-start gap-3 rounded-2xl border border-border bg-white p-5 shadow-xs"
          >
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <h3 className="text-base font-bold text-navy">{benefit.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {benefit.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
