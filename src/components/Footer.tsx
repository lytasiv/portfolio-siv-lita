import { ArrowUp, Facebook, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface FooterProps {
  onNotify: (text: string, tone?: 'info' | 'success') => void;
}

export function Footer({ onNotify }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-[#0757B5]/26 bg-white dark:bg-[#000118]/78 dark:backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-200 dark:border-[#0757B5]/24">
          <div>
            <a
              href="#home"
              className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white hover:text-[#0757B5] dark:hover:text-sky-300 transition-colors"
            >
              {PROFILE.fullName}
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              {PROFILE.roleLine} · {PROFILE.university}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300/80"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Siv Lita"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#0757B5]/35 text-slate-600 dark:text-slate-300 hover:text-[#0757B5] dark:hover:text-sky-300 hover:border-slate-300 dark:hover:border-[#006AC2]/70 transition-colors flex items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNotify(`GitHub: ${PROFILE.socials[0].placeholderNote}`, 'info')}
              aria-label="GitHub (link pending)"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#0757B5]/35 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#006AC2]/70 transition-colors flex items-center justify-center"
            >
              <Github className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNotify(`LinkedIn: ${PROFILE.socials[1].placeholderNote}`, 'info')}
              aria-label="LinkedIn (link pending)"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#0757B5]/35 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#006AC2]/70 transition-colors flex items-center justify-center"
            >
              <Linkedin className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNotify(`Facebook: ${PROFILE.socials[2].placeholderNote}`, 'info')}
              aria-label="Facebook (link pending)"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#0757B5]/35 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#006AC2]/70 transition-colors flex items-center justify-center"
            >
              <Facebook className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p className="tabular-nums">
            © {year} Designed &amp; Developed by {PROFILE.fullName}
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-[#0757B5] dark:hover:text-sky-300 transition-colors self-start sm:self-auto"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
