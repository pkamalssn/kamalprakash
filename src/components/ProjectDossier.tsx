import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { BRANCH_META, type TimelineNode } from '../data/publicProfile';

interface ProjectDossierProps {
  node: TimelineNode | null;
  onClose: () => void;
}

export function ProjectDossier({ node, onClose }: ProjectDossierProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && node) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [node, onClose]);

  const accent = node ? BRANCH_META[node.branch].accent : '#F59E0B';

  return (
    <AnimatePresence>
      {node && (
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
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl h-full overflow-y-auto border-l border-[#F4EFE6]/15 bg-[#080A0E] p-6 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-5">
                <div
                  className="font-mono text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: accent }}
                >
                  TEMPAD DOSSIER // {node.company.toUpperCase()} · {node.year}
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 text-[#7C8089] hover:text-[#F4EFE6] border border-[#F4EFE6]/15 hover:border-[#F4EFE6]/35 transition-colors"
                  aria-label="Close dossier"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {node.image && (
                <div className="mt-6 overflow-hidden border border-[#F4EFE6]/15 aspect-video bg-[#040507]">
                  <img
                    src={node.image}
                    alt={node.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="mt-7">
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 border"
                    style={{ borderColor: `${accent}66`, color: accent }}
                  >
                    {node.status}
                  </span>
                  <span className="font-mono text-xs text-[#7C8089]">{node.category}</span>
                </div>

                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4EFE6]">
                  {node.title}
                </h2>
                <p className="mt-3 font-serif italic text-xl leading-snug" style={{ color: accent }}>
                  {node.tagline}
                </p>

                <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#F4EFE6]/80 font-sans">
                  {node.summary}
                </p>

                <div className="mt-8 border-t border-[#F4EFE6]/10 pt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C8089]">
                    Role
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-[#F4EFE6]">{node.role}</div>
                </div>

                <div className="mt-6 border-t border-[#F4EFE6]/10 pt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C8089]">
                    Timeline Highlights
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {node.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#F4EFE6]/80 font-sans">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#F4EFE6]/10 pt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C8089]">
                    Craft &amp; Stack
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {node.stack.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 border border-[#F4EFE6]/15 text-[#F4EFE6]/80 bg-[#F4EFE6]/[0.03]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[#F4EFE6]/10 pt-6 flex items-center justify-between gap-4">
              {node.url ? (
                <a
                  href={node.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#040507] transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accent }}
                >
                  {node.urlLabel || 'Open Site'} <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#7C8089]">
                  Public Dossier · Branch {node.branch.toUpperCase()}
                </span>
              )}
              <button
                onClick={onClose}
                className="font-mono text-xs uppercase tracking-wider text-[#7C8089] hover:text-[#F4EFE6] transition-colors"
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
