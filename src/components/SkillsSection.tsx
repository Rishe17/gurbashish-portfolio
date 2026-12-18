import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { ProjectItem, PROJECTS, SKILL_MATRIX } from '../data/portfolioData';
import { HoverTile } from './HoverTile';

interface SkillsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onFilterProjectsBySkill: (skillName: string) => void;
  onSoundClick: () => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  onSelectProject,
  onFilterProjectsBySkill,
  onSoundClick,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; usedIn: string[] } | null>(null);

  const visibleCategories = useMemo(() => {
    if (selectedCategory === 'all') return SKILL_MATRIX;
    return SKILL_MATRIX.filter((c) => c.id === selectedCategory);
  }, [selectedCategory]);

  const matchingProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return PROJECTS.filter((p) => selectedSkill.usedIn.includes(p.id));
  }, [selectedSkill]);

  return (
    <section id="skills" className="reveal-section scroll-mt-24 py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
              03 / Production Toolkit
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Interactive Tech <span className="text-[var(--accent-mint)]">Matrix.</span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-xs text-[var(--accent-mint)]">
            <Sparkles className="h-3.5 w-3.5" />
            Click any skill tile to trace builds
          </span>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              onSoundClick();
              setSelectedCategory('all');
            }}
            className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[var(--accent-mint-solid)] font-bold text-[#04120e]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-mint)]'
            }`}
          >
            All Domains
          </button>
          {SKILL_MATRIX.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSoundClick();
                setSelectedCategory(cat.id);
              }}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[var(--accent-mint-solid)] font-bold text-[#04120e]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-mint)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Interactive Skill-to-Project Tracer Bar */}
        {selectedSkill && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-[var(--accent-mint)]">
                {selectedSkill.name} used in:
              </span>
              {matchingProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    onSoundClick();
                    onSelectProject(proj);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-mint)]/40 bg-[var(--bg-card)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
                >
                  <span>
                    {proj.title}
                    {proj.titleAccent}
                  </span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              ))}
            </div>

            <a
              href="#work"
              onClick={() => {
                onSoundClick();
                onFilterProjectsBySkill(selectedSkill.name.split(' ')[0]);
              }}
              className="font-mono text-xs font-semibold text-[var(--accent-mint)] hover:underline"
            >
              Filter Projects Section →
            </a>
          </div>
        )}

        {/* Hovering Matrix Cards */}
        <div className={`grid grid-cols-1 gap-6 ${visibleCategories.length > 1 ? 'lg:grid-cols-2' : ''}`}>
          {visibleCategories.map((category) => (
            <HoverTile key={category.id} className="p-6">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">{category.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{category.subtitle}</p>
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-mint)]">
                  {category.items.length} TOOLS
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.items.map((item) => {
                  const isActive = selectedSkill?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        onSoundClick();
                        setSelectedSkill(isActive ? null : { name: item.name, usedIn: item.usedIn });
                      }}
                      className={`group rounded-xl border p-3 text-left transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
                        isActive
                          ? 'border-[var(--accent-mint)] bg-[var(--accent-mint)]/12 shadow-md'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 hover:border-[var(--accent-mint)]/60 hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--accent-mint)]">
                          {item.tag}
                        </span>
                        <span className="font-mono text-[9px] text-[var(--text-muted)]">
                          {item.usedIn.length}x
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{item.name}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{item.detail}</div>
                    </button>
                  );
                })}
              </div>
            </HoverTile>
          ))}
        </div>
      </div>
    </section>
  );
};
