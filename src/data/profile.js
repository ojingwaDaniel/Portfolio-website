export const profile = {
  name: 'Ojingwa Daniel Nmesoma',
  shortName: 'Ojingwa Daniel',
  role: 'Full-Stack Developer & IT Specialist',
  location: 'Abuja, Nigeria',
  available: 'Available for work',
  intro: 'I build high-performance web and mobile applications with modern technology, with a focus on seamless user experiences and scalable systems.',
  bio: [
    'I’m a Full-Stack Developer and IT Specialist with over 5 years of experience building high-performance web and mobile applications. My journey in tech started with a curiosity for how things work, which evolved into a passion for creating elegant solutions to complex problems.',
    'I specialize in the Laravel ecosystem for robust backends and React for dynamic frontends. I believe in writing clean, maintainable code and continuously learning new technologies to stay at the forefront of web development.',
  ],
  philosophy: 'Code is poetry in motion. Every line tells a story, every function solves a puzzle. I strive to write code that works flawlessly and inspires those who read it.',
  motto: 'Write once, maintain forever',
  interests: ['Open Source', 'Tech Writing', 'UI/UX Design', 'AI & ML', 'Cloud Computing'],
  highlights: ['Full-Stack Architecture Design', 'API Development & Integration', 'Performance Optimization', 'Team Collaboration & Mentoring'],
  resume: process.env.PUBLIC_URL + '/Ojingwa_Daniel_Nmesoma_CV.docx',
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
  { title: 'Web application development', description: 'Responsive React interfaces and Laravel backends, from MVPs to dashboards, marketplaces, and business websites.' },
  { title: 'APIs and integrations', description: 'REST APIs, database design, and integrations such as Paystack payments and WhatsApp ordering.' },
  { title: 'On-site IT and event support', description: 'Network setup, audio-visual systems, device configuration, and troubleshooting during live events.' },
];
