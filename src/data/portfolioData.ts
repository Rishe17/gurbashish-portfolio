export interface Project {
  id: string;
  title: string;
  metric: string;
  summary: string;
  technical: string;
  tags: readonly [string, string, string];
  githubUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  impact: string;
}

export interface StackRow {
  label: string;
  items: string;
}

export const PROFILE = {
  name: 'Gurbashish Sena Nayak',
  availability:
    "B.E. CSE '27 · Open to Immediate Onsite/Remote Internships & Full-Time PPO (Bengaluru / IST-Flexible / Open to Relocation)",
  headline: 'Software & Applied AI Engineer — Backend, Data Systems & ML',
  pitch:
    'I build high-throughput backend pipelines, production RAG systems, and applied ML models that cut latency and automate operations.',
  email: 'gurbashishsenanayak17@gmail.com',
  github: 'https://github.com/Rishe17',
  linkedin: 'https://linkedin.com/in/gurbashish-sena-nayak',
  resumeUrl: `${import.meta.env.BASE_URL}Gurbashish_Sena_Nayak_Resume.pdf`,
} as const;

export const PROOF_METRICS = [
  '15K+ rec/sec CDC Pipeline',
  '89% Top-3 RAG Precision',
  'BEL & Swarna Raisins Intern',
  '8.89 GPA · Class of 2027',
] as const;

export const PROJECTS: readonly Project[] = [
  {
    id: 'autonomous-rag-engine',
    title: 'Autonomous Multi-Agent RAG Engine',
    metric: '89% top-3 retrieval precision',
    summary:
      'Built a multi-step document Q&A engine that reduces hallucinated answers across large knowledge bases.',
    technical:
      'Cyclic LangGraph StateGraph (Planner, Executor, Evaluator) over SQLite and Qdrant hybrid search with cross-encoder reranking and vLLM SSE streaming (<150ms TTFT, 94% error recovery).',
    tags: ['Python', 'LangGraph', 'Qdrant'],
    githubUrl: 'https://github.com/Rishe17/autonomous_agent_rag_engine',
  },
  {
    id: 'distributed-cdc-pipeline',
    title: 'Distributed CDC Streaming Pipeline',
    metric: '15,000+ records/sec throughput',
    summary:
      'Real-time database sync and transaction ingestion pipeline engineered for zero-drop reliability.',
    technical:
      'Multi-threaded micro-batch ingestion (300K+ events/sec buffer) with HMAC-SHA256 verification, token-bucket rate limiting, non-blocking schema updates, and dead-letter queue isolation.',
    tags: ['Python', 'SQL', 'Docker'],
    githubUrl: 'https://github.com/Rishe17/distributed_cdc_ingestion_engine',
  },
  {
    id: 'cansat-telemetry-pipeline',
    title: 'Cognitive CanSat & Telemetry Pipeline',
    metric: '50K+ flight packets · 0.903m altitude RMSE · 93.04% ML accuracy',
    summary:
      'End-to-end flight data processing and real-time landing prediction system.',
    technical:
      'FastAPI and SQLite telemetry backend fusing IMU, barometer, and GPS streams with adaptive Kalman filtering, a 5-model outage-bridging ensemble, and edge TinyML classification (50% lower latency).',
    tags: ['FastAPI', 'SQLite', 'TinyML'],
    githubUrl: 'https://github.com/Rishe17/cansat-sense-fusion',
  },
  {
    id: 'revealed-lab',
    title: 'Revealed (revealed-lab)',
    metric: '0.35 → 0.98 NDCG@5',
    summary:
      'Behavioral matchmaking re-ranking engine evaluated across 3,875 profiles.',
    technical:
      'Two-stage retrieval and re-ranking pipeline pairing FAISS dense candidate search with PyTorch behavioral scoring, raising top-5 ranking quality from 0.35 to 0.98 NDCG@5.',
    tags: ['PyTorch', 'FAISS', 'Python'],
    // TODO: Replace with direct repository URL once confirmed public.
    githubUrl: 'https://github.com/Rishe17',
  },
];

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'bel',
    company: 'Bharat Electronics Limited (BEL)',
    role: 'ML & NLP Intern',
    period: 'Sep – Oct 2025',
    location: 'Bengaluru',
    impact:
      'Built Python text-preprocessing and multi-class classification pipelines (Scikit-learn, Pandas, NumPy) to sort enterprise documents automatically, cutting manual triage time by 45% and boosting retrieval speed by 30%+.',
  },
  {
    id: 'swarna-raisins',
    company: 'Swarna Raisins',
    role: 'Python & SQL Data Engineering Intern',
    period: 'Jan – Mar 2026',
    location: 'Bengaluru',
    impact:
      'Automated Python ETL workflows, WhatsApp Business API order alerts, and SQL sync jobs—saving ~20 hours/week at 99.9% consistency and contributing to a 25% lift in B2C sales conversions.',
  },
];

export const CORE_STACK: readonly StackRow[] = [
  { label: 'Languages', items: 'Python, C++, Java, SQL' },
  { label: 'Backend & Data', items: 'FastAPI, PostgreSQL, SQLite, Docker, CDC Streaming' },
  { label: 'AI & ML', items: 'PyTorch, LangGraph, vLLM, Qdrant, FAISS, Scikit-learn' },
  { label: 'Systems & Tools', items: 'Linux/Windows, Git, GitHub Actions, Open3D' },
];
