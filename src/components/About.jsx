import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { clinicInfo, verifiedProfiles, doctorProfile } from '../data/clinicData';

export default function About({ onExploreClick }) {
  return (
    <section id="about" className="py-16 lg:py-24 bg-ivory relative overflow-hidden">
      {/* Decorative Gold Filigree Element */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            About Aesthetic Dental Clinic
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate">
            Creating Beautiful Smiles With Precision &amp; Care
          </h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />
          <p className="font-inter text-base text-dark-muted max-w-2xl mx-auto pt-2">
            Gentle pediatric dentistry and complete dental solutions for the entire family in Kalamboli, Navi Mumbai.
          </p>
        </div>

        {/* Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Clinic Original Photos Grid */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-card border border-stone-200 aspect-[4/5] group">
                  <img
                    src="/images/clinic3.8c07ba7c.webp"
                    alt="Clinic Reception & Lounge"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-card border border-stone-200 aspect-square group">
                  <img
                    src="/images/clinic5.e560748b.webp"
                    alt="Modern Dental Operatory"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-6">
                <div className="rounded-2xl overflow-hidden shadow-card border border-stone-200 aspect-square group">
                  <img
                    src="/images/clinic4.b45e52ab.webp"
                    alt="Consultation Suite"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-card border border-stone-200 aspect-[4/5] group">
                  <img
                    src="/images/clinic6.a7ce61f2.jpg"
                    alt="Sterilization & Clean Equipment"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-chocolate text-ivory p-5 rounded-2xl shadow-2xl border-2 border-gold text-center z-20 min-w-[180px]">
              <span className="block font-playfair text-3xl font-bold text-gold">15+</span>
              <span className="text-xs font-inter uppercase tracking-wider text-ivory/90">
                Years of Dedicated Practice
              </span>
            </div>
          </div>

          {/* Right Column: Narrative from original website */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="space-y-4">
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-chocolate leading-snug">
                From First Tooth to Forever Smiles
              </h3>
              
              <p className="font-inter text-base text-dark-muted leading-relaxed">
                Welcome to <strong>Aesthetic Dental Clinic, Kalamboli</strong> – a trusted destination for advanced and compassionate dental care led by <strong>Dr. Sunita Taware</strong>.
              </p>

              <p className="font-inter text-sm sm:text-base text-dark-muted leading-relaxed">
                Whether you’re looking for a caring <strong>Kids Dentist in Navi Mumbai</strong> or need specialized treatments like <strong>Single Sitting RCT, dental implants, cosmetic veneers, braces and clear aligners, teeth whitening, or painless wisdom tooth removal</strong> – we provide it all under one roof.
              </p>

              <p className="font-inter text-sm sm:text-base text-dark-muted leading-relaxed">
                As a leading Pedodontist in Navi Mumbai, Dr. Taware ensures that children receive gentle, age-appropriate dental care in a warm, friendly environment. Our modern clinic is thoughtfully designed to ease dental anxiety and promote a stress-free experience for children, adults, and seniors alike.
              </p>
            </div>

            {/* Key Clinic Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Painless & Gentle Techniques",
                "Advanced 3D Digital Imaging",
                "Hospital-Grade Sterilization",
                "Specialized Kids Dentistry",
                "Transparent Treatment Plans",
                "Open All 7 Days (10 AM - 9:30 PM)"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-dark-text font-medium">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Verified On Platforms — logo only */}
            <div className="pt-4 border-t border-stone-200">
              <span className="block text-xs font-semibold uppercase tracking-wider text-dark-muted mb-3">
                Verified Doctor Profile On:
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {verifiedProfiles.map((platform, idx) => (
                  <a
                    key={idx}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={platform.name}
                    className="block p-2 rounded-xl bg-pure border border-stone-200 hover:border-gold/50 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <img
                      src={platform.logo}
                      alt={platform.name}
                      className="h-7 w-auto object-contain max-w-[72px]"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Explore Button */}
            <div className="pt-2">
              <a
                href="#treatments"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-chocolate text-pure font-medium text-sm hover:bg-coffee transition-colors shadow-luxury border border-gold/40"
              >
                <span>Explore Full Range of Treatments</span>
                <Sparkles className="w-4 h-4 text-gold" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
