"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ChevronDownIcon, PhoneIcon } from "@/components/ui/Icons";
import { companyInfo } from "@/data/company";

/**
 * Responsive mobile navigation drawer with expandable Services and Housekeeping submenus.
 * @param {{ items: Array<{ label: string, href: string, children?: Array<any> }> }} props
 */
export function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [housekeepingOpen, setHousekeepingOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-navy transition-colors hover:bg-light-blue"
      >
        {open ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-navy-dark/50 backdrop-blur-xs"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
              <span className="text-base font-extrabold text-navy">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-navy hover:bg-light-blue"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="py-2 text-sm font-semibold text-navy"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        aria-expanded={servicesOpen}
                        aria-label="Toggle services submenu"
                        className="rounded-lg p-2 text-navy hover:bg-light-blue"
                      >
                        <ChevronDownIcon
                          className={`h-4 w-4 transition-transform ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {servicesOpen ? (
                      <ul className="mt-1 space-y-1 border-l-2 border-primary/30 pl-3">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            {child.children ? (
                              <div>
                                <div className="flex items-center justify-between">
                                  <Link
                                    href={child.href}
                                    onClick={() => setOpen(false)}
                                    className="py-1.5 text-sm font-medium text-navy hover:text-primary"
                                  >
                                    {child.label}
                                  </Link>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setHousekeepingOpen((prev) => !prev)
                                    }
                                    aria-expanded={housekeepingOpen}
                                    aria-label="Toggle Housekeeping submenu"
                                    className="rounded-lg p-1.5 text-navy hover:bg-light-blue"
                                  >
                                    <ChevronDownIcon
                                      className={`h-3.5 w-3.5 transition-transform ${
                                        housekeepingOpen ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>
                                </div>
                                {housekeepingOpen ? (
                                  <ul className="mt-1 space-y-1 border-l-2 border-primary/20 pl-3">
                                    {child.children.map((sub) => (
                                      <li key={sub.label}>
                                        <Link
                                          href={sub.href}
                                          onClick={() => setOpen(false)}
                                          className="block py-1 text-xs text-muted-foreground hover:text-primary"
                                        >
                                          {sub.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                ) : null}
                              </div>
                            ) : (
                              <Link
                                href={child.href}
                                onClick={() => setOpen(false)}
                                className="block py-1.5 text-sm text-muted-foreground hover:text-primary"
                              >
                                {child.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm font-semibold text-navy hover:text-primary"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
            <a
              href={`tel:${companyInfo.secondaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 bg-light-blue px-4 py-2.5 text-sm font-semibold text-navy"
            >
              <PhoneIcon className="h-4 w-4 text-primary" />
              Call Now
            </a>
            <Link
              href="/contact/"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get a Quote
            </Link>
          </div>
          </nav>
        </div>,
            document.body
          )
        : null}
    </div>
  );
}
