export interface Movie {
  id: string;
  title: string;
  genre: string;
  genres: string[];
  year: number;
  rating: number;
  duration: string;
  ageRating: string;
  synopsis: string;
  image: string;
  matchPercentage?: number;
  trendingRank?: number;
  whereToWatch: Array<{ name: string; icon: string }>;
}

export interface Vibe {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  color: string;
  iconName: "Zap" | "Heart" | "Rocket" | "PartyPopper" | "Skull";
}

export type Tab = "vibe" | "foryou" | "watchlist" | "profile";

export interface UserProfile {
  name: string;
  role: string;
  joined: string;
  watchlistCount: number;
  seenCount: number;
  listsCount: number;
  avatar: string;
}
