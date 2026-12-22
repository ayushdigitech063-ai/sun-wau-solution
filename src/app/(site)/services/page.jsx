import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { ArrowRightIcon, SparklesIcon } from "@/components/ui/Icons";
import { CtaBand } from "@/components/service-sections/CtaBand";
import { servicesData } from "@/data/services-data";

export const metadata = {
  title: "Services",
  description:
    "Explore housekeeping, support staff, and deep cleaning services offered by Sunway Solution.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Comprehensive housekeeping, support staff, and specialized cleaning solutions."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-light-green px-3 py-1 text-xs font-bold text-primary">
                    <SparklesIcon className="h-3.5 w-3.5" />
                    {service.category}
                  </span>
                  <h2 className="text-lg font-bold text-navy group-hover:text-primary">
                    {service.title}
                  </h2>
                  {service.heroSubtitle ? (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.heroSubtitle}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <Link
                    href={`/service/${service.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    View Service
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
