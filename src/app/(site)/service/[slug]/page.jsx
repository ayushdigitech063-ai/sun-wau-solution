import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ServiceHero } from "@/components/service-sections/ServiceHero";
import { ServiceIntro } from "@/components/service-sections/ServiceIntro";
import { ApproachSteps } from "@/components/service-sections/ApproachSteps";
import { IndustriesChips } from "@/components/service-sections/IndustriesChips";
import { BenefitsGrid } from "@/components/service-sections/BenefitsGrid";
import { FaqAccordion } from "@/components/service-sections/FaqAccordion";
import { ServiceSidebar } from "@/components/service-sections/ServiceSidebar";
import { CtaBand } from "@/components/service-sections/CtaBand";
import { getServiceBySlug, servicesData } from "@/data/services-data";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.metaTitle || service.title,
    description:
      service.metaDescription ||
      `${service.title} services by ${siteConfig.name}.`,
    alternates: {
      canonical: `${siteConfig.url}/service/${service.slug}/`,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const faqJsonLd = service.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return (
    <>
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      <ServiceHero
        title={service.title}
        category={service.category}
        subtitle={service.heroSubtitle}
      />

      <section className="bg-background py-14 lg:py-20">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <ServiceIntro
                title={service.title}
                image={service.image}
                intro={service.intro}
              />
              <ApproachSteps steps={service.approach} />
              <IndustriesChips industries={service.industries} />
              <BenefitsGrid benefits={service.benefits} />
              <FaqAccordion faqs={service.faqs} />
            </div>

            <div className="self-start lg:col-span-4 lg:sticky lg:top-24">
              <ServiceSidebar services={servicesData} activeSlug={service.slug} />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
