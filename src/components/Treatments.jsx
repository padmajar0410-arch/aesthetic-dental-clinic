import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { treatmentsData } from '../data/clinicData';

export default function Treatments({ onSelectTreatmentForBooking }) {
  return (
    <section id="treatments" className="py-20 lg:py-28 bg-pure relative overflow-hidden">
      {/* Decorative background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-40 bg-gradient-to-b from-ivory to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory text-gold text-xs font-semibold uppercase tracking-widest border border-gold/30">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Comprehensive Dental Excellence</span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate">
            Complete Dental Solutions
          </h2>

          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />

          <p className="font-inter text-base text-dark-muted max-w-2xl mx-auto pt-2">
            From baby teeth to adult care — gentle dentistry for all ages with cutting-edge technology and artistic precision.
          </p>
        </div>

        {/* Treatments Grid — Logo + Name only, no description */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {treatmentsData.map((item) => (
            <div
              key={item.id}
              className="group relative bg-ivory/80 rounded-2xl p-6 border border-stone-200/80 hover:border-gold/50 shadow-sm hover:shadow-luxury-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center gap-4 overflow-hidden"
            >
              {/* Gold top accent on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Logo icon */}
              <div className="w-20 h-20 rounded-2xl bg-pure p-3 shadow-sm border border-stone-100 group-hover:border-gold/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-12 h-12 object-contain"
                />
              </div>

              {/* Treatment name only */}
              <h3 className="font-playfair text-base sm:text-lg font-bold text-chocolate group-hover:text-gold transition-colors duration-200 text-center leading-snug">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="text-sm text-dark-muted font-inter mb-3">
            Not sure which treatment is right for your smile?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-chocolate text-pure font-semibold text-xs tracking-wider uppercase border border-gold/40 hover:bg-coffee transition-all shadow-luxury hover:scale-105"
          >
            <span>Request A Personalized Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 text-gold" />
          </a>
        </div>

      </div>
    </section>
  );
}
