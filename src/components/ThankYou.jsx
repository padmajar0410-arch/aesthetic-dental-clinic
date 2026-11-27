import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  FileText, 
  ArrowLeft, 
  MessageSquare, 
  Sparkles, 
  Copy, 
  Check, 
  ExternalLink,
  ShieldCheck,
  HeartHandshake
} from 'lucide-react';
import { clinicInfo } from '../data/clinicData';

export default function ThankYou({ bookingData, onBackHome, onBookAnother }) {
  const [copied, setCopied] = useState(false);

  // Fallback data if user navigated directly without submitting
  const data = bookingData || {
    fullName: 'Valued Patient',
    phone: clinicInfo.phone,
    email: '',
    treatment: 'General Dental Consultation',
    date: 'Upcoming Scheduled Date',
    timeSlot: 'Morning (10:00 AM - 1:00 PM)',
    message: '',
    bookingRef: `ADC-${Math.floor(100000 + Math.random() * 900000)}`
  };

  const handleCopyRef = () => {
    if (data.bookingRef) {
      navigator.clipboard.writeText(data.bookingRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-dark-text font-poppins selection:bg-gold-light selection:text-chocolate py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Decorative Lighting */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-chocolate/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-gold/20">
          <div className="flex items-center gap-3">
            <img
              src={clinicInfo.logo}
              alt="Aesthetic Dental Clinic Logo"
              className="h-12 w-auto object-contain bg-pure p-1.5 rounded-xl shadow-sm border border-gold/20"
            />
            <div>
              <span className="block font-playfair font-bold text-lg text-chocolate leading-tight">
                Aesthetic Dental Clinic
              </span>
              <span className="block font-cormorant italic text-xs tracking-widest text-gold uppercase">
                Kalamboli, Navi Mumbai
              </span>
            </div>
          </div>

          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-chocolate hover:text-gold transition-colors px-4 py-2 rounded-full border border-stone-200 hover:border-gold bg-pure/80 backdrop-blur-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Homepage</span>
          </button>
        </div>

        {/* Hero Confirmation Card */}
        <div className="bg-pure rounded-3xl p-6 sm:p-10 shadow-luxury border border-gold/40 relative overflow-hidden text-center space-y-6">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-gold via-chocolate to-gold" />
          
          {/* Animated Success Badge */}
          <div className="relative inline-flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-400 text-emerald-600 flex items-center justify-center shadow-md animate-bounce-slow">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="absolute -top-1 -right-1 bg-gold text-pure p-1 rounded-full shadow">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-2 max-w-2xl mx-auto">
            <span className="inline-block px-3.5 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-bold uppercase tracking-widest border border-gold/30">
              Appointment Request Received
            </span>
            <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate tracking-tight">
              Thank You, {data.fullName}!
            </h1>
            <p className="font-inter text-sm sm:text-base text-dark-muted leading-relaxed pt-1">
              Your appointment request has been successfully registered and emailed to our reception team. We will call you shortly to confirm your scheduled slot.
            </p>
          </div>

          {/* Reference ID Pill */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-ivory-warm border border-gold/40 text-xs sm:text-sm font-inter">
            <span className="text-dark-muted">Booking Reference:</span>
            <strong className="font-mono text-base font-bold text-chocolate tracking-wider">
              {data.bookingRef}
            </strong>
            <button
              onClick={handleCopyRef}
              title="Copy Reference"
              className="p-1 rounded-lg text-stone-500 hover:text-gold hover:bg-pure transition-colors ml-1"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Email notice badge if provided */}
          {data.email && (
            <div className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 inline-flex items-center gap-2 max-w-md mx-auto">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>A confirmation copy has been sent to <strong>{data.email}</strong>.</span>
            </div>
          )}

          {/* Appointment Details Grid */}
          <div className="pt-4 text-left">
            <h2 className="text-xs font-bold uppercase tracking-widest text-chocolate/80 pb-3 border-b border-stone-100 flex items-center gap-2">
              <FileText className="w-4 h-4 text-gold" />
              <span>Submitted Appointment Summary</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 font-inter">
              <div className="p-4 rounded-2xl bg-ivory/60 border border-stone-200/80 space-y-1">
                <span className="text-xs text-dark-muted flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-gold" />
                  <span>Patient Name</span>
                </span>
                <p className="font-semibold text-chocolate text-sm sm:text-base">
                  {data.fullName}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory/60 border border-stone-200/80 space-y-1">
                <span className="text-xs text-dark-muted flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>Contact Phone</span>
                </span>
                <p className="font-semibold text-chocolate text-sm sm:text-base">
                  {data.phone}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory/60 border border-stone-200/80 space-y-1">
                <span className="text-xs text-dark-muted flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>Treatment Selected</span>
                </span>
                <p className="font-semibold text-chocolate text-sm sm:text-base">
                  {data.treatment}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-ivory/60 border border-stone-200/80 space-y-1">
                <span className="text-xs text-dark-muted flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  <span>Preferred Date &amp; Time Slot</span>
                </span>
                <p className="font-semibold text-chocolate text-sm sm:text-base">
                  {data.date} · <span className="text-xs font-normal text-stone-600">{data.timeSlot}</span>
                </p>
              </div>
            </div>

            {/* Note/Symptoms if provided */}
            {data.message && (
              <div className="mt-4 p-4 rounded-2xl bg-ivory/60 border border-stone-200/80 space-y-1 text-left font-inter">
                <span className="text-xs text-dark-muted flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-gold" />
                  <span>Patient Concern / Note</span>
                </span>
                <p className="text-xs sm:text-sm text-dark-text italic bg-pure p-3 rounded-xl border border-stone-100">
                  "{data.message}"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 3 Steps: What Happens Next? */}
        <div className="bg-pure rounded-3xl p-6 sm:p-8 shadow-luxury border border-gold/30 space-y-6 text-left">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gold" />
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-chocolate">
              What Happens Next?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-inter">
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-ivory/80 border border-gold/20 relative space-y-2">
              <div className="w-8 h-8 rounded-full bg-chocolate text-gold font-bold text-sm flex items-center justify-center">
                1
              </div>
              <h3 className="font-bold text-chocolate text-sm pt-1">
                Reception Review
              </h3>
              <p className="text-xs text-dark-muted leading-relaxed">
                Our front desk reviews your preferred date and slot against Dr. Sunita Taware's clinical schedule.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-ivory/80 border border-gold/20 relative space-y-2">
              <div className="w-8 h-8 rounded-full bg-chocolate text-gold font-bold text-sm flex items-center justify-center">
                2
              </div>
              <h3 className="font-bold text-chocolate text-sm pt-1">
                Confirmation Call
              </h3>
              <p className="text-xs text-dark-muted leading-relaxed">
                We will call you at <strong>{data.phone}</strong> to confirm the exact time, provide preparation instructions, and answer questions.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-ivory/80 border border-gold/20 relative space-y-2">
              <div className="w-8 h-8 rounded-full bg-chocolate text-gold font-bold text-sm flex items-center justify-center">
                3
              </div>
              <h3 className="font-bold text-chocolate text-sm pt-1">
                Gentle Consultation
              </h3>
              <p className="text-xs text-dark-muted leading-relaxed">
                Visit our modern clinic in Kalamboli for gentle, compassionate care with 15+ years experienced dental specialists.
              </p>
            </div>
          </div>
        </div>

        {/* Urgent Questions & Quick Clinic Contact Card */}
        <div className="bg-chocolate text-ivory rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/30 text-left space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Immediate Assistance
              </span>
              <h2 className="font-playfair text-xl sm:text-2xl font-bold text-pure mt-1">
                Need Immediate Help or Urgent Pain Relief?
              </h2>
              <p className="text-xs sm:text-sm text-ivory/75 mt-1 font-inter">
                If you are experiencing severe toothache or dental trauma, call or message us directly:
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:${clinicInfo.phoneRaw}`}
                className="px-5 py-2.5 rounded-full bg-gold hover:bg-gold-light text-chocolate font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Clinic Directly</span>
              </a>

              <a
                href={clinicInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-pure font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-inter">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <strong className="block text-pure">Clinic Location:</strong>
                <span className="text-ivory/80 leading-relaxed block mt-0.5">
                  {clinicInfo.address}
                </span>
                <a
                  href={clinicInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold hover:underline mt-1 font-medium"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <strong className="block text-pure">Consultation Hours:</strong>
                <span className="text-ivory/80 leading-relaxed block mt-0.5">
                  {clinicInfo.hours}
                </span>
                <span className="inline-block px-2 py-0.5 rounded-full bg-gold/20 text-gold text-[10px] font-bold mt-1">
                  Open All 7 Days
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons: Book Another / Back Home */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 pb-8">
          <button
            onClick={onBackHome}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-chocolate text-pure font-medium text-xs uppercase tracking-wider hover:bg-coffee transition-all duration-300 shadow-luxury border border-gold/40 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          {onBookAnother && (
            <button
              onClick={onBookAnother}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-pure text-chocolate font-medium text-xs uppercase tracking-wider hover:bg-ivory border border-gold/40 transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-gold" />
              <span>Book Another Appointment</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
