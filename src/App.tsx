import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { CORE_STACK, EXPERIENCE, PROFILE, PROJECTS, PROOF_METRICS } from './data/portfolioData';

export function App() {
  const [viewMode, setViewMode] = useState<'summary' | 'technical'>('summary');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5]">
      {/* Minimal Top Header */}
      <header className="border-b border-[#222228] bg-[#0A0A0B]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-[#F4F4F5] hover:text-[#10B981] transition-colors duration-150"
          >
            {PROFILE.name}
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6">
            <a
              href="#work"
              className="text-sm text-[#D4D4D8] hover:text-[#F4F4F5] transition-colors duration-150"
            >
              Work
            </a>
            <a
              href="#experience"
              className="text-sm text-[#D4D4D8] hover:text-[#F4F4F5] transition-colors duration-150"
            >
              Experience
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center rounded-lg bg-[#F4F4F5] px-3.5 text-sm font-medium text-[#0A0A0B] hover:bg-[#D4D4D8] transition-colors duration-150"
            >
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* Scroll 1 — Hero & Immediate Proof */}
        <section className="border-b border-[#222228] pt-16 pb-14">
          <p className="mb-5 flex items-center gap-2.5 text-xs font-medium text-[#D4D4D8] sm:text-sm">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
            <span>{PROFILE.availability}</span>
          </p>

          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-5xl sm:leading-[1.1]">
            {PROFILE.headline}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
            {PROFILE.pitch}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#10B981] px-4 text-sm font-semibold text-[#0A0A0B] hover:bg-[#059669] transition-colors duration-150"
            >
              View Resume
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#222228] bg-[#121215] px-4 text-sm font-medium text-[#F4F4F5] hover:border-[#3F3F46] transition-colors duration-150"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#222228] bg-[#121215] px-4 text-sm font-medium text-[#F4F4F5] hover:border-[#3F3F46] transition-colors duration-150"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>

          {/* 4-item Proof Strip */}
          <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_METRICS.map((metric) => (
              <li
                key={metric}
                className="rounded-lg border border-[#222228] bg-[#121215] px-3.5 py-2.5 font-mono text-xs font-medium text-[#F4F4F5]"
              >
                {metric}
              </li>
            ))}
          </ul>
        </section>

        {/* Scroll 2 — Selected Engineering Work */}
        <section id="work" className="border-b border-[#222228] py-14">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                Selected Engineering Work
              </h2>
              <p className="mt-1 text-sm text-[#D4D4D8]">
                Four flagship systems spanning RAG, streaming data, telemetry, and ML ranking.
              </p>
            </div>

            <div
              role="group"
              aria-label="Project description detail level"
              className="inline-flex self-start rounded-lg border border-[#222228] bg-[#121215] p-0.5 sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                aria-pressed={viewMode === 'summary'}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  viewMode === 'summary'
                    ? 'bg-[#222228] text-[#F4F4F5]'
                    : 'text-[#D4D4D8] hover:text-[#F4F4F5]'
                }`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setViewMode('technical')}
                aria-pressed={viewMode === 'technical'}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  viewMode === 'technical'
                    ? 'bg-[#222228] text-[#F4F4F5]'
                    : 'text-[#D4D4D8] hover:text-[#F4F4F5]'
                }`}
              >
                Technical
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col rounded-lg border border-[#222228] bg-[#121215] p-5 transition-colors duration-150 hover:border-[#3F3F46]"
              >
                <h3 className="text-base font-semibold tracking-tight text-[#F4F4F5]">
                  {project.title}
                </h3>

                <p className="mt-2 inline-flex self-start rounded-lg bg-[#10B981]/12 px-2.5 py-1 font-mono text-xs font-semibold text-[#10B981]">
                  {project.metric}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8]">
                  {viewMode === 'summary' ? project.summary : project.technical}
                </p>

                <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#222228]">
                  <ul className="flex flex-wrap items-center gap-1.5" aria-label="Tech stack">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-lg border border-[#222228] bg-[#0A0A0B] px-2 py-0.5 font-mono text-[11px] text-[#D4D4D8]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-3 text-xs font-medium">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#10B981] hover:underline"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#F4F4F5] hover:text-[#10B981] transition-colors duration-150"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Scroll 3 — Experience, Core Stack & Direct Footer */}
        <section id="experience" className="py-14">
          <h2 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
            Experience
          </h2>

          <div className="mt-5 divide-y divide-[#222228] border-y border-[#222228]">
            {EXPERIENCE.map((item) => (
              <div
                key={item.id}
                className="py-5 grid grid-cols-1 gap-2 md:grid-cols-[260px_1fr] md:gap-6"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F5]">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#D4D4D8]">{item.role}</p>
                  <p className="mt-1 font-mono text-xs text-[#D4D4D8]">
                    {item.period} · {item.location}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#D4D4D8] md:self-center">
                  {item.impact}
                </p>
              </div>
            ))}
          </div>

          {/* Core Stack — 4 flat inline rows */}
          <div className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
              Core Stack
            </h2>
            <dl className="mt-4 divide-y divide-[#222228] border-y border-[#222228]">
              {CORE_STACK.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <dt className="w-40 shrink-0 font-mono text-xs font-medium text-[#D4D4D8]">
                    {row.label}:
                  </dt>
                  <dd className="text-sm text-[#F4F4F5]">{row.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      {/* Single-line Direct Footer */}
      <footer className="border-t border-[#222228] bg-[#0A0A0B]">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-6 py-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F4F5] hover:text-[#10B981] transition-colors duration-150 sm:text-sm"
            >
              <Mail className="h-4 w-4 text-[#10B981]" />
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex h-7 items-center gap-1 rounded-lg border border-[#222228] bg-[#121215] px-2.5 text-xs font-medium text-[#D4D4D8] hover:border-[#3F3F46] hover:text-[#F4F4F5] transition-colors duration-150 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-5 text-sm font-medium text-[#D4D4D8]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F4F4F5] transition-colors duration-150"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F4F4F5] transition-colors duration-150"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
