import { site, abs } from './site';
export function meta({ title, description, path = '/', type = 'website' }) {
  const url = abs(path);
  return {
    title, description,
    alternates: { canonical: url, languages: { 'en-AE': url, 'en-IN': url, 'x-default': url } },
    openGraph: { title, description, url, siteName: site.name, type, locale: 'en_AE', images: [{ url: abs('/og-image.jpg'), width: 1200, height: 630, alt: site.logoAlt }] },
    twitter: { card: 'summary_large_image', title, description, images: [abs('/og-image.jpg')] },
  };
}
export const orgLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': abs('/#org'), name: site.name, url: site.url, logo: abs('/brand/logo-full.png'), email: site.email, telephone: site.phone,
      sameAs: Object.values(site.socials).filter((s) => s !== '#') },
    { '@type': 'LocalBusiness', '@id': abs('/#local'), name: site.name, image: abs('/og-image.jpg'), url: site.url, telephone: site.phone, email: site.email, priceRange: '$$',
      address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.locality, addressRegion: site.address.region, postalCode: site.address.postal, addressCountry: site.address.country },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' }],
      areaServed: ['Dubai', 'Sharjah', 'Ajman', 'Abu Dhabi', 'United Arab Emirates'] },
    { '@type': 'WebSite', '@id': abs('/#web'), url: site.url, name: site.name, publisher: { '@id': abs('/#org') },
      potentialAction: { '@type': 'SearchAction', target: abs('/insights?q={search_term_string}'), 'query-input': 'required name=search_term_string' } },
  ],
});
