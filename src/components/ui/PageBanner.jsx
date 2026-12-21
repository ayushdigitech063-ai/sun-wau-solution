import Link from "next/link";
import { Container } from "@/components/ui/Container";

/**
 * Reusable inner-page hero banner with breadcrumb navigation.
 * @param {{ title: string, subtitle?: string, breadcrumbs: Array<{ label: string, href?: string }> }} props
 */
export function PageBanner({ title, subtitle, breadcrumbs }) {
  return (
    <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative space-y-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/75">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {idx > 0 ? <span aria-hidden="true">/</span> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-light-green">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-light-green">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="max-w-2xl text-base leading-relaxed text-white/80">
            {subtitle}
          </p>
        ) : null}
      </Container>
    </section>
  );
}

