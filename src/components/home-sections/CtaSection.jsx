"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { companyInfo } from "@/data/company";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white lg:py-20">
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1 }}
        whileInView={{ scale: 1.04 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy opacity-90"
      />

      <Container className="relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-navy-dark/50 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block rounded-full bg-primary/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-light-green">
                Get Started Today
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                Need Professional Cleaning Services?
              </h2>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                Book a customized housekeeping or facility management plan for your
                home, office, or industrial facility.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button href="/contact" size="lg">
                Book an Appointment
              </Button>
              <a
                href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/20"
              >
                <PhoneIcon className="h-4 w-4 text-light-green" />
                Call Now
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
