import Link from "next/link";
import { MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { companyInfo } from "@/data/company";

/**
 * Sticky sidebar with all services list and direct call card.
 * @param {{ services: Array<{ slug: string, title: string }>, activeSlug: string }} props
 */
export function ServiceSidebar({ services, activeSlug }) {
  const phone = companyInfo.secondaryPhone;

  return (
    <aside className="space-y-6 lg:sticky lg:top-24">
      <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-base font-extrabold text-navy">All Services</h2>
        <ul className="space-y-1.5">
          {services.map((service) => {
            const isActive = service.slug === activeSlug;
            return (
              <li key={service.slug}>
                <Link
                  href={`/service/${service.slug}/`}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-primary text-white shadow-xs"
                      : "text-navy hover:bg-light-green hover:text-primary"
                  }`}
                >
                  {service.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-2xl bg-navy-dark p-6 text-white shadow-md space-y-4">
        <h3 className="text-lg font-extrabold">Need Assistance?</h3>
        <p className="text-xs leading-relaxed text-white/80">
          Speak directly with our team for a customized housekeeping or facility
          management quote.
        </p>

        <a
          href={`tel:${phone.replace(/\s+/g, "")}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
        >
          <PhoneIcon className="h-4 w-4" />
          {phone}
        </a>

        <div className="flex items-start gap-2 border-t border-white/10 pt-3 text-xs text-white/75">
          <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-light-green" />
          <span>{companyInfo.address}</span>
        </div>
      </div>
    </aside>
  );
}
