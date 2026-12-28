// Single source of truth for everything shown on the site.
// Edit text, numbers and links here; the page layout reads from this file.

export const profile = {
  name: 'Harshithkumar T',
  role: 'AI & Python Full-Stack Engineer',
  // Roles I am open to. Shown in the hero and the contact section.
  openTo: [
    'AI Engineer',
    'Generative AI Engineer',
    'Agentic AI Engineer',
    'AI Application Engineer',
    'Python Full-Stack Developer',
    'Forward Deployed Engineer (FDE)',
  ],
  photo: '/harshithkumar-t.jpg',
  location: 'Bengaluru, India',
  // The hero types these out one after another: "I build <focus> ..."
  focus: ['LLM agents', 'RAG pipelines', 'multi-agent workflows', 'full-stack AI products'],
  headlineTail: 'then measure whether they actually work.',
  summary:
    'Software Engineer Intern on the founding engineering team at BOOMO, working on payments and operations tooling. I ship AI systems with tests, evaluation numbers and live demos behind them.',
  email: 'harshithkumart20@gmail.com',
  phoneDisplay: '+91 72042 90612',
  phoneHref: 'tel:+917204290612',
  github: 'https://github.com/harshithkumarT',
  linkedin: 'https://www.linkedin.com/in/harshithkumar-t/',
  resume: '/Harshithkumar_T_AI_Engineer_Resume.pdf',
};

export const proof = [
  { value: '430+', label: 'automated tests on AgentFlow' },
  { value: '0.98', label: 'MRR on retrieval evaluation' },
  { value: '150+', label: 'DSA problems solved' },
  { value: '8.67', label: 'CGPA out of 10' },
];

export const experience = [
  {
    company: 'BOOMO',
    title: 'Software Engineer Intern',
    period: 'Nov 2026 – Present',
    location: 'Bengaluru',
    note: 'Founding engineering team · DPIIT-recognised startup',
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
  kind: string;
  tagline: string;
  problem: string;
  solution: string;
  metrics: { value: string; label: string }[];
  flow: { title: string; detail: string }[];
  points: string[];
  stack: string[];
  links: { label: 'Live demo' | 'GitHub'; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'AgentFlow',
    kind: 'Multi-agent workflow automation',
    tagline: 'LLM agents that run multi-step jobs and pause for human approval.',
    problem:
      'Long agent workflows break in boring ways: a worker sits blocked while a human decides, an email goes out twice after a retry, or the progress stream drops events when the browser reconnects.',
    solution:
      'AgentFlow runs 4 LLM agents across an 8-node LangGraph graph. When a step needs sign-off the run is saved and the worker is released, then picked up again once a person approves. Progress streams to the browser as it happens.',
    metrics: [
      { value: '4', label: 'LLM agents across 8 graph nodes' },
      { value: '430+', label: 'automated tests' },
      { value: '~0.1 s', label: 'live progress, 0 events lost on reconnect' },
    ],
    flow: [
      { title: 'Submit', detail: 'A task enters the FastAPI backend and is queued on Celery.' },
      { title: 'Agents run', detail: '4 agents work through 8 LangGraph nodes.' },
      { title: 'Pause', detail: 'State is saved while a human reviews. No worker is held.' },
      { title: 'Resume', detail: 'Approval restarts the run and streams the result live.' },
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
      {
        label: 'Live demo',
        href: 'https://multi-agent-workflow-automation-system-vcrzizt3w.vercel.app/',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/harshithkumarT/Multi-Agent-Workflow-Automation-System',
      },
    ],
  },
  {
    name: 'Advanced RAG Pipeline',
    kind: 'Hybrid search and cited answers',
    tagline: 'Document question answering that cites its sources and refuses when the answer is not there.',
    problem:
      'Plain vector search misses exact terms, and an LLM will happily answer a question the documents never covered. Both make a RAG system hard to trust.',
    solution:
      'Every question runs through BM25 keyword search and vector search together, then a cross-encoder reranks the results. Generation only starts if the best match clears a relevance threshold, and each claim in the answer is tied to a source quote.',
    metrics: [
      { value: '100%', label: 'hit rate on a 38-question evaluation set' },
      { value: '0.98', label: 'MRR with cross-encoder reranking' },
      { value: '2–4 s', label: 'to a cited, streamed answer' },
    ],
    flow: [
      { title: 'Retrieve', detail: 'BM25 and ChromaDB vector search run on the same question.' },
      { title: 'Rerank', detail: 'A cross-encoder reorders the merged candidates.' },
      { title: 'Gate', detail: 'Below the relevance threshold, the system refuses to answer.' },
      { title: 'Answer', detail: 'Gemini or Groq streams an answer with citations.' },
    ],
    points: [
      'Achieved a 100% hit rate and 0.98 MRR on a 38-question evaluation set by combining BM25 and vector search (ChromaDB) with cross-encoder reranking.',
      'Reached 100% refusal accuracy on unanswerable questions by gating generation on a calibrated relevance threshold, and checked every claim against a verbatim source quote.',
      'Delivered cited answers in 2–4 seconds by streaming a FastAPI backend to a Next.js frontend, with Gemini/Groq support, model fallback, 179 automated tests and CI quality gates.',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Next.js', 'Docker'],
    links: [{ label: 'GitHub', href: 'https://github.com/harshithkumarT/Advanced_RAG_Pipeline' }],
  },
  {
    name: 'AI Interview Simulator',
    kind: 'Mock interviews with a feedback engine',
    tagline: 'Timed mock interviews with AI scoring across DSA, System Design and HR rounds.',
    problem:
      'Practising for interviews alone gives you no clock, no interviewer and no honest feedback on how an answer actually landed.',
    solution:
      'Pick a round, answer by typing or speaking against a timer, and get each answer scored on clarity, confidence, correctness and communication. Results build into analytics that show progress over time.',
    metrics: [
      { value: '3', label: 'round types: DSA, System Design, HR' },
      { value: '4', label: 'scoring dimensions per answer' },
      { value: '2', label: 'answer modes: text or audio' },
    ],
    flow: [
      { title: 'Pick a round', detail: 'DSA, System Design or HR, each on a timer.' },
      { title: 'Answer', detail: 'Type the answer or record it as audio.' },
      { title: 'Score', detail: 'The OpenAI API grades it on four dimensions.' },
      { title: 'Track', detail: 'Analytics show how scores change across sessions.' },
    ],
    points: [
      'Built an AI mock interview platform with timed DSA, System Design and HR rounds, answered in text or audio.',
      'Scores answers on clarity, confidence, correctness and communication, with progress analytics.',
      'React and Zustand frontend on a Node.js and Express API, with PostgreSQL storage and JWT authentication.',
    ],
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'Node.js',
      'Express',
      'PostgreSQL',
      'OpenAI API',
      'JWT',
    ],
    links: [
      { label: 'Live demo', href: 'https://ai-simulater-and-feedback-engine-frontend.onrender.com' },
      {
        label: 'GitHub',
        href: 'https://github.com/harshithkumarT/ai-simulater-and-feedback-engine',
      },
    ],
  },
  {
    name: 'AI Code Review System',
    kind: 'Multi-tenant review platform',
    tagline: 'AI reviews for pasted code, uploaded files and GitHub pull requests.',
    problem:
      'An LLM review can take a while and a provider can fail halfway. Running it inside the web request means timeouts and a user staring at a spinner.',
    solution:
      'Reviews are pushed onto a BullMQ queue and handled by background workers. If Gemini fails, the job falls back to OpenAI. Socket.io sends status updates to the browser so the user watches the review move forward.',
    metrics: [
      { value: '3', label: 'inputs: pasted code, files, GitHub PRs' },
      { value: '2', label: 'LLM providers with automatic fallback' },
      { value: 'Live', label: 'status updates over Socket.io' },
    ],
    flow: [
      { title: 'Submit', detail: 'Paste code, upload files or point at a pull request.' },
      { title: 'Queue', detail: 'The job lands on BullMQ, backed by Redis.' },
      { title: 'Review', detail: 'A worker calls Gemini and falls back to OpenAI.' },
      { title: 'Update', detail: 'Socket.io pushes each status change to the browser.' },
    ],
    points: [
      'Built a multi-tenant AI platform that reviews pasted code, uploaded files and GitHub pull requests.',
      'Runs reviews on async BullMQ workers with Gemini-to-OpenAI fallback and live Socket.io status updates.',
      'Packaged with Docker and checked on every push with GitHub Actions.',
    ],
    stack: [
      'Node.js',
      'Express',
      'React',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'Socket.io',
      'Docker',
      'GitHub Actions',
    ],
    links: [
      { label: 'Live demo', href: 'https://code-review-plum-chi.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/harshithkumarT/Code-Review' },
    ],
  },
];

export const skills = [
  { group: 'Programming Languages', items: ['Python', 'JavaScript', 'SQL'] },
  {
    group: 'AI & Generative AI',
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
    issuer: 'Commonwealth Bank, Forage job simulation',
    year: '2026',
  },
];

export const achievements = [
  'Solved 150+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks.',
];

export const languages = ['English (Professional)', 'Kannada (Native)', 'Telugu (Understand)'];
