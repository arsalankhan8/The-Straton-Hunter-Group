import { brand, links } from './content';

/* ==========================================================================
   Contact page copy.

   Form delivery: set VITE_CONTACT_ENDPOINT (e.g. a Formspree or Web3Forms URL)
   in a .env file. Submissions are POSTed there as JSON. Without it, the form
   validates but does not claim to send; it points visitors to the booking link.
   ========================================================================== */

export const contactPage = {
  eyebrow: 'Contact',
  title: ['Your System', 'Readiness Score™'],
  mantra: 'Listen. Learn. Communicate.',
  body: [
    'Every franchise system has opportunities to improve performance, accelerate growth, and increase value. The challenge is knowing where to focus.',
    'Our proprietary PerformANT AI and franchise experts assess your organization and deliver a System Readiness Score™ that highlights strengths, identifies gaps, and uncovers opportunities for growth.',
  ],
  prompt: 'Complete the form to start the conversation.',
  location: brand.location,
  booking: links.booking,
  form: {
    title: 'Start Your Assessment',
    intro: 'Complete the form below and our team will reach out to discuss your System Readiness Score™ and growth opportunities.',
    submit: 'Send',
  },
  endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
};
