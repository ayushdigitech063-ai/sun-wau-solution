import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { companyInfo } from "@/data/company";

export function AboutSection() {
  return (
    <section className="overflow-hidden bg-background py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left" className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-lg">
              <Image
                src="/images/facility-cleaning.jpg"
                alt="Sunway Solution housekeeping and facility management team"
                width={720}
                height={540}
                className="h-[320px] w-full object-cover sm:h-[400px]"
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
              eyebrow="ABOUT SUNWAY SOLUTION"
              title="Your Trusted Partner in Professional Cleaning"
              subtitle={companyInfo.description}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {companyInfo.specialties.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-border bg-white p-4 shadow-xs"
                >
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button href="/about" variant="navy" size="md">
                Know More About Us
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
