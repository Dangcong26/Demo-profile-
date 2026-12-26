import { ArrowUp, Github, Mail } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { navItems } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();
  const github = personalInfo.socials.find((s) => s.id === 'github');

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
        <div className="text-center md:text-left">
          <a href="#home" className="font-display text-lg font-bold text-[var(--text-primary)]">
            {personalInfo.siteName}
            <span className="text-gradient">.</span>
          </a>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            © {year} {personalInfo.fullName} · {personalInfo.universityShort} ({personalInfo.cohort})
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--text-secondary)]" aria-label="Liên kết chân trang">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition-colors hover:text-[var(--accent-cyan)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {github?.url && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#home"
            aria-label="Lên đầu trang"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-gradient-to-br from-[var(--accent-blue)]/15 to-[var(--accent-cyan)]/15 text-[var(--accent-cyan)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
