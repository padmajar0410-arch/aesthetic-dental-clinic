import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { testimonialsData } from '../data/clinicData';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-ivory relative overflow-hidden">
      {/* Decorative Gold ambient light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pure text-gold text-xs font-semibold uppercase tracking-widest border border-gold/30">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Real Patient Experiences</span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate">
            Smiles That Inspire Us
          </h2>

          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />

          <p className="font-inter text-base text-dark-muted max-w-2xl mx-auto pt-2">
            Real stories from patients who experienced thoughtful care, transparent advice, and lasting results at Aesthetic Dental Clinic.
          </p>
        </div>

        {/* Testimonials Desktop Grid & Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((item, idx) => (
            <div
              key={idx}
              className="bg-pure rounded-3xl p-8 border border-stone-200/80 hover:border-gold/50 shadow-card hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Subtle Quote Symbol */}
              <div className="absolute top-6 right-6 text-gold/20 group-hover:text-gold/40 transition-colors">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                {/* 5 Golden Stars */}
                <div className="flex items-center gap-1 mb-4 text-gold">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Patient Quote */}
                <p className="font-inter text-sm sm:text-base text-dark-text/90 italic leading-relaxed mb-6">
                  “{item.text}”
                </p>
              </div>

              {/* Patient Profile */}
              <div className="pt-4 border-t border-stone-100 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold/30 shadow-sm"
                />
                <div>
                  <h4 className="font-playfair font-bold text-base text-chocolate leading-tight">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gold font-medium mt-0.5">
                    {item.treatment}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating summary banner */}
        <div className="mt-14 max-w-xl mx-auto p-6 rounded-2xl bg-pure border border-gold/30 shadow-sm text-center flex items-center justify-center gap-6">
          <div className="text-left">
            <div className="flex items-center gap-1 text-gold mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-chocolate">
              5.0 Star Verified Patient Rating
            </span>
          </div>
          <div className="h-10 w-[1px] bg-stone-200" />
          <div className="text-left">
            <span className="block font-playfair font-bold text-xl text-chocolate">
              2,000+
            </span>
            <span className="text-xs text-dark-muted">
              Treated Smiles in Kalamboli
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
