export const profile = {
  name: 'Ojingwa Daniel Nmesoma',
  shortName: 'Ojingwa Daniel',
  role: 'Software Developer',
  location: 'Abuja, Nigeria',
  available: 'Available for work',
  intro: 'I build and test software end to end, from web and mobile interfaces to APIs, databases, and the systems behind them.',
  bio: [
    'I’m a software developer based in Abuja, Nigeria. I’ve built marketplaces, payment platforms, and business websites, and worked across mobile apps, APIs, and admin tools.',
    'My work also includes software testing, project delivery, and hands-on IT support. I choose tools based on the product and the team, and I care about software that is easy to use, test, and maintain.',
  ],
  philosophy: 'Good software makes the next change easier. I aim to keep interfaces clear, test important workflows, and leave code that another developer can pick up.',
  motto: 'Build for the people who use and maintain it',
  interests: ['Open Source', 'Tech Writing', 'UI/UX Design', 'AI & ML', 'Cloud Computing'],
  highlights: ['Software design and development', 'APIs and data integration', 'Performance and quality assurance', 'Team collaboration and mentoring'],
  resume: process.env.PUBLIC_URL + '/Ojingwa_Daniel_Nmesoma_CV.pdf',
  contact: [
    { label: 'Email', value: 'ojingwadanny@gmail.com', href: 'mailto:ojingwadanny@gmail.com' },
    { label: 'Phone', value: '+234 810 133 8296', href: 'tel:+2348101338296' },
    { label: 'Location', value: 'Abuja, Nigeria', href: 'https://www.google.com/maps/place/Abuja' },
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com/ojingwaDaniel' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniel-ojingwa-0a9450208/' },
    { label: 'X', href: 'https://x.com/OjingwaDaniel' },
  ],
};

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const services = [
  { title: 'Software development', description: 'Build and test web and mobile software, including marketplaces, dashboards, and business tools.' },
  { title: 'APIs and integrations', description: 'Design APIs and databases, and connect workflows such as payments, order tracking, and messaging.' },
  { title: 'On-site IT and event support', description: 'Set up networks, audio-visual equipment, and devices, and troubleshoot technical issues during live events.' },
];
