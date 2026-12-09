import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { clinicDirectories } from '../data/clinicData';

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

            {/* Healthcare Directory Logos & Explore Button */}
            <div className="pt-4 border-t border-stone-200 space-y-5">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-widest text-chocolate/80 mb-3">
                  Find Us On
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  {clinicDirectories.map((dir) => (
                    <a
                      key={dir.name}
                      href={dir.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Find Aesthetic Dental Clinic on ${dir.name}`}
                      title={`Aesthetic Dental Clinic on ${dir.name}`}
                      className="group flex flex-col items-center justify-center gap-1.5 px-2 py-2.5 rounded-xl bg-pure/80 hover:bg-pure border border-stone-200/80 hover:border-gold/50 transition-all duration-200"
                    >
                      <img
                        src={dir.logo}
                        alt={`${dir.name} logo`}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-md object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
                      />
                      <span className="font-inter text-[11px] font-medium text-dark-muted group-hover:text-chocolate transition-colors text-center leading-none">
                        {dir.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div>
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
      </div>
    </section>
  );
}
