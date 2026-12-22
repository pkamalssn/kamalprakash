import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PROJECTS, PUBLIC_IDENTITY, type ProjectItem } from '../data/publicProfile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({ open, onClose, onSelectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-md px-4 pt-[12vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-[#F2EFE9]/15 bg-[#101216] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-[#F2EFE9]/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#D49A45]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a film, KP Labs tool, quant engine, or public site..."
                className="w-full bg-transparent text-sm text-[#F2EFE9] placeholder:text-[#8B8F98] focus:outline-none font-sans"
              />
              <button
                onClick={onClose}
                className="text-[#8B8F98] hover:text-[#F2EFE9] transition-colors p-1"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#F2EFE9]/5">
              <div className="px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8B8F98]">
                Cleared Works ({filteredProjects.length})
              </div>
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => {
                    onSelectProject(project);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left hover:bg-[#F2EFE9]/[0.04] transition-colors group"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-sm font-semibold text-[#F2EFE9] group-hover:text-[#D49A45] transition-colors">
                        {project.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B8F98]">
                        {project.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#8B8F98] mt-0.5 line-clamp-1">{project.tagline}</p>
                  </div>
                  <span className="font-mono text-[11px] text-[#8B8F98] shrink-0">
                    {project.category.split('·')[0].trim()}
                  </span>
                </button>
              ))}

              {!query && (
                <>
                  <div className="px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8B8F98]">
                    Public Channels
                  </div>
                  {PUBLIC_IDENTITY.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between px-4 py-2.5 text-xs hover:bg-[#F2EFE9]/[0.04] transition-colors"
                    >
                      <span className="text-[#F2EFE9]">{s.label}</span>
                      <span className="flex items-center gap-1 font-mono text-[#D49A45]">
                        {s.handle} <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  ))}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
