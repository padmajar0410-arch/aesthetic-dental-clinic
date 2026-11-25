import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Treatments from './components/Treatments';
import WhyChooseUs from './components/WhyChooseUs';
import Doctors from './components/Doctors';
import Gallery from './components/Gallery';
import ImageLightbox from './components/ImageLightbox';
import Testimonials from './components/Testimonials';
import ClinicFacilities from './components/ClinicFacilities';
import FAQ from './components/FAQ';
import AppointmentBooking from './components/AppointmentBooking';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { galleryImages } from './data/clinicData';

export default function App() {
  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Preselected treatment for appointment form
  const [bookingTreatment, setBookingTreatment] = useState('');

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
  };

  const handleNextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const scrollToBooking = (treatmentTitle = '') => {
    if (treatmentTitle) {
      setBookingTreatment(treatmentTitle);
    }
    const elem = document.getElementById('contact');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTreatments = () => {
    const elem = document.getElementById('treatments');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-dark-text font-poppins relative selection:bg-gold-light selection:text-chocolate">
      {/* Navigation Header */}
      <Header onBookClick={() => scrollToBooking()} />

      {/* Main Page Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onBookClick={() => scrollToBooking()}
          onExploreClick={scrollToTreatments}
        />

        {/* About Section */}
        <About onExploreClick={scrollToTreatments} />

        {/* Treatments Section */}
        <Treatments onSelectTreatmentForBooking={(title) => scrollToBooking(title)} />

        {/* Why Choose Us */}
        <WhyChooseUs onBookClick={() => scrollToBooking()} />

        {/* Doctors & Team */}
        <Doctors onBookClick={() => scrollToBooking()} />

        {/* Smile Gallery with 3D Coverflow and High-Res Lightbox */}
        <Gallery onImageClick={handleOpenLightbox} />

        {/* Facilities & Advanced Diagnostic Technology */}
        <ClinicFacilities />

        {/* Patient Testimonials */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FAQ />

        {/* Interactive Appointment Booking Form & Contact */}
        <AppointmentBooking preselectedTreatment={bookingTreatment} />
      </main>

      {/* Premium Dark Chocolate Footer */}
      <Footer onBookClick={() => scrollToBooking()} />

      {/* Floating Action Buttons */}
      <FloatingActions onBookClick={() => scrollToBooking()} />

      {/* Full-Screen High-Resolution Image Lightbox */}
      <ImageLightbox
        images={galleryImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={handleCloseLightbox}
        onNext={handleNextLightbox}
        onPrev={handlePrevLightbox}
      />
    </div>
  );
}
