import {useState} from 'react';
import {Check, Copy, Download, X} from 'lucide-react';
import type {GameEntry} from '../types/game';

interface JsonCatalogModalProps {
  games: GameEntry[];
  onClose: () => void;
}

export function JsonCatalogModal({games, onClose}: JsonCatalogModalProps) {
  const [copied, setCopied] = useState(false);

  const payload = JSON.stringify(
    {
      catalogTitle: 'Breakroom Arcade',
      games,
    },
    null,
    2,
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleDownload = () => {
    const blob = new Blob([payload], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'games.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="json-catalog-title"
    >
      <div className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-xl border border-slate-800 bg-[#111827] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <h2 id="json-catalog-title" className="font-display text-lg font-semibold text-slate-100">
              JSON Iframe Catalog
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Each game is stored with its iframe source, title, and sandbox attributes in games.json.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <pre className="rounded-lg border border-slate-800 bg-[#080E1A] p-4 font-mono text-xs leading-relaxed text-emerald-300">
            {payload}
          </pre>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 px-6 py-4">
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {games.length} {games.length === 1 ? 'entry' : 'entries'} loaded
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy JSON'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download games.json</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
