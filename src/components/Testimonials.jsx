import React from 'react';
import { Star, Quote, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';
import { testimonialsData, clinicInfo } from '../data/clinicData';

export default function Testimonials() {
  const displayedTestimonials = testimonialsData.slice(0, 4);

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-ivory relative overflow-hidden">
      {/* Decorative Gold ambient light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12 space-y-3">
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

        {/* Testimonials Layout: Google Reviews Card on the Left + 2x2 Testimonial Cards on the Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          
          {/* Left Side: Dedicated Google Reviews Card */}
          <div className="lg:col-span-4 flex">
            <div className="w-full h-full bg-pure rounded-3xl p-6 sm:p-7 border border-gold/40 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 text-center relative overflow-hidden flex flex-col justify-between">
              {/* Gold Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold/30 via-gold to-gold/30" />

              <div>
                {/* Verified Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory text-gold text-[11px] font-bold uppercase tracking-wider border border-gold/30 mb-4">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Patient Reviews</span>
                </div>

                {/* Google Reviews Logo & Ratings - Seamless, No Box Border */}
                <div className="mb-4 flex flex-col items-center justify-center">
                  <img
                    src="/images/google-reviews.png"
                    alt="Google Reviews"
                    className="w-full max-w-[190px] h-auto object-contain mx-auto"
                  />
                  
                  {/* Real Reviews Count */}
                  <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory/80 border border-stone-200/60 text-xs font-inter">
                    <span className="font-bold text-chocolate">5.0 Star Rating</span>
                    <span className="text-stone-300">•</span>
                    <span className="font-semibold text-dark-muted">206+ Google Reviews</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-dark-muted font-inter leading-relaxed mb-5">
                  Trusted by families across Kalamboli &amp; Navi Mumbai for gentle, honest, and high-quality dental care.
                </p>

                {/* Highlights List */}
                <div className="space-y-2.5 text-left pt-4 border-t border-stone-100 text-xs font-inter text-dark-text/90">
                  <div className="flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 fill-gold text-gold shrink-0" />
                    <span>Gentle, pain-free dental procedures</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 fill-gold text-gold shrink-0" />
                    <span>Ethical advice with zero unnecessary treatments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 fill-gold text-gold shrink-0" />
                    <span>Specialized pediatric &amp; family care</span>
                  </div>
                </div>
              </div>

              {/* Direct Link to Google Reviews */}
              <div className="mt-6 pt-5 border-t border-stone-100">
                <a
                  href={clinicInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-chocolate text-pure font-semibold text-xs tracking-wider uppercase hover:bg-coffee transition-all duration-300 shadow-md border border-gold/40 group"
                >
                  <span>Read All 206+ Reviews on Google</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gold group-hover:translate-x-0.5 transition-transform shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: First 4 Patient Testimonial Cards in a Clean 2x2 Grid */}
          <div className="lg:col-span-8 flex">
            <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-5 sm:gap-6 w-full">
              {displayedTestimonials.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-pure rounded-3xl p-6 border border-stone-200/80 hover:border-gold/50 shadow-card hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between h-full relative group"
                >
                  {/* Subtle Quote Symbol */}
                  <div className="absolute top-5 right-5 text-gold/20 group-hover:text-gold/40 transition-colors">
                    <Quote className="w-8 h-8" />
                  </div>

                  <div>
                    {/* 5 Golden Stars */}
                    <div className="flex items-center gap-1 mb-3 text-gold">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>

                    {/* Patient Quote */}
                    <p className="font-inter text-sm text-dark-text/90 italic leading-relaxed mb-5">
                      “{item.text}”
                    </p>
                  </div>

                  {/* Patient Profile */}
                  <div className="pt-3.5 border-t border-stone-100 flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-gold/30 shadow-sm shrink-0"
                    />
                    <div className="min-w-0">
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
          </div>

        </div>

      </div>
    </section>
  );
}
