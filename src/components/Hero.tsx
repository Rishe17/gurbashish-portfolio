import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { HERO_METRICS, PROFILE, SIMULATOR_SCENARIOS } from '../data/portfolioData';
import { CyberCanvas } from './CyberCanvas';
import { HoverTile } from './HoverTile';
import { InteractiveTileBackdrop } from './InteractiveTileBackdrop';

interface HeroProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onSoundClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCopyEmail, emailCopied, onSoundClick }) => {
  const [istTime, setIstTime] = useState<string>('');
  const [scenarioId, setScenarioId] = useState(SIMULATOR_SCENARIOS[0].id);
  const [visibleSteps, setVisibleSteps] = useState<number>(4);
  const [isRunning, setIsRunning] = useState(false);

  const activeScenario =
    SIMULATOR_SCENARIOS.find((s) => s.id === scenarioId) ?? SIMULATOR_SCENARIOS[0];

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST (UTC+5:30)');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const runSimulation = (targetId = scenarioId) => {
    onSoundClick();
    setScenarioId(targetId);
    setVisibleSteps(1);
    setIsRunning(true);

    [2, 3, 4].forEach((stepNum, idx) => {
      window.setTimeout(() => {
        setVisibleSteps(stepNum);
        if (stepNum === 4) setIsRunning(false);
      }, (idx + 1) * 420);
    });
  };

  return (
    <section id="hero" className="relative overflow-hidden pb-14 sm:pb-18">
      {/* Ethiack-style animated pixel bar across the top */}
      <div className="-mt-16 pt-14">
        <CyberCanvas />
      </div>

      {/* Cursor-reactive background tiles */}
      <div className="relative pt-4 sm:pt-6">
        <InteractiveTileBackdrop />

      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--accent-mint-solid), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-4 py-1.5 font-mono text-xs text-[var(--accent-mint)] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-mint-solid)] animate-pulse" />
              <span>{PROFILE.statusText}</span>
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Hi, I&apos;m <span className="text-[var(--accent-mint)]">{PROFILE.firstName}</span> — I engineer{' '}
              <span className="underline decoration-[var(--accent-mint)]/50 decoration-2 underline-offset-8">
                AI agents &amp; data systems.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Computer Science &amp; Engineering undergraduate at{' '}
              <strong className="font-semibold text-[var(--text-primary)]">{PROFILE.college}</strong> (GPA{' '}
              {PROFILE.gpa}). I build self-healing LangGraph RAG microservices, conformal Extended Kalman telemetry
              pipelines, and 300K+ events/sec distributed CDC backends in Python, Java, and PostgreSQL.
            </p>

            {/* Pill Action Group */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={onSoundClick}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-mint-solid)] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#04120e] shadow-lg shadow-emerald-500/20 transition-transform hover:-translate-y-0.5"
              >
                <span>Explore 4 Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePdfPath}
                download="Gurbashish_Sena_Nayak_Resume.pdf"
                onClick={onSoundClick}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Résumé</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-mint)]" />
                    <span className="text-[var(--accent-mint)]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* 4 Hovering KPI Tiles */}
            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {HERO_METRICS.map((m) => (
                <HoverTile key={m.label} className="p-3.5">
                  <div className="font-mono text-2xl font-bold text-[var(--accent-mint)]">{m.value}</div>
                  <div className="mt-1 text-xs font-medium text-[var(--text-primary)]">{m.label}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">{m.sub}</div>
                </HoverTile>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Live Pipeline Simulator */}
          <div className="lg:col-span-5">
            <HoverTile ribbon="INTERACTIVE" ribbonTone="mint" className="p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5 pr-12">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-mint)]">
                  <Terminal className="h-4 w-4" />
                  <span>LIVE ARCHITECTURE SANDBOX</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">{istTime || 'BLR'}</span>
              </div>

              {/* Scenario Pill Selector */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {SIMULATOR_SCENARIOS.map((sc) => {
                  const selected = sc.id === scenarioId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => runSimulation(sc.id)}
                      className={`rounded-full px-3 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                        selected
                          ? 'bg-[var(--accent-mint-solid)] font-bold text-[#04120e]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-secondary)] hover:border-[var(--accent-mint)]'
                      }`}
                    >
                      {sc.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Scenario Header */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-[var(--text-primary)]">
                    {activeScenario.title}
                  </div>
                  <div className="truncate font-mono text-[10px] text-[var(--accent-mint)]">
                    {activeScenario.endpoint}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => runSimulation(scenarioId)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-mint)]/15 border border-[var(--accent-mint)]/40 px-3 py-1.5 font-mono text-[10px] font-bold text-[var(--accent-mint)] transition-colors hover:bg-[var(--accent-mint-solid)] hover:text-[#04120e] cursor-pointer"
                >
                  {isRunning ? <RotateCcw className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3" />}
                  <span>{isRunning ? 'Running' : 'Replay'}</span>
                </button>
              </div>

              {/* Step-by-step live trace */}
              <div className="mt-4 space-y-2.5 min-h-[238px]">
                {activeScenario.steps.slice(0, visibleSteps).map((step) => {
                  const statusStyle =
                    step.status === 'WARN'
                      ? 'border-[#fb923c]/40 bg-[#fb923c]/12 text-[#fb923c]'
                      : step.status === 'RECOVERED'
                        ? 'border-[var(--accent-teal)]/45 bg-[var(--accent-teal)]/12 text-[var(--accent-teal)]'
                        : 'border-[var(--accent-mint)]/40 bg-[var(--accent-mint)]/12 text-[var(--accent-mint)]';

                  return (
                    <div
                      key={step.stage}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 p-3 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-mint)]" />
                          <span className="font-mono text-xs font-bold text-[var(--text-primary)]">{step.stage}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">{step.metric}</span>
                          <span className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold ${statusStyle}`}>
                            {step.status}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {step.log}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1 text-[var(--accent-mint)]">
                  <Sparkles className="h-3 w-3" />
                  Click tabs or Replay to trace live execution
                </span>
                <span>Hover tiles anywhere</span>
              </div>
            </HoverTile>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
