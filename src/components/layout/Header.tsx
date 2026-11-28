"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navigationLinks } from "@/data/company";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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
          <nav className="hidden md:flex items-center gap-4 lg:gap-8" aria-label="Main navigation">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-semibold transition-all duration-200 hover:text-navy hover:underline underline-offset-4",
                  pathname === link.href ? "text-navy" : "text-text-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-navy text-white px-4 lg:px-5 py-2 text-sm font-semibold rounded hover:bg-navy-light hover:scale-[1.03] hover:shadow-md active:scale-[0.98] transition-all duration-200 shadow-xs cursor-pointer"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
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
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "py-3.5 text-base font-semibold border-b border-border transition-colors flex items-center justify-between",
                  pathname === link.href ? "text-navy" : "text-text-dark hover:text-navy"
                )}
              >
                <span>{link.label}</span>
                <span className="text-gray-400 text-sm">&rarr;</span>
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-6 bg-navy text-white px-6 py-3.5 text-center font-bold rounded-lg hover:bg-navy-light hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm cursor-pointer"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

