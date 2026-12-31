import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './globals.css';
import './k.css';
import Sprite from '@/components/Sprite';
import JsonLd from '@/components/JsonLd';
import { SITE, SITE_NAME, ORG_ID } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: true, email: true, address: true },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  twitter: { card: 'summary_large_image', title: 'K-Tech Digital Solution | AI, Software & Training in Lahore', description: 'AI agents, chatbots, automation, software and practical courses in Lahore, Pakistan.' },
  title: {
    default: 'K-Tech Digital Solution | AI Automation Company in Pakistan',
    template: '%s | K-Tech Digital',
  },
  description:
    'Lahore-based AI agents, chatbots, automation and web development for Pakistani businesses. Book a free AI audit.',
  openGraph: {
    title: 'K-Tech Digital Solution | AI Automation Company in Pakistan',
    description:
      'AI agents, chatbots, calling agents, automation and web development for Pakistani businesses.',
    url: SITE,
    siteName: 'K-Tech Digital Solution',
        locale: 'en_PK',
    type: 'website',
  },
};


const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '164K, K Block, Johar Town',
  addressLocality: 'Lahore',
  addressRegion: 'Punjab',
  addressCountry: 'PK',
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE_NAME,
      alternateName: ['K-Tech', 'K-Tech Digital'],
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/logo.png`, width: 512, height: 512 },
      image: `${SITE}/opengraph-image`,
      description:
        'AI automation, custom AI agents, software development and practical skills training based in Lahore, Pakistan.',
      address: ADDRESS,
      areaServed: { '@type': 'Country', name: 'Pakistan' },
      knowsAbout: ['AI automation', 'AI agents', 'Chatbots', 'Web development', 'POS and ERP software', 'SEO', 'Digital marketing training'],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+92-311-7434547',
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
      },
    },
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': `${SITE}/#localbusiness`,
      name: SITE_NAME,
      url: SITE,
      image: `${SITE}/logo.png`,
      logo: `${SITE}/logo.png`,
      telephone: '+92-311-7434547',
      address: ADDRESS,
      areaServed: [{ '@type': 'City', name: 'Lahore' }, { '@type': 'Country', name: 'Pakistan' }],
      parentOrganization: { '@id': ORG_ID },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-PK">
      <head>
        <JsonLd data={SCHEMA} />
      </head>
      <body>
        <div className="kt">
          <Sprite />
          {children}
        </div>
      </body>
    </html>
  );
}
