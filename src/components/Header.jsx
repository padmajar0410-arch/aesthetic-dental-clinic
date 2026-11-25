import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Menu, X, Calendar, ChevronRight } from 'lucide-react';
import { clinicInfo } from '../data/clinicData';

export default function Header({ onBookClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'Specialist', href: '#doctor' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className="bg-chocolate text-ivory text-xs py-2 px-4 border-b border-gold/20 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-wide font-inter">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-ivory/90 hover:text-gold transition-colors">
              <MapPin className="w-3.5 h-3.5 text-gold mr-1.5" />
              Kalamboli, Navi Mumbai (Near D-Mart Road)
            </span>
            <span className="flex items-center text-ivory/90">
              <Clock className="w-3.5 h-3.5 text-gold mr-1.5" />
              Mon - Sun: 10:00 AM - 9:30 PM (All 7 Days)
            </span>
          </div>
          <div className="flex items-center space-x-5">
            <a 
              href={`tel:${clinicInfo.phoneRaw}`} 
              className="flex items-center text-gold font-medium hover:text-gold-light transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
              {clinicInfo.phone}
            </a>
            <span className="text-gold/40">|</span>
            <span className="text-gold text-[11px] font-semibold tracking-wider uppercase">
              15+ Years Clinical Excellence
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-pure/95 backdrop-blur-md shadow-md py-3.5 border-b border-gold/20'
            : 'bg-pure/90 backdrop-blur-sm py-5 border-b border-stone-200/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Original Clinic Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <img
                src={clinicInfo.logo}
                alt="Aesthetic Dental Clinic Logo"
                className="h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="hidden sm:block">
                <span className="block font-playfair font-bold text-lg sm:text-xl tracking-tight text-chocolate leading-none">
                  Aesthetic Dental
                </span>
                <span className="block font-cormorant italic text-xs tracking-widest text-gold uppercase mt-0.5">
                  Clinic &amp; Implant Centre
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-inter text-sm font-medium text-dark-text/80 hover:text-gold transition-colors duration-200 relative group py-1"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Header Right Actions */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href={`tel:${clinicInfo.phoneRaw}`}
                className="hidden xl:flex items-center gap-2 text-xs font-semibold text-chocolate hover:text-gold transition-colors py-2 px-3 rounded-full border border-stone-200"
              >
                <Phone className="w-3.5 h-3.5 text-gold" />
                <span>Call Clinic</span>
              </a>
              <button
                onClick={onBookClick}
                className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium tracking-wide text-pure bg-chocolate hover:bg-coffee rounded-full shadow-luxury hover:shadow-luxury-hover transition-all duration-300 border border-gold/40 group overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gold group-hover:rotate-12 transition-transform" />
                  <span>Book Appointment</span>
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-chocolate hover:text-gold hover:bg-ivory transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-pure border-b border-gold/20 shadow-2xl px-6 py-6 animate-fadeIn">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-dark-text font-medium text-base py-2.5 border-b border-stone-100 hover:text-gold transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-gold/60" />
                </a>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-chocolate text-pure font-medium rounded-xl shadow-luxury hover:bg-coffee transition-colors"
                >
                  <Calendar className="w-4 h-4 text-gold" />
                  <span>Book Appointment</span>
                </button>
                <a
                  href={`tel:${clinicInfo.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-gold/40 text-chocolate font-medium rounded-xl hover:bg-ivory transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  <span>Call: {clinicInfo.phone}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
