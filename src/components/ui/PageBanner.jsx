import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, TrophyIcon } from "@/components/ui/Icons";

/**
 * Reusable inner-page hero banner with breadcrumb navigation and optional right photo.
 * @param {{ title: string, subtitle?: string, breadcrumbs: Array<{ label: string, href?: string }>, image?: { src: string, alt: string }, stat?: { value: string, label: string } }} props
 */
export function PageBanner({
  title,
  subtitle,
  breadcrumbs,
  image,
  stat,
}) {
  const renderTitle = () => {
    if (typeof title === "string" && title.includes("Sunway")) {
      const parts = title.split("Sunway");
      return (
        <>
          {parts[0]}
          <span className="text-[#9BE08F]">Sunway</span>
          {parts.slice(1).join("Sunway")}
        </>
      );
    }
    return title;
  };

  return (
    <section
      className={`relative flex flex-col justify-center overflow-hidden bg-[#0A2038] text-white md:min-h-[480px] ${
        image ? "pt-10 pb-0 lg:py-16" : "pt-10 pb-20 lg:pt-12 lg:pb-24"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,32,56,0.96)_0%,rgba(10,32,56,0.88)_55%,rgba(16,44,70,0.92)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div
          className={
            image
              ? "max-w-[600px] space-y-4 pb-8 lg:pb-0"
              : "mx-auto max-w-3xl space-y-4 text-center"
          }
        >
          <nav aria-label="Breadcrumb">
            <ol
              className={`flex flex-wrap items-center gap-2 text-xs font-medium text-white/75 ${
                image ? "" : "justify-center"
              }`}
            >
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

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
            {renderTitle()}
          </h1>

          {subtitle ? (
            <p
              className={`max-w-[540px] text-sm leading-relaxed text-[#E8EFF6] sm:text-base ${
                image ? "" : "mx-auto"
              }`}
            >
              {subtitle}
            </p>
          ) : null}

          {image ? (
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
              <Button href="/services" size="lg" className="w-full sm:w-auto">
                Our Services
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="w-full border-white bg-white/10  text-white hover:bg-white/10 sm:w-auto"
              >
                Contact Us
              </Button>
            </div>
          ) : null}
        </div>
      </Container>

      {image ? (
        <div className="relative h-72 w-full sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[600px]">
          <div className="relative h-full w-full overflow-hidden rounded-t-[24px] shadow-2xl lg:rounded-l-[224px] lg:rounded-tr-none">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover object-[center_30%]"
            />
          </div>
          {stat ? (
            <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-2xl border border-border bg-white px-5 py-3 text-navy shadow-lg lg:bottom-8 lg:-left-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-green text-primary">
                <TrophyIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-extrabold text-primary sm:text-2xl">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-navy">{stat.label}</p>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
