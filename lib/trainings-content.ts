export const COURSE_GROUPS = ['AI & Automation', 'Digital Marketing & Search', 'E-Commerce & Freelancing', 'Web & App Development', 'Social Media Income'] as const;
export type CourseGroup = string;

export type Course = {
  icon: string;
  name: string;
  group: CourseGroup;
  text: string;
  learn: string[];
  tags: string[];
  duration?: string;
  hours?: string;
  outline?: string;
};

export const slugify = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const COMMON_FACTS = {
  schedule: '3 days a week: two lecture days and one lab day',
  internship: 'Yes, 1 month on real projects after the classes',
  format: 'Classes, labs and a final project',
  where: 'Any of our 4 institutes in Lahore',
};

export const GROUP_INFO: Record<string, { icon: string; text: string }> = {
  'AI & Automation': { icon: 'bot', text: 'Use AI to create content, build agents and automate real business work.' },
  'Digital Marketing & Search': { icon: 'grow', text: 'Get found on Google and in AI answers, and turn attention into leads.' },
  'E-Commerce & Freelancing': { icon: 'pos', text: 'Start selling online, locally or globally, or work as a virtual assistant for clients abroad.' },
  'Web & App Development': { icon: 'web', text: 'Build and launch websites and mobile apps, with or without AI tools.' },
  'Social Media Income': { icon: 'share', text: 'Turn your channels into income on YouTube, Facebook and TikTok.' },
};

export const COURSES: Course[] = [
  // AI & Automation
  { icon: 'pen', name: 'AI Content Creation', group: 'AI & Automation',
    text: 'Create posts, images, videos and written content in a fraction of the usual time using AI tools.',
    learn: ['Writing with AI and prompt basics', 'AI images, graphics and video', 'Content plans for social media', 'Build a content workflow you can reuse'],
    tags: ['ChatGPT', 'Image AI', 'Video AI', 'Content'] },
  { icon: 'spark', name: 'Generative AI', group: 'AI & Automation',
    text: 'Understand how generative AI works and use it confidently for study, work and business.',
    learn: ['How large language models work', 'Prompt, loop and context engineering', 'Use AI for research, writing and analysis', 'Real tasks and a final project'],
    tags: ['LLMs', 'Prompting', 'Research', 'Productivity'] },
  { icon: 'bot', name: 'Agentic AI', group: 'AI & Automation',
    text: 'Go from chatting with AI to building agents that take actions and finish tasks on their own.',
    learn: ['What agents are and how they decide', 'Tools, memory and knowledge for agents', 'Build a customer-support AI agent', 'Connect agents to apps and data'],
    tags: ['AI Agents', 'Tools', 'RAG', 'n8n'] },
  { icon: 'flow', name: 'Business Automation', group: 'AI & Automation',
    text: 'Replace repetitive office work with no-code workflows that run every day without you.',
    learn: ['Automation tools, APIs and webhooks', 'Build an AI lead-automation workflow', 'Connect forms, sheets, email and WhatsApp', 'Automate reports and follow-ups'],
    tags: ['n8n', 'Zapier', 'Make', 'No-code'] },

  // Digital Marketing & Search
  { icon: 'grow', name: 'Digital Marketing', group: 'Digital Marketing & Search', duration: '2 months', hours: '24 classes, 90 minutes each',
    text: 'Everything needed to run marketing for a business, with AI tools used throughout.',
    learn: ['Marketing strategy and funnels', 'Meta Ads and Google Ads', 'Content creation and graphics', 'Video editing for social media'],
    tags: ['Meta Ads', 'Google Ads', 'Content', 'Funnels'] },
  { icon: 'seo', name: 'SEO', group: 'Digital Marketing & Search',
    text: 'Rank websites on Google with keyword research, on-page work, technical fixes and links.',
    learn: ['Keyword and search intent research', 'On-page and technical SEO', 'Local SEO and Google Business Profile', 'Reports and audits for clients'],
    tags: ['Keywords', 'On-page', 'Technical', 'Local'] },
  { icon: 'lang', name: 'GEO', group: 'Digital Marketing & Search',
    text: 'Generative Engine Optimization: get a brand mentioned and recommended inside AI-generated answers.',
    learn: ['How AI engines choose what to cite', 'Content and entity signals that get cited', 'Track brand visibility in AI answers', 'Plan a GEO strategy for a business'],
    tags: ['AI Search', 'Citations', 'Entities', 'Strategy'] },
  { icon: 'chat', name: 'AEO', group: 'Digital Marketing & Search',
    text: 'Answer Engine Optimization: structure content so voice assistants and search answer boxes pick it.',
    learn: ['Question-led content and FAQs', 'Featured snippets and answer boxes', 'Structured data and schema', 'Measure answer visibility'],
    tags: ['Snippets', 'Schema', 'FAQs', 'Voice'] },
  { icon: 'eye', name: 'AIO', group: 'Digital Marketing & Search',
    text: 'AI Overview Optimization: appear in Google AI Overviews and other AI summaries.',
    learn: ['How AI Overviews are built', 'Write content that gets summarised', 'Authority and trust signals', 'Audit pages for AI Overview chances'],
    tags: ['AI Overviews', 'Authority', 'Content', 'Audit'] },
  { icon: 'ok', name: 'SXO', group: 'Digital Marketing & Search',
    text: 'Search Experience Optimization: combine SEO and user experience so visitors do not just arrive, they convert.',
    learn: ['Search intent and page experience', 'UX, speed and mobile usability', 'Conversion-focused page design', 'Test and improve landing pages'],
    tags: ['UX', 'CRO', 'Speed', 'Landing pages'] },

  // E-Commerce
  { icon: 'pos', name: 'E-Commerce (Local)', duration: '24 days', hours: '36 hours', group: 'E-Commerce & Freelancing',
    text: 'Start and run an online business for Pakistani customers on your own store and local marketplaces.',
    learn: ['Business models and product research', 'Sourcing and suppliers in Pakistan', 'Shopify, Daraz and Markaz', 'Branding, ads and a final store project'],
    tags: ['Shopify', 'Daraz', 'Markaz', 'Local ads'] },
  { icon: 'db', name: 'E-Commerce (Global)', duration: '24 days', hours: '36 hours', group: 'E-Commerce & Freelancing',
    text: 'Sell to international customers: global marketplaces, international shipping and cross-border payments.',
    learn: ['Global product research and niches', 'Amazon and other marketplaces', 'Shipping, payments and compliance basics', 'International ads and store setup'],
    tags: ['Amazon', 'Shopify', 'Export', 'Global ads'] },

  { icon: 'team', name: 'Virtual Assistant (VA)', group: 'E-Commerce & Freelancing',
    text: 'Learn to run admin, store and customer work for clients remotely, and start earning as a freelancer.',
    learn: ['Email, calendar and admin management', 'Store, product listing and order support', 'AI tools for research and daily tasks', 'Freelance profiles and client proposals'],
    tags: ['Admin', 'Store Help', 'AI Tools', 'Freelance'] },

  // Web Development
  { icon: 'web', name: 'Web Development with AI', duration: '24 days', hours: '36 hours', group: 'Web & App Development',
    text: 'Build websites faster using AI coding tools, from first page to live deployment.',
    learn: ['HTML, CSS and JavaScript basics', 'AI-assisted coding and debugging', 'Responsive design and deployment', 'Build and launch real projects'],
    tags: ['AI Coding', 'HTML', 'CSS', 'JavaScript'] },
  { icon: 'code', name: 'Web Development without AI', duration: '24 days', hours: '36 hours', group: 'Web & App Development',
    text: 'Learn the fundamentals the traditional way, so you understand every line you write.',
    learn: ['HTML, CSS and JavaScript from scratch', 'UI/UX basics and responsive layouts', 'React and real-world projects', 'Git, hosting and deployment'],
    tags: ['HTML', 'CSS', 'JavaScript', 'React'] },

  { icon: 'ph', name: 'App Development', group: 'Web & App Development',
    text: 'Design and build mobile apps for Android and iOS, then test and publish them to the app stores.',
    learn: ['App ideas, UI design and user flows', 'Build cross-platform mobile apps', 'Connect apps to APIs and databases', 'Testing and publishing on the stores'],
    tags: ['Mobile Apps', 'UI Design', 'APIs', 'Publishing'] },

  // Social Media Income
  { icon: 'play', name: 'YouTube Monetization', group: 'Social Media Income',
    text: 'Start and grow a YouTube channel, meet the monetization rules and build steady income from videos.',
    learn: ['Niche, channel setup and branding', 'Video planning, editing and thumbnails', 'YouTube SEO and Shorts growth', 'Partner Program rules and income streams'],
    tags: ['YouTube', 'Shorts', 'Thumbnails', 'Monetization'] },
  { icon: 'share', name: 'Facebook Monetization', group: 'Social Media Income',
    text: 'Grow a Facebook page, meet the monetization rules and earn from your content and reach.',
    learn: ['Page setup, niche and branding', 'Reels, posts and content planning', 'Facebook growth and audience building', 'Monetization rules and income streams'],
    tags: ['Facebook', 'Reels', 'Page Growth', 'Monetization'] },
  { icon: 'msg', name: 'TikTok Monetization', group: 'Social Media Income',
    text: 'Grow a TikTok account with short videos, meet the monetization rules and earn from your audience.',
    learn: ['Account setup, niche and trends', 'Short video creation and editing', 'TikTok growth and audience building', 'Monetization rules and income streams'],
    tags: ['TikTok', 'Short Video', 'Trends', 'Monetization'] },
];
