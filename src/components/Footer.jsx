import React from 'react';
import { MapPin, Phone, Mail, Clock, Calendar, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import { clinicInfo, treatmentsData, verifiedProfiles } from '../data/clinicData';

export default function Footer({ onBookClick }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-chocolate text-ivory pt-16 pb-12 border-t-2 border-gold/30 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10 text-left">
          
          {/* Column 1: Brand & About (5 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={clinicInfo.logo}
                alt="Aesthetic Dental Clinic Logo"
                className="h-12 w-auto object-contain bg-white/90 p-1 rounded-xl"
              />
              <div>
                <span className="block font-playfair font-bold text-xl text-pure">
                  Aesthetic Dental
                </span>
                <span className="block font-cormorant italic text-xs tracking-widest text-gold uppercase">
                  Clinic &amp; Implant Centre
                </span>
              </div>
            </div>

            <p className="font-inter text-xs sm:text-sm text-ivory/75 leading-relaxed">
              Aesthetic Dental Clinic in Kalamboli, Navi Mumbai, led by Dr. Sunita Taware (15+ years experience). Providing single-sitting RCT, implants, veneers, braces &amp; clear aligners, teeth whitening, wisdom tooth removal, and comprehensive pediatric dentistry.
            </p>

            {/* Verified Directory Listings — logo only */}
            <div className="pt-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                Verified Directory Listings:
              </span>
              <div className="flex flex-wrap gap-2">
                {verifiedProfiles.map((p, idx) => (
                  <a
                    key={idx}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={p.name}
                    className="block p-1.5 rounded-lg bg-white/90 hover:bg-white border border-white/20 hover:border-gold/40 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="h-6 w-auto object-contain max-w-[64px]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-playfair text-lg font-bold text-pure tracking-wide border-b border-gold/30 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-inter text-ivory/80">
              <li>
                <a href="#home" className="hover:text-gold transition-colors block py-0.5">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold transition-colors block py-0.5">
                  About Clinic
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-gold transition-colors block py-0.5">
                  All Treatments
                </a>
              </li>
              <li>
                <a href="#doctor" className="hover:text-gold transition-colors block py-0.5">
                  Dr. Sunita Taware
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold transition-colors block py-0.5">
                  Smile Gallery
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-gold transition-colors block py-0.5">
                  Clinic Facilities
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-gold transition-colors block py-0.5">
                  Patient Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-gold transition-colors block py-0.5">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Treatments (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-playfair text-lg font-bold text-pure tracking-wide border-b border-gold/30 pb-2">
              Our Treatments
            </h4>
            <ul className="grid grid-cols-1 gap-1.5 text-xs sm:text-sm font-inter text-ivory/80">
              {treatmentsData.slice(0, 8).map((t) => (
                <li key={t.id}>
                  <a href="#treatments" className="hover:text-gold transition-colors block py-0.5">
                    • {t.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-playfair text-lg font-bold text-pure tracking-wide border-b border-gold/30 pb-2">
              Clinic Contact
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm font-inter text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  Shop no 31, 1st Floor, Amarante CHS, Sector 9E, near D Mart Road, Kalamboli, Panvel, Maharashtra 410218
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href={`tel:${clinicInfo.phoneRaw}`} className="text-gold font-semibold hover:underline">
                  {clinicInfo.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href={`mailto:${clinicInfo.email}`} className="hover:underline break-all">
                  {clinicInfo.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5 pt-2 border-t border-white/10">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-pure">Consultation Hours:</strong>
                  <span>Mon To Sunday: 10:00 AM – 9:30 PM</span>
                  <span className="block text-[11px] text-gold font-medium mt-0.5">
                    Open All 7 Days
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-8 relative flex flex-col items-center justify-center text-center gap-3 text-xs font-inter text-ivory/70">
          <p className="text-ivory/80">© 2026 Aesthetic Dental Clinic · All rights reserved.</p>

          {/* MasterMind Web Developers with Logo */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-[11px] text-ivory/60">Crafted by</span>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-gold/30 hover:border-gold/60 transition-all shadow-sm">
              <img
                src="/images/mastermind-logo.svg"
                alt="MasterMind Web Developers Logo"
                className="w-4 h-4 object-contain"
              />
              <span className="font-semibold text-gold tracking-wide text-xs">
                MasterMind Web Developers
              </span>
            </div>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="sm:absolute sm:right-0 sm:bottom-0 p-2 rounded-full bg-white/10 hover:bg-gold hover:text-chocolate text-pure transition-colors flex items-center gap-1 mt-2 sm:mt-0"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium">Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
