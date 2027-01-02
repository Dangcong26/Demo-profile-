import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { personalInfo } from '../data/personal';
import type { Theme } from '../hooks/useTheme';
import { scrollToSection } from '../utils/scroll';

export interface NavItem {
  id: string;
  label: string;
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navAvatarFailed, setNavAvatarFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      {/* Ultra-thin scroll progress beam */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#0369A1] via-[#0EA5E9] to-[#7DD3FC]"
        />
      )}

      <div
        className={`mx-auto flex h-[64px] w-full max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'surface-glass shadow-[0_12px_36px_-18px_rgba(2,132,199,0.28)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex min-h-[44px] items-center gap-3 rounded-xl pr-1"
          aria-label={`${personalInfo.siteName} — Về đầu trang`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#075985] via-[#0284C7] to-[#38BDF8] p-[1.5px] shadow-[0_6px_18px_-6px_rgba(2,132,199,0.55)] transition-transform duration-200 group-hover:scale-105">
            {!navAvatarFailed ? (
              <img
                src={personalInfo.avatarUrl}
                alt={`Avatar ${personalInfo.siteName}`}
                onError={() => setNavAvatarFailed(true)}
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-[10px] bg-white object-cover object-top"
              />
            ) : (
              <span className="font-display text-xs font-extrabold tracking-wider text-white">
                {personalInfo.monogram}
              </span>
            )}
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[var(--text-main)]">
            {personalInfo.siteName}
            <span className="text-gradient">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Điều hướng chính"
          className="isolate hidden items-center gap-0.5 lg:flex"
        >
          {navItems.slice(0, -1).map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative rounded-xl px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--text-main)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavGlow"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-glow)] bg-[var(--badge-bg)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-main)] backdrop-blur-md transition-colors hover:border-[var(--border-glow)] hover:text-[var(--highlight-text)]"
            aria-label={theme === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -45, opacity: 0, scale: 0.78 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.78 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-center"
              >
                {theme === 'dark' ? (
                  <Sun className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Moon className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="btn-gradient hidden items-center gap-1.5 rounded-xl px-4 py-2 text-[13.5px] font-semibold lg:inline-flex"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-main)] backdrop-blur-md transition-colors hover:border-[var(--border-glow)] lg:hidden"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -60, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 60, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-center"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[var(--bg-overlay)] backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Menu di động"
              className="surface-glass fixed inset-x-4 top-[88px] z-50 rounded-2xl p-3 shadow-[var(--shadow-modal)] lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                    >
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'chip-accent'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-[#0284C7]" aria-hidden="true" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
