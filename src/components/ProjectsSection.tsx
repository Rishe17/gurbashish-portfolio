import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Binoculars, Github, X } from 'lucide-react';
import { PROFILE, ProjectCategory, ProjectItem, PROJECTS } from '../data/portfolioData';
import { HoverTile } from './HoverTile';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onSoundClick: () => void;
  activeSkillFilter: string | null;
  onClearSkillFilter: () => void;
}

type FilterOption = 'All' | ProjectCategory;

const BADGE_CLASSES: Record<ProjectItem['badgeTone'], string> = {
  mint: 'border-[var(--accent-mint)]/45 bg-[var(--accent-mint)]/12 text-[var(--accent-mint)]',
  amber: 'border-[#f97316]/45 bg-[#f97316]/12 text-[#f97316]',
  crimson: 'border-[#ff4757]/50 bg-[#ff4757]/12 text-[#ff4757]',
  violet: 'border-[#8b5cf6]/45 bg-[#8b5cf6]/12 text-[#a78bfa]',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onSoundClick,
  activeSkillFilter,
  onClearSkillFilter,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const counts = useMemo(
    () => ({
      All: PROJECTS.length,
      'AI & ML': PROJECTS.filter((p) => p.categories.includes('AI & ML')).length,
      'Backend & Data': PROJECTS.filter((p) => p.categories.includes('Backend & Data')).length,
      'Systems & Telemetry': PROJECTS.filter((p) => p.categories.includes('Systems & Telemetry')).length,
    }),
    [],
  );

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCat = activeFilter === 'All' || p.categories.includes(activeFilter);
      const matchesSkill =
        !activeSkillFilter ||
        p.stack.some((s) => s.toLowerCase().includes(activeSkillFilter.toLowerCase())) ||
        p.fullDescription.toLowerCase().includes(activeSkillFilter.toLowerCase());
      return matchesCat && matchesSkill;
    });
  }, [activeFilter, activeSkillFilter]);

  const tabs: FilterOption[] = ['All', 'AI & ML', 'Backend & Data', 'Systems & Telemetry'];

  return (
    <section id="work" className="reveal-section scroll-mt-24 py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
              02 / Selected Engineering Work
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Featured builds &amp; <span className="text-[var(--accent-mint)]">repositories.</span>
            </h2>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github.com/Rishe17</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Filter Pills + Optional Active Skill Filter Pill */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const selected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    onSoundClick();
                    setActiveFilter(tab);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs transition-all cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent-mint-solid)] text-[#04120e] font-bold shadow-md shadow-emerald-500/15'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-mint)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{tab === 'All' ? 'All Builds' : tab}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      selected ? 'bg-[#04120e]/15 text-[#04120e]' : 'bg-[var(--bg-primary)] text-[var(--text-muted)]'
                    }`}
                  >
                    {counts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          {activeSkillFilter && (
            <button
              type="button"
              onClick={() => {
                onSoundClick();
                onClearSkillFilter();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-mint)] bg-[var(--accent-mint)]/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-mint)] cursor-pointer"
            >
              <span>Skill: {activeSkillFilter}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* 2-Column Hovering Project Tiles */}
        <div id="projects-grid" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <HoverTile
              key={project.id}
              ribbon={project.ribbonLabel}
              ribbonTone={project.badgeTone}
              className="p-6"
            >
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 pr-14">
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--text-muted)]">
                      {project.buildCode}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                        BADGE_CLASSES[project.badgeTone]
                      }`}
                    >
                      {project.badge}
                    </span>
                    <span className="hidden sm:inline-block font-mono text-[10px] text-[var(--text-muted)]">
                      · {project.domain}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                    <span className="text-[var(--accent-mint)]">{project.titleAccent}</span>
                  </h3>

                  <div className="mt-2 font-mono text-xs font-semibold text-[var(--accent-mint)]">
                    {project.metricHighlight}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSoundClick();
                      onSelectProject(project);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-mint)]/12 border border-[var(--accent-mint)]/35 px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-mint)] transition-colors hover:bg-[var(--accent-mint-solid)] hover:text-[#04120e] cursor-pointer"
                  >
                    <Binoculars className="h-3.5 w-3.5" />
                    <span>Inspect Architecture</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onSoundClick}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </article>
            </HoverTile>
          ))}
        </div>
      </div>
    </section>
  );
};
