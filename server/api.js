import { Router } from 'express';
import { sendAppointmentEmail } from './mailer.js';

const router = Router();

export async function handleContactSubmission(data) {
  const { fullName, phone, email, treatment, date, timeSlot, message } = data;

  // Validation
  if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
    throw { status: 400, message: 'Full name is required.' };
  }

  if (!phone || typeof phone !== 'string' || !phone.trim()) {
    throw { status: 400, message: 'Phone number is required.' };
  }

  if (!/^[0-9+ -]{8,15}$/.test(phone.trim())) {
    throw { status: 400, message: 'Please enter a valid mobile number.' };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw { status: 400, message: 'Please provide a valid email address.' };
  }

  if (!treatment || typeof treatment !== 'string' || !treatment.trim()) {
    throw { status: 400, message: 'Treatment selection is required.' };
  }

  if (!date || typeof date !== 'string' || !date.trim()) {
    throw { status: 400, message: 'Preferred appointment date is required.' };
  }

  const bookingRef = `ADC-${Math.floor(100000 + Math.random() * 900000)}`;

  const emailResult = await sendAppointmentEmail({
    fullName: fullName.trim(),
    phone: phone.trim(),
    email: email ? email.trim() : '',
    treatment: treatment.trim(),
    date: date.trim(),
    timeSlot: timeSlot ? timeSlot.trim() : 'Morning (10:00 AM - 1:00 PM)',
    message: message ? message.trim() : '',
    bookingRef
  });

  return {
    success: true,
    message: 'Your appointment request has been successfully submitted and emailed to our reception.',
    bookingRef,
    clinicEmailSent: emailResult.clinicEmailSent,
    patientEmailSent: emailResult.patientEmailSent,
    previewUrl: emailResult.previewUrl
  };
}

// Route handlers for /api/contact and /api/send-appointment
router.post('/contact', async (req, res) => {
  try {
    const result = await handleContactSubmission(req.body);
    res.status(200).json(result);
  } catch (err) {
    console.error('Contact endpoint error:', err);
    res.status(err.status || 500).json({
      success: false,
      message: err.message || 'An error occurred while processing your appointment request.'
    });
  }
});

router.post('/send-appointment', async (req, res) => {
  try {
    const result = await handleContactSubmission(req.body);
    res.status(200).json(result);
  } catch (err) {
    console.error('Send-appointment endpoint error:', err);
    res.status(err.status || 500).json({
      success: false,
      message: err.message || 'An error occurred while processing your appointment request.'
    });
  }
});

export default router;
