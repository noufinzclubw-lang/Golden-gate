// Single source of truth for NAP + contact details. Values come from env (see .env.example).
export const site = {
  name: 'Golden Gate Facilities Management Services',
  short: 'Golden Gate FMS',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.goldengatefms.ae').replace(/\/$/, ''),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '971500000000', // PLACEHOLDER: +971-XX-XXX-XXXX
  phone: process.env.NEXT_PUBLIC_PHONE || '+971-4-000-0000', // PLACEHOLDER
  email: process.env.NEXT_PUBLIC_EMAIL || 'info@goldengatefms.ae', // PLACEHOLDER
  address: {
    street: process.env.NEXT_PUBLIC_ADDRESS || 'Office 000, Business Bay, Dubai, United Arab Emirates', // PLACEHOLDER
    locality: 'Dubai', region: 'Dubai', country: 'AE', postal: '00000',
  },
  geo: { lat: 25.1865, lng: 55.2623 },
  hours: 'Mon–Sat 09:00–18:00 (GST)',
  licence: process.env.NEXT_PUBLIC_LICENCE || 'DED Trade Licence No. 000000', // PLACEHOLDER
  mapEmbed: process.env.NEXT_PUBLIC_MAP_EMBED || 'https://www.google.com/maps?q=Business+Bay+Dubai&output=embed',
  logoAlt: 'Golden Gate Facilities Management Services, Dubai',
  socials: { linkedin: '#', instagram: '#', facebook: '#', x: '#' }, // PLACEHOLDERS
  founded: 2015, // PLACEHOLDER
};
export const waLink = (context) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello Golden Gate, I'd like to enquire about ${context || 'your services'}.`)}`;
export const telLink = `tel:${site.phone.replace(/[^+\d]/g, '')}`;
export const abs = (p = '/') => site.url + p;
