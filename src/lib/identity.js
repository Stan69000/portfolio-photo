export const SITE_URL = 'https://stan-bouchet.eu/';
export const PERSON_ID = `${SITE_URL}#person`;
export const WEBSITE_ID = `${SITE_URL}#website`;
export const LICENSE_URL = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';
export const COPYRIGHT_NOTICE = '© Stan Bouchet';

export const otherSites = [
  {
    name: 'stan-bouchet.com',
    url: 'https://stan-bouchet.com/',
    description: 'CV et blog : support IT, documentation, automatisation.',
  },
  {
    name: 'Le Singe Du Numérique',
    url: 'https://lesingedunumerique.fr/',
    description: 'Association d’inclusion numérique : guides, alertes arnaques, jeux.',
  },
  {
    name: 'Le Signal Clair',
    url: 'https://lesignalclair.fr/',
    description: 'Actualité tech et cybersécurité triée, arnaques reçues expliquées.',
  },
];

export const personRef = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Stan Bouchet',
  url: SITE_URL,
};

export const personJsonLd = {
  '@context': 'https://schema.org',
  ...personRef,
  description: 'Photographe amateur',
  sameAs: [
    'https://www.linkedin.com/in/stanislas-bouchet/',
    'https://stan-bouchet.com/',
  ],
};

export function websiteJsonLd(name) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name,
    url: SITE_URL,
    inLanguage: 'fr-FR',
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    license: LICENSE_URL,
  };
}
