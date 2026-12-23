import { Briefcase, Code } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-t border-slate-200 dark:border-[#0757B5]/24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="04 / Experience & Activities"
          title="Work discipline & practical learning"
          description="While actively preparing for my first IT internship, hands-on roles in hospitality and university teamwork have built real-world reliability, reporting, and communication habits."
        />

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {EXPERIENCE.map((item, idx) => {
            const Icon = item.type === 'Work Experience' ? Briefcase : Code;
            return (
              <Reveal key={`${item.organization}-${item.period}`} delay={idx * 0.08} className="flex">
                <article className="w-full p-6 rounded-2xl bg-white dark:bg-[#020B35]/58 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/30 hover:border-[#0757B5]/45 dark:hover:border-[#006AC2]/65 shadow-sm shadow-slate-900/[0.03] dark:shadow-none transition-all flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-[#0757B5] dark:text-sky-400 tabular-nums">
                      {item.period}
                    </span>
                    <span>{item.type}</span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#071B55]/80 border border-slate-200 dark:border-[#0757B5]/35 text-[#0757B5] dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                        {item.role}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-300/75 mt-0.5">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-slate-200 dark:border-[#0757B5]/25 space-y-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/80 leading-relaxed flex-1">
                    {item.responsibilities.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1 h-1 rounded-full bg-[#0757B5] dark:bg-sky-400 shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
