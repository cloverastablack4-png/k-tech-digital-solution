import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './globals.css';
import './k.css';
import Sprite from '@/components/Sprite';

export const metadata: Metadata = {
  metadataBase: new URL('https://ktechdigitalsolution.com'),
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
    url: 'https://ktechdigitalsolution.com',
    siteName: 'K-Tech Digital Solution',
    images: ['/logo.png'],
    locale: 'en_PK',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://ktechdigitalsolution.com/#organization',
                  name: 'K-Tech Digital Solution',
                  url: 'https://ktechdigitalsolution.com',
                  logo: 'https://ktechdigitalsolution.com/logo.png',
                  description:
                    'AI automation, custom AI agents, and web development company based in Lahore, Pakistan.',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Lahore',
                    addressRegion: 'Punjab',
                    addressCountry: 'PK',
                  },
                  contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+92-311-7434547',
                    contactType: 'customer service',
                    areaServed: 'PK',
                    availableLanguage: ['English', 'Urdu'],
                  },
                },
                {
                  '@type': 'LocalBusiness',
                  '@id': 'https://ktechdigitalsolution.com/#localbusiness',
                  name: 'K-Tech Digital Solution',
                  description:
                    'AI automation, custom AI agents, and web development company based in Lahore, Pakistan.',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Lahore',
                    addressRegion: 'Punjab',
                    addressCountry: 'PK',
                  },
                  areaServed: 'Pakistan',
                  telephone: '+92-311-7434547',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://ktechdigitalsolution.com/#website',
                  url: 'https://ktechdigitalsolution.com',
                  name: 'K-Tech Digital Solution',
                  publisher: { '@id': 'https://ktechdigitalsolution.com/#organization' },
                },
              ],
            }),
          }}
        />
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
