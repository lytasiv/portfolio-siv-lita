import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Braces,
  Code2,
  Cpu,
  Database,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillFilter,
  type SkillItem,
} from '../data/portfolio';
import { SectionHeading } from './MotionPrimitives';

function getCategoryIcon(category: SkillItem['category']) {
  switch (category) {
    case 'Languages':
      return Code2;
    case 'Frontend':
      return Braces;
    case 'Database':
      return Database;
    case 'Tools':
      return Wrench;
    case 'Core Concepts':
      return Cpu;
  }
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredSkills =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section
      id="skills"
      className="py-20 md:py-28 border-t border-slate-200 dark:border-[#0757B5]/24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <SectionHeading
              index="02 / Technical Skills"
              title="Languages, tools, and foundations I build with"
              description="Self-assessed comfort levels reflecting current second-year university coursework and hands-on practice."
            />
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#020B35]/70 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/32 shadow-sm shadow-slate-900/[0.03] dark:shadow-none md:mb-16"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400 ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300/80 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#0757B5] to-[#006AC2]"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Skills Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill) => {
            const Icon = getCategoryIcon(skill.category);
            return (
              <motion.article
                key={skill.name}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="group p-5 rounded-xl bg-white dark:bg-[#020B35]/58 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/30 hover:border-[#0757B5]/45 dark:hover:border-[#006AC2]/65 hover:-translate-y-0.5 shadow-sm shadow-slate-900/[0.02] dark:shadow-none transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#071B55]/75 border border-slate-200 dark:border-[#0757B5]/35 text-[#0757B5] dark:text-sky-300 group-hover:bg-blue-50 dark:group-hover:bg-[#0757B5]/35 group-hover:border-blue-200 dark:group-hover:border-[#006AC2]/65 transition-colors flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-white truncate">
                          {skill.name}
                        </h3>
                        <p className="text-[12px] text-slate-500 dark:text-slate-400">
                          {skill.category}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-sky-300/90 tabular-nums shrink-0 pt-0.5">
                      {skill.level}%
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-300/80 leading-relaxed">
                    {skill.note}
                  </p>
                </div>

                {/* Animated Progress Track */}
                <div
                  aria-label={`${skill.name} proficiency ${skill.level} percent`}
                  className="mt-4 h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#071B55]/85 overflow-hidden"
                >
                  <motion.div
                    initial={shouldReduceMotion ? { scaleX: skill.level / 100 } : { scaleX: 0 }}
                    whileInView={{ scaleX: skill.level / 100 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-[#0757B5] via-[#006AC2] to-sky-400"
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
