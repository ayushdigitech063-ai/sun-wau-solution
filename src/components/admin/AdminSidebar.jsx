"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const adminNavItems = [
  { label: "Dashboard", href: "/admin/dashboard/" },
  { label: "Services", href: "/services/" },
  { label: "Enquiries", href: "/contact/" },
  { label: "Blog", href: "/blog/" },
];

/**
 * Admin sidebar navigation with mobile drawer support.
 * @param {{ open: boolean, onClose: () => void }} props
 */
export function AdminSidebar({ open, onClose }) {
  const pathname = usePathname();

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-navy-dark p-5 text-white">
      <div className="space-y-8">
        <Link
          href="/"
          className="inline-block rounded-xl bg-white p-2"
          onClick={onClose}
        >
          <Image
            src="/images/sunway-logo.jpg"
            alt="Sunway Solution"
            width={140}
            height={56}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Admin navigation" className="space-y-1.5">
          {adminNavItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary text-white shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 pt-4">
        <Link
          href="/"
          className="block rounded-xl px-4 py-2 text-xs font-medium text-white/70 hover:text-light-green"
        >
          ← View Public Website
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {open ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-dark/60"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-64 shadow-2xl">
            {navContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
