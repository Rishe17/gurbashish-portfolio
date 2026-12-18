import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, Download, ExternalLink, FolderCode, Moon, Search, Volume2, X } from 'lucide-react';
import { PROFILE, ProjectItem, PROJECTS } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Actions' | 'External Links';
  label: string;
  hint: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onCopyEmail,
  onToggleTheme,
  onToggleSound,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'nav-hero', group: 'Navigation', label: 'Top / Hero Overview', hint: '#hero', action: () => jump('hero') },
      { id: 'nav-about', group: 'Navigation', label: '01 / Background & Terminal', hint: '#about', action: () => jump('about') },
      { id: 'nav-work', group: 'Navigation', label: '02 / Selected Engineering Builds', hint: '#work', action: () => jump('work') },
      { id: 'nav-skills', group: 'Navigation', label: '03 / The Technology Matrix', hint: '#skills', action: () => jump('skills') },
      { id: 'nav-exp', group: 'Navigation', label: '04 / Experience & Education', hint: '#experience', action: () => jump('experience') },
      { id: 'nav-contact', group: 'Navigation', label: '05 / Contact & Gmail Draft', hint: '#contact', action: () => jump('contact') },

      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects' as const,
        label: `${p.title}${p.titleAccent}`,
        hint: p.buildCode,
        action: () => {
          onClose();
          onSelectProject(p);
        },
      })),

      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Résumé PDF',
        hint: 'PDF',
        action: () => {
          onClose();
          const a = document.createElement('a');
          a.href = PROFILE.resumePdfPath;
          a.download = 'Gurbashish_Sena_Nayak_Resume.pdf';
          a.click();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: 'Toggle Dark / Light Theme',
        hint: 'Theme',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-sound',
        group: 'Actions',
        label: 'Toggle UI Sound Effects',
        hint: 'Audio',
        action: () => {
          onToggleSound();
          onClose();
        },
      },

      {
        id: 'ext-github',
        group: 'External Links',
        label: 'GitHub Profile (@Rishe17)',
        hint: 'github.com',
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        group: 'External Links',
        label: 'LinkedIn Profile',
        hint: 'linkedin.com',
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [onClose, onCopyEmail, onSelectProject, onToggleSound, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  if (!isOpen) return null;

  const groups: PaletteItem['group'][] = ['Navigation', 'Projects', 'Actions', 'External Links'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-20 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--accent-mint)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, builds, or actions..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching commands found.
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div key={group} className="mb-2">
                  <div className="px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                    {group}
                  </div>
                  {groupItems.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isSelected = globalIdx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--accent-mint)]/15 text-[var(--accent-mint)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          {group === 'Projects' && <FolderCode className="h-3.5 w-3.5 opacity-75" />}
                          {group === 'Navigation' && <ArrowRight className="h-3.5 w-3.5 opacity-75" />}
                          {item.id === 'act-resume' && <Download className="h-3.5 w-3.5 opacity-75" />}
                          {item.id === 'act-email' && <Copy className="h-3.5 w-3.5 opacity-75" />}
                          {item.id === 'act-theme' && <Moon className="h-3.5 w-3.5 opacity-75" />}
                          {item.id === 'act-sound' && <Volume2 className="h-3.5 w-3.5 opacity-75" />}
                          {group === 'External Links' && <ExternalLink className="h-3.5 w-3.5 opacity-75" />}
                          <span className="font-medium">{item.label}</span>
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">{item.hint}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Keyboard hints */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
          <span>↑↓ Navigate · ↵ Select · ESC Close</span>
          <span className="text-[var(--accent-mint)]">ETHIACK.THEME :: CMD</span>
        </div>
      </div>
    </div>
  );
};
