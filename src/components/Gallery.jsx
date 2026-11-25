import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, LayoutGrid, Layers } from 'lucide-react';
import { galleryImages } from '../data/clinicData';

export default function Gallery({ onImageClick }) {
  const [activeIndex, setActiveIndex] = useState(2); // Center on a nice active slide
  const [viewMode, setViewMode] = useState('coverflow'); // 'coverflow' or 'grid'

  const total = galleryImages.length;

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Helper to calculate 3D card transforms for the original coverflow layout
  const getCardStyle = (index) => {
    const diff = (index - activeIndex + total) % total;
    // Normalize diff to -7 to +7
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

    // Side Cards
    const absDiff = Math.abs(normalizedDiff);
    if (absDiff <= 4) {
      const xOffset = normalizedDiff * 130; // Spacing between stacked cards
      const zOffset = -absDiff * 80;
      const rotateY = normalizedDiff > 0 ? -25 : 25;
      const opacity = Math.max(0.4, 1 - absDiff * 0.18);

      return {
        transform: `translateX(${xOffset}px) translateZ(${zOffset}px) rotateY(${rotateY}deg) scale(${1 - absDiff * 0.08})`,
        zIndex: 30 - absDiff,
        opacity,
        pointerEvents: 'auto',
      };
    }

    // Hidden cards
    return {
      transform: 'translateX(0px) translateZ(-400px) scale(0.6)',
      zIndex: 0,
      opacity: 0,
      pointerEvents: 'none',
    };
  };

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden"
      style={{ backgroundColor: '#3F1E1D' }}
    >
      {/* Original Background Radial Gradients */}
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
      <div className="text-center mb-8 sm:mb-10 md:mb-12 px-4 sm:px-6 relative z-10">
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
          See how visits are made fun, gentle, and stress-free. Click any photograph to view in high resolution.
        </p>

        {/* View Mode Toggle: 3D Coverflow or All-Photo Grid */}
        <div className="flex items-center justify-center gap-2 mt-6">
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

      {/* Mode 1: Original 3D Coverflow Presentation */}
      {viewMode === 'coverflow' ? (
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10 md:mb-12 lg:mb-16 z-10">
          <div className="relative h-[340px] sm:h-[380px] md:h-[420px] lg:h-[460px] [perspective:900px] sm:[perspective:1000px] md:[perspective:1100px] lg:[perspective:1200px]">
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
                    className="absolute w-[190px] h-[290px] sm:w-[220px] sm:h-[310px] md:w-[260px] md:h-[350px] lg:w-[280px] lg:h-[370px] rounded-2xl sm:rounded-3xl overflow-hidden bg-white shadow-2xl border border-white/25 cursor-pointer transition-all duration-500 ease-out select-none group"
                    style={style}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      draggable="false"
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Original subtle gold bottom gradient */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.00) 60%, rgba(244,163,40,0.15) 100%)',
                      }}
                    />

                    {/* Lightbox Trigger Hint on Active Card */}
                    {isActive && (
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="p-3 rounded-full bg-gold/90 text-chocolate shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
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
              className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 cursor-pointer rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all border z-40 bg-white/95 text-chocolate hover:bg-gold hover:text-chocolate"
              style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Right Chevron Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 cursor-pointer rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all border z-40 bg-white/95 text-chocolate hover:bg-gold hover:text-chocolate"
              style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
          </div>

          {/* Active Card Indicator Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-6">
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
        /* Mode 2: Full Original 15 Photographs Grid */
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {galleryImages.map((img, index) => (
              <div
                key={img.id}
                onClick={() => onImageClick(index)}
                className="group relative rounded-2xl overflow-hidden bg-white shadow-xl border border-white/20 aspect-[3/4] cursor-pointer hover:border-gold/80 transition-all duration-300 hover:scale-[1.03]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-2.5 rounded-full bg-gold text-chocolate shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Hint */}
      <div className="text-center text-xs text-ivory/60 font-inter mt-6">
        <span>Click any photograph to enlarge in high resolution • Keyboard arrows supported</span>
      </div>
    </section>
  );
}
