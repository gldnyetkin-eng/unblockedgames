import {useRef, useState} from 'react';
import {
  Code2,
  Heart,
  Maximize2,
  Minimize2,
  RotateCw,
  X,
} from 'lucide-react';
import type {GameEntry} from '../types/game';

interface GamePlayerStageProps {
  game: GameEntry;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

export function GamePlayerStage({
  game,
  isFavorite,
  onToggleFavorite,
  onClose,
}: GamePlayerStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [theater, setTheater] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const handleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const handleReload = () => {
    setReloadCount((c) => c + 1);
  };

  const focusIframe = () => {
    iframeRef.current?.focus();
  };

  return (
    <section
      aria-label={`Playing ${game.title}`}
      className="border-b border-slate-800/90 bg-[#0D1526]"
    >
      <div className={`${theater ? 'max-w-[1440px]' : 'max-w-5xl'} mx-auto px-6 py-8`}>
        <div
          ref={stageRef}
          className="mx-auto overflow-hidden rounded-xl border border-slate-800 bg-[#080E1A] shadow-2xl"
        >
          {/* Player Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-[#111827] px-5 py-3.5">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <h2 className="truncate font-display text-lg font-semibold text-slate-100">
                  {game.title}
                </h2>
              </div>
              <p className="mt-0.5 truncate text-xs text-slate-400">
                <span>{game.category}</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                <span>{game.controls}</span>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleReload}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <RotateCw className="h-3.5 w-3.5" />
                <span>Reload</span>
              </button>

              <button
                type="button"
                onClick={() => setTheater((t) => !t)}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                {theater ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                <span>{theater ? 'Standard' : 'Theater'}</span>
              </button>

              <button
                type="button"
                onClick={handleFullscreen}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Fullscreen</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(game.id)}
                aria-pressed={isFavorite}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                  isFavorite
                    ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                    : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                <span>{isFavorite ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowJson((s) => !s)}
                aria-expanded={showJson}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                  showJson
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Iframe JSON</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close game player"
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Embedded Game Iframe */}
          <div
            onClick={focusIframe}
            className={`relative flex w-full items-center justify-center bg-[#060B17] ${
              theater ? 'h-[76vh] min-h-[540px]' : 'h-[66vh] min-h-[480px] max-h-[680px]'
            }`}
          >
            <iframe
              ref={iframeRef}
              key={`${game.id}-${reloadCount}`}
              id={game.iframe.id}
              src={game.iframe.src}
              title={game.iframe.title}
              name={game.iframe.name}
              allow={game.iframe.allow || 'fullscreen'}
              sandbox={game.iframe.sandbox || 'allow-scripts allow-same-origin'}
              scrolling={game.iframe.scrolling}
              onLoad={focusIframe}
              className="h-full w-full border-0"
            />
          </div>

          {/* Optional Iframe JSON Inspector */}
          {showJson && (
            <div className="border-t border-slate-800 bg-[#0B1120] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">
                  JSON entry &amp; iframe definition
                </span>
                <span className="font-mono text-xs text-slate-400">
                  src: {game.iframe.src}
                </span>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-[#070B14] p-3 font-mono text-xs leading-relaxed text-emerald-300">
                {JSON.stringify(game, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
