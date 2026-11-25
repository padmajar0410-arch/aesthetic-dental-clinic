import React from 'react';
import { X, CheckCircle, Calendar, Phone, Sparkles } from 'lucide-react';
import { clinicInfo } from '../data/clinicData';

export default function TreatmentModal({ treatment, onClose, onBookAppointment }) {
  if (!treatment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-chocolate/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-pure rounded-3xl shadow-2xl border border-gold/30 overflow-hidden z-10 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-ivory px-6 py-5 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-pure p-2 shadow-sm border border-gold/30 flex items-center justify-center">
              <img
                src={treatment.icon}
                alt={treatment.title}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-gold">
                Dental Care Procedure
              </span>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-chocolate">
                {treatment.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-200/60 text-dark-muted hover:text-chocolate transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-left">
          {/* Main Description */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold mb-2">
              Procedure Overview
            </h4>
            <p className="font-inter text-base text-dark-muted leading-relaxed">
              {treatment.fullDesc}
            </p>
          </div>

          {/* Key Advantages */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold mb-3">
              Key Patient Benefits
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {treatment.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-ivory border border-stone-200/70">
                  <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-sm font-medium text-chocolate">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology & Expertise note */}
          <div className="p-4 rounded-2xl bg-ivory-warm border border-gold/30">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div className="text-xs text-dark-muted leading-relaxed">
                <strong className="text-chocolate font-semibold block text-sm mb-0.5">
                  Performed by Dr. Sunita Taware (15+ Years Experience)
                </strong>
                Every procedure at Aesthetic Dental Clinic is planned using precision diagnostics, digital imaging, and strictly hospital-grade sterilization protocols to guarantee patient safety and zero pain.
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-ivory px-6 py-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <a
            href={`tel:${clinicInfo.phoneRaw}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-chocolate hover:text-gold transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-gold" />
            <span>Consult Dr. Sunita: {clinicInfo.phone}</span>
          </a>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-dark-muted hover:text-chocolate transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookAppointment(treatment.title);
              }}
              className="px-5 py-2.5 rounded-full bg-chocolate text-pure font-medium text-sm hover:bg-coffee transition-colors shadow-luxury border border-gold/40 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-gold" />
              <span>Book for {treatment.title}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
