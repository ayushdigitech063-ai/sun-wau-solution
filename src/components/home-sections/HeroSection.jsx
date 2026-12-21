import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, SparklesIcon } from "@/components/ui/Icons";
import {
  HeroMotionFadeUp,
  HeroMotionFloat,
  HeroMotionHighlight,
  HeroMotionImage,
  HeroMotionLine,
  HeroMotionProvider,
  StatCounter,
} from "@/components/home-sections/HeroMotion";
import { companyInfo } from "@/data/company";

export function HeroSection() {
  return (
    <HeroMotionProvider>
      <section className="relative overflow-hidden bg-white pb-16 pt-10 lg:pb-24 lg:pt-16">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-light-blue/70 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-light-green/70 blur-3xl"
          aria-hidden="true"
        />

        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <HeroMotionFadeUp delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-full bg-light-green px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                  <SparklesIcon className="h-3.5 w-3.5" />
                  Professional Cleaning &amp; Facility Management
                </span>
              </HeroMotionFadeUp>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                <HeroMotionLine delay={0.14}>
                  Bringing{" "}
                  <HeroMotionHighlight delay={0.4}>
                    Freshness
                  </HeroMotionHighlight>
                  ,{" "}
                  <HeroMotionHighlight delay={0.5}>
                    Cleanliness
                  </HeroMotionHighlight>{" "}
                  &amp;
                </HeroMotionLine>
                <HeroMotionLine delay={0.26}>
                  Comfort to Every Corner
                </HeroMotionLine>
              </h1>

              <HeroMotionFadeUp delay={0.38}>
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {companyInfo.description}
                </p>
              </HeroMotionFadeUp>

              <HeroMotionFadeUp delay={0.48}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button
                    href="/services"
                    size="lg"
                    className="group hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Explore Services
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                  <Button
                    href="/contact"
                    variant="outline"
                    size="lg"
                    className="hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    Book Appointment
                  </Button>
                </div>
              </HeroMotionFadeUp>
            </div>

            <div className="relative">
              <HeroMotionFloat
                delay={0}
                ariaHidden="true"
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-light-blue"
              />
              <HeroMotionFloat
                delay={1.5}
                ariaHidden="true"
                className="absolute -right-3 -top-3 h-24 w-24 rounded-2xl bg-light-green"
              />
              <HeroMotionImage className="relative overflow-hidden rounded-[2rem] border border-border bg-white shadow-xl">
                <Image
                  src="/images/hero-cleaning.jpg"
                  alt="Sunway Solution professional housekeeping team cleaning a modern office"
                  width={800}
                  height={600}
                  priority
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[460px]"
                />
              </HeroMotionImage>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-white p-6 shadow-md sm:grid-cols-4 lg:mt-16">
            {companyInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center border-border text-center sm:not-last:border-r"
              >
                <span className="text-2xl font-extrabold text-primary sm:text-3xl">
                  <StatCounter value={stat.value} />
                </span>
                <span className="mt-1 text-xs font-semibold text-navy sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </HeroMotionProvider>
  );
}
