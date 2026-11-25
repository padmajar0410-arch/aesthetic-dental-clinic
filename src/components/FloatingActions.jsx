import React, { useState, useEffect } from 'react';
import { Calendar, Phone, MessageSquare, ArrowUp } from 'lucide-react';
import { clinicInfo } from '../data/clinicData';

export default function FloatingActions({ onBookClick }) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3 rounded-full bg-pure text-chocolate shadow-luxury hover:bg-gold hover:text-pure transition-all duration-300 border border-stone-200 hover:scale-110"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating WhatsApp Quick Connect */}
      <a
        href={clinicInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-pure font-semibold text-xs shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
        aria-label="Chat with Aesthetic Dental Clinic on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 fill-pure" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      {/* Floating Sticky Book Appointment CTA */}
      <button
        onClick={onBookClick}
        className="pointer-events-auto flex items-center gap-2 px-5 py-3 rounded-full bg-chocolate text-pure font-bold text-xs uppercase tracking-wider shadow-2xl hover:bg-coffee hover:scale-105 transition-all duration-300 border-2 border-gold"
        aria-label="Book appointment"
      >
        <Calendar className="w-4 h-4 text-gold" />
        <span>Book Appointment</span>
      </button>

    </div>
  );
}
