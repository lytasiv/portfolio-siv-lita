import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Mail, MapPin, Phone, Printer, ShieldCheck, X } from 'lucide-react';
import {
  buildPlainTextResume,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (text: string, tone?: 'info' | 'success') => void;
}

export function ResumeModal({ open, onClose, onNotify }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleDownloadText = () => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Siv-Lita-Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify('Resume downloaded as Siv-Lita-Resume.txt.', 'success');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-[#0757B5]/40 bg-white dark:bg-[#020B35]/95 dark:backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            {/* Modal Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-[#0757B5]/30 bg-slate-50 dark:bg-[#000118]/90">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-semibold text-slate-900 dark:text-white"
                >
                  Curriculum Vitae
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-300/75 flex items-center gap-1.5 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0757B5] dark:text-sky-400 shrink-0" />
                  <span>Public portfolio version (private ID documents omitted)</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium btn-electric transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadText}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-[#0757B5]/45 text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#071B55]/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download TXT
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#071B55]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body (always crisp white paper sheet) */}
            <div className="overflow-y-auto p-6 sm:p-8 bg-slate-100 dark:bg-[#000118]/75">
              <div
                id="printable-resume"
                className="bg-white text-slate-900 rounded-xl p-6 sm:p-10 shadow-lg space-y-6 border border-slate-200/70 dark:border-transparent"
              >
                <header className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950">
                      {PROFILE.fullName}
                    </h3>
                    <p className="text-sm font-medium text-indigo-700 mt-1">{PROFILE.roleLine}</p>
                    <p className="text-xs text-slate-600 mt-1">
                      {PROFILE.university} · {PROFILE.yearLevel}
                    </p>
                  </div>
                  <div className="text-xs text-slate-700 space-y-1.5 sm:text-right">
                    <p className="flex sm:justify-end items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                      <span>{PROFILE.email}</span>
                    </p>
                    <p className="flex sm:justify-end items-center gap-1.5 tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-slate-500" />
                      <span>{PROFILE.phoneDisplay}</span>
                    </p>
                    <p className="flex sm:justify-end items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{PROFILE.location}</span>
                    </p>
                  </div>
                </header>

                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Profile Summary
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{PROFILE.heroDescription}</p>
                </section>

                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Education
                  </h4>
                  <div className="space-y-3">
                    {EDUCATION.map((item) => (
                      <div key={item.institution} className="text-sm">
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="font-semibold text-slate-900">{item.institution}</span>
                          <span className="text-xs text-slate-500 tabular-nums">{item.period}</span>
                        </div>
                        <p className="text-slate-700">
                          {item.degree} · {item.status}
                        </p>
                        {item.coursework ? (
                          <p className="text-xs text-slate-600 mt-1">
                            Coursework: {item.coursework.join(', ')}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Technical &amp; Creative Skills
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-700">
                    <p>
                      <strong className="text-slate-900">Languages:</strong> Java, PHP, SQL
                    </p>
                    <p>
                      <strong className="text-slate-900">Frontend:</strong> HTML5, CSS3, JavaScript
                    </p>
                    <p>
                      <strong className="text-slate-900">Database:</strong> MySQL, Database Management
                    </p>
                    <p>
                      <strong className="text-slate-900">Tools:</strong> VS Code, NetBeans, Git &amp; GitHub, XAMPP, MySQL Workbench
                    </p>
                    <p className="sm:col-span-2">
                      <strong className="text-slate-900">Core Strengths:</strong> Object-Oriented Programming, Data Structures &amp; Algorithms, Problem Solving, Teamwork
                    </p>
                    <p className="sm:col-span-2">
                      <strong className="text-slate-900">Media &amp; Office:</strong> {PROFILE.creativeTools.join(', ')}
                    </p>
                  </div>
                </section>

                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Academic Projects
                  </h4>
                  <div className="space-y-3 text-sm">
                    {PROJECTS.map((project) => (
                      <div key={project.id}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="font-semibold text-slate-900">{project.title}</span>
                          <span className="text-xs text-slate-500">
                            {project.technologies.join(' · ')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Experience &amp; Activities
                  </h4>
                  <div className="space-y-3 text-sm">
                    {EXPERIENCE.filter((e) => e.type === 'Work Experience').map((exp) => (
                      <div key={exp.organization}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="font-semibold text-slate-900">
                            {exp.role} — {exp.organization}
                          </span>
                          <span className="text-xs text-slate-500 tabular-nums">{exp.period}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-slate-600 mt-1 space-y-0.5">
                          {exp.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Languages
                  </h4>
                  <p className="text-xs text-slate-700">
                    {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
                  </p>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
