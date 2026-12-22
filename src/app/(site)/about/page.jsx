import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckCircleIcon } from "@/components/ui/Icons";
import {
  CountUp,
  MotionProvider,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { WhyChooseUsSection } from "@/components/home-sections/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/home-sections/TestimonialsSection";
import { CtaSection } from "@/components/home-sections/CtaSection";
import { companyInfo } from "@/data/company";

export const metadata = {
  title: "About Us",
  description: companyInfo.description,
};

export default function AboutPage() {
  return (
    <MotionProvider>
      <PageBanner
        title="About Sunway Solution"
        subtitle="Your trusted partner in professional housekeeping, deep cleaning, manpower supply, and integrated facility management."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        image={{
          src: "/images/about-team-navy.jpg",
          alt: "Sunway Solution housekeeping team",
        }}
        stat={companyInfo.stats[0]}
      />

      <section className="overflow-hidden bg-white py-16 lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left" className="relative">
            <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
              <Image
                src="/images/facility-cleaning.jpg"
                alt="Sunway Solution housekeeping and facility management team"
                width={720}
                height={540}
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
            </div>
            <div className="absolute -bottom-5 right-4 rounded-2xl border border-border bg-navy px-6 py-4 text-white shadow-xl sm:right-8">
              <p className="text-2xl font-extrabold text-light-green">15+ Years</p>
              <p className="text-xs font-medium text-white/85">
                Trusted Industry Experience
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" className="space-y-6">
            <SectionHeading
              eyebrow="Our Company"
              title="Committed to Cleanliness, Safety & Reliability"
              subtitle={companyInfo.description}
            />

            <StaggerGroup className="grid gap-4 sm:grid-cols-2">
              {companyInfo.specialties.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-background p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        </Container>
      </section>

      <section className="bg-background py-12">
        <Container>
          <Reveal>
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-white p-8 shadow-sm sm:grid-cols-4">
              {companyInfo.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center border-border sm:not-last:border-r"
                >
                  <p className="text-3xl font-extrabold text-primary">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <WhyChooseUsSection />
      <TestimonialsSection />
      <CtaSection />
    </MotionProvider>
  );
}
