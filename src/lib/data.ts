// ─────────────────────────────────────────────
// DATA.TS — All portfolio content
// Replace placeholders with your actual info
// ─────────────────────────────────────────────

// ── PERSONAL INFO ──────────────────────────────
export const PERSONAL = {
  name: 'Chaitanya Bonthu',
  initials: 'CB',
  title: 'Full-Stack Developer & Backend Engineer',
  subtitle: 'CSE Undergraduate — Batch of 2026',
  tagline: 'I build scalable backend systems, developer tools, and AI-powered applications.',
  email: 'chaitanyabonthu53@gmail.com', // ← Replace with your actual email
  location: 'Hyderabad, India',
  availability: 'Open to internships & software engineering roles',
  github: 'https://github.com/CHAITANYABONTHU',
  linkedin: 'https://www.linkedin.com/in/chaitanya-bonthu-842009274/',
  leetcode: 'https://leetcode.com/u/chaitanyabonthu_53/',
  resume: '/resume.pdf',
}

// ── METRICS ────────────────────────────────────
export const METRICS = [
  { value: 8, suffix: '+', label: 'Projects Built' },
  { value: 20, suffix: '+', label: 'Technologies' },
  { value: 500, suffix: '+', label: 'Problems Solved' },
  { value: 3, suffix: '', label: 'Years Coding' },
]

// ── ABOUT ──────────────────────────────────────
export const ABOUT = {
  bio: `I'm a Computer Science undergraduate with a strong focus on backend engineering, full-stack development, and applied machine learning. I gravitate toward building systems that are reliable at scale — whether that's a distributed microservice architecture, a real-time collaborative tool, or an AI-driven SaaS product.`,
  bio2: `My engineering philosophy: architect first, build with intention, optimize for maintainability. I care deeply about clean APIs, efficient data pipelines, and developer experience.`,
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    university: 'KL University', // ← Replace with your university
    graduation: '2026',
    gpa: '8.5 / 10', // ← Replace with your GPA
    location: 'Vijayawada, India',
  },
  focus: [
    {
      icon: '⬡',
      title: 'Backend Systems',
      description: 'REST APIs, microservices, Spring Boot, distributed architecture, performance optimization.',
    },
    {
      icon: '⬡',
      title: 'Full-Stack Engineering',
      description: 'React frontends paired with Java/Python backends. End-to-end ownership from schema to UI.',
    },
    {
      icon: '⬡',
      title: 'AI / ML Applications',
      description: 'Classification models, NLP pipelines, integrating ML inference into production services.',
    },
    {
      icon: '⬡',
      title: 'Systems Thinking',
      description: 'Scalability, caching strategies, database optimization, and clean software architecture.',
    },
  ],
}

// ── SKILLS ─────────────────────────────────────
export const SKILLS = [
  {
    category: 'Languages',
    items: [
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg' },
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'Vite', icon: 'https://vitejs.dev/logo.svg' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'REST APIs', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
    ],
  },
  {
    category: 'Tools & DevOps',
    items: [
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
    ],
  },
  {
    category: 'AI / ML',
    items: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { name: 'scikit-learn', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg' },
      { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
      { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    ],
  },
]

// ── PROJECTS ───────────────────────────────────
export type ProjectTag = 'Backend' | 'Full-Stack' | 'AI/ML'

export interface Project {
  id: string
  featured?: boolean
  currentlyBuilding?: boolean
  title: string
  problem: string
  description: string
  features: string[]
  stack: string[]
  outcome: string
  tags: ProjectTag[]
  github: string
  live?: string
  architecture?: string  // short description of architecture for drawer
  challenges?: string[]
}

export const PROJECTS: Project[] = [
  {
    id: 'distributed-crawler',
    featured: true,
    title: 'Distributed Web Crawler',
    problem: 'Single-threaded crawlers cannot scale to millions of URLs — they bottleneck at I/O and can\'t recover from partial failures.',
    description: 'A horizontally scalable, fault-tolerant web crawler built on a microservices architecture. Decomposes crawling, parsing, storage, and scheduling into independent services communicating via REST and message queues.',
    features: [
      'Concurrent crawling with configurable thread pools per node',
      'URL frontier management with priority queue and deduplication',
      'Distributed coordination via Spring Boot microservices',
      'Politeness policy with configurable crawl delay per domain',
      'HTML parsing, metadata extraction, and structured storage',
      'Health dashboard with real-time crawl statistics',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'REST APIs', 'Multithreading'],
    outcome: 'Achieved 10× throughput over single-process crawlers in benchmarks. Successfully indexed 50K+ pages in test runs.',
    tags: ['Backend'],
    github: 'https://github.com/CHAITANYABONTHU', // ← Replace with actual repo
    architecture: 'Coordinator service dispatches URLs to worker nodes. Workers fetch, parse HTML with Jsoup, and push results to the storage service. A URL frontier service manages deduplication via a bloom filter and priority queue. All services containerized with Docker.',
    challenges: [
      'Preventing crawl traps (infinite redirect loops)',
      'Distributed deduplication without a centralized bottleneck',
      'Respecting robots.txt across thousands of domains concurrently',
    ],
  },
  {
    id: 'ai-saas-platform',
    currentlyBuilding: true,
    title: 'AI-Powered SaaS Platform',
    problem: 'Teams need intelligent document analysis and summarization at scale but existing SaaS solutions are expensive and hard to self-host.',
    description: 'A multi-tenant SaaS platform for AI-driven document intelligence — ingestion, classification, summarization, and Q&A over private document corpora.',
    features: [
      'Multi-tenant architecture with per-workspace isolation',
      'Document ingestion pipeline: PDF, DOCX, markdown',
      'LLM-backed summarization and semantic Q&A',
      'REST API with JWT authentication and role-based access',
      'Usage analytics dashboard per workspace',
      'Subscription billing integration (Stripe)',
    ],
    stack: ['React', 'Spring Boot', 'Python', 'FastAPI', 'MySQL', 'Docker', 'Tailwind CSS'],
    outcome: 'Currently in development — targeting MVP launch with 3 pilot workspaces.',
    tags: ['Full-Stack', 'AI/ML'],
    github: 'https://github.com/CHAITANYABONTHU',
    architecture: 'React frontend → Spring Boot API gateway → Python FastAPI ML service for inference. MySQL for relational data, separate object storage for documents. JWT auth with refresh tokens and RBAC middleware.',
    challenges: [
      'Efficient chunking strategy for long documents before embedding',
      'Latency management between Java gateway and Python ML service',
    ],
  },
  {
    id: 'collab-editor',
    title: 'Real-Time Collaborative Code Editor',
    problem: 'Existing collaborative editors either lack code-specific features or require heavy infrastructure for synchronization.',
    description: 'A browser-based code editor supporting real-time multi-user collaboration with syntax highlighting, live cursor tracking, and execution.',
    features: [
      'Real-time co-editing via WebSocket (STOMP/SockJS)',
      'Operational transformation for conflict-free concurrent edits',
      'Monaco editor integration with 10+ language support',
      'Room-based sessions with shareable links',
      'In-browser code execution via sandboxed evaluation',
      'Chat sidebar with participant avatars',
    ],
    stack: ['React', 'Spring Boot', 'WebSocket', 'JavaScript', 'MySQL'],
    outcome: 'Successfully demoed with 5 simultaneous users with sub-100ms sync latency.',
    tags: ['Full-Stack', 'Backend'],
    github: 'https://github.com/CHAITANYABONTHU',
    architecture: 'Spring Boot WebSocket server manages room state. OT algorithm resolves concurrent edits server-side. React frontend uses Monaco editor with custom cursor overlays. Sessions persisted in MySQL.',
    challenges: [
      'Implementing OT to handle interleaved insert/delete operations',
      'Cursor position sync as document length changes under concurrent edits',
    ],
  },
  {
    id: 'ml-classifier',
    title: 'Healthcare ML Classification System',
    problem: 'Early detection of health conditions is often delayed due to lack of accessible prediction tools for common indicators.',
    description: 'An end-to-end machine learning pipeline for multi-disease health risk prediction, deployed as a REST API with a React dashboard.',
    features: [
      'Multi-model approach: diabetes, heart disease, and cancer risk prediction',
      'Feature engineering pipeline with data normalization and outlier handling',
      'Model selection: Random Forest, SVM, XGBoost — evaluated with cross-validation',
      'FastAPI REST endpoint for real-time inference',
      'React dashboard for patient data entry and result visualization',
      'Explainability: SHAP values shown per prediction',
    ],
    stack: ['Python', 'scikit-learn', 'FastAPI', 'React', 'Pandas', 'NumPy'],
    outcome: '89% accuracy on held-out test set (diabetes classifier). Deployed locally for academic demo.',
    tags: ['AI/ML', 'Full-Stack'],
    github: 'https://github.com/CHAITANYABONTHU',
    architecture: 'Scikit-learn training pipeline → serialized models via joblib → FastAPI serving inference. React frontend sends patient vitals, receives risk score and feature attribution. All data stays local (no external API calls).',
    challenges: [
      'Class imbalance in medical datasets — solved with SMOTE oversampling',
      'Communicating model confidence vs. prediction to non-technical users',
    ],
  },
  {
    id: 'chat-app',
    title: 'Real-Time Chat Application',
    problem: 'Building a reliable real-time messaging system requires handling concurrent connections, message persistence, and delivery guarantees.',
    description: 'A full-stack real-time messaging platform with WebSocket-based bidirectional communication, JWT authentication, and a React UI.',
    features: [
      'WebSocket messaging with STOMP protocol',
      'JWT auth with secure refresh token flow',
      'One-on-one and group chat rooms',
      'Message persistence in MySQL with pagination',
      'Online presence indicators',
      'Responsive dark/light UI',
    ],
    stack: ['Spring Boot', 'React', 'WebSocket', 'MySQL', 'JWT', 'Tailwind CSS'],
    outcome: 'Handles 100+ concurrent WebSocket connections in local testing.',
    tags: ['Full-Stack', 'Backend'],
    github: 'https://github.com/CHAITANYABONTHU',
  },
]

// ── EXPERIENCE / TIMELINE ───────────────────────
export const EXPERIENCE = [
  {
    type: 'education',
    title: 'B.Tech, Computer Science & Engineering',
    org: 'KL University', // ← Replace
    period: '2022 – 2026',
    description: 'Focus on algorithms, distributed systems, databases, and software engineering. Active in coding clubs and hackathons.',
    tags: ['Java', 'Data Structures', 'DBMS', 'OS', 'Networks'],
  },
  {
    type: 'project',
    title: 'Distributed Web Crawler — Capstone Project',
    org: 'Self-directed',
    period: '2025',
    description: 'Led architecture and implementation of a horizontally scalable web crawler as a solo capstone project. Mentored by faculty advisor.',
    tags: ['Spring Boot', 'Microservices', 'Docker'],
  },
  {
    type: 'hackathon',
    title: 'Smart India Hackathon — Participant',
    org: 'Government of India',
    period: '2024',
    description: 'Competed in SIH 2024 with a team of 6, building an AI-powered solution for agricultural yield prediction under time-constrained conditions.',
    tags: ['Python', 'ML', 'Team Collaboration'],
  },
  {
    type: 'education',
    title: 'Intermediate (12th Grade) — MPC',
    org: 'Sri Chaitanya Junior College', // ← Replace if needed
    period: '2020 – 2022',
    description: 'Mathematics, Physics, Chemistry stream. Strong foundation in analytical reasoning.',
    tags: [],
  },
]

// ── ACHIEVEMENTS ───────────────────────────────
export const ACHIEVEMENTS = [
  {
    icon: '🏆',
    title: 'Smart India Hackathon 2024',
    description: 'Competed in one of India\'s largest hackathons with 5M+ participants.',
  },
  {
    icon: '⭐',
    title: 'LeetCode 500+ Problems',
    description: 'Consistent problem solver with focus on arrays, graphs, and dynamic programming.',
    link: 'https://leetcode.com/u/chaitanyabonthu_53/',
    linkLabel: 'LeetCode Profile',
  },
  {
    icon: '📜',
    title: 'Java Full-Stack Certification',
    description: 'Completed industry certification in Java full-stack development (Spring Boot + React).',
  },
  {
    icon: '🤖',
    title: 'Machine Learning Specialization',
    description: 'Completed ML specialization coursework covering supervised learning, neural nets, and model deployment.',
  },
  {
    icon: '🔗',
    title: 'Open Source Contributions',
    description: 'Active GitHub profile with personal projects, code reviews, and open contributions.',
    link: 'https://github.com/CHAITANYABONTHU',
    linkLabel: 'GitHub Profile',
  },
]

// ── TECH MARQUEE (subset for display) ──────────
export const MARQUEE_ITEMS = [
  'Java', 'Spring Boot', 'React', 'TypeScript', 'Python', 'FastAPI',
  'MySQL', 'Docker', 'Git', 'REST APIs', 'Machine Learning', 'Tailwind CSS',
  'WebSocket', 'Microservices', 'MongoDB', 'scikit-learn', 'Node.js', 'Redis',
]
