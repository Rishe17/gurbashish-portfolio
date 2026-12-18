import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { DualCrossRibbons, SingleAccentRibbon } from './components/MarqueeRibbon';
import { PillNavbar } from './components/PillNavbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE, ProjectItem } from './data/portfolioData';
import { playUiClick } from './utils/sound';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleSoundClick = useCallback(() => {
    playUiClick(soundEnabled);
  }, [soundEnabled]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('light', next === 'light');
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
    playUiClick(soundEnabled, 660);
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playUiClick(true, 740);
      return next;
    });
  }, []);

  const copyEmail = useCallback(async () => {
    playUiClick(soundEnabled, 600);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  }, [soundEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = ['hero', 'about', 'work', 'skills', 'experience', 'contact'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        }
      },
      { threshold: 0.01 },
    );

    document.querySelectorAll('.reveal-section').forEach((el) => revealObserver.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <PillNavbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        theme={theme}
        soundEnabled={soundEnabled}
        onToggleTheme={toggleTheme}
        onToggleSound={toggleSound}
        onOpenCommandPalette={() => {
          handleSoundClick();
          setCommandOpen(true);
        }}
      />

      <main>
        <Hero onCopyEmail={copyEmail} emailCopied={emailCopied} onSoundClick={handleSoundClick} />

        <DualCrossRibbons />

        <AboutSection onSoundClick={handleSoundClick} />

        <ProjectsSection
          onSelectProject={setSelectedProject}
          onSoundClick={handleSoundClick}
          activeSkillFilter={activeSkillFilter}
          onClearSkillFilter={() => setActiveSkillFilter(null)}
        />

        <SkillsSection
          onSelectProject={setSelectedProject}
          onFilterProjectsBySkill={(skill) => setActiveSkillFilter(skill)}
          onSoundClick={handleSoundClick}
        />

        <SingleAccentRibbon />

        <ExperienceSection />
        <ContactSection onCopyEmail={copyEmail} emailCopied={emailCopied} onSoundClick={handleSoundClick} />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onCopyEmail={copyEmail}
        onToggleTheme={toggleTheme}
        onToggleSound={toggleSound}
      />
    </div>
  );
}

export default App;
