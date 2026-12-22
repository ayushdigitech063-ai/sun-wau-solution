"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  SparklesIcon,
} from "@/components/ui/Icons";

/**
 * Modern, accessible desktop dropdown for Services with nested Housekeeping submenu.
 * Opens on hover, click, and keyboard focus; closes on Escape or outside click.
 * @param {{ item: { label: string, href: string, children: Array<any> } }} props
 */
export function ServicesDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSubOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setSubOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <li
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        setOpen(false);
        setSubOpen(false);
      }}
    >
      <div className="flex items-center gap-1">
        <Link
          href={item.href}
          onFocus={() => setOpen(true)}
          className="py-2 text-sm font-semibold text-navy transition-colors hover:text-primary"
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label="Toggle Services menu"
          onClick={() => setOpen((prev) => !prev)}
          onFocus={() => setOpen(true)}
          className="rounded-md p-1 text-navy transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChevronDownIcon
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              open ? "rotate-180 text-primary" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full z-50 w-72 pt-2.5"
          >
            <div className="rounded-2xl border border-border bg-white p-3 shadow-xl">
              <div className="mb-2 flex items-center justify-between border-b border-border px-2 pb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Our Services
                </span>
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  View All
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>

              <ul role="menu" className="space-y-1">
                {item.children.map((child) => (
                  <li
                    key={child.label}
                    role="none"
                    className="relative"
                    onMouseEnter={() => child.children && setSubOpen(true)}
                    onMouseLeave={() => child.children && setSubOpen(false)}
                  >
                    {child.children ? (
                      <>
                        <div className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-light-green hover:text-primary">
                          <Link
                            href={child.href}
                            role="menuitem"
                            onClick={() => setOpen(false)}
                            onFocus={() => setSubOpen(true)}
                            className="flex flex-1 items-center gap-2.5"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-light-green text-primary">
                              <SparklesIcon className="h-3.5 w-3.5" />
                            </span>
                            <span>{child.label}</span>
                          </Link>
                          <span aria-hidden="true" className="text-xs font-bold">
                            ›
                          </span>
                        </div>

                        <AnimatePresence>
                          {subOpen ? (
                            <motion.div
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -6 }}
                              transition={{ duration: 0.15 }}
                              className="absolute left-full top-0 z-50 w-64 pl-2"
                            >
                              <div className="rounded-2xl border border-border bg-white p-3 shadow-xl">
                                <p className="mb-2 border-b border-border px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                                  Housekeeping Sectors
                                </p>
                                <ul role="menu" className="grid grid-cols-2 gap-1">
                                  {child.children.map((sub) => (
                                    <li key={sub.label} role="none">
                                      <Link
                                        href={sub.href}
                                        role="menuitem"
                                        onClick={() => {
                                          setOpen(false);
                                          setSubOpen(false);
                                        }}
                                        className="block rounded-lg px-2.5 py-2 text-xs font-semibold text-navy transition-colors hover:bg-light-green hover:text-primary"
                                      >
                                        {sub.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={child.href}
                        role="menuitem"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-light-green hover:text-primary"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-light-blue text-navy">
                          <SparklesIcon className="h-3.5 w-3.5" />
                        </span>
                        <span>{child.label}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
