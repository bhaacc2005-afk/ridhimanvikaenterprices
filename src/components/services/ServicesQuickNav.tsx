"use client";

import { useEffect, useState } from "react";

interface QuickNavItem {
  slug: string;
  title: string;
}

interface ServicesQuickNavProps {
  items: QuickNavItem[];
}

export function ServicesQuickNav({ items }: ServicesQuickNavProps) {
  const [activeSlug, setActiveSlug] = useState<string>(items[0]?.slug ?? "");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && items.some((item) => item.slug === hash)) {
        setActiveSlug(hash);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveSlug(visible[0].target.id);
        }
      },
      {
        rootMargin: "-140px 0px -55% 0px",
        threshold: 0.05,
      }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.slug);
      if (el) observer.observe(el);
    });

    window.addEventListener("hashchange", syncFromHash);
    if (window.location.hash) {
      window.requestAnimationFrame(syncFromHash);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [items]);

  return (
    <nav className="bg-[#F5F6F7] border-b border-[#E5E7EB] sticky top-16 z-30 shadow-xs backdrop-blur-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center gap-2 sm:gap-4 overflow-x-auto py-2.5 sm:py-3 text-xs font-semibold text-[#6B7280]">
          {items.map((svc) => {
            const isActive = activeSlug === svc.slug;
            return (
              <li key={svc.slug} className="shrink-0">
                <a
                  href={`#${svc.slug}`}
                  onClick={() => setActiveSlug(svc.slug)}
                  aria-current={isActive ? "location" : undefined}
                  className={
                    isActive
                      ? "bg-[#142B45] text-white font-bold px-3 py-1.5 rounded transition-all duration-200 block text-xs shadow-xs cursor-pointer hover:scale-[1.03] active:scale-[0.98]"
                      : "text-[#6B7280] hover:text-[#142B45] hover:bg-[#142B45]/5 hover:scale-[1.03] active:scale-[0.98] px-2.5 py-1.5 rounded transition-all duration-200 block text-xs cursor-pointer"
                  }
                >
                  {svc.title}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
