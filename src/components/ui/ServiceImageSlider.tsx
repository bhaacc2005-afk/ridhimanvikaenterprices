"use client";

import { useState, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ServiceImage } from "@/data/services";

interface ServiceImageSliderProps {
  images: ServiceImage[];
  title: string;
}

export function ServiceImageSlider({ images, title }: ServiceImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = images?.length || 0;

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  // Touch handlers for responsive mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;

    if (distance > minSwipeDistance) {
      goToNext();
    } else if (distance < -minSwipeDistance) {
      goToPrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!images || images.length === 0) {
    return null;
  }

  const currentImage = images[currentIndex] || images[0];

  return (
    <div className="space-y-2.5 sm:space-y-3 w-full">
      {/* Main Image Viewport with Responsive Aspect Ratios & Heights */}
      <div
        className="relative rounded-lg overflow-hidden border border-[#E5E7EB] shadow-md bg-[#142B45] group select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative w-full h-52 sm:h-64 md:h-72 lg:h-76 xl:h-80 overflow-hidden bg-gray-900">
          <img
            key={currentImage.url}
            src={currentImage.url}
            alt={currentImage.alt || title}
            className="w-full h-full object-cover transition-all duration-400 ease-out animate-fadeIn"
            loading="lazy"
          />

          {/* Top & Bottom Soft Gradients for Overlay Contrast */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#142B45]/90 via-[#142B45]/30 to-transparent pointer-events-none" />

          {/* Tag Badge (Top Left - Never Collides on Mobile) */}
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 max-w-[75%] pointer-events-none">
            <span className="bg-[#142B45]/95 text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded shadow-xs backdrop-blur-xs border border-white/15 truncate inline-block">
              {currentImage.tag || title}
            </span>
          </div>

          {/* Photo Counter Badge (Top Right) */}
          {total > 1 && (
            <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 bg-black/75 backdrop-blur-xs text-white text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full border border-white/20 z-10 shadow-xs">
              {currentIndex + 1} / {total}
            </div>
          )}

          {/* Prev / Next Navigation Arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 hover:bg-[#142B45] text-white flex items-center justify-center transition-all duration-200 backdrop-blur-xs border border-white/20 hover:scale-110 shadow-md z-20 focus:outline-none focus:ring-2 focus:ring-white/50 active:scale-95"
                aria-label="Previous photo"
              >
                <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 hover:bg-[#142B45] text-white flex items-center justify-center transition-all duration-200 backdrop-blur-xs border border-white/20 hover:scale-110 shadow-md z-20 focus:outline-none focus:ring-2 focus:ring-white/50 active:scale-95"
                aria-label="Next photo"
              >
                <ChevronRight size={18} className="sm:w-5 sm:h-5" />
              </button>
            </>
          )}

          {/* Navigation Dots Indicator (Centered at Bottom) */}
          {total > 1 && (
            <div className="absolute bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 focus:outline-none ${
                    idx === currentIndex
                      ? "w-4 sm:w-5 bg-[#B99656]"
                      : "w-1.5 sm:w-2 bg-white/60 hover:bg-white"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Responsive Thumbnail Strip with Symmetrical Dynamic Columns */}
      {total > 1 && (
        <div
          className={`grid gap-2 pt-0.5 ${
            total === 2
              ? "grid-cols-2"
              : total === 3
              ? "grid-cols-3"
              : "grid-cols-4"
          }`}
        >
          {images.map((img, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`relative rounded-md overflow-hidden h-12 sm:h-14 md:h-16 border-2 transition-all duration-200 group text-left focus:outline-none ${
                  isActive
                    ? "border-[#B99656] shadow-xs ring-1 ring-[#B99656]/50 scale-[1.02]"
                    : "border-transparent opacity-65 hover:opacity-100 hover:border-gray-300"
                }`}
                aria-label={`Select photo ${idx + 1}`}
              >
                <img
                  src={img.url}
                  alt={img.alt || `${title} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  className={`absolute inset-0 transition-opacity ${
                    isActive ? "bg-black/5" : "bg-black/30 group-hover:bg-transparent"
                  }`}
                />
                {isActive && (
                  <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-[#B99656]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
