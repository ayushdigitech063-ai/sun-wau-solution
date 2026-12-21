"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon, SparklesIcon } from "@/components/ui/Icons";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import { servicesList } from "@/data/services";

const categories = [
  "All",
  "Residential",
  "Corporate",
  "Commercial",
  "Industrial",
  "Facility",
  "Specialized",
];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices =
    activeCategory === "All"
      ? servicesList
      : servicesList.filter((s) => s.category === activeCategory);

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="Professional Cleaning & Facility Management Services"
            subtitle="Comprehensive housekeeping, deep cleaning, manpower supply, and facility management tailored to your needs."
            align="center"
          />
        </Reveal>

        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Service categories"
        >
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-primary text-white shadow-xs"
                    : "border border-border bg-background text-navy hover:bg-light-blue"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden bg-light-blue">
                <Image
                  src={
                    idx % 2 === 0
                      ? "/images/hero-cleaning.jpg"
                      : "/images/facility-cleaning.jpg"
                  }
                  alt={service.title}
                  width={500}
                  height={320}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-navy shadow-xs">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-primary">
                    <SparklesIcon className="h-4 w-4 shrink-0" />
                    <h3 className="text-lg font-bold text-navy transition-colors group-hover:text-primary">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    View Service
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
