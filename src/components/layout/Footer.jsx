import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { companyInfo } from "@/data/company";
import { mainNavItems } from "@/data/navigation";
import { servicesList } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <Reveal direction="none">
        <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              aria-label="Sunway Solution Home"
              className="inline-block rounded-xl bg-white p-2"
            >
              <Image
                src="/images/sunway-logo.jpg"
                alt="Sunway Solution - Housekeeping & Facility Management"
                width={150}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              {companyInfo.description}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-light-green">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-light-green">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {servicesList.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-light-green">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{companyInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                  className="hover:text-primary"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-primary" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-primary">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <ClockIcon className="h-4 w-4 shrink-0 text-primary" />
                <span>{companyInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© 2026 {companyInfo.name}. All rights reserved.</p>
          <p>Ahmedabad, Gujarat, India</p>
        </div>
        </Container>
      </Reveal>
    </footer>
  );
}
