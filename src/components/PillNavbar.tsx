import React from 'react';
import { Command, Download, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface PillNavbarProps {
  activeSection: string;
  scrollProgress: number;
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const PillNavbar: React.FC<PillNavbarProps> = ({
  activeSection,
  scrollProgress,
  theme,
  soundEnabled,
  onToggleTheme,
  onToggleSound,
  onOpenCommandPalette,
}) => {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-3 py-2 shadow-[0_14px_40px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          {/* Hairline progress indicator inside pill top edge */}
          <div className="pointer-events-none absolute inset-x-6 top-0 h-[2px] overflow-hidden rounded-full">
            <div
              className="h-full bg-[var(--accent-mint-solid)] transition-[width] duration-100"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Left: Brand Pill */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 rounded-full bg-[var(--bg-elevated)] py-1 pl-1.5 pr-3.5 border border-[var(--border-subtle)] transition-colors hover:border-[var(--accent-mint)]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-mint-solid)] font-mono text-xs font-bold text-[#04120e] transition-transform group-hover:scale-105">
              G
            </span>
            <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              {PROFILE.firstName}
            </span>
            <span className="hidden xl:inline-block rounded-full bg-[var(--accent-mint)]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-mint)]">
              {PROFILE.roleBadge}
            </span>
          </a>

          {/* Center: Segmented Navigation Pills */}
          <nav
            className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-1"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
                    isActive
                      ? 'bg-[var(--accent-mint-solid)] font-bold text-[#04120e] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Interactive Pills + Light/Dark Sliding Pill */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Command Palette (Ctrl+K)"
              className="flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">K</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundEnabled ? 'UI Sound: ON' : 'UI Sound: OFF'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[var(--accent-mint)]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            {/* Sliding Light / Dark Mode Pill */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="relative flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 font-mono text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-mint)] cursor-pointer"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                  theme === 'dark'
                    ? 'bg-[var(--accent-mint-solid)] text-[#04120e]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                <Moon className="h-3 w-3" />
              </span>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                  theme === 'light'
                    ? 'bg-[var(--accent-mint-solid)] text-[#04120e]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                <Sun className="h-3 w-3" />
              </span>
              <span className="hidden lg:inline pr-1 text-[10px] uppercase tracking-wider text-[var(--accent-mint)]">
                {theme}
              </span>
            </button>

            <a
              href={PROFILE.resumePdfPath}
              download="Gurbashish_Sena_Nayak_Resume.pdf"
              className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--accent-mint-solid)] px-3.5 font-mono text-xs font-bold text-[#04120e] transition-transform hover:scale-[1.03]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Résumé</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
