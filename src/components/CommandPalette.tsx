import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  BRANCH_META,
  PUBLIC_IDENTITY,
  TIMELINE_NODES,
  type TimelineNode,
} from '../data/publicProfile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectNode: (node: TimelineNode) => void;
}

export function CommandPalette({ open, onClose, onSelectNode }: CommandPaletteProps) {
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

  const filteredNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TIMELINE_NODES;
    return TIMELINE_NODES.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.company.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.tagline.toLowerCase().includes(q) ||
        n.stack.some((s) => s.toLowerCase().includes(q))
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
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-md px-4 pt-[10vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-[#F4EFE6]/15 bg-[#090B0F] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-[#F4EFE6]/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#F59E0B]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to any timeline node (Kingston, KPFX, WROOM, VECKTOR, Radaan)..."
                className="w-full bg-transparent text-sm text-[#F4EFE6] placeholder:text-[#7C8089] focus:outline-none font-sans"
              />
              <button
                onClick={onClose}
                className="text-[#7C8089] hover:text-[#F4EFE6] transition-colors p-1"
                aria-label="Close temporal index"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto divide-y divide-[#F4EFE6]/5">
              <div className="px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#7C8089]">
                Timeline Nodes ({filteredNodes.length})
              </div>
              {filteredNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => {
                    onSelectNode(node);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left hover:bg-[#F4EFE6]/[0.05] transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-1.5 h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: BRANCH_META[node.branch].accent }}
                    />
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-sm font-bold text-[#F4EFE6] group-hover:text-[#F59E0B] transition-colors">
                          {node.title}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#7C8089]">
                          {node.company}
                        </span>
                      </div>
                      <p className="text-xs text-[#7C8089] mt-0.5 line-clamp-1">{node.tagline}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#7C8089] shrink-0">{node.year}</span>
                </button>
              ))}

              {!query && (
                <>
                  <div className="px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#7C8089]">
                    Public Signal
                  </div>
                  {PUBLIC_IDENTITY.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between px-4 py-2.5 text-xs hover:bg-[#F4EFE6]/[0.05] transition-colors"
                    >
                      <span className="text-[#F4EFE6]">{s.label}</span>
                      <span className="flex items-center gap-1 font-mono text-[#F59E0B]">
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
