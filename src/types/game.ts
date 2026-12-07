export interface IframeConfig {
  id?: string;
  src: string;
  title: string;
  name?: string;
  allow?: string;
  sandbox?: string;
  loading?: 'eager' | 'lazy';
  scrolling?: 'yes' | 'no' | 'auto';
  frameBorder?: number;
}

export interface GameEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  controls: string;
  coverImage?: string;
  accent: string;
  featured?: boolean;
  isCustom?: boolean;
  iframe: IframeConfig;
}

export interface GamesCatalog {
  catalogTitle: string;
  games: GameEntry[];
}
