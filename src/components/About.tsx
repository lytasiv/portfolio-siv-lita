import { Globe, Layers, Target, Users } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

const FOCUS_AREAS = [
  {
    icon: Layers,
    title: 'Frontend & Backend Growth',
    text: 'Learning to connect clean, responsive HTML/CSS/JS interfaces with reliable PHP and MySQL backends.',
  },
  {
    icon: Target,
    title: 'Practical Software Building',
    text: 'Translating everyday workflows—like cafe ordering and product catalogs—into structured desktop and web apps.',
  },
  {
    icon: Users,
    title: 'Problem Solving & Teamwork',
    text: 'Sharpening communication and accountability through group coursework and fast-paced cashier and barista roles.',
  },
  {
    icon: Globe,
    title: 'Continuous Learning',
    text: 'Exploring new programming concepts, cleaner object-oriented design, and better data structures each semester.',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="01 / About"
          title="Curious about how software solves everyday problems"
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative Bio */}
          <Reveal className="lg:col-span-7 space-y-5">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15.5px] sm:text-base text-slate-600 dark:text-slate-300/90 leading-[1.78] max-w-[65ch]"
              >
                {paragraph}
              </p>
            ))}

            {/* Quiet Unboxed Personal Metadata Row */}
            <div className="pt-6 mt-6 border-t border-slate-200 dark:border-[#0757B5]/28 grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-medium text-slate-500 dark:text-sky-400/80 uppercase tracking-wider mb-2">
                  Languages
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {PROFILE.languages.map((lang) => (
                    <li key={lang.name}>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {lang.name}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400"> · {lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-medium text-slate-500 dark:text-sky-400/80 uppercase tracking-wider mb-2">
                  Media &amp; Productivity
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {PROFILE.creativeTools.join(' · ')}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Clean Focus Grid */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {FOCUS_AREAS.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={index * 0.06}>
                  <div className="p-5 rounded-xl bg-white dark:bg-[#020B35]/58 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/30 hover:border-[#0757B5]/40 dark:hover:border-[#006AC2]/65 shadow-sm shadow-slate-900/[0.02] dark:shadow-none transition-all duration-200 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-[#0757B5]/25 text-[#0757B5] dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {area.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300/80 leading-relaxed">
                        {area.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
