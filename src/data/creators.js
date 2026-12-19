import { asset } from '../config/assets.js';

/* ==========================================================================
   CREATOR PROFILES — fill in your own details.
   Photos: public/assets/creators/<name>/profile.jpg (square works best),
   then set `photo: asset('creators/denver-reyes/profile.jpg')`.
   Anything left as null / empty shows as a clearly marked placeholder.
   ========================================================================== */
export const CREATORS = [
  {
    id: 'denver-reyes',
    name: 'Denver Reyes',
    role: 'Lead developer',
    photo: asset('creators/denver-reyes/denver-reyes.JPG'),
    bio: 'Third-year BSIT student who loves where design meets code — from retro interfaces and poster edits to building things for the web.',
    description: 'Led the project: wrote most of the code for the site and created the Photoshop video tutorial and redesign challenge.',
    contributions: ['Website development', 'Video tutorial', 'Redesign challenge', 'Lesson content', 'Photo, poster and video edits'],
    links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/denver-reyes-919b93322' }],
  },
  {
    id: 'jhayciel-santiago',
    name: 'Jhayciel Santiago',
    role: 'Co-creator',
    photo: asset('creators/jhayciel-santiago/jhayciel-santiago.jpg'),
    bio: 'Third-year BSIT student with an eye for clean, friendly design.',
    description: 'Contributed to parts of the website, helping shape its content and look.',
    contributions: ['Website content', 'Design feedback'],
    links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/jhaycielsantiago' }],
  },
];

export const PROJECT = {
  title: 'Adobo PutoShop',
  description: [
    'Welcome to our interactive multimedia learning environment. This project explores the fundamentals of UI/UX design and demonstrates how Adobe Photoshop can be used to create engaging, functional, and visually appealing digital interfaces.',
    'Developed by Denver Reyes and Jhayciel Santiago, this platform combines academic discussions, practical demonstrations, and multimedia experiences into one interactive learning environment. Through this project, visitors can explore the fundamentals of UI/UX design while discovering how creative tools and design principles contribute to effective digital experiences.',
  ],
  objectives: [
    'Explain the concepts of UI and UX and how they work together.',
    'Introduce Adobe Photoshop and the tools most useful for interface design.',
    'Present a practical, step-by-step workflow for designing a website interface.',
    'Demonstrate design principles through interactive before-and-after examples.',
    'Showcase multimedia elements — text, images, audio, video and animation — in a working website.',
  ],
  purpose: 'To give students a hands-on, explorable alternative to slides and handouts: a learning environment that itself demonstrates the multimedia and design concepts it teaches.',
  acknowledgments: 'Thank you to our COMP 017 – Multimedia instructor, Ma\'am Precious Vasquez for the guidance and feedback to this project.',
};
