import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";

/**
 * Bottom CTA band for service pages.
 * @param {{ title?: string }} props
 */
export function CtaBand({ title = "Ready to Book This Service?" }) {
  return (
    <section className="bg-navy py-14 text-white">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-navy-dark/50 p-8 sm:p-10 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {title}
            </h2>
            <p className="text-sm text-white/80 sm:text-base">
              Get a free site visit and customized cleaning plan from Sunway Solution.
            </p>
          </div>
          <Button href="/contact/" size="lg">
            Book Appointment
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
