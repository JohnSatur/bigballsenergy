import ogImg from '@/assets/img/og-img.jpg';

export const SITE = {
  title: 'Big Balls Energy',
  tagline: 'Automatización de empresas',
  author: 'Juan Carlos Marín',
  description: 'Somos una empresa de automatización que busca ayudar a las empresas a integrar soluciones innovadoras de una manera sencilla y eficiente.',
  descriptionShort: 'Integramos soluciones de automatización de procesos para tu empresa de una manera sencilla y eficiente.',
  url: 'https://bigballsenergy.com',
};

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  stucturedData: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    inLanguage: 'es-MX',
    '@id': SITE.url,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
  }
};

export const OG = {
  locale: 'es_MX',
  type: 'website',
  url: SITE.url,
  title: `${SITE.title} - ${SITE.tagline}`,
  description: SITE.description,
  image: ogImg,
};
