"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import type { ServiceImage } from "@/data/services";

interface ServiceImageSliderProps {
  images: ServiceImage[];
  title: string;
}

export function ServiceImageSlider({ images, title }: ServiceImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = images?.length || 0;

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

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
    <div
      className="space-y-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Image Viewport */}
      <div
        className="relative rounded-lg overflow-hidden border border-[#E5E7EB] shadow-md bg-[#142B45] group select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden bg-gray-900">
          <img
            key={currentImage.url}
            src={currentImage.url}
            alt={currentImage.alt || title}
            className="w-full h-full object-cover transition-all duration-500 ease-out animate-fadeIn"
          />

          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/90 via-transparent to-black/20 pointer-events-none" />

          {/* Tag Pill (Bottom Left) */}
          <div className="absolute bottom-3 left-3 right-16 flex items-center gap-2 pointer-events-none z-10">
            <span className="bg-[#142B45]/95 text-white text-xs font-semibold px-3 py-1.5 rounded shadow-sm backdrop-blur-sm border border-white/10 truncate max-w-full">
              {currentImage.tag || title}
            </span>
          </div>

          {/* Image Counter (Top Right) */}
          {total > 1 && (
            <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 z-10">
              {currentIndex + 1} / {total}
            </div>
          )}

          {/* Prev / Next Navigation Arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrev}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#142B45] text-white flex items-center justify-center transition-all duration-200 backdrop-blur-sm border border-white/20 hover:scale-110 shadow-lg z-20 focus:outline-none"
                aria-label="Previous photo"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#142B45] text-white flex items-center justify-center transition-all duration-200 backdrop-blur-sm border border-white/20 hover:scale-110 shadow-lg z-20 focus:outline-none"
                aria-label="Next photo"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* Navigation Dots Indicator (Bottom Center) */}
          {total > 1 && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-5 bg-[#B99656]"
                      : "w-2 bg-white/60 hover:bg-white"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Thumbnail Strip */}
      {total > 1 && (
        <div className="grid grid-cols-4 gap-2 pt-1">
          {images.map((img, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`relative rounded overflow-hidden h-14 md:h-16 border-2 transition-all duration-200 group text-left ${
                  isActive
                    ? "border-[#B99656] shadow-sm scale-102"
                    : "border-transparent opacity-65 hover:opacity-100 hover:border-gray-300"
                }`}
                aria-label={`Select photo ${idx + 1}`}
              >
                <img
                  src={img.url}
                  alt={img.alt || `${title} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 transition-opacity ${
                    isActive ? "bg-black/10" : "bg-black/30 group-hover:bg-transparent"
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
