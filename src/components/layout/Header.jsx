import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/Icons";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { ServicesDropdown } from "@/components/layout/ServicesDropdown";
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
            {mainNavItems.map((item) =>
              item.children ? (
                <ServicesDropdown key={item.href} item={item} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-navy transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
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
