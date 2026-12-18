import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, Github, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);

  useEffect(() => {
    setCopiedUrl(false);
    setSelectedNodeIdx(0);
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const activeNode = project.architectureNodes[selectedNodeIdx] ?? project.architectureNodes[0];

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(project.githubUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">{project.buildCode}</span>
            <span className="rounded-full border border-[var(--accent-mint)]/40 bg-[var(--accent-mint)]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-mint)]">
              {project.badge}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              {project.domain}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-full border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 id="project-modal-title" className="mt-4 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          {project.title}
          <span className="text-[var(--accent-mint)]">{project.titleAccent}</span>
        </h3>

        <div className="mt-2 font-mono text-xs font-semibold text-[var(--accent-mint)]">
          {project.metricHighlight}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">{project.fullDescription}</p>

        {/* Interactive Clickable Pipeline Architecture Flow */}
        <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 p-4">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-mint)]">
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5" />
              Interactive Architecture Flow
            </span>
            <span className="text-[10px] font-normal text-[var(--text-muted)]">Click any node to inspect</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {project.architectureNodes.map((node, idx) => {
              const isSelected = idx === selectedNodeIdx;
              return (
                <React.Fragment key={node.name}>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeIdx(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent-mint-solid)] font-bold text-[#04120e]'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-mint)]'
                    }`}
                  >
                    {node.name}
                  </button>
                  {idx < project.architectureNodes.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {activeNode && (
            <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="font-bold text-[var(--text-primary)]">{activeNode.name}</span>
                <span className="rounded-full bg-[var(--accent-mint)]/12 px-2 py-0.5 text-[10px] text-[var(--accent-mint)]">
                  {activeNode.module}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{activeNode.detail}</p>
            </div>
          )}
        </div>

        <div className="mt-6">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Engineering Highlights
          </div>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mint)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Technology Stack
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--accent-mint)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-mint-solid)] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#04120e] transition-transform hover:-translate-y-0.5"
          >
            <Github className="h-4 w-4" />
            <span>View Source on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
          >
            {copiedUrl ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--accent-mint)]" />
                <span className="text-[var(--accent-mint)]">Copied GitHub URL</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy GitHub URL</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
