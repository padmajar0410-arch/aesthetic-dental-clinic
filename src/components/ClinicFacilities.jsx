import React, { useState } from 'react';
import { Cpu, ShieldCheck, Sparkles, Eye, CheckCircle2 } from 'lucide-react';
import { clinicFacilities, clinicEnvironmentPhotos } from '../data/clinicData';

export default function ClinicFacilities() {
  const [activeTab, setActiveTab] = useState('tech'); // 'tech' or 'spaces'

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-pure relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory text-gold text-xs font-semibold uppercase tracking-widest border border-gold/30">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Next-Generation Technology</span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate">
            Advanced Dental Technology &amp; Facilities
          </h2>

          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />

          <p className="font-inter text-base text-dark-muted max-w-2xl mx-auto pt-2">
            Every clinical operatory is equipped with precision diagnostic and treatment equipment designed to maximize patient comfort and eliminate anxiety.
          </p>

          {/* Toggle Tabs */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-ivory border border-stone-200 mt-6">
            <button
              onClick={() => setActiveTab('tech')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'tech'
                  ? 'bg-chocolate text-pure shadow-sm'
                  : 'text-dark-muted hover:text-chocolate'
              }`}
            >
              Diagnostic Equipment
            </button>
            <button
              onClick={() => setActiveTab('spaces')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'spaces'
                  ? 'bg-chocolate text-pure shadow-sm'
                  : 'text-dark-muted hover:text-chocolate'
              }`}
            >
              Clinic Atmosphere
            </button>
          </div>
        </div>

        {/* Tab 1: Cutting Edge Clinical Equipment */}
        {activeTab === 'tech' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn">
            {clinicFacilities.map((item, idx) => (
              <div
                key={idx}
                className="group bg-ivory/70 rounded-3xl p-6 border border-stone-200 hover:border-gold/50 shadow-sm hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative rounded-2xl overflow-hidden bg-pure aspect-video mb-5 border border-stone-100 shadow-sm">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-pure/90 backdrop-blur-sm text-[10px] font-bold text-chocolate border border-gold/30">
                      {item.tag}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-playfair text-xl font-bold text-chocolate mb-2 group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="font-inter text-xs sm:text-sm text-dark-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-200/60 flex items-center gap-2 text-xs text-gold font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Clinical Grade Certified</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Clinic Atmosphere & Spaces */}
        {activeTab === 'spaces' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {clinicEnvironmentPhotos.map((photo, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl overflow-hidden shadow-card border border-stone-200 aspect-[4/3] bg-pure"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/85 via-chocolate/20 to-transparent flex items-end p-6">
                  <div className="text-left text-pure">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gold block mb-1">
                      Kalamboli Facility
                    </span>
                    <h4 className="font-playfair text-lg font-bold">
                      {photo.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
