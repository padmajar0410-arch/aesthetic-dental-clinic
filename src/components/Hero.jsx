import React from 'react';
import { Calendar, Sparkles, ShieldCheck, Award, HeartPulse, ArrowRight } from 'lucide-react';
import { clinicInfo, doctorProfile } from '../data/clinicData';

export default function Hero({ onBookClick, onExploreClick }) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-ivory via-pure to-ivory py-12 lg:py-20">
      {/* Subtle luxury ambient backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-chocolate/5 rounded-full blur-3xl pointer-events-none" />
      
      {/* Decorative Gold Thread Line */}
      <div className="absolute top-1/2 left-0 w-24 h-[1px] bg-gradient-to-r from-transparent to-gold/30 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Luxury Headline & Narrative */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ivory-warm border border-gold/30 text-xs font-semibold text-chocolate uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-spin-slow" />
              <span>Premier Dental &amp; Pediatric Care in Kalamboli</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-chocolate leading-[1.15] tracking-tight">
              Experience Luxury Dental Care{' '}
              <span className="italic font-normal font-cormorant text-gold block sm:inline">
                Designed Around Your Smile
              </span>
            </h1>

            {/* Subheading */}
            <p className="font-inter text-base sm:text-lg text-dark-muted max-w-2xl leading-relaxed">
              {clinicInfo.subheading} Led by <strong>Dr. Sunita Taware</strong> (BDS, MDS, Fellowship in Pediatric Dentistry) with 15+ years of dedicated practice in Kalamboli, Navi Mumbai.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onBookClick}
                className="px-7 py-3.5 rounded-full bg-chocolate text-pure font-medium tracking-wide shadow-luxury hover:bg-coffee hover:shadow-luxury-hover transition-all duration-300 border border-gold/40 flex items-center gap-2 group"
              >
                <Calendar className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                <span>Book Appointment</span>
              </button>

              <a
                href="#treatments"
                onClick={onExploreClick}
                className="px-7 py-3.5 rounded-full bg-pure text-chocolate font-medium tracking-wide border border-stone-300 hover:border-gold hover:text-gold transition-all duration-300 flex items-center gap-2 shadow-sm"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-stone-200/80">
              {clinicInfo.stats.map((stat, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="font-playfair font-bold text-2xl sm:text-3xl text-chocolate">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-gold uppercase tracking-wider">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-dark-muted hidden sm:block">
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Editorial Visual Showcase with Original Photos */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Gold Framing Element */}
              <div className="absolute -inset-2 rounded-3xl border border-gold/30 rotate-1 transform pointer-events-none" />
              
              {/* Main Clinic Original Photograph */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-pure border border-stone-200/60 aspect-[4/5]">
                <img
                  src={clinicInfo.heroImg}
                  alt="Aesthetic Dental Clinic Interior & Operatory"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {/* Gradient Overlay for Editorial Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/80 via-transparent to-transparent" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-pure/95 backdrop-blur-md border border-gold/30 shadow-lg text-left">
                  <div className="flex items-center gap-3">
                    <img
                      src={doctorProfile.photo}
                      alt={doctorProfile.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-gold shadow-sm"
                    />
                    <div>
                      <h4 className="font-playfair font-bold text-sm text-chocolate leading-tight">
                        {doctorProfile.name}
                      </h4>
                      <p className="text-[11px] text-gold font-medium">
                        BDS, MDS, Pediatric Fellowship (MUHS)
                      </p>
                      <p className="text-[11px] text-dark-muted flex items-center gap-1 mt-0.5">
                        <ShieldCheck className="w-3 h-3 text-emerald-600 inline" />
                        15+ Years Clinical Practice
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Verified Badge */}
              <div className="absolute -top-4 -right-4 bg-pure py-2.5 px-4 rounded-2xl shadow-luxury border border-gold/40 flex items-center gap-2.5 hidden sm:flex">
                <div className="w-8 h-8 rounded-full bg-ivory flex items-center justify-center border border-gold/30">
                  <Award className="w-4 h-4 text-gold" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-chocolate uppercase tracking-wider">
                    NABH &amp; IDA Standards
                  </span>
                  <span className="block text-[10px] text-dark-muted">
                    Highest Hygiene Protocol
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
