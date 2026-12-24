// Single source of truth for the canonical host. The live site redirects the bare domain to www,
// so every sitemap URL, canonical, OG URL and schema @id uses the www host.
export const SITE = 'https://www.ktechdigitalsolution.com';
export const ORG_ID = `${SITE}/#organization`;
export const SITE_NAME = 'K-Tech Digital Solution';

export const ROUTES = [
  { path: '', name: 'Home', priority: 1, freq: 'weekly' },
  { path: '/services', name: 'Services', priority: 0.9, freq: 'weekly' },
  { path: '/trainings', name: 'Trainings', priority: 0.9, freq: 'weekly' },
  { path: '/institutes', name: 'Institutes', priority: 0.8, freq: 'monthly' },
  { path: '/collaborations', name: 'Collaborations', priority: 0.7, freq: 'monthly' },
  { path: '/community', name: 'Community', priority: 0.6, freq: 'monthly' },
  { path: '/about', name: 'About', priority: 0.6, freq: 'monthly' },
  { path: '/contact', name: 'Contact', priority: 0.7, freq: 'monthly' },
  { path: '/ai-automation-course-lahore', name: 'AI Automation Course in Lahore', priority: 0.8, freq: 'monthly' },
  { path: '/ai-automation-services-lahore', name: 'AI Automation Services in Lahore', priority: 0.8, freq: 'monthly' },
  { path: '/chatbot-development-pakistan', name: 'Chatbot Development in Pakistan', priority: 0.8, freq: 'monthly' },
  { path: '/erp-pos-software-pakistan', name: 'ERP and POS Software in Pakistan', priority: 0.8, freq: 'monthly' },
] as const;

export const abs = (path: string) => `${SITE}${path}`;

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path),
    })),
  };
}

export function webPage(type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage', path: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path), name, description,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}
