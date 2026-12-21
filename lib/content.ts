export const WHATSAPP =
  'https://wa.me/923117434547?text=Hi%2C%20I%27m%20interested%20in%20a%20free%20AI%20audit%20call.';

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/trainings', label: 'Trainings' },
  { href: '/institutes', label: 'Institutes' },
  { href: '/community', label: 'Community' },
  { href: '/collaborations', label: 'Collaborations' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// Edit this list to add / rename institutes. Add `blurb` / `courses` per institute when available.
// Optional per-institute details shown in the popup: photo (e.g. '/institutes/fgs-campus.webp'), address,
// coordinator (name) and coordinatorPhone. Anything left empty is simply not shown.
export type Institute = {
  name: string; area: string; blurb?: string; logo?: string;
  photo?: string; address?: string; coordinator?: string; coordinatorPhone?: string; mapQuery?: string;
};
export const INSTITUTES: Institute[] = [
  { name: 'Future Gen Skills', area: 'Chuburji', logo: '/institutes/fgs.webp' },
  { name: 'Star Institute', area: 'Iqbal Town', logo: '/institutes/star.webp' },
  { name: 'The Cave Academy', area: 'Township', logo: '/institutes/cave.webp' },
  { name: 'Hajvery Skills Institute', area: 'Riwaz Garden', logo: '/institutes/hajvery.webp' },
];

// Partner profiles. Edit / replace the three "demo" entries with real partners.
// logo, cover (wide photo) and website are optional; leave them out and a neutral fallback is shown.
export type Partner = {
  name: string; kind: string; short: string; about: string;
  logo?: string; cover?: string; website?: string; demo?: boolean;
};
export const PARTNERS: Partner[] = [
  { name: 'YUSRA Foundation', kind: 'Foundation', short: 'Partner for the Digital Marketing with AI training program.',
    about: 'YUSRA Foundation partners with K-Tech to bring the Digital Marketing with AI training program to its community.' },
  { name: 'Demo Partner One', kind: 'College', demo: true, logo: '/partners/demo1-logo.webp', cover: '/partners/demo1-cover.webp', website: 'https://example.com',
    short: 'A sample college partner. Replace this text with a one or two line description.',
    about: 'This is a demo profile. Add the partner\'s full story here: who they are, what they do, and how they work with K-Tech, for example running a free skills seminar and student programs.' },
  { name: 'Demo Partner Two', kind: 'Organization', demo: true, logo: '/partners/demo2-logo.webp', cover: '/partners/demo2-cover.webp', website: 'https://example.com',
    short: 'A sample organization partner. Replace this text with a short description.',
    about: 'This is a demo profile. Describe the organization, its mission and the program you run together.' },
  { name: 'Demo Partner Three', kind: 'Business', demo: true, logo: '/partners/demo3-logo.webp', cover: '/partners/demo3-cover.webp', website: 'https://example.com',
    short: 'A sample business partner. Replace this text with a short description.',
    about: 'This is a demo profile. Describe the company, what it does and how it collaborates with K-Tech, such as hiring interns or joint projects.' },
];
