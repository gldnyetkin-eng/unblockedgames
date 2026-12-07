import {useEffect, useMemo, useRef, useState} from 'react';
import {Heart, Play, Search, Trash2} from 'lucide-react';
import {AddGameModal} from './components/AddGameModal';
import {GameCoverArt} from './components/GameCoverArt';
import {GamePlayerStage} from './components/GamePlayerStage';
import {JsonCatalogModal} from './components/JsonCatalogModal';
import type {GameEntry, GamesCatalog} from './types/game';

const FAVORITES_KEY = 'breakroom_arcade_favorites';
const CUSTOM_GAMES_KEY = 'breakroom_arcade_custom_games';

export default function App() {
  const [baseGames, setBaseGames] = useState<GameEntry[]>([]);
  const [customGames, setCustomGames] = useState<GameEntry[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_GAMES_KEY);
      return saved ? (JSON.parse(saved) as GameEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showJsonModal, setShowJsonModal] = useState(false);

  const playerSectionRef = useRef<HTMLDivElement | null>(null);
  const catalogSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadCatalog() {
      try {
        setLoading(true);
        const res = await fetch(`${import.meta.env.BASE_URL}games.json`);
        if (!res.ok) throw new Error(`Catalog request failed (${res.status})`);
        const data = (await res.json()) as GamesCatalog;
        if (!cancelled) {
          const loaded = Array.isArray(data.games) ? data.games : [];
          setBaseGames(loaded);
          if (loaded.length > 0) {
            const featured = loaded.find((g) => g.featured) ?? loaded[0];
            setActiveGameId((current) => current ?? featured.id);
          }
          setLoadError('');
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Unable to load games.json');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadCatalog();
    return () => {
      cancelled = true;
    };
  }, []);

  const allGames = useMemo(() => [...baseGames, ...customGames], [baseGames, customGames]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(allGames.map((g) => g.category)));
    return ['All', ...unique, 'Saved'];
  }, [allGames]);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allGames.filter((game) => {
      if (selectedCategory === 'Saved') {
        if (!favorites.includes(game.id)) return false;
      } else if (selectedCategory !== 'All' && game.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        game.title.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q)
      );
    });
  }, [allGames, selectedCategory, searchQuery, favorites]);

  const activeGame = useMemo(
    () => allGames.find((g) => g.id === activeGameId) ?? null,
    [allGames, activeGameId],
  );

  const featuredGame = useMemo(
    () => allGames.find((g) => g.featured) ?? allGames[0] ?? null,
    [allGames],
  );

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleAddCustomGame = (game: GameEntry) => {
    setCustomGames((prev) => {
      const next = [...prev, game];
      localStorage.setItem(CUSTOM_GAMES_KEY, JSON.stringify(next));
      return next;
    });
    setActiveGameId(game.id);
    setTimeout(() => {
      playerSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 50);
  };

  const handleRemoveCustomGame = (id: string) => {
    setCustomGames((prev) => {
      const next = prev.filter((g) => g.id !== id);
      localStorage.setItem(CUSTOM_GAMES_KEY, JSON.stringify(next));
      return next;
    });
    if (activeGameId === id) setActiveGameId(null);
  };

  const launchGame = (id: string) => {
    setActiveGameId(id);
    setTimeout(() => {
      playerSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 40);
  };

  const scrollToCatalog = (category?: string) => {
    if (category) setSelectedCategory(category);
    catalogSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      {/* Top Attribution Sign */}
      <div className="border-b border-emerald-500/25 bg-[#0F1B2E] px-4 py-2 text-center text-xs font-medium text-emerald-300">
        This website was made by yagz23454
      </div>

      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#0B1120]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveGameId(null);
              setSelectedCategory('All');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0"
          >
            Breakroom Arcade
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <button
              type="button"
              onClick={() => scrollToCatalog('All')}
              className="hover:text-slate-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All Games
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalog('Saved')}
              className="hover:text-slate-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Favorites
            </button>
            <button
              type="button"
              onClick={() => setShowJsonModal(true)}
              className="hover:text-slate-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              JSON Catalog
            </button>
            <a
              href="#how-it-works"
              className="hover:text-slate-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-300"
            >
              Add Game
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Active Iframe Game Stage */}
        <div ref={playerSectionRef}>
          {activeGame && (
            <GamePlayerStage
              game={activeGame}
              isFavorite={favorites.includes(activeGame.id)}
              onToggleFavorite={toggleFavorite}
              onClose={() => setActiveGameId(null)}
            />
          )}
        </div>

        {/* Hero / Featured Spotlight when no game is actively open */}
        {!activeGame && featuredGame && (
          <section className="border-b border-slate-800/80 bg-[#0D1526]">
            <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
              <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
                <div className="flex flex-col justify-center lg:col-span-6">
                  <p className="text-xs font-medium text-emerald-400">
                    <span>HTML5 Iframe Portal</span>
                    <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {allGames.length} Unblocked {allGames.length === 1 ? 'Game' : 'Games'}
                    </span>
                  </p>
                  <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl text-balance">
                    Instant browser games, stored cleanly in JSON
                  </h1>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                    Every game runs locally inside a sandboxed HTML, CSS, and JavaScript iframe loaded directly from{' '}
                    <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-emerald-300">
                      games.json
                    </code>
                    . Zero external redirects, fast keyboard focus, and instant restart.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => launchGame(featuredGame.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-300"
                    >
                      <Play className="h-4 w-4 fill-slate-950" />
                      <span>Play {featuredGame.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToCatalog()}
                      className="rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Browse Catalog
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => launchGame(featuredGame.id)}
                    className="group relative block h-full min-h-[260px] w-full overflow-hidden rounded-xl border border-slate-800 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <GameCoverArt game={featuredGame} className="h-full w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080E1A]/90 via-[#080E1A]/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                      <div>
                        <p className="text-xs font-medium text-slate-300">
                          Featured {featuredGame.category} · {featuredGame.controls}
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold text-white">
                          {featuredGame.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors group-hover:bg-emerald-400 whitespace-nowrap shrink-0">
                        <Play className="h-3.5 w-3.5 fill-slate-950" />
                        <span>Launch</span>
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Catalog Section */}
        <section ref={catalogSectionRef} className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50">
                Game Library
              </h2>
              <p className="mt-1 text-sm text-slate-400 tabular-nums">
                Showing {filteredGames.length} of {allGames.length} iframe entries
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search games..."
                aria-label="Search games"
                className="w-full rounded-lg border border-slate-800 bg-[#111827] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Segmented Filter Controls */}
          <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Game categories">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                    active
                      ? 'bg-emerald-500 text-slate-950 font-semibold'
                      : 'bg-[#111827] text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {cat}
                  {cat === 'Saved' && favorites.length > 0 ? ` (${favorites.length})` : ''}
                </button>
              );
            })}
          </div>

          {/* Loading / Error / Empty / Grid States */}
          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({length: 8}).map((_, idx) => (
                <div
                  key={idx}
                  className="h-72 animate-pulse rounded-xl border border-slate-800 bg-[#111827]"
                />
              ))}
            </div>
          ) : loadError ? (
            <div className="mt-8 rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-200">
              {loadError}
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-800 bg-[#111827] p-10 text-center">
              <p className="font-display text-lg font-semibold text-slate-200">No matching games</p>
              <p className="mt-1 text-sm text-slate-400">
                Try clearing your search filter or add a custom iframe game to the catalog.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredGames.map((game) => {
                const isFav = favorites.includes(game.id);
                const isPlaying = activeGame?.id === game.id;

                return (
                  <article
                    key={game.id}
                    className={`group flex flex-col overflow-hidden rounded-xl border bg-[#111827] transition-colors ${
                      isPlaying
                        ? 'border-emerald-500/70'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => launchGame(game.id)}
                      className="relative aspect-4/3 w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-400"
                    >
                      <GameCoverArt game={game} className="h-full w-full" />
                    </button>

                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-base font-semibold text-slate-100">
                        {game.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        <span>{game.category}</span>
                        <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                        <span>{game.controls}</span>
                      </p>
                      <p className="mt-2.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-400">
                        {game.description}
                      </p>

                      <div className="mt-4 flex items-center gap-2 pt-2 border-t border-slate-800/80">
                        <button
                          type="button"
                          onClick={() => launchGame(game.id)}
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            isPlaying
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                          }`}
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>{isPlaying ? 'Playing' : 'Play'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(game.id)}
                          aria-label={isFav ? `Remove ${game.title} from favorites` : `Save ${game.title} to favorites`}
                          aria-pressed={isFav}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                            isFav
                              ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                              : 'border-slate-700 bg-slate-800/70 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-amber-400' : ''}`} />
                        </button>

                        {game.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomGame(game.id)}
                            aria-label={`Delete custom game ${game.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-400 transition-colors hover:border-rose-500/40 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="border-t border-slate-800/80 bg-[#0D1526]">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-100">
                  01. JSON Iframe Registry
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  All game titles, categories, controls, and{' '}
                  <code className="font-mono text-xs text-slate-300">iframe</code> source paths live in{' '}
                  <code className="font-mono text-xs text-emerald-300">/games.json</code>.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-100">
                  02. Self-Contained HTML5 Games
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Each built-in title is a standalone HTML, CSS, and JavaScript page under{' '}
                  <code className="font-mono text-xs text-slate-300">/games/</code> with zero external dependencies.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-100">
                  03. Custom Embeds &amp; Export
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Use Add Game to register your own iframe URLs locally, or open JSON Catalog to copy and download your updated file.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/90 bg-[#0B1120]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-slate-400">
          <span>Breakroom Arcade · Pure HTML, CSS &amp; JavaScript Iframe Portal</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setShowJsonModal(true)}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Inspect games.json
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Add Custom Iframe
            </button>
          </div>
        </div>
      </footer>

      {showAddModal && (
        <AddGameModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCustomGame}
        />
      )}

      {showJsonModal && (
        <JsonCatalogModal
          games={allGames}
          onClose={() => setShowJsonModal(false)}
        />
      )}
    </div>
  );
}
