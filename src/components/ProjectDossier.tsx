import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/publicProfile';

interface ProjectDossierProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDossier({ project, onClose }: ProjectDossierProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full overflow-y-auto border-l border-[#F2EFE9]/15 bg-[#0D0F13] p-6 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#F2EFE9]/10 pb-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D49A45]">
                  Dossier // {project.lane.toUpperCase()} · {project.year}
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 text-[#8B8F98] hover:text-[#F2EFE9] border border-[#F2EFE9]/10 hover:border-[#F2EFE9]/30 transition-colors"
                  aria-label="Close dossier"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {project.image && (
                <div className="mt-6 overflow-hidden border border-[#F2EFE9]/10 aspect-video bg-[#08090B]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="mt-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 border border-[#D49A45]/40 text-[#D49A45]">
                    {project.status}
                  </span>
                  <span className="font-mono text-xs text-[#8B8F98]">{project.category}</span>
                </div>

                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F2EFE9]">
                  {project.title}
                </h2>
                <p className="mt-3 font-serif italic text-xl text-[#D49A45]/90 leading-snug">
                  {project.tagline}
                </p>

                <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#F2EFE9]/80">
                  {project.summary}
                </p>

                <div className="mt-8 border-t border-[#F2EFE9]/10 pt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B8F98]">
                    Role
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-[#F2EFE9]">{project.role}</div>
                </div>

                <div className="mt-6 border-t border-[#F2EFE9]/10 pt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B8F98]">
                    Key Highlights
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#F2EFE9]/80">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D49A45]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#F2EFE9]/10 pt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B8F98]">
                    Craft & Stack
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 border border-[#F2EFE9]/12 text-[#F2EFE9]/75 bg-[#F2EFE9]/[0.02]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[#F2EFE9]/10 pt-6 flex items-center justify-between gap-4">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#D49A45] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[#08090B] hover:bg-[#E3B368] transition-colors"
                >
                  Visit {project.urlLabel || 'Site'} <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#8B8F98]">
                  Public Dossier · Private build / theatrical release
                </span>
              )}
              <button
                onClick={onClose}
                className="font-mono text-xs uppercase tracking-wider text-[#8B8F98] hover:text-[#F2EFE9] transition-colors"
              >
                Close [ESC]
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
