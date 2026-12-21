import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ChevronDownIcon, PhoneIcon } from "@/components/ui/Icons";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { mainNavItems } from "@/data/navigation";

export function Header() {
  return (
    <HeaderShell>
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label="Sunway Solution Home" className="shrink-0">
          <Image
            src="/images/sunway-logo.jpg"
            alt="Sunway Solution - Housekeeping & Facility Management"
            width={180}
            height={72}
            priority
            className="h-16 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {mainNavItems.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-navy transition-colors hover:text-primary"
                >
                  {item.label}
                  {item.children ? <ChevronDownIcon className="h-3.5 w-3.5" /> : null}
                </Link>

                {item.children ? (
                  <div className="pointer-events-none absolute left-1/2 top-full z-50 w-[480px] -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                    <div className="rounded-2xl border border-border bg-white p-4 shadow-xl">
                      <div className="mb-2 flex items-center justify-between border-b border-border pb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Our Services
                        </span>
                        <Link
                          href="/services"
                          className="text-xs font-semibold text-primary hover:underline"
                        >
                          View All →
                        </Link>
                      </div>
                      <ul className="grid grid-cols-2 gap-1.5">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className="block rounded-lg px-3 py-2 text-xs font-medium text-navy transition-colors hover:bg-light-green hover:text-primary"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/contact" size="md">
            <PhoneIcon className="h-4 w-4" />
            Get a Quote
          </Button>
        </div>

        {/* <MobileMenu items={mainNavItems} /> */}
      </Container>
    </HeaderShell>
  );
}
