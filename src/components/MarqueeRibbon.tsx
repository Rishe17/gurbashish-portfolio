import React from 'react';

const TECH_ITEMS = [
  'PYTHON',
  'LANGGRAPH',
  'VLLM',
  'QDRANT',
  'FASTAPI',
  'POSTGRESQL',
  'JAVA',
  'SPRING BOOT',
  'PYTORCH',
  'TINYML',
  'DOCKER',
  'CDC PIPELINES',
];

const IMPACT_ITEMS = [
  '94% SELF-HEALING RAG RECOVERY',
  '300K+ EVENTS/SEC CDC BUFFER',
  '99.9% SQL SYNC CONSISTENCY',
  '+25% B2C SALES CONVERSIONS',
  '-45% MANUAL TRIAGE TIME',
  '1.25 EKF CONFORMAL NEES',
  'MVJCE IDEATHON 1ST / 40+ TEAMS',
  'GDG ORGANIZER · 2,000+ STUDENTS',
];

export const DualCrossRibbons: React.FC = () => {
  return (
    <div className="relative my-2 overflow-hidden py-8 select-none">
      {/* Upper subtle dark ribbon */}
      <div className="ribbon-track -rotate-[1.2deg] border-y border-[var(--border-strong)] bg-[var(--ribbon-dark-bg)] py-2.5 shadow-lg">
        <div className="animate-marquee-right items-center gap-8 font-mono text-xs font-semibold tracking-[0.2em] text-[#93f5bc]">
          {[...TECH_ITEMS, ...TECH_ITEMS].map((item, i) => (
            <span key={`top-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#93f5bc]/60" />
            </span>
          ))}
        </div>
      </div>

      {/* Lower bright mint overlapping ribbon */}
      <div className="ribbon-track -mt-2 rotate-[1.1deg] bg-[var(--accent-mint-solid)] py-2.5 shadow-xl shadow-emerald-950/30">
        <div className="animate-marquee-left items-center gap-8 font-mono text-xs font-bold tracking-[0.18em] text-[#04120e]">
          {[...IMPACT_ITEMS, ...IMPACT_ITEMS].map((item, i) => (
            <span key={`bot-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[10px]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SingleAccentRibbon: React.FC<{ label?: string }> = () => {
  const items = [
    'AUTOMATION & SYSTEMS @ SWARNA RAISINS',
    'ML & NLP INTERN @ BHARAT ELECTRONICS (BEL)',
    'B.TECH CSE (8.89 GPA) @ MVJCE',
    '1ST PLACE · MVJCE IDEATHON 2024',
    'GDG ON CAMPUS ORGANIZER',
  ];

  return (
    <div className="ribbon-track overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-3 select-none">
      <div className="animate-marquee-left items-center gap-10 font-mono text-[11px] font-semibold tracking-[0.2em] text-[var(--accent-mint)]">
        {[...items, ...items].map((item, i) => (
          <span key={`mid-${i}`} className="inline-flex items-center gap-10 whitespace-nowrap">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-mint)]" />
          </span>
        ))}
      </div>
    </div>
  );
};
