import React from 'react';
import { Briefcase, Download, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE, TIMELINE } from '../data/portfolioData';
import { HoverTile } from './HoverTile';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="reveal-section scroll-mt-24 py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
              04 / Experience &amp; Education
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Internships, academics &amp; <span className="text-[var(--accent-mint)]">leadership.</span>
            </h2>
          </div>

          <a
            href={PROFILE.resumePdfPath}
            download="Gurbashish_Sena_Nayak_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-mint)] transition-colors hover:bg-[var(--accent-mint-solid)] hover:text-[#04120e]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Résumé (PDF)</span>
          </a>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[var(--accent-mint)] before:via-[var(--border-strong)] before:to-transparent">
          {TIMELINE.map((entry) => (
            <div key={entry.id} className="relative">
              <span className="absolute -left-[19px] sm:-left-[23px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-mint)] bg-[var(--bg-primary)] shadow-[0_0_12px_rgba(147,245,188,0.65)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)]" />
              </span>

              <HoverTile
                ribbon={entry.ribbonLabel}
                ribbonTone={entry.id === 'bel-internship' ? 'amber' : 'mint'}
                className="p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pr-16">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold tracking-wider text-[var(--accent-mint)]">
                      {entry.period}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                      {entry.type === 'Internship' ? (
                        <Briefcase className="h-3 w-3 text-[var(--accent-mint)]" />
                      ) : (
                        <GraduationCap className="h-3 w-3 text-[var(--accent-mint)]" />
                      )}
                      {entry.type}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3" />
                    {entry.location}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
                  {entry.role} <span className="text-[var(--accent-mint)]">@ {entry.organization}</span>
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {entry.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-mint)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-0.5 font-mono text-[11px] text-[var(--accent-mint)]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </HoverTile>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
