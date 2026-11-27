import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, AlertCircle, Sparkles, Send, Check } from 'lucide-react';
import { clinicInfo, treatmentsData } from '../data/clinicData';

export default function AppointmentBooking({ preselectedTreatment, onSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    treatment: '',
    date: '',
    timeSlot: 'Morning (10:00 AM - 1:00 PM)',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [submitError, setSubmitError] = useState('');

  // Update treatment if passed from a card
  useEffect(() => {
    if (preselectedTreatment) {
      setFormData((prev) => ({ ...prev, treatment: preselectedTreatment }));
    }
  }, [preselectedTreatment]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!formData.phone.trim()) {
      errs.phone = 'Please enter your phone number';
    } else if (!/^[0-9+ -]{8,15}$/.test(formData.phone.trim())) {
      errs.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.treatment) errs.treatment = 'Please select a treatment of interest';
    if (!formData.date) errs.date = 'Please select your preferred date';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to submit appointment request.');
      }

      const generatedRef = result.bookingRef || `ADC-${Math.floor(100000 + Math.random() * 900000)}`;
      const confirmedData = {
        ...formData,
        bookingRef: generatedRef
      };

      setBookingRef(generatedRef);
      setIsSuccess(true);
      setIsSubmitting(false);

      if (onSuccess) {
        onSuccess(confirmedData);
      }
    } catch (err) {
      console.error('Error submitting appointment form:', err);
      setIsSubmitting(false);
      setSubmitError(
        err.message || 'Unable to connect to the server right now. Please call us directly at +91 74985 57098 to book immediately.'
      );
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setSubmitError('');
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      treatment: '',
      date: '',
      timeSlot: 'Morning (10:00 AM - 1:00 PM)',
      message: ''
    });
    setErrors({});
  };

  // Get tomorrow's date formatted as YYYY-MM-DD for min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-ivory-warm relative overflow-hidden">
      {/* Decorative Gold Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pure text-gold text-xs font-semibold uppercase tracking-widest border border-gold/30">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Schedule Your Visit</span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-chocolate">
            Visit Aesthetic Dental Clinic Today
          </h2>

          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />

          <p className="font-inter text-base text-dark-muted max-w-2xl mx-auto pt-2">
            Specialized pediatric and family dentistry in Kalamboli, Navi Mumbai. Book your appointment online or call us directly.
          </p>
        </div>

        {/* 2 Columns: Clinic Contact Info & Appointment Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Clinic Details Card */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-chocolate text-ivory rounded-3xl p-8 sm:p-10 shadow-2xl border border-gold/30 space-y-6">
              
              <div>
                <span className="text-xs uppercase font-semibold tracking-widest text-gold">
                  Direct Inquiries
                </span>
                <h3 className="font-playfair text-2xl font-bold text-pure mt-1">
                  Connect With Our Clinic
                </h3>
                <p className="text-xs sm:text-sm text-ivory/80 mt-1 font-inter">
                  Led by Dr. Sunita Taware (15+ Years Clinical Practice)
                </p>
              </div>

              {/* Clinic Address */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0 text-gold mt-1">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-pure">Clinic Location</h4>
                  <p className="text-xs text-ivory/80 leading-relaxed mt-1 font-inter">
                    {clinicInfo.address}
                  </p>
                  <a
                    href={clinicInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-medium text-gold hover:underline mt-2"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0 text-gold mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-pure">Phone &amp; Direct Call</h4>
                  <a
                    href={`tel:${clinicInfo.phoneRaw}`}
                    className="text-sm font-semibold text-gold block hover:underline mt-0.5"
                  >
                    {clinicInfo.phone}
                  </a>
                  <p className="text-xs text-ivory/70 mt-0.5">
                    Click to call for immediate assistance or emergency care
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0 text-gold mt-1">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-pure">Email Address</h4>
                  <a
                    href={`mailto:${clinicInfo.email}`}
                    className="text-xs text-gold hover:underline mt-0.5 block break-all font-inter"
                  >
                    {clinicInfo.email}
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0 text-gold mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-pure">Consultation Hours</h4>
                  <p className="text-xs text-ivory/80 leading-relaxed mt-0.5 font-inter">
                    {clinicInfo.hours}
                  </p>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold/20 text-gold text-[10px] font-bold mt-1">
                    Open All 7 Days
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Appointment Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-pure rounded-3xl p-8 sm:p-10 shadow-luxury border border-gold/30 relative text-left">
              
              {/* Form Header */}
              <div className="mb-6">
                <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-chocolate">
                  Send an Appointment Request
                </h3>
                <p className="text-xs sm:text-sm text-dark-muted font-inter mt-1">
                  Please fill in your details below and our clinic reception will confirm your time slot promptly.
                </p>
              </div>

              {/* Success Confirmation Screen */}
              {isSuccess ? (
                <div className="p-8 rounded-2xl bg-ivory border border-gold/40 text-center space-y-5 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>

                  <div>
                    <span className="text-xs uppercase font-bold tracking-widest text-gold">
                      Appointment Request Received
                    </span>
                    <h4 className="font-playfair text-2xl font-bold text-chocolate mt-1">
                      Thank You, {formData.fullName}!
                    </h4>
                    <p className="text-sm text-dark-muted font-inter max-w-md mx-auto mt-2 leading-relaxed">
                      Your appointment request for <strong>{formData.treatment}</strong> on <strong>{formData.date}</strong> has been logged. Our receptionist will call you at <strong>{formData.phone}</strong> to confirm your slot.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-pure border border-stone-200 inline-block text-left text-xs space-y-1">
                    <div>
                      <span className="text-dark-muted">Booking Reference: </span>
                      <strong className="text-chocolate font-mono">{bookingRef}</strong>
                    </div>
                    <div>
                      <span className="text-dark-muted">Clinic: </span>
                      <strong className="text-chocolate">Aesthetic Dental Clinic, Kalamboli</strong>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-full bg-chocolate text-pure font-medium text-xs uppercase tracking-wider hover:bg-coffee transition-colors"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                /* The Interactive Form */
                <form onSubmit={handleSubmit} className="space-y-4 font-inter text-sm" noValidate>
                  
                  {/* Full Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Ramesh Sharma"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-ivory text-dark-text placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all ${
                            errors.fullName ? 'border-red-400 ring-1 ring-red-300' : 'border-stone-200'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1.5">
                        Mobile Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-ivory text-dark-text placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all ${
                            errors.phone ? 'border-red-400 ring-1 ring-red-300' : 'border-stone-200'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email & Treatment Interest */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1.5">
                        Email Address (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-ivory text-dark-text placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all ${
                            errors.email ? 'border-red-400 ring-1 ring-red-300' : 'border-stone-200'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1.5">
                        Treatment of Interest *
                      </label>
                      <select
                        name="treatment"
                        value={formData.treatment}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-ivory text-dark-text focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all ${
                          errors.treatment ? 'border-red-400 ring-1 ring-red-300' : 'border-stone-200'
                        }`}
                      >
                        <option value="">-- Select Your Treatment --</option>
                        {treatmentsData.map((t) => (
                          <option key={t.id} value={t.title}>
                            {t.title}
                          </option>
                        ))}
                        <option value="General Consultation & Checkup">General Consultation &amp; Checkup</option>
                        <option value="Other / Urgent Pain Relief">Other / Urgent Pain Relief</option>
                      </select>
                      {errors.treatment && (
                        <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.treatment}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Date & Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1.5">
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          name="date"
                          min={minDate}
                          value={formData.date}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-ivory text-dark-text focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all ${
                            errors.date ? 'border-red-400 ring-1 ring-red-300' : 'border-stone-200'
                          }`}
                        />
                      </div>
                      {errors.date && (
                        <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1.5">
                        Preferred Time Slot
                      </label>
                      <select
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-ivory text-dark-text focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                      >
                        <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                        <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
                        <option value="Evening (5:00 PM - 9:30 PM)">Evening (5:00 PM - 9:30 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Additional Message / Symptoms */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1.5">
                      Share Your Message / Symptoms (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your dental concern, toothache, or treatment goals..."
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-ivory text-dark-text placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all resize-none"
                    />
                  </div>

                  {/* Error Notification Alert */}
                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                      <div className="leading-relaxed">
                        <strong>Submission Issue:</strong> {submitError}
                      </div>
                    </div>
                  )}

                  {/* Submit Button & Direct Call Notice */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-chocolate text-pure font-medium tracking-wide hover:bg-coffee transition-all duration-300 shadow-luxury hover:shadow-luxury-hover border border-gold/40 flex items-center justify-center gap-2 group disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                          <span>Confirming with Reception...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Appointment Request</span>
                          <Send className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                    <span className="text-xs text-dark-muted font-inter">
                      Or call directly:{' '}
                      <a href={`tel:${clinicInfo.phoneRaw}`} className="font-bold text-chocolate hover:text-gold underline">
                        {clinicInfo.phone}
                      </a>
                    </span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
