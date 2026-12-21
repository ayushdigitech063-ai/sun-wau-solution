import { HeroSection } from "@/components/home-sections/HeroSection";
import { AboutSection } from "@/components/home-sections/AboutSection";
import { ServicesSection } from "@/components/home-sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/home-sections/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/home-sections/TestimonialsSection";
import { CtaSection } from "@/components/home-sections/CtaSection";

export const metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
