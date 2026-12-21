export type ProjectCategory = 'AI & ML' | 'Backend & Data' | 'Systems & Telemetry';

export interface ArchitectureNode {
  name: string;
  module: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  buildCode: string;
  ribbonLabel?: string;
  title: string;
  titleAccent: string;
  badge: string;
  badgeTone: 'mint' | 'amber' | 'crimson' | 'violet';
  domain: string;
  categories: ProjectCategory[];
  metricHighlight: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  architectureNodes: ArchitectureNode[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
    tag: string;
    usedIn: string[];
  }[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  type: 'Internship' | 'Academics & Leadership';
  ribbonLabel?: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
  badges: string[];
}

export interface SimulatorScenario {
  id: string;
  tabLabel: string;
  title: string;
  endpoint: string;
  actionLabel: string;
  steps: {
    stage: string;
    status: 'OK' | 'WARN' | 'RECOVERED';
    metric: string;
    log: string;
  }[];
}

export const PROFILE = {
  name: 'Gurbashish Sena Nayak',
  firstName: 'Gurbashish',
  handle: 'gurbashish',
  roleBadge: 'AI · Backend · Data',
  statusText: 'Open to SDE, GenAI & Data Engineering Roles · Bengaluru & Remote',
  location: 'Bengaluru, Karnataka, India',
  email: 'gurbashishsenanayak17@gmail.com',
  phone: '+91-7657026287',
  github: 'https://github.com/Rishe17',
  linkedin: 'https://linkedin.com/in/gurbashish-sena-nayak',
  resumePdfPath: `${import.meta.env.BASE_URL}Gurbashish_Sena_Nayak_Resume.pdf`,
  college: 'MVJ College of Engineering',
  degree: 'B.Tech. in Computer Science & Engineering',
  graduation: 'Expected June 2027',
  gpa: '8.89 / 10.0',
};

export const HERO_METRICS = [
  { label: 'Core Engineering Builds', value: '4', sub: 'AI, CDC & Telemetry' },
  { label: 'RAG Self-Healing', value: '94%', sub: 'LangGraph Reflector' },
  { label: 'CDC Buffer Rate', value: '300K+', sub: 'events/sec ingestion' },
  { label: 'B.Tech. CSE GPA', value: '8.89', sub: 'MVJCE · Class of 2027' },
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'rag',
    tabLabel: '01 RAG Loop',
    title: 'Autonomous Multi-Agent RAG Engine',
    endpoint: 'POST /api/v1/query/stream (SSE)',
    actionLabel: 'Simulate Self-Healing Query',
    steps: [
      {
        stage: 'Planner',
        status: 'OK',
        metric: '18ms',
        log: 'Decomposed query into SQL + Qdrant hybrid vector sub-tasks',
      },
      {
        stage: 'Executor',
        status: 'WARN',
        metric: 'SQL Err',
        log: 'SQLite tool caught schema mismatch ("no such column: rev_q4")',
      },
      {
        stage: 'Reflector',
        status: 'RECOVERED',
        metric: 'Retry #1',
        log: 'Evaluator routed diagnostic feedback -> Planner rewrote valid SQL',
      },
      {
        stage: 'vLLM Stream',
        status: 'OK',
        metric: '138ms TTFT',
        log: 'Cross-encoder reranked top-3 chunks (89% precision) via SSE',
      },
    ],
  },
  {
    id: 'sensefusion',
    tabLabel: '02 SenseFusion',
    title: 'CanSat Missing-Sensor AI + EKF',
    endpoint: 'WS /ws/stream @ 5–20 Hz',
    actionLabel: 'Inject GPS Dropout + Recover',
    steps: [
      {
        stage: 'Fault Injector',
        status: 'WARN',
        metric: 'GPS=0.00',
        log: 'Simulated 40-tick GPS dropout + barometer noise burst (high NIS)',
      },
      {
        stage: 'AI Ensemble',
        status: 'OK',
        metric: 'var_alea+epist',
        log: '5-model Temporal MLP bridged missing altitude from 8-step IMU history',
      },
      {
        stage: 'Hybrid EKF',
        status: 'OK',
        metric: '0.460m RMSE',
        log: 'Split Conformal q_90 widened CI band · Mode -> CAUTIOUS_AI_BRIDGE',
      },
      {
        stage: 'RTS Smoother',
        status: 'RECOVERED',
        metric: '1.25 NEES',
        log: 'Sensor returned -> Backward RTS pass refined outage trajectory',
      },
    ],
  },
  {
    id: 'cdc',
    tabLabel: '03 Distributed CDC',
    title: 'Distributed CDC & Schema Evolution Engine',
    endpoint: 'STREAMING INGESTION + POSTGRESQL',
    actionLabel: 'Trigger Burst & Schema Drift',
    steps: [
      {
        stage: 'Zero-Trust Gate',
        status: 'OK',
        metric: 'HMAC-SHA256',
        log: 'Token-bucket rate limiter + 100% tamper check · PII masked pre-persist',
      },
      {
        stage: 'Priority Buffer',
        status: 'OK',
        metric: '300K+ ev/s',
        log: 'Decoupled worker pool flushed micro-batches at 15,700+ records/sec',
      },
      {
        stage: 'Schema Engine',
        status: 'RECOVERED',
        metric: '<15ms DDL',
        log: 'Detected new upstream column -> non-blocking ALTER TABLE ADD COLUMN',
      },
      {
        stage: 'DLQ Isolation',
        status: 'OK',
        metric: '0% Downtime',
        log: 'Corrupted records isolated to Dead-Letter Queue without halting ingestion',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'autonomous-rag-engine',
    buildCode: 'BUILD // 01',
    ribbonLabel: 'FLAGSHIP',
    title: 'Autonomous ',
    titleAccent: 'RAG Engine',
    badge: 'LANGGRAPH + VLLM',
    badgeTone: 'mint',
    domain: 'Agentic AI & Retrieval',
    categories: ['AI & ML', 'Backend & Data'],
    metricHighlight: '89% Top-3 Precision · 94% Self-Healing · <150ms Stream',
    shortDescription:
      'Asynchronous multi-agent RAG microservice (Planner, Executor, Evaluator) over 10,000+ enterprise documents and SQL records with Qdrant hybrid search and vLLM SSE streaming.',
    fullDescription:
      'Architected a production-grade GenAI microservice and cyclic LangGraph StateGraph orchestration engine. Unlike brittle linear RAG chains, an Evaluator guardrail intercepts SQL errors or low-relevance retrievals and routes diagnostics through a Reflector node back to the Planner—achieving 94% self-healing error recovery and 40% lower Time-to-First-Token (TTFT) under 50+ concurrent requests.',
    highlights: [
      'Cyclic LangGraph StateGraph coordinating Planner, Executor, Evaluator, and Reflector agents.',
      'Qdrant dense vector search + lexical cross-encoder reranking achieving 89% top-3 precision (+35% lift).',
      'vLLM PagedAttention serving with FastAPI Server-Sent Events (SSE) for sub-150ms stream latency.',
      'Multi-tool dispatch across SQLite enterprise databases, Qdrant collections, and a Python compute sandbox.',
    ],
    stack: ['Python', 'LangGraph', 'vLLM', 'Qdrant', 'FastAPI', 'SSE', 'SQLite'],
    githubUrl: 'https://github.com/Rishe17/autonomous_agent_rag_engine',
    architectureNodes: [
      {
        name: 'FastAPI / SSE',
        module: 'server/main.py',
        detail: 'Exposes /api/v1/query/stream Server-Sent Events and /api/v1/documents/ingest endpoints.',
      },
      {
        name: 'Planner Node',
        module: 'agents/workflow.py',
        detail: 'Decomposes complex multi-hop prompts into SQL, Qdrant vector, or Python sandbox tasks.',
      },
      {
        name: 'Tool Executor',
        module: 'tools/tool_registry.py',
        detail: 'Dispatches live queries across SQLite enterprise tables, Qdrant hybrid search, and compute sandbox.',
      },
      {
        name: 'Evaluator & Reflector',
        module: 'agents/state.py',
        detail: 'Detects SQL errors or hallucinations and injects diagnostics back into Planner (94% recovery).',
      },
      {
        name: 'vLLM Synthesizer',
        module: 'llm/client.py',
        detail: 'PagedAttention & continuous batching reducing TTFT by 40% under 50+ concurrent streams.',
      },
    ],
  },
  {
    id: 'cansat-sense-fusion',
    buildCode: 'BUILD // 02',
    ribbonLabel: 'SENSOR AI',
    title: 'Cognitive CanSat — ',
    titleAccent: 'SenseFusion',
    badge: 'CONFORMAL AI + EKF',
    badgeTone: 'amber',
    domain: 'Aerospace & Uncertainty AI',
    categories: ['AI & ML', 'Systems & Telemetry'],
    metricHighlight: '7.38m Fault RMSE · 1.25 NEES · 0.46m GPS-Dropout Error',
    shortDescription:
      'Missing-sensor intelligence engine combining a 4-state Extended Kalman Filter, 5-model heteroscedastic neural ensemble, Split Conformal 90% CI bounds, and an RTS smoother.',
    fullDescription:
      'Built to handle live IMU, barometer, and GPS sensor outages, bias drift, and noise bursts in aerial telemetry. Scores per-sensor reliability (0–1) via NIS (chi-square) and Mahalanobis gating, bridges missing modalities with a 5-model Heteroscedastic Temporal Neural Ensemble, separates OBSERVED vs. AI-INFERRED provenance over WebSockets, and retroactively refines outage windows with a Rauch–Tung–Striebel (RTS) backward smoother.',
    highlights: [
      '4-state Joseph-form EKF [z, vz, b_imu, b_baro] with adaptive R inflation and NIS/Mahalanobis gating.',
      '5-model Heteroscedastic Temporal MLP ensemble estimating aleatoric + epistemic variance from 8-step history.',
      'Mode-Conditional Split Conformal calibration improving fault coverage from 44.6% to 82.8% (NEES 1.25).',
      'FastAPI + /ws/stream real-time telemetry with live fault kill-switches and 6/6 passing pytest suite.',
    ],
    stack: ['Python', 'FastAPI', 'WebSockets', 'NumPy', 'SciPy', 'Scikit-learn', 'Plotly.js'],
    githubUrl: 'https://github.com/Rishe17/cansat-sense-fusion',
    architectureNodes: [
      {
        name: 'Fault Injector',
        module: 'data/fault_injector.py',
        detail: 'Injects live Dropout, Noise Burst, Bias Drift, Stuck, and Latency across IMU, Baro & GPS.',
      },
      {
        name: 'Health Monitor',
        module: 'models/health.py',
        detail: 'Computes 0–1 per-sensor trust via NIS chi-square gating, Mahalanobis distance & lag checks.',
      },
      {
        name: 'Temporal AI Ensemble',
        module: 'models/imputer.py',
        detail: '5-model Heteroscedastic MLP predicting (mu, var_alea + var_epist) from 8-step cross-modal windows.',
      },
      {
        name: 'Hybrid EKF + Conformal',
        module: 'models/ekf.py',
        detail: 'Fuses pseudo-observations into 4-state EKF with calibrated 90% Split Conformal intervals.',
      },
      {
        name: 'RTS Smoother & GCS',
        module: 'api/main.py',
        detail: 'Streams OBSERVED vs. AI-INFERRED traces over /ws/stream and triggers RTS recovery on sensor return.',
      },
    ],
  },
  {
    id: 'cansat-telemetry-pipeline',
    buildCode: 'BUILD // 03',
    ribbonLabel: '50K+ PACKETS',
    title: 'CanSat Telemetry & ',
    titleAccent: 'TinyML Pipeline',
    badge: '50K+ PACKETS',
    badgeTone: 'mint',
    domain: 'Embedded & Telemetry Systems',
    categories: ['Systems & Telemetry', 'Backend & Data'],
    metricHighlight: '50% Lower Latency · 50,000+ IMU/Baro/GPS Sensor Packets',
    shortDescription:
      'Fault-tolerant Python and Java telemetry pipeline ingesting, validating, and persisting 50,000+ real-time IMU, barometer, and GPS sensor packets with sensor fusion and edge TinyML.',
    fullDescription:
      'Engineered an end-to-end flight telemetry architecture bridging physical MPU6050, BMP280, and NEO-6M hardware streams over LoRa SX1278 with relational storage and flight analytics. Enforces packet checksum validation, strict schemas, statistical outlier rejection, and edge TinyML condition assessment—cutting sensor-to-database processing latency and post-flight turnaround by 50%.',
    highlights: [
      'Ingested and persisted 50,000+ real-time IMU, barometric pressure, and GPS frames with zero schema corruption.',
      'Implemented 1D Kalman altitude fusion, checksum verification, and automated packet-gap outlier rejection.',
      'Integrated edge TinyML condition classification and ExtraTrees aerodynamic Venturi calibration.',
      'Cut sensor-to-database processing latency and post-flight analytics turnaround time by 50%.',
    ],
    stack: ['Python', 'Java', 'SQL', 'Pandas', 'NumPy', 'TinyML', 'Arduino / LoRa'],
    githubUrl: 'https://github.com/Maneet-Bhuyan/Cansat',
    architectureNodes: [
      {
        name: 'Hardware Stream',
        module: 'firmware / LoRa SX1278',
        detail: 'Captures MPU6050 IMU, BMP280 barometer, and NEO-6M GPS telemetry at 115200 baud.',
      },
      {
        name: 'Validation Gate',
        module: 'Java + Python Ingestor',
        detail: 'Enforces checksum verification, packet schema contracts, and statistical outlier rejection.',
      },
      {
        name: 'Sensor Fusion',
        module: 'Kinematics & Calibration',
        detail: 'Combines 1D Kalman altitude filtering with ExtraTrees Venturi correction.',
      },
      {
        name: 'Edge TinyML',
        module: 'Condition Classifier',
        detail: 'Assesses flight state and anomaly signatures directly on telemetry frames.',
      },
      {
        name: 'Relational Store',
        module: 'SQL Telemetry DB',
        detail: 'Persists 50,000+ validated packets with 50% faster post-flight analytics turnaround.',
      },
    ],
  },
  {
    id: 'distributed-cdc-ingestion-engine',
    buildCode: 'BUILD // 04',
    ribbonLabel: '300K+ EV/S',
    title: 'Distributed CDC ',
    titleAccent: 'Ingestion Engine',
    badge: '<15MS DDL DRIFT',
    badgeTone: 'crimson',
    domain: 'Data Engineering & CDC',
    categories: ['Backend & Data', 'Systems & Telemetry'],
    metricHighlight: '300K+ Events/s · 15.7K Writes/s · Auto ALTER TABLE DDL',
    shortDescription:
      'Event-driven Change Data Capture (CDC) streaming engine with dynamic schema drift propagation, token-bucket rate limiting, HMAC verification, and multi-threaded micro-batching.',
    fullDescription:
      'Built to mirror enterprise CDC ingestion platforms. Inspects live streaming payloads for schema drift and dynamically propagates non-blocking ALTER TABLE DDL statements in under 15ms without pausing ingestion, backed by token-bucket rate limiting, HMAC-SHA256 verification, PII masking, and priority-queued batch workers.',
    highlights: [
      'Dynamic Schema Drift Detector generating non-blocking ALTER TABLE ADD COLUMN DDL in <15ms.',
      '300,000+ events/sec buffer ingestion and 15,700+ records/sec vectorized database persistence.',
      'Token-bucket rate limiter, HMAC-SHA256 payload authentication, and fintech PII sanitization.',
      'Dead-Letter Queue (DLQ) isolation ensuring zero downtime on malformed upstream events.',
    ],
    stack: ['Python', 'Java', 'PostgreSQL', 'SQLite', 'Docker', 'CDC', 'Rate Limiter'],
    githubUrl: 'https://github.com/Rishe17/distributed_cdc_ingestion_engine',
    architectureNodes: [
      {
        name: 'Rate Limiter',
        module: 'core/security.py',
        detail: 'Token-bucket ingestion gate smoothing erratic webhook bursts against DoS spikes.',
      },
      {
        name: 'HMAC + PII Masker',
        module: 'core/security.py',
        detail: 'Cryptographic payload validation + card/email redaction prior to persistence.',
      },
      {
        name: 'Worker Pool',
        module: 'core/pipeline.py',
        detail: 'Producer-consumer priority queues flushing micro-batches at 15,700+ records/sec.',
      },
      {
        name: 'Schema Detector',
        module: 'core/schema_engine.py',
        detail: 'Detects new payload attributes and runs non-blocking ALTER TABLE DDL in <15ms.',
      },
      {
        name: 'Destination + DLQ',
        module: 'PostgreSQL / SQLite',
        detail: 'Atomic batch commits with corrupted-record isolation into a Dead-Letter Queue.',
      },
    ],
  },
];

export const SKILL_MATRIX: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI, Agents & ML',
    subtitle: 'Agentic workflows, serving & predictive modeling',
    items: [
      { name: 'LangGraph', detail: 'Cyclic StateGraphs', tag: 'AGENTS', usedIn: ['autonomous-rag-engine'] },
      { name: 'LlamaIndex / RAG', detail: 'Hybrid Retrieval', tag: 'GENAI', usedIn: ['autonomous-rag-engine'] },
      { name: 'vLLM', detail: 'PagedAttention Serving', tag: 'INFERENCE', usedIn: ['autonomous-rag-engine'] },
      { name: 'Qdrant', detail: 'Vector + Reranking', tag: 'VECTOR DB', usedIn: ['autonomous-rag-engine'] },
      { name: 'PyTorch & Hugging Face', detail: 'Neural Nets & Embeddings', tag: 'DEEP ML', usedIn: ['autonomous-rag-engine', 'cansat-sense-fusion'] },
      { name: 'Scikit-learn & TinyML', detail: 'NLP & Edge Inference', tag: 'CLASSICAL', usedIn: ['cansat-sense-fusion', 'cansat-telemetry-pipeline'] },
    ],
  },
  {
    id: 'languages',
    title: 'Core Languages',
    subtitle: 'Systems, backend services & query engines',
    items: [
      { name: 'Python', detail: 'Async, ML & ETL', tag: 'PRIMARY', usedIn: ['autonomous-rag-engine', 'cansat-sense-fusion', 'cansat-telemetry-pipeline', 'distributed-cdc-ingestion-engine'] },
      { name: 'Java', detail: 'Telemetry & Spring', tag: 'SYSTEMS', usedIn: ['cansat-telemetry-pipeline', 'distributed-cdc-ingestion-engine'] },
      { name: 'PostgreSQL', detail: 'Relational & CDC', tag: 'SQL', usedIn: ['distributed-cdc-ingestion-engine'] },
      { name: 'MySQL / SQLite', detail: 'Relational Sync', tag: 'RDBMS', usedIn: ['autonomous-rag-engine', 'distributed-cdc-ingestion-engine', 'cansat-telemetry-pipeline'] },
      { name: 'Bash', detail: 'Automation & Ops', tag: 'SHELL', usedIn: ['cansat-sense-fusion', 'distributed-cdc-ingestion-engine'] },
      { name: 'TypeScript / JS', detail: 'Dashboards & UI', tag: 'WEB', usedIn: ['cansat-sense-fusion'] },
    ],
  },
  {
    id: 'backend-data',
    title: 'Backend & Data Pipelines',
    subtitle: 'High-throughput ingestion, APIs & streaming',
    items: [
      { name: 'FastAPI', detail: 'SSE & WebSockets', tag: 'API', usedIn: ['autonomous-rag-engine', 'cansat-sense-fusion'] },
      { name: 'Spring Boot', detail: 'Enterprise Java APIs', tag: 'MICROSVC', usedIn: ['distributed-cdc-ingestion-engine'] },
      { name: 'ETL / ELT Pipelines', detail: 'Schema Evolution', tag: 'DATA', usedIn: ['distributed-cdc-ingestion-engine', 'cansat-telemetry-pipeline'] },
      { name: 'CDC & DLQ', detail: 'Fault Isolation', tag: 'STREAM', usedIn: ['distributed-cdc-ingestion-engine'] },
      { name: 'Pandas & NumPy', detail: 'Vectorized Ops', tag: 'ANALYTICS', usedIn: ['cansat-sense-fusion', 'cansat-telemetry-pipeline'] },
      { name: 'RESTful APIs', detail: 'WhatsApp & Webhooks', tag: 'INTEGRATION', usedIn: ['autonomous-rag-engine', 'distributed-cdc-ingestion-engine'] },
    ],
  },
  {
    id: 'tooling-systems',
    title: 'Systems, Infra & Sensors',
    subtitle: 'Containerization, telemetry & developer workflow',
    items: [
      { name: 'Docker', detail: 'Multi-Container Apps', tag: 'CONTAINERS', usedIn: ['distributed-cdc-ingestion-engine'] },
      { name: 'Linux (Ubuntu)', detail: 'CLI & Services', tag: 'OS', usedIn: ['autonomous-rag-engine', 'distributed-cdc-ingestion-engine'] },
      { name: 'Git & GitHub', detail: 'Version Control', tag: 'VCS', usedIn: ['autonomous-rag-engine', 'cansat-sense-fusion', 'distributed-cdc-ingestion-engine'] },
      { name: 'Postman & Pytest', detail: 'API & Integration QA', tag: 'TESTING', usedIn: ['cansat-sense-fusion', 'autonomous-rag-engine'] },
      { name: 'HMAC-SHA256', detail: 'Zero-Trust Ingestion', tag: 'SECURITY', usedIn: ['distributed-cdc-ingestion-engine'] },
      { name: 'Sensor Fusion / EKF', detail: 'IMU, Baro & GPS', tag: 'TELEMETRY', usedIn: ['cansat-sense-fusion', 'cansat-telemetry-pipeline'] },
    ],
  },
];

export const IMPACT_TILES = [
  { metric: '+25%', label: 'B2C Sales Lift', detail: 'Automated WhatsApp Business API & Python ETL at Swarna Raisins' },
  { metric: '-45%', label: 'Manual Triage', detail: 'Enterprise NLP preprocessing & classification pipelines at BEL' },
  { metric: '~20h/wk', label: 'Ops Time Saved', detail: '99.9% consistent relational SQL synchronization workflows' },
  { metric: '2,000+', label: 'Students Reached', detail: 'Technical bootcamps & hackathons led via GDG on Campus' },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'swarna-raisins',
    period: 'JAN 2026 – MAR 2026',
    type: 'Internship',
    ribbonLabel: 'INTERNSHIP',
    role: 'Automation & Systems Growth Intern',
    organization: 'Swarna Raisins',
    location: 'Bengaluru, India',
    highlights: [
      'Architected automated Python ETL and notification workflows integrating RESTful APIs (WhatsApp Business API) with order-tracking validation schemas, eliminating manual distributor follow-ups and contributing to a 25% increase in B2C sales conversions.',
      'Engineered and maintained relational SQL database synchronization pipelines, automating operational workflows to save ~20 hours/week while ensuring 99.9% data consistency.',
    ],
    badges: ['Python ETL', 'WhatsApp Business API', 'SQL Sync', '+25% B2C Conversions'],
  },
  {
    id: 'bel-internship',
    period: 'SEP 2025 – OCT 2025',
    type: 'Internship',
    ribbonLabel: 'DEFENCE PSU',
    role: 'Machine Learning & NLP Intern',
    organization: 'Bharat Electronics Limited (BEL)',
    location: 'Bengaluru, India',
    highlights: [
      'Built Python NLP pipelines using Scikit-learn, Pandas, and NumPy with automated text preprocessing, tokenization, and vectorization to ingest, parse, and classify unstructured enterprise documents, reducing manual triage time by 45%.',
      'Evaluated multi-class classification models across precision, recall, and F1-score benchmarks to automate categorization across unstructured corpora, boosting information retrieval speed by 30%+.',
    ],
    badges: ['Python NLP', 'Scikit-learn', 'Multi-Class Eval', '-45% Triage Time'],
  },
  {
    id: 'mvjce-education',
    period: '2023 – EXPECTED JUNE 2027',
    type: 'Academics & Leadership',
    ribbonLabel: '1ST / 40+ TEAMS',
    role: 'B.Tech. in Computer Science & Engineering',
    organization: 'MVJ College of Engineering',
    location: 'Bengaluru, Karnataka',
    highlights: [
      'Maintaining an 8.89 / 10.0 GPA with focused coursework and systems research in backend engineering, Generative AI, cryptography, and real-time telemetry architectures.',
      'Winner (1st of 40+ Teams), MVJCE Ideathon 2024 — Awarded 1st place for building an innovative, scalable technical prototype evaluated on engineering complexity.',
      'Community Organizer, Google Developer Groups (GDG) on Campus — Organized technical bootcamps, workshops, and hackathons reaching 2,000+ students.',
    ],
    badges: ['GPA: 8.89 / 10.0', '1st Place · MVJCE Ideathon 2024', 'GDG on Campus Organizer (2,000+ Students)'],
  },
];

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  help: [
    'Commands: help, whoami, skills, projects, experience, metrics, contact, clear',
    'Tip: Press Cmd/Ctrl + K anytime for the Spotlight Command Palette.',
  ],
  whoami: [
    'gurbashish@dev-box:~$ id',
    'Name     : Gurbashish Sena Nayak',
    'Focus    : Backend Engineering · Generative AI · High-Throughput Data Systems',
    'Education: B.Tech CSE @ MVJ College of Engineering (GPA 8.89/10.0, 2027)',
    'Location : Bengaluru, India',
  ],
  skills: [
    '[Languages]      Python, Java, SQL (PostgreSQL, MySQL), Bash',
    '[AI & ML]        LangGraph, LlamaIndex, vLLM, PyTorch, Hugging Face, Scikit-learn, RAG, Qdrant, TinyML',
    '[Backend & Data] FastAPI, Spring Boot, RESTful APIs, ETL/ELT Pipelines, CDC, Pandas, NumPy',
    '[Dev Tools]      Git, Linux, Docker, Postman, Pytest',
  ],
  projects: [
    '01. Autonomous RAG Engine      -> LangGraph + vLLM + Qdrant (89% top-3 precision, 94% recovery)',
    '02. CanSat SenseFusion         -> 4-State EKF + Conformal AI (7.38m fault RMSE, 1.25 NEES)',
    '03. CanSat Telemetry Pipeline  -> 50K+ IMU/Baro/GPS packets, 50% lower latency',
    '04. Distributed CDC Pipeline   -> 300K+ events/s, <15ms dynamic ALTER TABLE DDL',
  ],
  experience: [
    '• Swarna Raisins (Jan–Mar 2026) — Automation & Systems Growth Intern (+25% B2C sales, ~20 hrs/wk saved)',
    '• Bharat Electronics Ltd. / BEL (Sep–Oct 2025) — ML & NLP Intern (-45% manual triage, +30% retrieval speed)',
    '• MVJCE Ideathon 2024 — Winner (1st of 40+ Teams) | GDG on Campus Organizer (2,000+ students)',
  ],
  metrics: [
    '✓ 94% self-healing error recovery in multi-agent LangGraph RAG',
    '✓ 300,000+ events/sec CDC buffer & 15,700+ writes/sec DB throughput',
    '✓ 99.9% SQL sync consistency & ~20 hours/week saved via Python ETL',
    '✓ 50% sensor-to-database latency reduction across 50,000+ telemetry packets',
  ],
  contact: [
    'Email   : gurbashishsenanayak17@gmail.com',
    'Phone   : +91-7657026287',
    'GitHub  : https://github.com/Rishe17',
    'LinkedIn: https://linkedin.com/in/gurbashish-sena-nayak',
  ],
};
