"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navigationLinks } from "@/data/company";
import { cn } from "@/lib/utils";

export function Header() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActiveLink = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-300",
        scrolled && "shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Wordmark */}
          <Link
            href="/"
            className="text-navy font-bold tracking-[0.12em] sm:tracking-[0.15em] text-xs sm:text-sm md:text-base uppercase whitespace-nowrap"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ridhimanvika Enterprises
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-4" aria-label="Main navigation">
            {navigationLinks.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm px-3 py-1.5 rounded transition-all duration-200",
                    active
                      ? "bg-[#142B45]/10 text-[#142B45] font-bold border-b-2 border-[#B99656]"
                      : "text-text-muted font-semibold hover:text-navy hover:bg-navy/5 hover:underline underline-offset-4"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              aria-current={isActiveLink("/contact") ? "page" : undefined}
              className={cn(
                "ml-2 px-4 lg:px-5 py-2 text-sm rounded hover:scale-[1.03] hover:shadow-md active:scale-[0.98] transition-all duration-200 shadow-xs cursor-pointer",
                isActiveLink("/contact")
                  ? "bg-[#B99656] text-[#142B45] font-bold ring-2 ring-[#B99656]/40"
                  : "bg-navy text-white font-semibold hover:bg-navy-light"
              )}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpenPath(mobileOpen ? null : pathname)}
            className="md:hidden p-2 text-navy hover:text-navy-light transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-white md:hidden overflow-y-auto">
          <nav
            className="flex flex-col px-6 py-6 gap-1"
            aria-label="Mobile navigation"
          >
            {navigationLinks.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpenPath(null)}
                  className={cn(
                    "py-3.5 text-base border-b border-border transition-colors flex items-center justify-between",
                    active
                      ? "bg-[#142B45]/10 text-[#142B45] font-bold px-3 -mx-3 rounded border-l-4 border-l-[#B99656]"
                      : "text-text-dark font-semibold hover:text-navy"
                  )}
                >
                  <span>{link.label}</span>
                  <span className={cn("text-sm", active ? "text-[#B99656] font-bold" : "text-gray-400")}>&rarr;</span>
                </Link>
              );
            })}
            <Link
              href="/contact"
              aria-current={isActiveLink("/contact") ? "page" : undefined}
              onClick={() => setOpenPath(null)}
              className={cn(
                "mt-6 px-6 py-3.5 text-center font-bold rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm cursor-pointer",
                isActiveLink("/contact")
                  ? "bg-[#B99656] text-[#142B45]"
                  : "bg-navy text-white hover:bg-navy-light"
              )}
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

