import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export default function ImageLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrev,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock body scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 animate-fadeIn">
      {/* Click outside to close backdrop */}
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-label="Click outside to close lightbox"
      />

      {/* Main Lightbox Container */}
      <div className="relative z-10 max-w-6xl max-h-[92vh] w-full flex flex-col items-center justify-center select-none">
        
        {/* Top Controls Bar */}
        <div className="w-full flex items-center justify-between text-pure/90 mb-3 px-2">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold px-3 py-1 rounded-full bg-white/10 border border-gold/30">
              Smile Gallery Photograph
            </span>
            <span className="text-xs font-inter text-pure/80">
              {currentIndex + 1} of {images.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/15 hover:bg-gold hover:text-chocolate text-pure transition-colors duration-200 shadow-xl border border-white/20"
            aria-label="Close lightbox (Escape)"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Center Image Display in Highest Available Resolution */}
        <div className="relative flex items-center justify-center w-full max-h-[78vh] overflow-hidden rounded-2xl shadow-2xl bg-black/40 border border-gold/30">
          <img
            src={currentImage.src}
            alt={currentImage.alt || `Smile Gallery ${currentIndex + 1}`}
            className="max-h-[76vh] max-w-full w-auto h-auto object-contain transition-all duration-300 transform scale-100"
          />

          {/* Navigation Controls: Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-black/60 hover:bg-gold hover:text-chocolate text-pure transition-all duration-200 border border-white/20 shadow-2xl hover:scale-110"
            aria-label="Previous photograph (Left Arrow)"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Navigation Controls: Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-black/60 hover:bg-gold hover:text-chocolate text-pure transition-all duration-200 border border-white/20 shadow-2xl hover:scale-110"
            aria-label="Next photograph (Right Arrow)"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>
        </div>

        {/* Caption & Navigation Hint */}
        <div className="w-full text-center mt-3 text-xs text-pure/70 font-inter flex items-center justify-center gap-4">
          <span>{currentImage.alt}</span>
          <span className="hidden sm:inline text-gold/60">•</span>
          <span className="hidden sm:inline">Use Left/Right arrows to navigate, Escape or click outside to close</span>
        </div>

      </div>
    </div>
  );
}
