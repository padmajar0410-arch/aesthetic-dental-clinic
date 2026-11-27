import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Creates and configures the Nodemailer transporter.
 * Supports SMTP (Gmail, Outlook, Custom SMTP) via environment variables.
 * In development, if no SMTP credentials are provided, it falls back to
 * a simulated transporter (or Ethereal) so development works seamlessly.
 */
export async function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER || process.env.EMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  if (user && pass) {
    // If SMTP_HOST is not set but user is a Gmail address, default to gmail service
    if (!host && (user.includes('@gmail.com') || process.env.EMAIL_SERVICE === 'gmail')) {
      return nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass }
      });
    }

    return nodemailer.createTransport({
      host: host || 'smtp.gmail.com',
      port,
      secure,
      auth: { user, pass }
    });
  }

  // Fallback: If no credentials provided, log clear instructions and create an Ethereal test account or simulated logger
  console.log('\n[Nodemailer Notice] No SMTP credentials detected in .env.');
  console.log('[Nodemailer Notice] Set SMTP_USER and SMTP_PASS in .env for real email delivery.');
  
  try {
    const testAccount = await nodemailer.createTestAccount();
    console.log(`[Nodemailer Notice] Generated Ethereal test account: ${testAccount.user}`);
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
  } catch (err) {
    console.warn('[Nodemailer Notice] Could not create Ethereal account, using console stream fallback:', err.message);
    return nodemailer.createTransport({
      streamTransport: true,
      newline: 'windows'
    });
  }
}

/**
 * Formats and sends appointment request emails:
 * 1. Notification to the clinic reception
 * 2. Confirmation copy to the patient (if email was provided)
 */
export async function sendAppointmentEmail(appointmentData) {
  const {
    fullName,
    phone,
    email,
    treatment,
    date,
    timeSlot,
    message,
    bookingRef = `ADC-${Math.floor(100000 + Math.random() * 900000)}`
  } = appointmentData;

  const transporter = await getTransporter();

  const clinicReceiver = process.env.CONTACT_RECEIVER_EMAIL || 'aestheticdentalclinic2016@gmail.com';
  const senderUser = process.env.SMTP_USER || process.env.EMAIL_USER || 'noreply@aestheticdentalclinics.com';
  const clinicPhone = '+91 74985 57098';
  const clinicAddress = 'Shop no 31, 1st Floor, Amarante CHS, Sector 9E, near D Mart Road, Kalamboli, Panvel, Navi Mumbai 410218';
  const submissionTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'short' });

  // 1. Email to Clinic Staff / Reception
  const clinicMailOptions = {
    from: `"Aesthetic Dental Clinic Website" <${senderUser}>`,
    to: clinicReceiver,
    replyTo: email || undefined,
    subject: `🦷 New Appointment Request: ${fullName} - ${treatment} [${bookingRef}]`,
    text: `
NEW APPOINTMENT INQUIRY RECEIVED
=================================
Booking Reference: ${bookingRef}
Date Submitted: ${submissionTime}

PATIENT DETAILS:
----------------
• Full Name: ${fullName}
• Phone Number: ${phone}
• Email: ${email || 'Not provided'}

APPOINTMENT PREFERENCES:
------------------------
• Selected Treatment: ${treatment}
• Preferred Date: ${date}
• Preferred Time Slot: ${timeSlot || 'Morning (10:00 AM - 1:00 PM)'}

ADDITIONAL PATIENT MESSAGE / SYMPTOMS:
-------------------------------------
${message ? message : 'None provided'}

ACTION REQUIRED:
Please contact the patient at ${phone} to confirm the appointment slot.
    `.trim(),
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #FAF8F5; margin: 0; padding: 24px; color: #2B1810; }
    .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #D4AF37; overflow: hidden; box-shadow: 0 4px 20px rgba(43,24,16,0.08); }
    .header { background: #2B1810; color: #FAF8F5; padding: 28px 24px; text-align: center; border-bottom: 3px solid #D4AF37; }
    .header h1 { margin: 0; font-size: 22px; font-weight: 700; color: #FAF8F5; letter-spacing: 0.5px; }
    .header p { margin: 6px 0 0 0; color: #D4AF37; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; }
    .badge { display: inline-block; background: #D4AF37; color: #2B1810; font-weight: 700; padding: 4px 12px; border-radius: 20px; font-size: 12px; margin-top: 10px; }
    .content { padding: 28px 24px; }
    .section-title { font-size: 14px; text-transform: uppercase; font-weight: 700; color: #8C6D23; border-bottom: 1px solid #EFE8DC; padding-bottom: 6px; margin: 20px 0 12px 0; letter-spacing: 1px; }
    .detail-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
    .detail-table td { padding: 10px 12px; font-size: 14px; border-bottom: 1px solid #F5EFEB; }
    .detail-table td.label { width: 38%; font-weight: 600; color: #5C4A42; background: #FAF8F5; }
    .detail-table td.value { color: #2B1810; font-weight: 500; }
    .message-box { background: #FAF8F5; border-left: 4px solid #D4AF37; padding: 14px 16px; border-radius: 0 8px 8px 0; font-style: italic; color: #4A3B32; font-size: 14px; line-height: 1.5; }
    .action-card { background: #FFF9E6; border: 1px solid #F3DA90; border-radius: 12px; padding: 16px; margin-top: 24px; text-align: center; }
    .action-card p { margin: 0 0 10px 0; font-size: 13px; color: #684E00; font-weight: 600; }
    .call-btn { display: inline-block; background: #2B1810; color: #FAF8F5 !important; text-decoration: none; padding: 10px 20px; border-radius: 25px; font-weight: 600; font-size: 14px; border: 1px solid #D4AF37; }
    .footer { background: #FAF8F5; padding: 16px 24px; text-align: center; font-size: 12px; color: #8A7B73; border-top: 1px solid #EFE8DC; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Aesthetic Dental Clinic</h1>
      <p>Online Appointment Notification</p>
      <div class="badge">Reference ID: ${bookingRef}</div>
    </div>
    <div class="content">
      <div class="section-title">Patient Contact Details</div>
      <table class="detail-table">
        <tr>
          <td class="label">Patient Name</td>
          <td class="value"><strong>${fullName}</strong></td>
        </tr>
        <tr>
          <td class="label">Mobile Phone</td>
          <td class="value"><a href="tel:${phone}" style="color: #8C6D23; font-weight: 700; text-decoration: none;">${phone}</a></td>
        </tr>
        <tr>
          <td class="label">Email Address</td>
          <td class="value">${email ? `<a href="mailto:${email}" style="color: #2B1810;">${email}</a>` : '<em>Not provided</em>'}</td>
        </tr>
        <tr>
          <td class="label">Submission Date</td>
          <td class="value">${submissionTime}</td>
        </tr>
      </table>

      <div class="section-title">Appointment Request Details</div>
      <table class="detail-table">
        <tr>
          <td class="label">Treatment Requested</td>
          <td class="value"><strong>${treatment}</strong></td>
        </tr>
        <tr>
          <td class="label">Preferred Date</td>
          <td class="value"><strong>${date}</strong></td>
        </tr>
        <tr>
          <td class="label">Preferred Time Slot</td>
          <td class="value">${timeSlot || 'Morning (10:00 AM - 1:00 PM)'}</td>
        </tr>
      </table>

      <div class="section-title">Patient Concern / Note</div>
      <div class="message-box">
        ${message ? message.replace(/\n/g, '<br/>') : 'No additional symptoms or notes provided.'}
      </div>

      <div class="action-card">
        <p>Please call the patient promptly to verify time availability and lock the schedule.</p>
        <a href="tel:${phone}" class="call-btn">📞 Call Patient: ${phone}</a>
      </div>
    </div>
    <div class="footer">
      Aesthetic Dental Clinic Website System · Kalamboli, Navi Mumbai
    </div>
  </div>
</body>
</html>
    `.trim()
  };

  const results = {
    clinicEmailSent: false,
    patientEmailSent: false,
    bookingRef,
    previewUrl: null
  };

  try {
    const infoClinic = await transporter.sendMail(clinicMailOptions);
    results.clinicEmailSent = true;
    results.clinicMessageId = infoClinic.messageId;
    console.log(`[Nodemailer] Clinic notification sent: ${infoClinic.messageId}`);

    const preview = nodemailer.getTestMessageUrl(infoClinic);
    if (preview) {
      results.previewUrl = preview;
      console.log(`[Nodemailer] Ethereal Preview URL: ${preview}`);
    }
  } catch (err) {
    console.error('[Nodemailer] Error sending clinic notification:', err);
    throw new Error(`Failed to send clinic notification email: ${err.message}`);
  }

  // 2. Optional Confirmation Email to Patient (if valid email provided)
  if (email && email.includes('@')) {
    const patientMailOptions = {
      from: `"Aesthetic Dental Clinic" <${senderUser}>`,
      to: email,
      subject: `Thank you for choosing Aesthetic Dental Clinic - Appointment Request Received [${bookingRef}]`,
      text: `
Dear ${fullName},

Thank you for booking an appointment with Aesthetic Dental Clinic in Kalamboli.

We have successfully received your request:
• Reference ID: ${bookingRef}
• Treatment: ${treatment}
• Preferred Date: ${date}
• Preferred Time: ${timeSlot || 'Morning (10:00 AM - 1:00 PM)'}

Our clinic receptionist will call you shortly at ${phone} to confirm your appointment slot and answer any questions.

Clinic Details:
Aesthetic Dental Clinic
Led by Dr. Sunita Taware (15+ Years Clinical Experience)
Address: ${clinicAddress}
Phone: ${clinicPhone}
Consultation Hours: Mon - Sun: 10:00 AM - 9:30 PM (Open 7 Days)

If you have urgent tooth pain or need immediate care, please call us directly at ${clinicPhone}.

Warm regards,
Aesthetic Dental Clinic Team
      `.trim(),
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #FAF8F5; margin: 0; padding: 24px; color: #2B1810; }
    .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid #D4AF37; overflow: hidden; box-shadow: 0 4px 20px rgba(43,24,16,0.08); }
    .header { background: #2B1810; color: #FAF8F5; padding: 32px 24px; text-align: center; border-bottom: 3px solid #D4AF37; }
    .header h1 { margin: 0; font-size: 24px; font-weight: 700; color: #FAF8F5; }
    .header p { margin: 6px 0 0 0; color: #D4AF37; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; }
    .content { padding: 28px 24px; }
    .greeting { font-size: 16px; font-weight: 600; color: #2B1810; margin-bottom: 12px; }
    .summary-card { background: #FAF8F5; border: 1px solid #EFE8DC; border-radius: 12px; padding: 18px; margin: 18px 0; }
    .summary-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #EDE4D8; font-size: 14px; }
    .summary-row:last-child { border-bottom: none; }
    .summary-label { color: #6E5B52; font-weight: 500; }
    .summary-val { color: #2B1810; font-weight: 700; text-align: right; }
    .steps-box { background: #FDF9F0; border: 1px solid #F0E2C0; border-radius: 12px; padding: 18px; margin: 20px 0; }
    .step-title { font-weight: 700; font-size: 13px; text-transform: uppercase; color: #8C6D23; margin-bottom: 8px; }
    .clinic-card { background: #2B1810; color: #FAF8F5; padding: 20px; border-radius: 12px; margin-top: 24px; text-align: center; }
    .clinic-card h3 { margin: 0 0 6px 0; color: #FAF8F5; font-size: 16px; }
    .clinic-card p { margin: 4px 0; color: #E7DDD5; font-size: 12px; }
    .clinic-card a { color: #D4AF37; font-weight: bold; text-decoration: none; }
    .footer { background: #FAF8F5; padding: 16px 24px; text-align: center; font-size: 12px; color: #8A7B73; border-top: 1px solid #EFE8DC; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Aesthetic Dental Clinic</h1>
      <p>Luxury & Gentle Dental Care</p>
    </div>
    <div class="content">
      <div class="greeting">Dear ${fullName},</div>
      <p style="font-size: 14px; line-height: 1.6; color: #4A3B32; margin: 0 0 16px 0;">
        Thank you for choosing Aesthetic Dental Clinic! We have received your appointment request. Our reception team is reviewing your preferred schedule and will call you shortly to confirm your booking.
      </p>

      <div class="summary-card">
        <div style="font-size: 12px; text-transform: uppercase; font-weight: bold; color: #8C6D23; margin-bottom: 10px; letter-spacing: 1px;">
          Appointment Request Summary
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 6px 0; color: #6E5B52;">Reference ID:</td>
            <td style="padding: 6px 0; text-align: right; font-weight: 700; font-family: monospace; color: #2B1810;">${bookingRef}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #6E5B52;">Treatment:</td>
            <td style="padding: 6px 0; text-align: right; font-weight: 700; color: #2B1810;">${treatment}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #6E5B52;">Requested Date:</td>
            <td style="padding: 6px 0; text-align: right; font-weight: 700; color: #2B1810;">${date}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #6E5B52;">Preferred Time:</td>
            <td style="padding: 6px 0; text-align: right; font-weight: 700; color: #2B1810;">${timeSlot}</td>
          </tr>
        </table>
      </div>

      <div class="steps-box">
        <div class="step-title">What to Expect Next</div>
        <p style="margin: 0; font-size: 13px; color: #4A3B32; line-height: 1.5;">
          1. <strong>Verification Call:</strong> Our reception will call you at <strong>${phone}</strong> to confirm your exact time.<br/>
          2. <strong>Clinic Visit:</strong> Arrive 5 minutes before your time at our Kalamboli clinic.<br/>
          3. <strong>Gentle Consultation:</strong> Dr. Sunita Taware and our team will examine your smile with utmost care.
        </p>
      </div>

      <div class="clinic-card">
        <h3>Aesthetic Dental Clinic</h3>
        <p>Led by Dr. Sunita Taware (15+ Years Clinical Practice)</p>
        <p>${clinicAddress}</p>
        <p>Consultation Hours: <strong>10:00 AM – 9:30 PM (All 7 Days Open)</strong></p>
        <p style="margin-top: 10px;">
          Direct Call: <a href="tel:${clinicPhone}">${clinicPhone}</a>
        </p>
      </div>
    </div>
    <div class="footer">
      © ${new Date().getFullYear()} Aesthetic Dental Clinic · Kalamboli, Navi Mumbai
    </div>
  </div>
</body>
</html>
      `.trim()
    };

    try {
      const infoPatient = await transporter.sendMail(patientMailOptions);
      results.patientEmailSent = true;
      results.patientMessageId = infoPatient.messageId;
      console.log(`[Nodemailer] Confirmation sent to patient: ${infoPatient.messageId}`);
    } catch (err) {
      console.warn('[Nodemailer] Could not send confirmation to patient email:', err.message);
    }
  }

  return results;
}
