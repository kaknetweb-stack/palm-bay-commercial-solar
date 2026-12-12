// Shared data: contact placeholders, towns, FAQ schema builder.
export const PHONE = '(321) 555-0148';
export const PHONE_HREF = 'tel:+13215550148';
export const EMAIL = 'hello@example.com';

export const TOWNS = [
  'Palm Bay', 'Melbourne', 'West Melbourne', 'Malabar', 'Grant-Valkaria',
  'Sebastian', 'Cocoa', 'Titusville', 'Rockledge', 'Merritt Island',
];

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Palm Bay Commercial Solar',
  description:
    'Commercial solar panel installation and services in Palm Bay, Florida: rooftop, carport and ground-mount systems, battery storage, EV charging, monitoring and maintenance for commercial buildings across Brevard County.',
  url: 'https://palm-bay-commercial-solar.pages.dev/',
  telephone: '+1-321-555-0148',
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Palm Bay', addressRegion: 'FL', addressCountry: 'US' },
  areaServed: TOWNS.map(t => ({ '@type': 'City', name: `${t}, FL` })),
};

export const breadcrumb = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://palm-bay-commercial-solar.pages.dev/' },
    { '@type': 'ListItem', position: 2, name, item: `https://palm-bay-commercial-solar.pages.dev${path}` },
  ],
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(i => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a.replace(/<[^>]+>/g, '') },
  })),
});
