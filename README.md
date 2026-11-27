# Aesthetic Dental Clinic & Implant Centre

> Premium Luxury Healthcare & Cosmetic Dental Clinic Redesign for **Aesthetic Dental Clinic**, Kalamboli, Navi Mumbai.

![Aesthetic Dental Clinic](public/images/astheticlogo.bdfd132c.webp)

## 🌟 Overview

A complete luxury redesign of the **Aesthetic Dental Clinic** website. Built with React.js, Tailwind CSS, Lucide icons, and Framer Motion, delivering an editorial, sophisticated, and high-performance user experience while preserving all authentic clinic details, original photography, and doctors' credentials.

- **Founder & Lead Surgeon:** Dr. Sunita Taware (BDS, MDS Oral Medicine & Radiology, Fellowship in Pediatric Dentistry MUHS, IDA Member)
- **Clinical Experience:** 15+ Years of Dedicated Clinical Practice
- **Location:** Shop no 31, 1st Floor, Amarante CHS, Sector 9E, near D Mart Road, Kalamboli, Panvel, Navi Mumbai, Maharashtra 410218
- **Hours:** Monday to Sunday: 10:00 AM – 9:30 PM (Open All 7 Days)
- **Direct Contact:** +91 74985 57098 | aestheticdentalclinic2016@gmail.com

---

## 🎨 Design System & Palette

- **Pure White (`#FFFFFF`) & Ivory (`#FAF7F2`):** Dominant spacious, calming background tones.
- **Rich Chocolate Brown (`#4A3428`) & Coffee (`#6B4F3A`):** Premium editorial sections, cards, and footer.
- **Luxury Gold (`#C9A227`) & Soft Gold (`#E8D7A5`):** Accents, rating stars, and call-to-action buttons.
- **Dark Text (`#2D221B`):** High-contrast typography for medical readability.
- **Typography:**
  - Headings: *Playfair Display* & *Cormorant Garamond*
  - Body: *Poppins* & *Inter*

---

## ✨ Key Features & Components

1. **Luxury Navigation Bar:**
   - Sticky on scroll, top announcement bar with clinic hours and direct phone.
   - Smooth hover transitions, gold indicator lines, and responsive mobile navigation drawer.

2. **Hero Section:**
   - Editorial split-screen composition with original clinic & specialist photography.
   - Trust statistics badges (15+ Years, 2000+ Happy Patients, 500+ Pediatric Smiles, 100% Ethical Care).

3. **About Section:**
   - Dr. Sunita Taware's clinical leadership story.
   - 4-panel original clinic operatory gallery.

4. **12 Complete Dental Treatments & Interactive Modal:**
   - Dental Implants, Tooth Extraction, Smile Designing, Dentures, Crowns & Bridges, Pediatric Dentistry, Braces & Aligners, Root Canal Treatment, Teeth Whitening, Dental Veneers, Fillings, Full Mouth Rehabilitation.
   - Clicking any treatment card launches a detailed procedure modal with clinical benefits and prefilled booking action.

5. **Why Choose Us:**
   - Chocolate brown editorial background with 6 key clinic strengths and gold iconography.

6. **Doctor Showcase:**
   - Comprehensive profile of Dr. Sunita Taware, verified qualifications, academic history, and pediatric fellowship credentials.

7. **Smile Gallery & Full-Screen Lightbox:**
   - Exact 15 original photographs in original order.
   - Interactive 3D coverflow presentation with card depth and perspective.
   - Toggle to view all 15 photos in a full grid.
   - Full-screen high-resolution lightbox with Next/Previous navigation, keyboard support (`Escape`, `ArrowLeft`, `ArrowRight`), and responsive mobile controls.

8. **Patient Testimonials & Google Reviews:**
   - Left-hand Google Reviews card featuring 5.0 Star rating and 206+ verified reviews count.
   - Real patient testimonials from Tarun Bora, Sakshi Deshmukh, Saurao Shelke, Swapnil Jagtap, and Vishal Patil.

9. **Clinic Facilities & Equipment:**
   - Dedicated showcase for Intraoral 3D Dental Scanner, Digital RVG X-Ray, High-Magnification Dental Loupes, and Soft-Tissue Laser.

10. **Interactive Appointment Booking Form:**
    - Full client-side validation, treatment pre-selection, date and time slot pickers, loading state, and instant reference ID confirmation.

11. **FAQ Section:**
    - Accordion addressing common dental queries (visit frequency, cavity defense, X-ray safety, emergency toothache care).

12. **Footer & Social Links:**
    - Dark chocolate brown footer with complete clinic contact information, opening schedule, and direct brand links to Instagram, YouTube, Threads, and Pinterest.

---

## 🛠️ Technology Stack

- **Framework:** React 18
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS + PostCSS
- **Icons:** Lucide React + Custom SVGs
- **Motion:** Framer Motion
- **Backend / Mailer:** Node.js + Express + Nodemailer

---

## 📧 Contact Form & Nodemailer Email Configuration

The appointment booking form sends automated email notifications using **Nodemailer**:
1. **Clinic Reception Notification:** Sends a branded HTML notification containing patient details, chosen date/time slot, treatment, and symptoms.
2. **Patient Confirmation Email:** If the patient enters an email address, an acknowledgement email with clinic directions and consultation hours is automatically delivered.
3. **Dedicated Thank You Page:** Seamless redirection to `/thank-you` upon successful form submission with the unique Booking Reference ID, submitted summary, and direct phone/WhatsApp contact actions.

### Email Configuration (`.env`)

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set your SMTP credentials:

```env
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=aestheticdentalclinic2016@gmail.com
SMTP_PASS=your-gmail-app-password
CONTACT_RECEIVER_EMAIL=aestheticdentalclinic2016@gmail.com
```

> **Note:** If no credentials are set in `.env`, Nodemailer runs with development fallback mode, outputting submission logs and returning mock responses so local testing works seamlessly out of the box.

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/padmajar0410-arch/aesthetic-dental-clinic.git

# Navigate to project directory
cd aesthetic-dental-clinic

# Install dependencies
npm install

# Start development server (Frontend + Vite API Middleware)
npm run dev
```

The application will run locally at `http://localhost:3000/`. Form submissions to `/api/contact` will be processed directly by Vite's development API middleware.

### Production Standalone Server

To run the complete production server (Express serving API + static assets):

```bash
# Build frontend
npm run build

# Start production server
npm start
```

Runs on `http://localhost:5000/` with both the API and client-side SPA routing (`/` and `/thank-you`).

---

## 📄 License

Private project developed for Aesthetic Dental Clinic. All clinic photography and rights reserved.
