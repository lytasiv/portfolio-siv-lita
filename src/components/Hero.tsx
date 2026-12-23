import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  User,
} from 'lucide-react';
import { PROFILE, STATS } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
  onNotify: (text: string, tone?: 'info' | 'success') => void;
}

export function Hero({ onOpenResume, onNotify }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PROFILE.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedText(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
    } else {
      timeoutId = window.setTimeout(
        () => {
          const next = isDeleting
            ? currentRole.slice(0, typedText.length - 1)
            : currentRole.slice(0, typedText.length + 1);
          setTypedText(next);
        },
        isDeleting ? 42 : 76
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, isDeleting, roleIndex, shouldReduceMotion]);

  const handlePlaceholderSocial = (label: string, note: string) => {
    onNotify(`${label}: ${note}`, 'info');
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Subtle architectural grid & ambient blue lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dev-grid [mask-image:radial-gradient(ellipse_78%_62%_at_50%_20%,black_36%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-100px] w-[520px] h-[520px] rounded-full bg-[#006AC2]/10 dark:bg-[#006AC2]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-140px] w-[520px] h-[440px] rounded-full bg-[#0757B5]/10 dark:bg-[#0757B5]/24 blur-[125px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Balanced 2-Column Split Hero */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Column: Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm text-slate-600 dark:text-slate-300/80 mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>Royal University of Phnom Penh</span>
              <span aria-hidden="true" className="text-slate-400 dark:text-[#006AC2]/70">·</span>
              <span>{PROFILE.yearLevel}</span>
              <span aria-hidden="true" className="text-slate-400 dark:text-[#006AC2]/70">·</span>
              <span>Cambodia</span>
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.06]"
            >
              Hi, I&apos;m{' '}
              <span className="text-accent-gradient">{PROFILE.fullName}</span>
            </motion.h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xl sm:text-2xl font-display font-medium text-slate-800 dark:text-slate-100"
            >
              <span className="text-slate-500 dark:text-slate-300/75 font-normal">Aspiring</span>
              <span className="inline-flex items-center min-h-[1.8rem] text-[#0757B5] dark:text-sky-400">
                <span>{typedText}</span>
                {!shouldReduceMotion ? (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block w-[2px] h-6 bg-[#0757B5] dark:bg-sky-400 align-middle animate-pulse"
                  />
                ) : null}
              </span>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-[62ch] text-[15.5px] sm:text-base text-slate-600 dark:text-slate-300/85 leading-[1.72]"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-electric transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                View My Projects
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-slate-800 dark:text-white border border-slate-300 dark:border-[#0757B5]/45 bg-white dark:bg-[#020B35]/65 hover:bg-slate-100 dark:hover:bg-[#071B55]/75 hover:border-slate-400 dark:hover:border-[#006AC2]/70 backdrop-blur-sm transition-all duration-200 whitespace-nowrap shrink-0 shadow-sm shadow-slate-900/[0.03] dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
              >
                <Download className="w-4 h-4 text-[#0757B5] dark:text-sky-400" />
                Download CV
              </button>
            </motion.div>

            {/* Social & Direct Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email to Siv Lita"
                className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#0757B5]/35 bg-white dark:bg-[#020B35]/58 hover:text-[#0757B5] dark:hover:text-sky-300 hover:border-[#0757B5]/40 dark:hover:border-[#006AC2]/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
              >
                <Mail className="w-4 h-4 text-[#0757B5] dark:text-sky-400" />
                <span className="hidden sm:inline">{PROFILE.email}</span>
                <span className="sm:hidden">Email</span>
              </a>

              <a
                href={`tel:${PROFILE.phoneRaw}`}
                aria-label="Call or message Siv Lita on Telegram"
                className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#0757B5]/35 bg-white dark:bg-[#020B35]/58 hover:text-[#0757B5] dark:hover:text-sky-300 hover:border-[#0757B5]/40 dark:hover:border-[#006AC2]/65 transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
              >
                <MessageCircle className="w-4 h-4 text-[#0757B5] dark:text-sky-400" />
                <span>{PROFILE.phoneDisplay}</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <button
                  type="button"
                  onClick={() =>
                    handlePlaceholderSocial(
                      'GitHub',
                      PROFILE.socials[0].placeholderNote
                    )
                  }
                  aria-label="GitHub profile (link pending)"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-[#0757B5]/35 bg-white dark:bg-[#020B35]/58 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-[#0757B5]/50 dark:hover:border-[#006AC2]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  <Github className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handlePlaceholderSocial(
                      'LinkedIn',
                      PROFILE.socials[1].placeholderNote
                    )
                  }
                  aria-label="LinkedIn profile (link pending)"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-[#0757B5]/35 bg-white dark:bg-[#020B35]/58 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-[#0757B5]/50 dark:hover:border-[#006AC2]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Integrated Real Studio Portrait */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] lg:max-w-[390px] aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-[#0757B5]/45 bg-[#0757B5] dark:bg-[#020B35] shadow-2xl shadow-[#071B55]/15 dark:shadow-[#006AC2]/20">
              {!imgError ? (
                <>
                  <img
                    src={PROFILE.photoUrl}
                    alt="Portrait of Siv Lita, IT student at Royal University of Phnom Penh"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top scale-[1.03] saturate-[0.95] dark:saturate-[0.9] contrast-[1.03] brightness-[0.98] dark:brightness-[0.94] transition-all duration-300"
                  />
                  {/* Theme-aware studio tint & measured scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#000118]/45 via-transparent to-[#006AC2]/12 dark:from-[#000118]/80 dark:via-[#020B35]/20 dark:to-[#006AC2]/18 dark:mix-blend-multiply transition-opacity duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000118]/88 via-[#020B35]/22 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/25 dark:ring-sky-300/18 rounded-2xl"
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0757B5] to-[#071B55] dark:from-[#020B35] dark:to-[#000118] p-6 text-center">
                  <User className="w-16 h-16 text-white/80 mb-4" />
                  <p className="font-display text-lg font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs text-blue-100 dark:text-slate-300 mt-1">
                    {PROFILE.roleLine}
                  </p>
                </div>
              )}

              {/* Bottom caption anchored over measured scrim */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <p className="font-display text-lg font-semibold text-white leading-tight">
                  {PROFILE.fullName}
                </p>
                <p className="text-xs text-slate-200 mt-1">
                  {PROFILE.roleLine} · Phnom Penh
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Metrics Strip Below Hero Split */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 md:mt-20 pt-8 border-t border-slate-200 dark:border-[#0757B5]/28 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-100">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-300/70">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-16 md:mt-24 border-y border-slate-200 dark:border-[#0757B5]/25 bg-white/70 dark:bg-[#020B35]/48 backdrop-blur-sm py-3.5 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee text-xs tracking-widest uppercase text-slate-500 dark:text-slate-300/70">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>Java &amp; Swing</span>
              <span className="text-[#0757B5] dark:text-sky-400">·</span>
              <span>PHP &amp; MySQL</span>
              <span className="text-[#0757B5] dark:text-sky-400">·</span>
              <span>HTML5 · CSS3 · JavaScript</span>
              <span className="text-[#0757B5] dark:text-sky-400">·</span>
              <span>Object-Oriented Programming</span>
              <span className="text-[#0757B5] dark:text-sky-400">·</span>
              <span>Royal University of Phnom Penh</span>
              <span className="text-[#0757B5] dark:text-sky-400">·</span>
              <span>Database Management</span>
              <span className="text-[#0757B5] dark:text-sky-400">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
