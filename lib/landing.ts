import type { Faq } from '@/lib/faqs';

export type Landing = {
  slug: string;
  kind: 'service' | 'course';
  hero: 'sv' | 'tr';
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: [string, string]; // [plain, highlighted]
  lead: string;
  ctaLabel: string;
  gainsLabel: string;
  gainsTitle: string;
  gainsLead: string;
  gains: [string, string, string][]; // [icon, title, text]
  stepsTitle: string;
  steps: [string, string][]; // [title, text]
  links: { href: string; label: string; text: string }[];
  faqs: Faq[];
  finalTitle: string;
  finalText: string;
  group?: string; // for course pages: show courses of this group
};

const STEP_N = ['01', '02', '03', '04'];
export const stepNo = (i: number) => STEP_N[i] ?? String(i + 1).padStart(2, '0');

export const LANDINGS: Landing[] = [
  {
    slug: 'ai-automation-course-lahore',
    kind: 'course',
    hero: 'tr',
    metaTitle: 'AI Automation Course in Lahore with Internship',
    metaDescription:
      'Learn AI automation, generative AI and agentic AI in Lahore. Practical classes, weekly labs and a one-month internship on real projects at our partner institutes.',
    eyebrow: 'AI AUTOMATION COURSE',
    h1: ['AI automation course in Lahore, ', 'built around real projects.'],
    lead: 'Learn to use AI tools, build automations and create AI agents for real work. Two lecture days and one lab day every week, then a one-month internship.',
    ctaLabel: 'Apply Now',
    gainsLabel: 'What You Learn',
    gainsTitle: 'Skills Businesses Are Hiring For',
    gainsLead: 'Each course is hands-on. You build things every week instead of only watching slides.',
    gains: [
      ['spark', 'Generative AI', 'Use AI tools to write, design, research and solve everyday work problems faster.'],
      ['bot', 'Agentic AI', 'Understand how AI agents plan and complete tasks, and how to build simple ones.'],
      ['flow', 'Business automation', 'Connect apps and automate repeat work such as leads, follow-ups and reports.'],
      ['learn', 'AI content creation', 'Create text, images and video content with AI tools for marketing and freelancing.'],
      ['team', 'One-month internship', 'Work on real projects with our software house team after the classes.'],
      ['ok', 'Proof of work', 'Finish with a portfolio you can show to employers and freelance clients.'],
    ],
    stepsTitle: 'How the Course Runs',
    steps: [
      ['Learn', 'Two lecture days every week, taught step by step.'],
      ['Practice', 'One lab day each week to build what you learned.'],
      ['Intern', 'The final month is an internship on real projects.'],
      ['Get hired', 'Join a team or start freelancing with proof of work.'],
    ],
    links: [
      { href: '/trainings', label: 'All courses', text: 'See every course, outline and domain.' },
      { href: '/institutes', label: 'Our institutes', text: 'Pick the campus closest to you in Lahore.' },
      { href: '/trainings#apply', label: 'Apply', text: 'Reserve your seat for the next batch.' },
    ],
    faqs: [
      { q: 'What will I learn in the AI automation course?', a: 'The AI and automation track covers generative AI, agentic AI, AI content creation and business automation, with weekly labs where you build real workflows.' },
      { q: 'Do I need a technical background?', a: 'The courses are practical and taught step by step. Tell us your background when you apply and we will suggest the right starting course.' },
      { q: 'How is the course scheduled?', a: 'Three days a week: two lecture days and one lab day, followed by a one-month internship on real projects.' },
      { q: 'Where are the classes held?', a: 'At our partner institutes in Lahore: Future Gen Skills (Chuburji), Star Institute (Iqbal Town), The Cave Academy (Township) and Hajvery Skills Institute (Riwaz Garden).' },
      { q: 'What can I do after the course?', a: 'You can apply for AI and automation roles, start freelancing, or use AI to grow your own business. The internship gives you proof of work to show.' },
      { q: 'How do I apply and what is the fee?', a: 'Use the application form on the Trainings page or message us on WhatsApp. Fees depend on the course and institute, and we share the current fee and batch details when you contact us.' },
    ],
    finalTitle: 'Ready to Start Learning AI?',
    finalText: 'Tell us your course and location and we will share the next batch details.',
    group: 'AI & Automation',
  },
  {
    slug: 'ai-automation-services-lahore',
    kind: 'service',
    hero: 'sv',
    metaTitle: 'AI Automation Services in Lahore',
    metaDescription:
      'AI automation services in Lahore: custom AI agents, WhatsApp chatbots, calling agents and workflow automation for Pakistani businesses. Book a free AI audit.',
    eyebrow: 'AI AUTOMATION SERVICES',
    h1: ['AI automation services in Lahore ', 'that take work off your team.'],
    lead: 'We find the repeat tasks in your business and automate them with AI agents, chatbots, calling agents and connected workflows. Start with a free AI audit call.',
    ctaLabel: 'Book a Free AI Audit',
    gainsLabel: 'What We Automate',
    gainsTitle: 'Where AI Saves You Time',
    gainsLead: 'Typical places we start, based on how your business already works.',
    gains: [
      ['bot', 'Lead qualification', 'Capture enquiries, ask the right questions and pass ready leads to your team.'],
      ['chat', 'Customer support', 'Answer common questions on your website and WhatsApp in Urdu or English.'],
      ['ph', 'Calls and reminders', 'Voice AI for confirmations, reminders and inbound call handling.'],
      ['flow', 'Follow-ups and CRM', 'Automatic follow-up sequences and CRM updates so nothing is missed.'],
      ['erp', 'Reports and operations', 'Daily reports, order tracking and internal workflows that run by themselves.'],
      ['spark', 'Your own knowledge', 'AI that answers from your documents, price lists and policies.'],
    ],
    stepsTitle: 'How We Work',
    steps: [
      ['Free AI audit', 'A call to map how your business works and where time is lost.'],
      ['Plan', 'We recommend a starting point and agree the scope with you.'],
      ['Build', 'We build and connect the AI agent or automation to your tools.'],
      ['Improve', 'We test it with real use, fix gaps and expand what works.'],
    ],
    links: [
      { href: '/services', label: 'All services', text: 'AI, web, POS, ERP, CRM and growth services.' },
      { href: '/chatbot-development-pakistan', label: 'Chatbots', text: 'Website and WhatsApp chatbots.' },
      { href: '/contact', label: 'Contact', text: 'Talk to the team on WhatsApp or the form.' },
    ],
    faqs: [
      { q: 'What does AI automation mean for a small business?', a: 'It means software and AI handle repeat work such as answering common questions, following up leads, sending reminders and preparing reports, so your team can focus on work that needs people.' },
      { q: 'Which tasks should we automate first?', a: 'We usually start with the tasks that repeat daily and follow clear rules, such as lead replies, order updates and reminders. The free AI audit identifies the best first step.' },
      { q: 'Do you build custom AI agents or use ready-made tools?', a: 'Both. We use proven tools like n8n and Zapier where they fit and build custom AI agents where your process needs it, so you do not pay for more than you need.' },
      { q: 'Can the AI work in Urdu?', a: 'Yes. Chatbots and calling agents can be built for Urdu, English or both.' },
      { q: 'What is the free AI audit?', a: 'A free call where we look at how your business runs, find tasks that can be automated, and recommend a starting point. There is no obligation.' },
      { q: 'Will it connect to the tools we already use?', a: 'In most cases yes. We connect AI automation to your CRM, WhatsApp, website, spreadsheets and internal systems.' },
    ],
    finalTitle: 'Find What You Can Automate',
    finalText: 'Book a free AI audit call and we will map your business and recommend a starting point.',
  },
  {
    slug: 'chatbot-development-pakistan',
    kind: 'service',
    hero: 'sv',
    metaTitle: 'AI Chatbot Development in Pakistan',
    metaDescription:
      'AI chatbot development in Pakistan: website and WhatsApp chatbots in Urdu and English that answer questions, capture leads and hand over to your team.',
    eyebrow: 'CHATBOT DEVELOPMENT',
    h1: ['AI chatbot development in Pakistan, ', 'in Urdu and English.'],
    lead: 'Website and WhatsApp chatbots that answer customer questions, capture leads and hand over to your team when a person is needed.',
    ctaLabel: 'Get a Chatbot Quote',
    gainsLabel: 'What the Chatbot Does',
    gainsTitle: 'Answers Customers While You Work',
    gainsLead: 'Built around your business information, not a generic script.',
    gains: [
      ['chat', 'Website and WhatsApp', 'One chatbot that works where your customers already message you.'],
      ['learn', 'Answers from your data', 'Trained on your services, prices, policies and FAQs.'],
      ['bot', 'Lead capture', 'Collects names, numbers and requirements and saves them to your CRM.'],
      ['team', 'Human hand-off', 'Passes the conversation to your team for anything it should not decide.'],
      ['spark', 'Urdu and English', 'Replies in the language the customer writes in.'],
      ['flow', 'Connected to your tools', 'Can book appointments, track orders and update your systems.'],
    ],
    stepsTitle: 'From Idea to Live Chatbot',
    steps: [
      ['Brief', 'You share your questions, services and the tasks it should handle.'],
      ['Build', 'We train and connect the chatbot to your website, WhatsApp and CRM.'],
      ['Test', 'We test it with real questions and fix wrong or missing answers.'],
      ['Launch', 'It goes live, and we review conversations to improve it.'],
    ],
    links: [
      { href: '/ai-automation-services-lahore', label: 'AI automation', text: 'Go beyond chat with AI agents and workflows.' },
      { href: '/services', label: 'All services', text: 'AI, web, POS, ERP, CRM and growth.' },
      { href: '/contact', label: 'Contact', text: 'Tell us what you need on WhatsApp.' },
    ],
    faqs: [
      { q: 'Can you build a WhatsApp chatbot for my business?', a: 'Yes. We build chatbots for WhatsApp and for your website, and they can share one set of knowledge so answers stay consistent.' },
      { q: 'Will the chatbot reply in Urdu?', a: 'Yes. It can reply in Urdu, English or both, depending on how your customers write.' },
      { q: 'What can the chatbot do besides answer questions?', a: 'It can capture leads, book appointments, share order updates and pass the chat to your team. The exact features depend on your process.' },
      { q: 'How is the chatbot trained on my business?', a: 'We use your own information such as services, prices, policies and FAQs, so it answers from your data instead of guessing.' },
      { q: 'What if the chatbot does not know an answer?', a: 'We set it to say so and hand the conversation to your team rather than invent an answer. We also review conversations and add missing answers.' },
      { q: 'How do I get a quote?', a: 'Message us on WhatsApp or use the contact form with what you want the chatbot to do, and we will recommend a scope.' },
    ],
    finalTitle: 'Want a Chatbot for Your Business?',
    finalText: 'Tell us what customers ask most and we will suggest how a chatbot can handle it.',
  },
  {
    slug: 'erp-pos-software-pakistan',
    kind: 'service',
    hero: 'sv',
    metaTitle: 'ERP, POS & CRM Software in Pakistan',
    metaDescription:
      'POS, ERP and CRM software for Pakistani businesses: billing, stock, accounts, HR, multi-branch reports and customer tracking, built in Lahore.',
    eyebrow: 'POS, ERP & CRM SOFTWARE',
    h1: ['POS, ERP and CRM software in Pakistan ', 'built around how you work.'],
    lead: 'Billing, stock, accounts, HR and customer follow-ups in systems we build for your process, and connect with AI automation.',
    ctaLabel: 'Request a Demo Call',
    gainsLabel: 'What We Build',
    gainsTitle: 'One System Instead of Many Spreadsheets',
    gainsLead: 'Pick the modules you need now and add more later.',
    gains: [
      ['pos', 'POS systems', 'Fast billing and receipts, live stock tracking and daily sales reports for shops and restaurants.'],
      ['erp', 'ERP systems', 'Inventory, accounts, HR and operations in one system, with the modules you choose.'],
      ['crm', 'CRM systems', 'Track leads, customers and follow-ups in one place so no enquiry is lost.'],
      ['team', 'Multi-branch support', 'See every branch in one place with management reports.'],
      ['flow', 'AI automation', 'Connect your system to WhatsApp, reminders and automatic reports.'],
      ['code', 'Custom to your process', 'Built to your workflow instead of forcing you into a fixed template.'],
    ],
    stepsTitle: 'How a Project Runs',
    steps: [
      ['Discovery', 'We study how you bill, stock, report and follow up today.'],
      ['Design', 'We agree modules, screens and reports before any code is written.'],
      ['Build', 'We build in stages so you can review and use it early.'],
      ['Support', 'We train your team, launch and keep improving the system.'],
    ],
    links: [
      { href: '/services', label: 'All services', text: 'Web, app, AI, POS, ERP, CRM and growth.' },
      { href: '/ai-automation-services-lahore', label: 'AI automation', text: 'Add AI to your business systems.' },
      { href: '/contact', label: 'Contact', text: 'Share your requirements on WhatsApp.' },
    ],
    faqs: [
      { q: 'What is the difference between POS, ERP and CRM?', a: 'A POS handles billing and stock at the point of sale. An ERP runs inventory, accounts, HR and operations. A CRM tracks leads, customers and follow-ups. Many businesses use all three together.' },
      { q: 'Can the software handle multiple branches?', a: 'Yes. We build multi-branch support with management reports so you can see every branch in one place.' },
      { q: 'Is it ready-made or custom?', a: 'We build to your process. You choose the modules you need and we design the screens and reports around how you already work.' },
      { q: 'Can POS or ERP connect with WhatsApp and AI?', a: 'Yes. We can connect your system to WhatsApp, automatic reminders, reports and AI agents so routine work runs by itself.' },
      { q: 'Which businesses is it suited to?', a: 'Retail shops and restaurants for POS, distributors and manufacturers for ERP, and sales teams and institutes for CRM. If you are unsure, the free AI audit call can help.' },
      { q: 'How do I request a demo or quote?', a: 'Message us on WhatsApp or use the contact form with your business type and what you want to manage, and we will arrange a call.' },
    ],
    finalTitle: 'Tell Us How Your Business Runs',
    finalText: 'Share your process and we will recommend the right POS, ERP or CRM setup.',
  },
];

export const getLanding = (slug: string) => LANDINGS.find((l) => l.slug === slug);
