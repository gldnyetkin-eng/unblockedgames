import {useState} from 'react';
import {Gamepad2} from 'lucide-react';
import type {GameEntry} from '../types/game';

interface GameCoverArtProps {
  game: GameEntry;
  className?: string;
}

export function GameCoverArt({game, className = ''}: GameCoverArtProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (game.coverImage && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={game.coverImage}
          alt={`${game.title} cover art`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0F172A] flex items-center justify-center ${className}`}
    >
      <GeometricIllustration id={game.id} accent={game.accent} />
    </div>
  );
}

function GeometricIllustration({id, accent}: {id: string; accent: string}) {
  if (id === 'snow-rider-3d') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="snow-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B192F" />
            <stop offset="100%" stopColor="#1E3A5F" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="url(#snow-sky)" />
        {/* Distant alpine peaks */}
        <polygon points="0,175 75,92 155,175" fill="#172A45" />
        <polygon points="115,175 205,74 295,175" fill="#1D3557" />
        <polygon points="205,74 180,104 205,98 228,104" fill="#E2E8F0" />
        {/* Snowy slope */}
        <path d="M0 160 Q160 135 320 175 L320 240 L0 240 Z" fill="#E2E8F0" />
        <path d="M0 186 Q150 156 320 202 L320 240 L0 240 Z" fill="#CBD5E1" />
        {/* Pine trees */}
        <polygon points="52,162 66,118 80,162" fill="#0F766E" />
        <polygon points="250,174 268,120 286,174" fill="#115E59" />
        {/* Sled & trail */}
        <path d="M126 196 Q150 188 178 182" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
        <rect x="164" y="168" width="34" height="10" rx="4" transform="rotate(-10 181 173)" fill="#EF4444" />
        <path d="M160 182 L202 174" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'vex-7') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#0F172A" />
        {/* Parkour platforms */}
        <rect x="20" y="164" width="110" height="24" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
        <rect x="180" y="128" width="120" height="24" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
        <rect x="240" y="40" width="24" height="88" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
        {/* Hazard sawblade */}
        <circle cx="152" cy="188" r="18" fill="#EF4444" fillOpacity="0.2" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="6 4" />
        <circle cx="152" cy="188" r="6" fill="#EF4444" />
        {/* Stickman jumper */}
        <g stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <circle cx="156" cy="72" r="9" fill="#F8FAFC" stroke="none" />
          <path d="M156 83 L148 112" />
          <path d="M152 92 L174 84" />
          <path d="M152 92 L134 102" />
          <path d="M148 112 L166 132 L176 124" />
          <path d="M148 112 L132 134 L120 128" />
        </g>
        {/* Flag checkpoint */}
        <line x1="212" y1="88" x2="212" y2="128" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <polygon points="214,88 238,97 214,106" fill="#10B981" />
      </svg>
    );
  }

  if (id === 'block-stacker') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#0F172A" />
        <g stroke="#1E293B" strokeWidth="1">
          <path d="M80 0v240M120 0v240M160 0v240M200 0v240M240 0v240" />
          <path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320" />
        </g>
        <g>
          <rect x="122" y="42" width="36" height="36" rx="5" fill="#A78BFA" />
          <rect x="162" y="42" width="36" height="36" rx="5" fill="#A78BFA" />
          <rect x="162" y="82" width="36" height="36" rx="5" fill="#A78BFA" />
          <rect x="202" y="82" width="36" height="36" rx="5" fill="#A78BFA" />

          <rect x="82" y="162" width="36" height="36" rx="5" fill="#38BDF8" />
          <rect x="122" y="162" width="36" height="36" rx="5" fill="#38BDF8" />
          <rect x="162" y="162" width="36" height="36" rx="5" fill="#38BDF8" />
          <rect x="202" y="162" width="36" height="36" rx="5" fill="#38BDF8" />

          <rect x="202" y="122" width="36" height="36" rx="5" fill="#FBBF24" />
          <rect x="242" y="122" width="36" height="36" rx="5" fill="#FBBF24" />
          <rect x="242" y="162" width="36" height="36" rx="5" fill="#FBBF24" />
        </g>
      </svg>
    );
  }

  if (id === 'minefield') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#0F172A" />
        <g transform="translate(64, 24)">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const x = c * 48;
              const y = r * 48;
              const isOpen = (r === 1 && c === 1) || (r === 1 && c === 2) || (r === 2 && c === 1);
              const isFlag = r === 2 && c === 2;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width="42"
                    height="42"
                    rx="6"
                    fill={isOpen ? '#0B1120' : '#1E293B'}
                    stroke={isFlag ? '#F43F5E' : '#334155'}
                    strokeWidth="1.5"
                  />
                  {r === 1 && c === 1 && (
                    <text x={x + 21} y={y + 27} textAnchor="middle" fill="#38BDF8" fontSize="20" fontWeight="700">
                      1
                    </text>
                  )}
                  {r === 1 && c === 2 && (
                    <text x={x + 21} y={y + 27} textAnchor="middle" fill="#34D399" fontSize="20" fontWeight="700">
                      2
                    </text>
                  )}
                  {r === 2 && c === 1 && (
                    <text x={x + 21} y={y + 27} textAnchor="middle" fill="#FB7185" fontSize="20" fontWeight="700">
                      3
                    </text>
                  )}
                  {isFlag && (
                    <path d={`M${x + 15} ${y + 30}V${y + 12}l14 6-14 6`} fill="#F43F5E" />
                  )}
                </g>
              );
            }),
          )}
        </g>
      </svg>
    );
  }

  if (id === 'table-pong') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#0F172A" />
        <line x1="160" y1="20" x2="160" y2="220" stroke="#334155" strokeWidth="3" strokeDasharray="8 8" />
        <rect x="28" y="64" width="12" height="68" rx="6" fill="#34D399" />
        <rect x="280" y="106" width="12" height="68" rx="6" fill="#E2E8F0" />
        <line x1="46" y1="98" x2="196" y2="132" stroke="#34D399" strokeOpacity="0.35" strokeWidth="3" />
        <circle cx="198" cy="133" r="9" fill="#FFFFFF" />
      </svg>
    );
  }

  if (id === 'pipe-hopper') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="240" fill="#0F172A" />
        <rect x="130" y="0" width="44" height="72" rx="6" fill="#10B981" />
        <rect x="130" y="156" width="44" height="84" rx="6" fill="#10B981" />
        <rect x="240" y="0" width="44" height="106" rx="6" fill="#059669" />
        <rect x="240" y="190" width="44" height="50" rx="6" fill="#059669" />
        <circle cx="88" cy="112" r="14" fill="#FBBF24" />
        <circle cx="94" cy="108" r="3" fill="#0F172A" />
      </svg>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/80"
        style={{color: accent || '#10b981'}}
      >
        <Gamepad2 className="h-6 w-6" />
      </div>
      <span className="text-xs font-medium text-slate-400">Custom Embed</span>
    </div>
  );
}
