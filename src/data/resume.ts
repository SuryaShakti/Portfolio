import type { Resume } from '@/types/resume';

export const RESUME: Resume = {
  $schema: 'https://jsonresume.org/schema',
  basics: {
    name: 'Surya Shakti',
    label: 'Frontend Engineer — React · Next.js · TypeScript',
    email: 'suryashakti.dev@gmail.com',
    phone: '',
    location: { city: 'Gurgaon', country: 'IN', tz: 'GMT+5:30' },
    profiles: [
      { network: 'LinkedIn', url: 'https://linkedin.com/in/suryashakti' },
      { network: 'GitHub', url: 'https://github.com/suryashakti' },
    ],
    status: 'available · remote · Q2 2026',
    summary:
      'Frontend Engineer with 3+ years architecting scalable, high-performance web apps. Drove a 60% runtime improvement, led Micro Frontend architecture at enterprise scale, and compressed multi-month timelines through AI-assisted workflows. Shipped to platforms with 50k+ active users.',
  },
  headline_metrics: {
    runtime_improvement: '60%',
    scope_compression: '6 months → 20 days',
    users_reached: 50000,
    teams_decoupled: 5,
    qa_coverage: '0 → 100% in 1 week',
  },
  experience: [
    {
      company: 'SpectatrAI',
      role: 'Software Development Engineer',
      location: 'Gurugram, IN',
      from: '2025-10',
      to: 'present',
      highlights: [
        'Architected Micro Frontend Module Federation across a legacy app, decoupling 5+ team codebases and improving deployment independence.',
        'Delivered a 60% runtime improvement on an AI-powered hyper-personalised chatbot via profiling, code-splitting, lazy loading, and render optimisations.',
        'Shipped a full AI video & image analysis platform in 20 days (scoped at 6 months) — metadata extraction, full-text video search, social-media insights.',
        'Established a zero-to-production automated QA pipeline with Playwright end-to-end coverage in one week via AI-assisted test generation.',
      ],
    },
    {
      company: 'Alpha BI (client — SpectatrAI)',
      role: 'Software Development Engineer',
      location: 'Gurugram, IN',
      from: '2024-09',
      to: '2025-09',
      highlights: [
        'Delivered frontend features on a sports highlights & fantasy gaming platform serving 50,000+ active users.',
        'Built a Next.js interface for an AI Agents workflow system, cutting manual content-curation effort by ~40%.',
        'Architected complex UI state with Redux + Jotai across large component trees; shipped real-time modules with sub-200ms interaction times.',
      ],
    },
    {
      company: 'Braynix AI',
      role: 'Software Developer',
      location: 'Remote',
      from: '2023-05',
      to: '2024-06',
      highlights: [
        'Built an AI-powered resume builder (React · Node · MongoDB) scaled to 5,000+ users; time-to-resume dropped from hours to under 5 minutes.',
        'Developed an e-commerce & teleconsultation platform with REST APIs + live payments and video-consultation bookings.',
        'Led full-stack delivery of an event-management app — vendor booking, guest lists, digital invites — solo in a 3-month window.',
      ],
    },
  ],
  skills: {
    languages: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Sass'],
    frameworks: ['React', 'Next.js', 'Node.js', 'Tailwind', 'Styled Components', 'Material UI'],
    state: ['Redux', 'Jotai', 'Zustand', 'Context API'],
    testing: ['Playwright', 'Jest', 'React Testing Library'],
    performance: ['Core Web Vitals', 'Code Splitting', 'Lazy Loading', 'SSR/SSG', 'WCAG 2.1'],
    architecture: ['Micro Frontends', 'Module Federation'],
    tooling: ['Git', 'Docker', 'CI/CD', 'Vercel', 'Webpack', 'Vite', 'Figma', 'Jira'],
    backend: ['REST', 'GraphQL', 'MongoDB', 'LLM Integration'],
  },
  education: [
    { degree: 'MCA', school: 'Utkal University', location: 'Bhubaneswar, IN', from: '2021-05', to: '2023-05' },
    { degree: 'BCA', school: 'Utkal University', location: 'Bhubaneswar, IN', from: '2018-07', to: '2021-04' },
  ],
};
