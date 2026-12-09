import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, LayoutGrid, Layers } from 'lucide-react';
import { galleryImages } from '../data/clinicData';

export default function Gallery({ onImageClick }) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [viewMode, setViewMode] = useState('coverflow'); // 'coverflow' or 'grid'
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const total = galleryImages.length;

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Responsive horizontal spread so cards occupy full available screen width
  const getSpreadStep = () => {
    if (viewportWidth >= 1536) return 380;
    if (viewportWidth >= 1280) return 310;
    if (viewportWidth >= 1024) return 245;
    if (viewportWidth >= 640) return 190;
    return 125;
  };

  // Helper to calculate 3D card transforms for the full-width coverflow layout
  const getCardStyle = (index) => {
    const diff = (index - activeIndex + total) % total;
    const normalizedDiff = diff > total / 2 ? diff - total : diff;

    // Active Card
    if (normalizedDiff === 0) {
      return {
        transform: 'translateX(0px) translateZ(0px) rotateY(0deg) scale(1)',
        zIndex: 30,
        opacity: 1,
        pointerEvents: 'auto',
      };
    }

    // Side Cards spread across full width
    const absDiff = Math.abs(normalizedDiff);
    if (absDiff <= 4) {
      const xOffset = normalizedDiff * getSpreadStep();
      const zOffset = -absDiff * 90;
      const rotateY = normalizedDiff > 0 ? -22 : 22;
      const opacity = Math.max(0.45, 1 - absDiff * 0.16);

      return {
        transform: `translateX(${xOffset}px) translateZ(${zOffset}px) rotateY(${rotateY}deg) scale(${1 - absDiff * 0.08})`,
        zIndex: 30 - absDiff,
        opacity,
        pointerEvents: 'auto',
      };
    }

    // Hidden cards
    return {
      transform: 'translateX(0px) translateZ(-450px) scale(0.6)',
      zIndex: 0,
      opacity: 0,
      pointerEvents: 'none',
    };
  };

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-20 lg:py-24 overflow-x-hidden"
      style={{ backgroundColor: '#3F1E1D' }}
    >
      {/* Background Radial Gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(1200px 600px at 15% 0%, rgba(244,163,40,0.18) 0%, transparent 60%),
                         radial-gradient(900px 520px at 85% 100%, rgba(255,245,235,0.06) 0%, transparent 55%)`
          }}
        />
      </div>

      {/* Section Header */}
      <div className="text-center mb-8 sm:mb-10 px-4 sm:px-6 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-gold text-xs font-semibold uppercase tracking-widest border border-gold/30 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>Patient Smiles &amp; Clinic Life</span>
        </div>

        <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-3 text-pure">
          Bright Clinic,{' '}
          <span
            className="block sm:inline"
            style={{
              background: 'linear-gradient(135deg, #F4A328, #FFD700)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Happier Visits
          </span>
        </h2>

        <p className="font-inter mx-auto max-w-2xl text-base sm:text-lg text-ivory/80">
          See how visits are made fun, gentle, and stress-free.
        </p>

        {/* View Mode Toggle: Full-Width 3D Carousel or All-Photo Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setViewMode('coverflow')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              viewMode === 'coverflow'
                ? 'bg-gold text-chocolate shadow-md'
                : 'bg-white/10 text-ivory/80 hover:bg-white/20'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Interactive 3D Carousel</span>
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              viewMode === 'grid'
                ? 'bg-gold text-chocolate shadow-md'
                : 'bg-white/10 text-ivory/80 hover:bg-white/20'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>View All 15 Photos Grid</span>
          </button>
        </div>
      </div>

      {/* Mode 1: Full-Width Immersive 3D Coverflow Slider */}
      {viewMode === 'coverflow' ? (
        <div className="relative w-full px-2 sm:px-4 z-10">
          <div className="relative w-full h-[430px] sm:h-[480px] md:h-[520px] lg:h-[570px] xl:h-[610px] 2xl:h-[660px] [perspective:1100px] lg:[perspective:1400px]">
            <div className="absolute inset-0 [transform-style:preserve-3d] flex items-center justify-center">
              {galleryImages.map((img, index) => {
                const style = getCardStyle(index);
                const isActive = (index - activeIndex + total) % total === 0;

                return (
                  <div
                    key={img.id}
                    onClick={() => {
                      if (isActive) {
                        onImageClick(index);
                      } else {
                        setActiveIndex(index);
                      }
                    }}
                    data-card="true"
                    className="absolute h-[390px] sm:h-[440px] md:h-[480px] lg:h-[520px] xl:h-[560px] 2xl:h-[610px] w-auto max-w-[86vw] rounded-2xl sm:rounded-3xl overflow-hidden bg-chocolate-dark/80 shadow-2xl border border-white/25 cursor-pointer transition-all duration-500 ease-out select-none group"
                    style={style}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      draggable="false"
                      loading="lazy"
                      className="block h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Subtle gold bottom gradient */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.00) 65%, rgba(244,163,40,0.16) 100%)',
                      }}
                    />

                    {/* Lightbox Trigger Hint on Active Card */}
                    {isActive && (
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="p-3.5 rounded-full bg-gold/90 text-chocolate shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                          <Maximize2 className="w-5 h-5" />
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Left Chevron Button */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 cursor-pointer rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all border z-40 bg-white/95 text-chocolate hover:bg-gold hover:text-chocolate"
              style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Right Chevron Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 cursor-pointer rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all border z-40 bg-white/95 text-chocolate hover:bg-gold hover:text-chocolate"
              style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
          </div>

          {/* Active Card Indicator Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-5">
            {galleryImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-gold' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Mode 2: Full-Width Immersive Masonry Grid (Original Aspect Ratios Preserved) */
        <div className="w-full px-2 sm:px-4 lg:px-5 relative z-10 animate-fadeIn">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-4">
            {galleryImages.map((img, index) => (
              <div
                key={img.id}
                onClick={() => onImageClick(index)}
                className="break-inside-avoid mb-3 sm:mb-4 group relative rounded-2xl overflow-hidden bg-chocolate-dark/80 shadow-xl border border-white/20 cursor-pointer hover:border-gold/80 transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-3 rounded-full bg-gold text-chocolate shadow-lg">
                    <Maximize2 className="w-5 h-5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
