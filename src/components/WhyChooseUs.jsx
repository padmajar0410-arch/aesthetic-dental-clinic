import React from 'react';
import { Award, Shield, Cpu, Heart, CheckCircle2, Sparkles, Clock, Stethoscope } from 'lucide-react';
import { whyChoosePoints, clinicInfo } from '../data/clinicData';

export default function WhyChooseUs({ onBookClick }) {
  const icons = [Award, Heart, Shield, Cpu, CheckCircle2, Clock];

  return (
    <section className="py-20 lg:py-28 bg-chocolate text-ivory relative overflow-hidden">
      {/* Luxury gold glow backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle border framing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-gold text-xs font-semibold uppercase tracking-widest border border-gold/30">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>The Aesthetic Advantage</span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-pure">
            Why Choose Our Clinic
          </h2>

          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />

          <p className="font-inter text-base text-ivory/80 max-w-2xl mx-auto pt-2">
            Combining 15+ years of verified clinical expertise, child-friendly specialization, and advanced digital technologies in Kalamboli.
          </p>
        </div>

        {/* 6 Key Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChoosePoints.map((point, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/40 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Gold Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  {/* Feature Title */}
                  <h3 className="font-playfair text-xl font-bold text-pure mb-3 group-hover:text-gold transition-colors">
                    {point.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="font-inter text-sm text-ivory/75 leading-relaxed">
                    {point.desc}
                  </p>
                </div>

                {/* Subtle indicator */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-gold/80 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>Clinical Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner with Booking CTA */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-coffee/60 via-chocolate to-coffee/60 border border-gold/30 text-center sm:flex sm:items-center sm:justify-between sm:text-left gap-6 shadow-2xl">
          <div className="space-y-1 mb-6 sm:mb-0">
            <h4 className="font-playfair text-2xl font-bold text-pure">
              Ready to Experience Gentle, Luxury Dental Care?
            </h4>
            <p className="font-inter text-sm text-ivory/80">
              Open all 7 days from 10:00 AM to 9:30 PM. We welcome appointments and urgent dental consultations.
            </p>
          </div>

          <button
            onClick={onBookClick}
            className="px-8 py-3.5 rounded-full bg-gold hover:bg-gold-rich text-chocolate font-bold text-sm tracking-wide transition-all shadow-luxury hover:scale-105 shrink-0"
          >
            Book An Appointment
          </button>
        </div>

      </div>
    </section>
  );
}
