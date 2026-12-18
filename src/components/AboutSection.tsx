import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Database, ExternalLink, MapPin, Terminal as TerminalIcon } from 'lucide-react';
import { IMPACT_TILES, PROFILE, TERMINAL_COMMANDS } from '../data/portfolioData';
import { HoverTile } from './HoverTile';

interface AboutSectionProps {
  onSoundClick: () => void;
}

interface HistoryLine {
  id: number;
  command: string;
  output: string[];
}

const QUICK_COMMANDS = ['help', 'whoami', 'skills', 'projects', 'metrics', 'contact', 'clear'] as const;

export const AboutSection: React.FC<AboutSectionProps> = ({ onSoundClick }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryLine[]>([
    {
      id: 1,
      command: 'whoami',
      output: TERMINAL_COMMANDS.whoami,
    },
  ]);
  const historyEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    onSoundClick();

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const output = TERMINAL_COMMANDS[cmd] ?? [
      `bash: ${cmd}: command not found. Try 'help', 'skills', 'projects', 'metrics', or 'contact'.`,
    ];

    setHistory((prev) => [...prev, { id: Date.now() + Math.random(), command: cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <section id="about" className="reveal-section scroll-mt-24 py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
              01 / Background &amp; Impact
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Systems-first engineering. <span className="text-[var(--accent-mint)]">Measurable impact.</span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-mint)]" />
            BENGALURU, INDIA
          </span>
        </div>

        {/* 4 Hovering Impact Tiles */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_TILES.map((tile) => (
            <HoverTile key={tile.label} className="p-5">
              <div className="font-mono text-2xl font-bold text-[var(--accent-mint)]">{tile.metric}</div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{tile.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{tile.detail}</p>
            </HoverTile>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Bash Terminal */}
          <div className="lg:col-span-6">
            <HoverTile className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff4757]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fb923c]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6ee7a8]" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <TerminalIcon className="h-3 w-3 text-[var(--accent-mint)]" />
                  <span>{PROFILE.handle}@dev-box:~/profile</span>
                </div>
                <span className="rounded-full bg-[var(--accent-mint)]/12 px-2 py-0.5 font-mono text-[10px] text-[var(--accent-mint)]">
                  interactive
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 px-4 py-2.5">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto bg-[var(--bg-primary)]/60 p-4 font-mono text-xs leading-relaxed max-h-[320px] min-h-[250px]">
                {history.length === 0 ? (
                  <div className="text-[var(--text-muted)]">
                    Terminal cleared. Type <span className="text-[var(--accent-mint)]">help</span> or click a pill above.
                  </div>
                ) : (
                  history.map((entry) => (
                    <div key={entry.id} className="mb-3">
                      <div className="flex items-center gap-2 text-[var(--accent-mint)]">
                        <span className="text-[var(--text-muted)]">$</span>
                        <span className="font-semibold">{entry.command}</span>
                      </div>
                      <div className="mt-1 space-y-0.5 pl-4 text-[var(--text-secondary)]">
                        {entry.output.map((line, idx) => (
                          <div key={idx} className="break-words">
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
                <div ref={historyEndRef} />
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-2.5 font-mono text-xs"
              >
                <span className="text-[var(--accent-mint)] font-bold">❯</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a command (skills, projects, metrics)..."
                  aria-label="Interactive profile terminal input"
                  className="w-full bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
              </form>
            </HoverTile>
          </div>

          {/* Right: Bio + Focus Tiles */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <p className="text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-2xl">
                Building production-grade backends &amp; agentic AI at{' '}
                <span className="text-[var(--accent-mint)]">{PROFILE.college}</span>.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                Across internships at <strong className="text-[var(--text-primary)]">Swarna Raisins</strong> and{' '}
                <strong className="text-[var(--text-primary)]">Bharat Electronics Limited (BEL)</strong>, I shipped
                automated Python ETL and WhatsApp Business API pipelines that lifted B2C sales conversions by 25% and
                saved ~20 hours/week, plus enterprise NLP classifiers cutting triage time by 45%.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                My systems work spans cyclic <span className="text-[var(--text-primary)]">LangGraph + vLLM + Qdrant</span>{' '}
                RAG loops, conformal Extended Kalman sensor fusion for CanSat telemetry, and 300K+ events/sec
                distributed CDC ingestion pipelines with zero-downtime DDL propagation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <HoverTile className="p-4">
                <div className="flex items-center gap-2 text-[var(--accent-mint)] font-mono text-xs font-bold">
                  <Cpu className="h-4 w-4" />
                  <span>GENAI &amp; APPLIED ML</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Multi-agent LangGraph workflows, Qdrant hybrid retrieval, vLLM streaming, conformal uncertainty, and
                  edge TinyML inference.
                </p>
              </HoverTile>

              <HoverTile className="p-4">
                <div className="flex items-center gap-2 text-[var(--accent-mint)] font-mono text-xs font-bold">
                  <Database className="h-4 w-4" />
                  <span>BACKEND &amp; DATA SYSTEMS</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  FastAPI &amp; Spring Boot APIs, relational SQL pipelines, dynamic CDC schema evolution, DLQs, and
                  HMAC-SHA256 ingestion gates.
                </p>
              </HoverTile>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-[var(--accent-mint)] transition-colors hover:bg-[var(--accent-mint-solid)] hover:text-[#04120e]"
              >
                <span>Direct Email</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a href="#work" className="text-[var(--text-secondary)] hover:text-[var(--accent-mint)]">
                Explore 4 engineering builds →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
