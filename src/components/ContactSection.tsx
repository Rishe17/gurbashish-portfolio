import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { HoverTile } from './HoverTile';

interface ContactSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onSoundClick: () => void;
}

const TOPICS = ['SDE / Backend Role', 'GenAI / RAG System', 'Data Engineering', 'ML & Telemetry'] as const;

export const ContactSection: React.FC<ContactSectionProps> = ({
  onCopyEmail,
  emailCopied,
  onSoundClick,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');

  const handleDraftGmail = (e: React.FormEvent) => {
    e.preventDefault();
    onSoundClick();
    const subject = encodeURIComponent(`[${topic}] Inquiry from ${name.trim() || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(
      `Hi Gurbashish,\n\nTopic: ${topic}\n\n${message.trim()}\n\nBest,\n${name.trim()}\n${email.trim()}`,
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="reveal-section scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <HoverTile className="rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
                  05 / Get In Touch
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Let&apos;s build something <span className="text-[var(--accent-mint)]">resilient.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Open to Backend, Generative AI, ML Systems, and Data Engineering internships or full-time SDE roles
                  in Bengaluru or remote.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5 transition-colors hover:border-[var(--accent-mint)]">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent-mint)]/30 bg-[var(--accent-mint)]/10 text-[var(--accent-mint)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Direct Email
                      </div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-mint)]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    aria-label="Copy email address"
                    className="ml-2 shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
                  >
                    {emailCopied ? <Check className="h-3.5 w-3.5 text-[var(--accent-mint)]" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5 transition-colors hover:border-[var(--accent-mint)]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent-mint)]/30 bg-[var(--accent-mint)]/10 text-[var(--accent-mint)]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Phone</div>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-mint)]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5 transition-colors hover:border-[var(--accent-mint)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[var(--accent-mint)]" />
                      <span className="font-mono text-xs font-medium text-[var(--text-primary)]">LinkedIn</span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5 transition-colors hover:border-[var(--accent-mint)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[var(--accent-mint)]" />
                      <span className="font-mono text-xs font-medium text-[var(--text-primary)]">GitHub</span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)]/40 p-3.5">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-mint)]" />
                <div className="font-mono text-xs text-[var(--text-secondary)]">
                  Bengaluru, Karnataka, India <span className="text-[var(--text-muted)]">/ Open to Relocation &amp; Remote</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleDraftGmail} className="lg:col-span-7 space-y-4">
              {/* Interactive Topic Pills */}
              <div>
                <div className="font-mono text-xs text-[var(--text-secondary)] mb-2">
                  Select Inquiry Topic
                </div>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => {
                    const active = topic === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          onSoundClick();
                          setTopic(t);
                        }}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-mint-solid)] font-bold text-[#04120e]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-secondary)] hover:border-[var(--accent-mint)]'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5">
                    Your Name <span className="text-[var(--accent-mint)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-mint)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5">
                    Email Address <span className="text-[var(--accent-mint)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-mint)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="contact-message" className="font-mono text-xs text-[var(--text-secondary)]">
                    Message <span className="text-[var(--accent-mint)]">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{message.length} / 1000 characters</span>
                </div>
                <textarea
                  id="contact-message"
                  required
                  maxLength={1000}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-mint)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Pre-fills a Gmail compose window with your selected topic.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-mint-solid)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#04120e] shadow-lg shadow-emerald-500/20 transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Draft in Gmail</span>
                </button>
              </div>
            </form>
          </div>
        </HoverTile>
      </div>
    </section>
  );
};
