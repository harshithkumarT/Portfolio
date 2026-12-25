// Single source of truth for everything shown on the site.
// Edit text, numbers and links here; the page layout reads from this file.

export const profile = {
  name: 'Harshithkumar T',
  role: 'AI Engineer',
  location: 'Bengaluru, India',
  headline: 'I build LLM agents and retrieval systems, then measure whether they actually work.',
  summary:
    'Software Engineer Intern on the founding engineering team at BOOMO. BCA in Computer Science, 2026.',
  email: 'harshithkumart20@gmail.com',
  phoneDisplay: '+91 72042 90612',
  phoneHref: 'tel:+917204290612',
  github: 'https://github.com/harshithkumarT',
  linkedin: 'https://www.linkedin.com/in/harshithkumar-t/',
  resume: 'https://drive.google.com/file/d/1eDtrGWXo0adClZwzyxMuYiMnvo8ccJxl/view?usp=sharing',
};

export const proof = [
  { value: '430+', label: 'automated tests on AgentFlow, run at $0 API cost' },
  { value: '0.98', label: 'MRR on a 38-question retrieval evaluation' },
  { value: '100%', label: 'refusal accuracy on unanswerable questions' },
  { value: '8.67', label: 'CGPA out of 10, BCA in Computer Science' },
];

export const experience = [
  {
    company: 'BOOMO',
    title: 'Software Engineer Intern',
    period: 'Nov 2026 – Present',
    location: 'Bangalore, Karnataka',
    points: [
      'Working on the founding engineering team of a DPIIT-recognised startup, building product features for real users.',
      'Working on the Razorpay payments module, covering customer payments, refunds, driver payouts and webhook handling.',
      'Building Next.js operations dashboard screens for live order and driver tracking, manual assignment and reports.',
      'Developing driver onboarding and document verification screens.',
      'Supporting backend development with Node.js, TypeScript, Prisma and PostgreSQL.',
    ],
    stack: ['Next.js', 'Node.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Razorpay'],
  },
];

export interface Project {
  name: string;
  summary: string;
  metrics: { value: string; label: string }[];
  points: string[];
  stack: string[];
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'AgentFlow',
    summary:
      'An AI workflow platform where LLM agents run multi-step jobs and pause for human approval.',
    metrics: [
      { value: '4', label: 'LLM agents across 8 graph nodes' },
      { value: '430+', label: 'tests at $0 API cost' },
      { value: '~0.1 s', label: 'live progress, 0 events lost' },
    ],
    points: [
      'Built an AI workflow platform with 4 LLM agents, 8 graph nodes and 2 LLM providers in a 9-service Docker stack.',
      'Engineered durable pause and resume that holds 0 workers during human approvals, at-most-once email delivery per approval across 3 retries, and a reconciler that checks for stuck jobs every 60 seconds.',
      'Validated with 430+ tests at $0 API cost, built an 8-task LLM-judge benchmark scoring 3 quality metrics, and streamed live progress in about 0.1 s with 0 events lost on reconnect.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'Celery',
      'Redis',
      'PostgreSQL',
      'pgvector',
      'Next.js',
      'Docker',
    ],
    links: [
      { label: 'Live', href: 'https://multi-agent-workflow-automation-system-vcrzizt3w.vercel.app/' },
      {
        label: 'GitHub',
        href: 'https://github.com/harshithkumarT/Multi-Agent-Workflow-Automation-System',
      },
    ],
  },
  {
    name: 'Advanced RAG Pipeline with Hybrid Search',
    summary:
      'Document question answering that cites its sources and refuses when the answer is not there.',
    metrics: [
      { value: '100%', label: 'hit rate on 38 questions' },
      { value: '0.98', label: 'MRR with reranking' },
      { value: '2–4 s', label: 'to a cited, streamed answer' },
    ],
    points: [
      'Achieved a 100% hit rate and 0.98 MRR on a 38-question evaluation set by combining BM25 and vector search (ChromaDB) with cross-encoder reranking.',
      'Reached 100% refusal accuracy on unanswerable questions by gating generation on a calibrated relevance threshold, and checked every claim against a verbatim source quote.',
      'Delivered cited answers in 2–4 seconds by streaming a FastAPI backend to a Next.js frontend, with Gemini/Groq support, model fallback, 179 automated tests and CI quality gates.',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Next.js', 'Docker'],
    links: [{ label: 'GitHub', href: 'https://github.com/harshithkumarT/Advanced_RAG_Pipeline' }],
  },
];

export const otherProjects = [
  {
    name: 'AI Interview Simulator',
    href: 'https://ai-simulater-and-feedback-engine-frontend.onrender.com',
  },
  { name: 'Event Management System', href: 'https://event-management-system-02.onrender.com' },
  {
    name: 'AI Code Review System',
    href: 'https://code-review-izf1ulhq7-harshithkumar-ts-projects.vercel.app/',
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'SQL'] },
  {
    group: 'AI / LLM',
    items: ['LangChain', 'LangGraph', 'RAG', 'LLMs', 'MCP', 'Machine Learning (ML)'],
  },
  { group: 'Frameworks', items: ['FastAPI', 'Next.js', 'React.js', 'Express.js'] },
  { group: 'Databases', items: ['PostgreSQL', 'pgvector', 'Redis'] },
  { group: 'DevOps & Testing', items: ['Docker', 'Git', 'GitHub', 'Pytest'] },
];

export const education = {
  school: 'Shri Institute of Engineering College',
  location: 'Tumkur, Karnataka',
  degree: 'BCA in Computer Science',
  date: 'June 2026',
  cgpa: '8.67 / 10',
  coursework: ['Data Structures', 'Operating Systems', 'Databases', 'Computer Networks'],
};

export const certifications = [
  { name: 'Complete Full-Stack Development Bootcamp', issuer: 'Udemy', year: '2025' },
  {
    name: 'Introduction to Software Engineering',
    issuer: 'Commonwealth Bank (Forage job simulation)',
    year: '2026',
  },
];

export const languages = ['English (Professional)', 'Kannada (Native)', 'Telugu (Understand)'];
