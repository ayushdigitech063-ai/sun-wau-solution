import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShieldIcon } from "@/components/ui/Icons";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import { companyInfo } from "@/data/company";

export function WhyChooseUsSection() {
  return (
    <section className="overflow-hidden bg-light-blue py-16 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Sunway Solution?"
            subtitle="We combine trained manpower, modern equipment, and dependable supervision to deliver spotless results every time."
            align="center"
          />
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <StaggerGroup className="grid gap-4 sm:grid-cols-2">
            {companyInfo.whyChooseUs.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="h-full rounded-2xl border border-border bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-light-green text-primary">
                    <ShieldIcon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-navy">{feature.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal direction="right" className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-xl">
            <Image
              src="/images/hero-cleaning.jpg"
              alt="Sunway Solution professional cleaning equipment and staff"
              width={720}
              height={600}
              className="h-[360px] w-full object-cover sm:h-[460px]"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
