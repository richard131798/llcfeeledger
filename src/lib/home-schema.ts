import { SITE } from '../config/site';
import { DATA_AUDIT_DATE } from '../data/states';

/**
 * Accurate structured data for LLC Fee Ledger (affiliate-supported free calculator).
 * Emits WebApplication + Organization JSON-LD with zero fabricated ratings or reviews.
 * Homepage emits one canonical FAQPage alongside this list (never duplicated).
 */
export function buildHomeJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE.name,
      alternateName: 'LLC Fee Ledger 5-Year Vault',
      description: SITE.description,
      url: `${SITE.url}/`,
      image: `${SITE.url}/og-cover.png`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any (Browser-Based)',
      softwareVersion: DATA_AUDIT_DATE,
      inLanguage: 'en-US',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0.00',
        priceCurrency: 'USD',
      },
      publisher: {
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE.url}/brand-icon-512.png`,
          width: 512,
          height: 512,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/brand-icon-512.png`,
      image: `${SITE.url}/og-cover.png`,
      email: SITE.email,
      description: SITE.description,
    },
  ];
}
