import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { CoffeePosPreview, JesiCosmeticPreview } from './ProjectPreviews';

interface ProjectsProps {
  onNotify: (text: string, tone?: 'info' | 'success') => void;
}

function renderPreview(id: ProjectItem['id'], interactive = false) {
  return id === 'coffee-pos' ? (
    <CoffeePosPreview interactive={interactive} />
  ) : (
    <JesiCosmeticPreview interactive={interactive} />
  );
}

export function Projects({ onNotify }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleGitHubClick = (project: ProjectItem) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onNotify(
      `Repository link for "${project.title}" has not been added yet. Reach out via email or Telegram for a walkthrough.`,
      'info'
    );
  };

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-t border-slate-200 dark:border-[#0757B5]/24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="03 / Featured Projects"
          title="Selected academic & practical builds"
          description="Hands-on applications built during my IT studies to practice object-oriented Java, relational databases, and web development."
        />

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="flex">
              <article className="group flex flex-col w-full rounded-2xl bg-white dark:bg-[#020B35]/60 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/32 hover:border-[#0757B5]/45 dark:hover:border-[#006AC2]/70 transition-all duration-300 overflow-hidden shadow-lg shadow-slate-900/[0.04] dark:shadow-[#000118]/50">
                {/* Interactive-Looking UI Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} preview`}
                  className="p-4 sm:p-5 bg-slate-100 dark:bg-[#000118]/50 border-b border-slate-200 dark:border-[#0757B5]/25 transition-transform duration-300 group-hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  {renderPreview(project.id, false)}
                </button>

                {/* Project Copy */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300/75">
                    <span className="font-mono text-[#0757B5] dark:text-sky-400 tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white group-hover:text-[#0757B5] dark:group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300/85 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Clean unboxed technology line */}
                  <p className="mt-5 pt-4 border-t border-slate-200 dark:border-[#0757B5]/25 font-mono text-xs text-slate-700 dark:text-sky-200/90">
                    {project.technologies.join('  ·  ')}
                  </p>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold btn-electric transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      View Project
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGitHubClick(project)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-100 border border-slate-300 dark:border-[#0757B5]/40 hover:bg-slate-100 dark:hover:bg-[#071B55]/75 hover:border-slate-400 dark:hover:border-[#006AC2]/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study / Interactive Preview Lightbox Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/78 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-[#0757B5]/40 bg-white dark:bg-[#020B35]/95 dark:backdrop-blur-xl shadow-2xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 dark:border-[#0757B5]/30 bg-white/95 dark:bg-[#000118]/90 backdrop-blur-md">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-300/75">
                    {selectedProject.context} · {selectedProject.year}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-semibold text-slate-900 dark:text-white mt-1"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#071B55]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                {/* Interactive Live UI Demo */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-[#0757B5] dark:text-sky-400">
                      Interactive interface preview
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Simulated frontend demonstration
                    </span>
                  </div>
                  <div className="min-h-[300px] sm:min-h-[320px]">
                    {renderPreview(selectedProject.id, true)}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-12 gap-8 pt-2">
                  <div className="md:col-span-7 space-y-4">
                    <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      Overview
                    </h4>
                    <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300/90 leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>
                  <div className="md:col-span-5 space-y-4">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-sky-400/80 uppercase tracking-wider">
                        Role
                      </p>
                      <p className="text-sm text-slate-800 dark:text-slate-100 mt-1">
                        {selectedProject.role}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-sky-400/80 uppercase tracking-wider">
                        Technologies
                      </p>
                      <p className="text-sm font-mono text-[#0757B5] dark:text-sky-300 mt-1">
                        {selectedProject.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Key Highlights */}
                <div className="pt-5 border-t border-slate-200 dark:border-[#0757B5]/28">
                  <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-3">
                    Key Features
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0757B5] dark:text-sky-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-5 border-t border-slate-200 dark:border-[#0757B5]/28 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Source repository URL has not been published publicly yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleGitHubClick(selectedProject)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-700 dark:text-white border border-slate-300 dark:border-[#0757B5]/45 hover:bg-slate-100 dark:hover:bg-[#071B55]/80 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub Repository
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
