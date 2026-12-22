import Link from "next/link";
import { Container } from "@/components/ui/Container";

/**
 * Service detail hero banner with navy background, green glow, and breadcrumbs.
 * @param {{ title: string, category?: string, subtitle?: string }} props
 */
export function ServiceHero({ title, category, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-16 text-white lg:py-24">
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/25 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative z-10 mx-auto space-y-4 text-center">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/75">
            <li>
              <Link href="/" className="hover:text-light-green">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/services/" className="hover:text-light-green">
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-light-green">{title}</li>
          </ol>
        </nav>

        {category ? (
          <span className="inline-block rounded-full bg-primary/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-light-green">
            {category}
          </span>
        ) : null}

        <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
          {title}
        </h1>

        {subtitle ? (
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#E8EFF6] sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
