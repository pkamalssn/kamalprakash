import { useEffect, useState } from 'react';
import { ArrowUpRight, Command, Maximize2, User } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ProjectDossier } from './components/ProjectDossier';
import { TreeOfLifeCanvas } from './components/TreeOfLifeCanvas';
import {
  BRANCH_META,
  PUBLIC_IDENTITY,
  TIMELINE_NODES,
  type BranchId,
  type TimelineNode,
} from './data/publicProfile';

function useChennaiTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function App() {
  const [activeBranch, setActiveBranch] = useState<BranchId>('all');
  const [activeNode, setActiveNode] = useState<TimelineNode | null>(null);
  const [dossierNode, setDossierNode] = useState<TimelineNode | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const chennaiTime = useChennaiTime();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentMeta = activeNode
    ? BRANCH_META[activeNode.branch]
    : BRANCH_META[activeBranch];
  const accent = currentMeta.accent;

  const handleSelectBranch = (branch: BranchId) => {
    setActiveBranch(branch);
    if (branch === 'all') {
      setActiveNode(null);
    } else {
      const first = TIMELINE_NODES.find((n) => n.branch === branch) || null;
      setActiveNode(first);
    }
  };

  const handleSelectNode = (node: TimelineNode) => {
    setActiveBranch(node.branch);
    setActiveNode(node);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#040507] text-[#F4EFE6]">
      {/* Full-Viewport Interactive 3D Tree of Life */}
      <TreeOfLifeCanvas
        activeBranch={activeBranch}
        activeNode={activeNode}
        onSelectNode={handleSelectNode}
      />
      <div className="tva-vignette" aria-hidden="true" />

      {/* Diegetic TVA HUD Overlay */}
      <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-4 sm:p-6">
        {/* Top Bar */}
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="pointer-events-auto flex items-center gap-3 border border-[#F4EFE6]/15 bg-[#06080C]/80 px-3.5 py-2.5 backdrop-blur-md">
            <button
              onClick={() => setAboutOpen(true)}
              className="flex h-9 w-9 items-center justify-center border border-[#F4EFE6]/20 font-display text-xs font-extrabold tracking-wider hover:border-[#F59E0B] transition-colors"
              style={{ color: accent }}
              title="About Kamal Prakash"
            >
              {PUBLIC_IDENTITY.monogram}
            </button>
            <div>
              <div
                className="font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ color: accent }}
              >
                TVA // BRANCH-616 · CHENNAI · {chennaiTime || '--:--:--'} IST
              </div>
              <h1 className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#F4EFE6]">
                KAMAL PRAKASH — THE TREE OF TIMELINES
              </h1>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <nav
              className="flex flex-wrap gap-1 border border-[#F4EFE6]/15 bg-[#06080C]/80 p-1 backdrop-blur-md"
              aria-label="Timeline Branches"
            >
              {(['all', 'film', 'kpfx', 'labs'] as BranchId[]).map((bId) => {
                const b = BRANCH_META[bId];
                const isActive = activeBranch === bId;
                return (
                  <button
                    key={bId}
                    id={`branch-btn-${bId}`}
                    onClick={() => handleSelectBranch(bId)}
                    className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#040507] font-bold' : 'text-[#F4EFE6]/60 hover:text-[#F4EFE6]'
                    }`}
                    style={isActive ? { backgroundColor: b.accent } : undefined}
                  >
                    {bId === 'all' ? b.label : `${b.code} // ${b.label}`}
                  </button>
                );
              })}
            </nav>

            <button
              id="open-about-btn"
              onClick={() => setAboutOpen(true)}
              className="inline-flex items-center gap-1.5 border border-[#F4EFE6]/15 bg-[#06080C]/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4EFE6]/85 backdrop-blur-md hover:border-[#F59E0B] transition-colors"
            >
              <User className="h-3.5 w-3.5" style={{ color: accent }} />
              <span>About</span>
            </button>

            <button
              id="open-command-palette"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 border border-[#F4EFE6]/15 bg-[#06080C]/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4EFE6]/85 backdrop-blur-md hover:border-[#F59E0B] transition-colors"
            >
              <Command className="h-3.5 w-3.5" style={{ color: accent }} />
              <span>Index</span>
              <kbd className="hidden sm:inline border border-[#F4EFE6]/15 px-1 text-[9px] text-[#7C8089]">
                ⌘K
              </kbd>
            </button>
          </div>
        </header>

        {/* Bottom Row: Controls Hint + TemPad Mini-Inspector */}
        <div className="flex items-end justify-between gap-4">
          <div className="hidden md:block border border-[#F4EFE6]/15 bg-[#06080C]/75 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4EFE6]/55 backdrop-blur-md">
            DRAG TO ORBIT 3D TREE · SCROLL TO ZOOM · CLICK ANY TIMELINE NODE
          </div>

          <aside
            className="pointer-events-auto relative w-full sm:w-[410px] border border-[#F4EFE6]/15 bg-[#07090D]/88 p-4 sm:p-5 backdrop-blur-xl"
            style={{ borderTop: `2px solid ${accent}` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: accent }}
              >
                {activeNode
                  ? `${activeNode.company.toUpperCase()} // ${activeNode.year}`
                  : `SACRED TRUNK // ${currentMeta.code}`}
              </span>
              {activeNode && (
                <button
                  onClick={() => setDossierNode(activeNode)}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#F4EFE6]/80 hover:text-white transition-colors"
                >
                  <Maximize2 className="h-3 w-3" style={{ color: accent }} />
                  Full Dossier
                </button>
              )}
            </div>

            <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#F4EFE6]">
              {activeNode ? activeNode.title : currentMeta.title}
            </h2>

            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F4EFE6]/78 font-sans">
              {activeNode ? activeNode.tagline : currentMeta.subtitle}
            </p>

            <div className="mt-3.5 pt-2.5 border-t border-[#F4EFE6]/10 flex items-center justify-between gap-2 font-mono text-[10px] text-[#7C8089]">
              <span>
                {activeNode ? activeNode.role.toUpperCase() : 'FILMMAKER WHO CODES'}
              </span>
              {activeNode?.url ? (
                <a
                  href={activeNode.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold uppercase tracking-wider"
                  style={{ color: accent }}
                >
                  {activeNode.urlLabel || 'Open'} <ArrowUpRight className="h-3 w-3" />
                </a>
              ) : (
                <span>{activeNode ? activeNode.status.toUpperCase() : 'TIMELINE STABLE'}</span>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Full TemPad Dossier Drawer */}
      <ProjectDossier node={dossierNode} onClose={() => setDossierNode(null)} />

      {/* About KP Modal */}
      {aboutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setAboutOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl border border-[#F4EFE6]/15 bg-[#080A0E] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F4EFE6]/10 pb-4">
              <div className="flex items-center gap-4">
                <img
                  src={PUBLIC_IDENTITY.portrait}
                  alt={PUBLIC_IDENTITY.name}
                  className="h-14 w-14 object-cover border border-[#F4EFE6]/20"
                />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B]">
                    {PUBLIC_IDENTITY.location} · {PUBLIC_IDENTITY.coordinates}
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-[#F4EFE6]">
                    {PUBLIC_IDENTITY.name}
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setAboutOpen(false)}
                className="font-mono text-xs text-[#7C8089] hover:text-[#F4EFE6]"
              >
                [ESC]
              </button>
            </div>

            <p className="mt-5 font-serif italic text-xl text-[#F59E0B]">
              “A filmmaker who codes. Stories have always been the job.”
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/80 font-sans">
              {PUBLIC_IDENTITY.bio}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {PUBLIC_IDENTITY.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#F4EFE6]/12 bg-[#0E1117] px-3.5 py-2.5 font-mono text-xs text-[#F4EFE6] hover:border-[#F59E0B] transition-colors"
                >
                  <span>{s.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectNode={handleSelectNode}
      />
    </div>
  );
}

export default App;
