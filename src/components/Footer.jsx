import React from 'react';
import { MapPin, Phone, Mail, Clock, Calendar, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import { clinicInfo, treatmentsData, socialLinks } from '../data/clinicData';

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

            {/* Social Media Links & Logos */}
            <div className="pt-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                Social
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.name}
                    aria-label={item.name}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-gold text-ivory hover:text-chocolate border border-white/15 hover:border-gold shadow-sm hover:shadow-lg hover:scale-110 transition-all duration-300"
                  >
                    {item.name === 'Instagram' && (
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    )}
                    {item.name === 'YouTube' && (
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    )}
                    {item.name === 'Threads' && (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12.186 24C5.464 24 0 18.57 0 11.884 0 5.197 5.464 0 12.186 0c6.643 0 11.97 5.234 11.97 11.884 0 .564-.041 1.127-.123 1.684a1.056 1.056 0 0 1-1.18.895 1.055 1.055 0 0 1-.895-1.18c.074-.467.11-.938.11-1.399 0-5.498-4.42-9.969-9.882-9.969-5.463 0-9.882 4.471-9.882 9.969 0 5.498 4.419 9.97 9.882 9.97 3.01 0 5.76-1.344 7.625-3.551a1.055 1.055 0 0 1 1.488-.139 1.056 1.056 0 0 1 .139 1.488C18.966 22.378 15.748 24 12.186 24zm6.074-10.222a7.19 7.19 0 0 0-.256-1.78c-.76-2.614-3.155-4.412-5.918-4.412-3.484 0-6.318 2.817-6.318 6.282 0 3.466 2.834 6.283 6.318 6.283 2.147 0 4.128-1.077 5.3-2.88a1.055 1.055 0 0 0-.285-1.468 1.055 1.055 0 0 0-1.468.285 4.316 4.316 0 0 1-3.547 1.951c-2.32 0-4.207-1.874-4.207-4.171 0-2.298 1.887-4.171 4.207-4.171 1.797 0 3.371 1.157 3.916 2.879.132.417.206.852.22 1.291-1.082.203-2.316.54-3.328 1.096-1.78.98-2.735 2.502-2.618 4.176.113 1.62 1.348 2.89 2.934 3.003 1.677.12 3.197-.837 3.868-2.435.485-.18.964-.383 1.428-.609.432 1.288 1.332 2.375 2.533 3.033a1.055 1.055 0 0 0 1.453-.391 1.055 1.055 0 0 0-.391-1.453c-1.002-.55-1.731-1.49-2.023-2.607.728-.52 1.383-1.155 1.93-1.892a1.055 1.055 0 0 0-.224-1.474 1.055 1.055 0 0 0-1.474.224c-.453.61-.994 1.135-1.597 1.564zm-3.666 3.176c-.461.986-1.433 1.574-2.449 1.503-.93-.066-1.636-.788-1.704-1.751-.067-.959.508-1.921 1.583-2.513.73-.402 1.673-.685 2.57-.862v3.623z"/>
                      </svg>
                    )}
                    {item.name === 'Pinterest' && (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
                      </svg>
                    )}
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
        <div className="pt-8 relative flex flex-col items-center justify-center text-center gap-2 text-xs font-inter text-ivory/70">
          <p className="text-ivory/80">© 2026 Aesthetic Dental Clinic · All rights reserved.</p>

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
