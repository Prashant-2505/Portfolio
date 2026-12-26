export const PROFILE = {
  name: 'Prashant Sharma',
  shortName: 'Prashant',
  initials: 'PS',
  role: 'Backend Engineer',
  company: 'Rupeek Fintech',
  location: 'Bengaluru, India',
  email: 'sharmaprashant2505@gmail.com',
  phone: '+91 8447348741',
  resumePath: 'https://drive.google.com/file/d/1qs8-OQU-Ev1d-MminWM4H5KGarptIAO0/view?usp=sharing',
  heroHeadline: 'Building resilient backend systems & APIs that scale.',
  heroSubheading:
    'Backend engineer with 1.5 years of experience at Rupeek Fintech building distributed services across Java, Spring Boot, MongoDB, Redis, and Node.js. Focused on workflow orchestration, partner lender integrations, and production reliability.',
  summaryParagraphs: [
    'I am a backend engineer with 1.5 years of experience building distributed services for a gold-loan fintech, working across Java, Spring Boot, MongoDB, Redis, and Node.js. After converting from intern to full-time within six months at Rupeek Fintech, I took ownership of partner lender integrations, Camunda and Zeebe workflow orchestration for asynchronous document collection, and the scheme de-linking programme affecting loan pricing.',
    'My core strengths lie in backend systems, API design, idempotent event handling, and production debugging. Outside of work, I enjoy sharpening my algorithmic thinking—holding a 1600+ rating with 800+ problems solved on LeetCode—and contributing to open-source communities like GirlScript Summer of Code.',
  ],
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/prashant-sharma-ab9b0a209/',
      label: 'LinkedIn profile',
    },
    {
      name: 'GitHub',
      href: 'https://github.com/Prashant-2505',
      label: 'GitHub profile',
    },
    {
      name: 'LeetCode',
      href: 'https://leetcode.com/prashant_71200/',
      label: 'LeetCode profile',
    },
    {
      name: 'HackerRank',
      href: 'https://www.hackerrank.com/sharmaprashant23',
      label: 'HackerRank profile',
    },
  ],
};

export const HIGHLIGHTS = [
  { value: '1.5+ yrs', label: 'Backend engineering in fintech' },
  { value: '76% → 100%', label: 'Pricing codebase test coverage' },
  { value: '800+', label: 'LeetCode problems solved' },
  { value: '8.7 CGPA', label: 'B.Tech in Computer Science' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming languages used across backend services and problem solving.',
    items: ['Java', 'JavaScript', 'C++', 'SQL'],
  },
  {
    id: 'backend',
    title: 'Backend & Architecture',
    description: 'Service design, async messaging, and resilient integration patterns.',
    items: [
      'Spring Boot',
      'Node.js',
      'Express.js',
      'REST API design',
      'Microservices',
      'Webhooks',
      'Event-driven architecture',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Workflow',
    description: 'Data stores, caching layers, and stateful workflow orchestration.',
    items: ['MongoDB', 'MySQL', 'Redis', 'Camunda', 'Zeebe', 'BPMN'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Modern UI frameworks for full-stack apps and internal dashboards.',
    items: ['React.js', 'Next.js', 'Vue.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'testing',
    title: 'Testing & Tools',
    description: 'Quality assurance, observability, CMS, and engineering tooling.',
    items: [
      'JUnit',
      'Mockito',
      'SonarQube',
      'Unit Testing',
      'Git',
      'GitHub',
      'Grafana',
      'Postman',
      'Strapi',
      'JIRA',
      'IntelliJ IDEA',
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'rupeek-sde',
    company: 'Rupeek Fintech',
    position: 'Software Development Engineer',
    time: 'September 2025 – Present',
    location: 'Bengaluru, India',
    tags: ['Java', 'Spring Boot', 'Camunda', 'Zeebe', 'Redis', 'Node.js', 'Strapi'],
    highlights: [
      'Designed and implemented a Camunda and Zeebe workflow orchestration for customer document collection across four asynchronous data sources (credit bureau, ITR, GST, Account Aggregator), replacing linear code with pause/resume authentication, per-source retry policies, and Redis-backed status APIs.',
      'Led the loan scheme de-linking programme, splitting a single loan product into separately underwritten secured and unsecured components across two services while preserving backward-compatible APIs; validated the Redis-backed path in parallel against production traffic with zero pricing regressions.',
      'Owned the Yubi partner-lender integration end to end, building outbound application/offer APIs, an authenticated and versioned inbound status webhook, and an idempotent status reconciliation layer handling out-of-order asynchronous updates.',
      'Co-built a direct-to-consumer gold loan marketplace service from scratch in Node.js (booking lifecycle, scheme catalogue, slot booking, BFF layer) and migrated the scheme catalogue to a Strapi headless CMS, enabling same-day rate changes without engineering deployments.',
      'Raised unit test coverage on the highest-risk pricing codebase from 76% to 100%, and replaced a fixed 3.5-second sleep in the underwriting path with a 250ms retry-poll loop, eliminating intermittent failures and reducing request latency.',
    ],
  },
  {
    id: 'rupeek-intern',
    company: 'Rupeek Fintech',
    position: 'Software Development Engineer Intern',
    time: 'April 2025 – August 2025',
    location: 'Bengaluru, India',
    tags: ['Node.js', 'Event-driven', 'REST APIs', 'KYC', 'Geolocation'],
    highlights: [
      'Integrated Niro as a lending partner in the lead pipeline and added event publishing so downstream systems were notified of lead progression instead of polling for changes.',
      'Moved lender presentation data from hardcoded client values into a server-driven schema, allowing lender cards to be updated via configuration rather than mobile app releases.',
      'Integrated a third-party geolocation API to capture customer coordinates for field agent routing and fraud checks, engineered to fail open so vendor outages could not block the signup funnel.',
      'Added dedicated identity document name fields to customer profiles and surfaced them through the KYC verification API, enabling name-match scoring against genuine source data.',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'ggsipu',
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'Guru Gobind Singh Indraprastha University',
    location: 'New Delhi, India',
    time: '2020 – 2024',
    score: '8.7 CGPA',
    coursework: [
      'Data Structures',
      'Algorithms Analysis',
      'Database Management',
      'Operating Systems',
      'Computer Networks',
      'Systems Programming',
      'Computer Architecture',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'leetcode',
    title: '1600+ Rating & 800+ Problems Solved',
    organization: 'LeetCode',
    description:
      'Consistent competitive and algorithmic problem-solving across data structures, dynamic programming, graphs, and system design fundamentals.',
    href: 'https://leetcode.com/prashant_71200/',
    linkLabel: 'View LeetCode profile',
  },
  {
    id: 'gssoc',
    title: 'Open Source Contributor',
    organization: 'GirlScript Summer of Code',
    description:
      'Contributed features and bug fixes across open-source repositories, collaborating through code reviews, issue triage, and pull requests.',
    href: 'https://github.com/Prashant-2505',
    linkLabel: 'View GitHub profile',
  },
];

export const PROJECTS = [
  {
    id: 'preploop',
    title: 'PrepLoop',
    category: 'Featured',
    featured: true,
    image: '/images/preploop.png',
    summary:
      'Software engineering mock interview studio featuring real reported loops from LeetCode, GeeksforGeeks, and Code360, written/code/voice answers, complete solutions, and live AI judging with rubric fallback.',
    tech: ['React', 'Express.js', 'Firebase', 'Gemini AI', 'Cloud Run'],
    liveUrl: 'https://preploop-815803098546.asia-east1.run.app/',
    repoUrl: 'https://github.com/Prashant-2505/preploop',
  },
  {
    id: 'electromart',
    title: 'ElectroMart',
    category: 'Featured',
    featured: true,
    image: '/images/project4.png',
    summary:
      'Full-stack e-commerce application with JWT authentication and an admin dashboard for inventory, order tracking, and customer management; reduced load time through lazy loading.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    liveUrl: 'https://electro-mart.vercel.app/',
    repoUrl: 'https://github.com/Prashant-2505/ElectroMart',
  },
  {
    id: 'project-nest',
    title: 'Project Nest',
    category: 'Featured',
    featured: true,
    image: '/images/project6.png',
    summary:
      'Project management tool with real-time chat, task assignment, and member management, using JWT and Firebase for Google authentication.',
    tech: ['Next.js', 'Node.js', 'Express.js', 'Socket.IO', 'Firebase'],
    liveUrl: 'https://yabbering-lorelei-nq-3d0e2f51.koyeb.app/',
    repoUrl: 'https://github.com/Prashant-2505/projectNest',
  },
  {
    id: 'quicky',
    title: 'Quicky',
    category: 'Real-time',
    featured: false,
    image: '/images/newProject.png',
    summary:
      'Ephemeral one-time chat application built with React and Socket.IO. Users join chat rooms and exchange real-time messages without login or persisted chat history.',
    tech: ['React.js', 'Socket.IO', 'Node.js', 'Express.js'],
    liveUrl: 'https://quick-chat-client-eight.vercel.app/',
    repoUrl: 'https://github.com/Prashant-2505/quick-chat-client',
  },
  {
    id: 'meet-up',
    title: 'Meet Up',
    category: 'Real-time',
    featured: false,
    image: '/images/project5.png',
    summary:
      'Real-time video calling web application using Next.js, Tailwind CSS, Socket.IO signaling, and Peer.js for direct peer-to-peer WebRTC connections.',
    tech: ['Next.js', 'Tailwind CSS', 'Socket.IO', 'Peer.js'],
    liveUrl: 'https://google-meet-clone-py32.onrender.com/',
    repoUrl: 'https://github.com/Prashant-2505/Meet-up',
  },
  {
    id: 'travellers',
    title: 'Travellers',
    category: 'Full-stack',
    featured: false,
    image: '/images/project1.png',
    summary:
      'Travel discovery platform for budget-friendly packages across India, built with React.js, Firebase, and Google authentication for a streamlined booking flow.',
    tech: ['React.js', 'Firebase', 'Google Auth'],
    liveUrl: 'https://travelers-theta.vercel.app/',
    repoUrl: 'https://github.com/Prashant-2505/travelers',
  },
  {
    id: 'vidiscape',
    title: 'Vidiscape',
    category: 'Frontend',
    featured: false,
    image: '/images/project2.png',
    summary:
      'YouTube-inspired video streaming interface built with React.js and Material-UI, powered by the YouTube API for browsing, search, and playback.',
    tech: ['React.js', 'Material-UI', 'YouTube API'],
    liveUrl: 'https://youtube-clone-six-vert.vercel.app/',
    repoUrl: 'https://github.com/Prashant-2505/youtube-clone',
  },
  {
    id: 'wearable',
    title: 'WearAble',
    category: 'Full-stack',
    featured: false,
    image: '/images/project3.png',
    summary:
      'Full-stack clothing e-commerce platform built with MongoDB, Express.js, React.js, and Node.js featuring product browsing, cart state, and authentication.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: null,
    repoUrl: 'https://github.com/Prashant-2505/wearAble',
  },
];
