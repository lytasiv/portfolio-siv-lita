import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-28 border-t border-slate-200 dark:border-[#0757B5]/24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="05 / Education"
          title="Academic foundation"
          description="Building core computer science and software engineering knowledge at Cambodia's leading public university."
        />

        <div className="relative pl-6 sm:pl-9 border-l border-slate-300 dark:border-[#0757B5]/40 space-y-10">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.institution} delay={idx * 0.08} className="relative">
              {/* Timeline marker node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[43px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-50 dark:bg-[#000118] border-2 border-[#0757B5] dark:border-sky-400 shadow-[0_0_12px_rgba(0,106,194,0.65)]"
              />

              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#020B35]/58 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/30 hover:border-slate-300 dark:hover:border-[#006AC2]/65 shadow-sm shadow-slate-900/[0.03] dark:shadow-none transition-all">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-[#0757B5] dark:text-sky-400 tabular-nums">
                      {item.period}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white flex items-center gap-2.5">
                      <GraduationCap className="w-5 h-5 text-[#0757B5] dark:text-sky-300 shrink-0 hidden sm:inline" />
                      <span>{item.institution}</span>
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-800 dark:text-slate-100 font-medium">
                      {item.degree}
                    </p>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-300/75 sm:text-right">
                    <p className="text-slate-700 dark:text-slate-200">{item.status}</p>
                    <p className="mt-0.5 text-slate-500 dark:text-slate-400">{item.location}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300/85 leading-relaxed max-w-[70ch]">
                  {item.description}
                </p>

                {item.coursework ? (
                  <div className="mt-6 pt-5 border-t border-slate-200 dark:border-[#0757B5]/25">
                    <h4 className="text-xs font-medium text-slate-500 dark:text-sky-400/80 uppercase tracking-wider flex items-center gap-2 mb-3">
                      <BookOpen className="w-3.5 h-3.5 text-[#0757B5] dark:text-sky-400" />
                      <span>Relevant Coursework</span>
                    </h4>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm text-slate-700 dark:text-slate-200">
                      {item.coursework.map((course) => (
                        <p key={course} className="leading-snug">
                          {course}
                        </p>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
