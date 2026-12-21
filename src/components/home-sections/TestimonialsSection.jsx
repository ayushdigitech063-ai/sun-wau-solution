"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { motionConfig } from "@/config/motion";
import { companyInfo } from "@/data/company";

export function TestimonialsSection() {
  const testimonials = companyInfo.testimonials;
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % testimonials.length);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [paused, testimonials.length]);

  const visibleDesktop = [
    testimonials[startIndex % testimonials.length],
    testimonials[(startIndex + 1) % testimonials.length],
    testimonials[(startIndex + 2) % testimonials.length],
  ];

  return (
    <section
      className="bg-white py-16 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Clients Say"
            subtitle="Trusted by homeowners, corporate offices, and industrial facilities across Ahmedabad."
            align="center"
          />
        </Reveal>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-navy transition-colors hover:bg-light-blue"
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-navy transition-colors hover:bg-light-blue"
          >
            →
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={startIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: motionConfig.duration.fast, ease: motionConfig.ease }}
            className="grid gap-6 md:grid-cols-3"
          >
            {visibleDesktop.map((item, idx) => (
              <article
                key={`${item.name}-${idx}`}
                className={`flex flex-col justify-between rounded-2xl border border-border bg-background p-6 shadow-xs ${
                  idx > 0 ? "hidden md:flex" : "flex"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className="flex items-center gap-1 text-primary"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <StarIcon key={starIdx} className="h-4 w-4" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-bold text-navy">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.location}</p>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-2">
          {testimonials.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === startIndex ? "w-8 bg-primary" : "w-2.5 bg-border"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
