import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../App';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/88 dark:bg-[#000118]/82 backdrop-blur-xl border-b border-slate-200/80 dark:border-[#0757B5]/25 shadow-sm shadow-slate-900/[0.03] dark:shadow-black/30'
          : 'bg-slate-50/70 dark:bg-[#000118]/35 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Left Zone: Circular Avatar + Brand Name */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400 rounded-xl"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-blue-600/10 shrink-0 shadow-sm">
            {!avatarError ? (
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.fullName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <span className="w-full h-full flex items-center justify-center font-display text-xs font-bold text-blue-700 dark:text-cyan-300 bg-blue-100 dark:bg-slate-800">
                SL
              </span>
            )}
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm md:text-[15px] font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap group-hover:text-[#0757B5] dark:group-hover:text-sky-300 transition-colors">
              SIV LITA
              <span className="text-[#0757B5] dark:text-[#006AC2]">.</span>
            </span>
            <span className="text-[10px] tracking-[0.14em] text-slate-500 dark:text-slate-300/70 mt-1 whitespace-nowrap">
              DEVELOPER PORTFOLIO
            </span>
          </span>
        </a>

        {/* Center Zone: Floating Bordered Navigation Container */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-xl border border-slate-200/90 dark:border-[#0757B5]/30 bg-white/90 dark:bg-[#020B35]/72 backdrop-blur-md shadow-sm shadow-slate-900/[0.04] dark:shadow-none"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-3.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400 ${
                  isActive
                    ? 'text-[#0757B5] dark:text-white'
                    : 'text-slate-600 dark:text-slate-300/80 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-blue-50 dark:bg-[#0757B5]/28 border border-transparent dark:border-[#006AC2]/35"
                  >
                    <span className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-[#0757B5] dark:bg-sky-400" />
                  </motion.span>
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Zone: Theme Toggle + Resume CTA + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-xl border border-slate-200 dark:border-[#0757B5]/35 bg-white dark:bg-[#020B35]/75 text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#071B55]/80 hover:border-slate-300 dark:hover:border-[#006AC2]/60 transition-colors shadow-sm shadow-slate-900/[0.03] dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex"
                >
                  <Sun className="w-4 h-4 text-sky-300" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex"
                >
                  <Moon className="w-4 h-4 text-[#071B55]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-2 h-9 md:h-10 px-4 rounded-xl text-[13px] font-semibold btn-electric transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-[#0757B5]/35 bg-white dark:bg-[#020B35]/75 text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#071B55]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden border-b border-slate-200 dark:border-[#0757B5]/28 bg-white/98 dark:bg-[#020B35]/95 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#0757B5] dark:text-white bg-blue-50 dark:bg-[#0757B5]/30'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#071B55]/60'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 sm:hidden inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold btn-electric"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
