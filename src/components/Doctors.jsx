import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { doctorProfile, clinicInfo, verifiedProfiles } from '../data/clinicData';

export default function Doctors({ onBookClick }) {
  return (
    <section id="doctor" className="py-20 lg:py-28 bg-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Clinical Leadership
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate">
            Specialist in Kids' Dentistry &amp; More
          </h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />
          <p className="font-inter text-base text-dark-muted max-w-2xl mx-auto pt-2">
            Founder of Aesthetic Dental Clinic | Trusted expert in pediatric &amp; family dentistry with 15+ years of clinical mastery.
          </p>
        </div>

        {/* Doctor Showcase Card */}
        <div className="bg-pure rounded-3xl shadow-luxury border border-gold/30 p-8 sm:p-10 lg:p-12 overflow-hidden relative">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Doctor Portrait */}
            <div className="lg:col-span-5 text-center">
              <div className="relative inline-block mx-auto max-w-sm">

                {/* Gold Frame accent */}
                <div className="absolute -inset-3 rounded-3xl border-2 border-gold/40 -rotate-2 pointer-events-none" />

                {/* Portrait Image */}
                <div className="relative rounded-2xl overflow-hidden bg-ivory shadow-xl border border-stone-200 aspect-[4/5]">
                  <img
                    src={doctorProfile.photo}
                    alt={doctorProfile.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-chocolate/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-chocolate text-pure py-2 px-5 rounded-full border border-gold/40 shadow-lg text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
                  15+ Years Experience
                </div>
              </div>
            </div>

            {/* Right Column: Bio & Links */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  Founder &amp; Chief Dental Surgeon
                </span>
                <h3 className="font-playfair text-3xl sm:text-4xl font-bold text-chocolate mt-1">
                  {doctorProfile.name}
                </h3>
                <p className="font-cormorant italic text-lg sm:text-xl text-coffee mt-1">
                  BDS, MDS (Oral Medicine &amp; Radiology), Fellowship in Pediatric Dentistry (MUHS)
                </p>
              </div>

              {/* Biography */}
              <div className="space-y-3 font-inter text-sm sm:text-base text-dark-muted leading-relaxed">
                {doctorProfile.bio.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Verified Doctor Profile On — Logo links only */}
              <div className="pt-2">
                <span className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-3">
                  Verified Doctor Profile On:
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {verifiedProfiles.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={profile.name}
                      className="block p-2 rounded-xl bg-ivory border border-stone-200 hover:border-gold/50 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <img
                        src={profile.logo}
                        alt={profile.name}
                        className="h-8 w-auto object-contain max-w-[80px]"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={onBookClick}
                  className="px-6 py-3 rounded-full bg-chocolate text-pure font-medium text-sm hover:bg-coffee transition-colors shadow-luxury border border-gold/40 flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-gold" />
                  <span>Book Consultation with Dr. Sunita</span>
                </button>

                <a
                  href={`tel:${clinicInfo.phoneRaw}`}
                  className="px-6 py-3 rounded-full bg-ivory text-chocolate font-medium text-sm hover:bg-stone-200/60 transition-colors border border-stone-300 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  <span>Call: {clinicInfo.phone}</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
