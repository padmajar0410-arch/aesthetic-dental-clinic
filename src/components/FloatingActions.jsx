import React, { useState, useEffect } from 'react';
import { Calendar, Phone, ArrowUp } from 'lucide-react';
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
    <>
      {/* Bottom-Left: Fixed Floating Calling Button (56 x 56 px) */}
      <a
        href={`tel:${clinicInfo.phoneRaw}`}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-[56px] h-[56px] rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
        aria-label={`Call Aesthetic Dental Clinic at ${clinicInfo.phone}`}
        title={`Call ${clinicInfo.phone}`}
      >
        <Phone className="w-6 h-6 text-white" />
      </a>

      {/* Bottom-Right: Scroll to top, Book Appointment CTA, and Fixed Floating WhatsApp Button (56 x 56 px) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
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

        {/* Floating Sticky Book Appointment CTA */}
        <button
          onClick={onBookClick}
          className="pointer-events-auto flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-chocolate text-pure font-bold text-xs uppercase tracking-wider shadow-2xl hover:bg-coffee hover:scale-105 transition-all duration-300 border-2 border-gold"
          aria-label="Book appointment"
        >
          <Calendar className="w-4 h-4 text-gold" />
          <span>Book Appointment</span>
        </button>

        {/* Bottom-Right Corner: Fixed Floating WhatsApp Button (56 x 56 px) */}
        <a
          href={clinicInfo.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto w-[56px] h-[56px] rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Chat with Aesthetic Dental Clinic on WhatsApp"
          title="Chat on WhatsApp"
        >
          <svg
            className="w-7 h-7 fill-current text-white"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.125 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-1.984 1.422-.5.078-1.156.109-1.859-.109-.438-.141-1-.328-1.719-.641-3-1.297-4.953-4.328-5.109-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
          </svg>
        </a>
      </div>
    </>
  );
}
