export type ServiceItem = {
  icon: string;
  name: string;
  text: string;
  features: string[];
  tags: string[];
  fit: string;
};

export const AI_SERVICES: ServiceItem[] = [
  { icon: 'bot', name: 'Custom AI Agents', text: 'Task-specific agents that complete work end to end, not just chat.', features: ['Lead qualification and routing', 'Order and ticket tracking', 'Appointment booking'], tags: ['WhatsApp', 'CRM', 'Web'], fit: 'Clinics, retail, service teams' },
  { icon: 'chat', name: 'AI Chatbots', text: 'Website and WhatsApp chatbots that answer in Urdu and English.', features: ['Support and FAQ answers', 'Lead capture into your CRM', 'Hand-off to a human when needed'], tags: ['Urdu', 'English', 'WhatsApp'], fit: 'Shops, schools, agencies' },
  { icon: 'ph', name: 'AI Calling Agents', text: 'Voice AI that makes and receives calls for your business.', features: ['Reminders and confirmations', 'Inbound call handling', 'Call summaries saved automatically'], tags: ['Inbound', 'Outbound', 'Urdu'], fit: 'Clinics, delivery, collections' },
  { icon: 'flow', name: 'AI Automation', text: 'Connect your tools so repeat work runs by itself.', features: ['CRM and sheet integrations', 'Follow-up sequences', 'Reports sent on schedule'], tags: ['Workflows', 'Integrations'], fit: 'Any team with manual routines' },
  { icon: 'db', name: 'RAG & Knowledge Systems', text: 'AI that answers from your own documents and data.', features: ['Trained on your files', 'Staff and customer assistants', 'Answers with sources'], tags: ['Documents', 'Q&A'], fit: 'Institutes, support teams' },
];

export const DEV_SERVICES: ServiceItem[] = [
  { icon: 'web', name: 'Web Development', text: 'Fast websites and web apps, WordPress and custom.', features: ['Business and e-commerce sites', 'SEO-ready from day one', 'Easy content updates'], tags: ['WordPress', 'Next.js', 'Shopify'], fit: 'All businesses' },
  { icon: 'code', name: 'App Development', text: 'Mobile and web apps built around your process.', features: ['Android and iOS', 'Admin dashboards', 'Maintenance and updates'], tags: ['Mobile', 'Web app'], fit: 'Startups, service firms' },
  { icon: 'db', name: 'Custom Software', text: 'Internal tools and systems built to your workflow.', features: ['Replaces spreadsheets', 'Role-based access', 'Integrates with existing tools'], tags: ['Internal tools', 'SaaS'], fit: 'Growing teams' },
  { icon: 'pen', name: 'UI/UX Design', text: 'Clear, usable interfaces designed before any code is written.', features: ['Wireframes and prototypes', 'Design systems', 'Usability review'], tags: ['Figma', 'Prototype'], fit: 'Product teams' },
  { icon: 'pos', name: 'POS Systems', text: 'Billing, stock and daily reports for shops and restaurants.', features: ['Fast billing and receipts', 'Live stock tracking', 'Daily sales reports'], tags: ['Retail', 'Restaurant'], fit: 'Retail, restaurants' },
  { icon: 'erp', name: 'ERP Systems', text: 'Inventory, accounts, HR and operations in one system.', features: ['Modules you pick', 'Multi-branch support', 'Management reports'], tags: ['Inventory', 'Accounts', 'HR'], fit: 'Distributors, manufacturers' },
  { icon: 'crm', name: 'CRM Systems', text: 'Leads, customers and follow-ups in one place.', features: ['Lead pipeline', 'Follow-up reminders', 'WhatsApp and call logs'], tags: ['Leads', 'Follow-ups'], fit: 'Sales teams, institutes' },
];

export const GROWTH_SERVICES: ServiceItem[] = [
  { icon: 'seo', name: 'SEO', text: 'Rank on Google for the searches that bring customers to you.', features: ['Technical and local SEO', 'Content and keyword strategy', 'Monthly ranking reports'], tags: ['Local', 'Technical', 'Content'], fit: 'Businesses that want organic leads' },
  { icon: 'spark', name: 'GEO, AEO & AIO', text: 'Be the answer when people ask ChatGPT, Gemini, Perplexity and Google AI.', features: ['Structured data and schema', 'Answer-ready content and FAQs', 'AI visibility tracking'], tags: ['GEO', 'AEO', 'AIO', 'llms.txt'], fit: 'Brands that want to be cited by AI' },
  { icon: 'grow', name: 'Paid Ads', text: 'Ad campaigns on the platforms where your customers already are.', features: ['Google Ads and Meta Ads', 'ChatGPT Ads', 'Tracking and ROI reports'], tags: ['Google Ads', 'Meta Ads', 'ChatGPT Ads'], fit: 'Businesses that want fast, measurable leads' },
  { icon: 'share', name: 'Organic Growth', text: 'Build an audience and steady inbound leads without paying per click.', features: ['Social media management', 'Content calendar and creatives', 'Community and engagement'], tags: ['Social', 'Content', 'Brand'], fit: 'Brands building long-term demand' },
];
