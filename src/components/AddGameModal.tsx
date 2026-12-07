import {useState, type FormEvent} from 'react';
import {X} from 'lucide-react';
import type {GameEntry, IframeConfig} from '../types/game';

interface AddGameModalProps {
  onClose: () => void;
  onAdd: (game: GameEntry) => void;
}

const CATEGORIES = ['Arcade', 'Puzzle', 'Strategy', 'Action', 'Sports'];

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function parseIframeInput(rawInput: string, fallbackTitle: string): IframeConfig | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().includes('<iframe')) {
    const attr = (name: string) => {
      const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
      const m = trimmed.match(re);
      const val = m ? (m[1] ?? m[2] ?? m[3] ?? '') : '';
      return decodeHtmlEntities(val.trim());
    };

    const src = attr('src');
    if (!src) return null;

    const scrollingAttr = attr('scrolling').toLowerCase();
    const scrolling =
      scrollingAttr === 'no' || scrollingAttr === 'yes' || scrollingAttr === 'auto'
        ? scrollingAttr
        : undefined;

    return {
      id: attr('id') || undefined,
      src,
      title: attr('title') || fallbackTitle,
      name: attr('name') || undefined,
      allow: attr('allow') || 'fullscreen; autoplay',
      sandbox: attr('sandbox') || 'allow-scripts allow-same-origin allow-forms',
      scrolling,
      loading: 'lazy',
    };
  }

  return {
    src: decodeHtmlEntities(trimmed),
    title: fallbackTitle,
    allow: 'fullscreen; autoplay',
    sandbox: 'allow-scripts allow-same-origin allow-forms',
    loading: 'lazy',
  };
}

export function AddGameModal({onClose, onAdd}: AddGameModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Arcade');
  const [iframeInput, setIframeInput] = useState('');
  const [controls, setControls] = useState('Keyboard & Mouse');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const parsedIframe = parseIframeInput(iframeInput, cleanTitle || 'Custom Iframe');

    if (!cleanTitle) {
      setError('Enter a game title.');
      return;
    }
    if (!parsedIframe || !parsedIframe.src) {
      setError('Paste an <iframe> HTML tag or enter a URL / path (e.g. ./games/snake.html).');
      return;
    }
    if (parsedIframe.src.toLowerCase().startsWith('javascript:')) {
      setError('Invalid iframe URL scheme.');
      return;
    }

    const id = `${cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const newGame: GameEntry = {
      id,
      title: cleanTitle,
      category,
      description:
        description.trim() || `Custom embedded HTML5 game loaded from ${parsedIframe.src}.`,
      controls: controls.trim() || 'Keyboard & Mouse',
      accent: '#10b981',
      isCustom: true,
      iframe: parsedIframe,
    };

    onAdd(newGame);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-game-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-[#111827] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 id="add-game-title" className="font-display text-lg font-semibold text-slate-100">
            Add Iframe Game
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="game-title" className="block text-xs font-medium text-slate-300">
                Game Title
              </label>
              <input
                id="game-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Retro Racer"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="game-category" className="block text-xs font-medium text-slate-300">
                Category
              </label>
              <select
                id="game-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="iframe-src" className="block text-xs font-medium text-slate-300">
              Iframe Code or Source URL
            </label>
            <textarea
              id="iframe-src"
              rows={3}
              value={iframeInput}
              onChange={(e) => setIframeInput(e.target.value)}
              placeholder='<iframe src="https://example.com/game" allowfullscreen></iframe> or ./games/snake.html'
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="game-controls" className="block text-xs font-medium text-slate-300">
              Controls Summary
            </label>
            <input
              id="game-controls"
              type="text"
              value={controls}
              onChange={(e) => setControls(e.target.value)}
              placeholder="Arrow Keys · Space"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="game-desc" className="block text-xs font-medium text-slate-300">
              Description
            </label>
            <textarea
              id="game-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of the objective..."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              Save to Catalog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
