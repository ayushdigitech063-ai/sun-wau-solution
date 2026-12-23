"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  FileText,
  Layers,
  LayoutDashboard,
  MessageSquare,
} from "lucide-react";

const adminNavItems = [
  { label: "Dashboard", href: "/admin/dashboard/", icon: LayoutDashboard },
  { label: "Services", href: "/admin/services/", icon: Briefcase },
  { label: "Sub Services", href: "/admin/sub-services/", icon: Layers },
  { label: "Inquiries", href: "/admin/enquiries/", icon: MessageSquare },
  { label: "Blog", href: "/blog/", icon: FileText },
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
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary text-white shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 pt-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-white/70 hover:text-light-green"
        >
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>View Public Website</span>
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
