import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, SparklesIcon } from "@/components/ui/Icons";
import {
  HeroMotionFadeUp,
  HeroMotionHighlight,
  HeroMotionLine,
  HeroMotionProvider,
  StatCounter,
} from "@/components/home-sections/HeroMotion";
import { companyInfo } from "@/data/company";

export function HeroSection() {
  return (
    <HeroMotionProvider>
      <div className="bg-background pb-4">
        <section className="relative flex items-center overflow-hidden bg-navy-dark pt-10 pb-20 md:min-h-[480px] lg:pt-12 lg:pb-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <Image
              src="/images/hero-bg.jpg"
              alt="Sunway Solution professional housekeeping team cleaning a modern office"
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-[right_35%]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(10,32,56,1),rgba(10,32,56,1))] md:bg-[linear-gradient(90deg,rgba(10,32,56,1)_0%,rgba(10,32,56,1)_36%,rgba(10,32,56,0.1)_66%,rgba(10,32,56,0)_100%)]" />
          </div>

          <Container className="relative z-10">
            <div className="max-w-[620px] space-y-4">
              <HeroMotionFadeUp delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary shadow-xs">
                  <SparklesIcon className="h-3.5 w-3.5" />
                  Professional Cleaning &amp; Facility Management
                </span>
              </HeroMotionFadeUp>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
                <HeroMotionLine delay={0.14}>
                  Bringing{" "}
                  <HeroMotionHighlight delay={0.4} className="text-[#9BE08F]">
                    Freshness
                  </HeroMotionHighlight>
                  ,{" "}
                  <HeroMotionHighlight delay={0.5} className="text-[#9BE08F]">
                    Cleanliness
                  </HeroMotionHighlight>{" "}
                  &amp;
                </HeroMotionLine>
                <HeroMotionLine delay={0.26}>
                  Comfort to Every Corner
                </HeroMotionLine>
              </h1>

              <HeroMotionFadeUp delay={0.38}>
                <p className="max-w-[540px] text-sm leading-relaxed text-[#E8EFF6] sm:text-base">
                  {companyInfo.description}
                </p>
              </HeroMotionFadeUp>

              <HeroMotionFadeUp delay={0.48}>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
                  <Button
                    href="/services"
                    size="lg"
                    className="group w-full hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
                  >
                    Explore Services
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                  <Button
                    href="/contact"
                    variant="outline"
                    size="lg"
                    className="w-full border-white bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                  >
                    Book Appointment
                  </Button>
                </div>
              </HeroMotionFadeUp>
            </div>
          </Container>
        </section>

        <Container className="relative z-20 -mt-5">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-white p-5 shadow-lg sm:grid-cols-4">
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
      </div>
    </HeroMotionProvider>
  );
}
