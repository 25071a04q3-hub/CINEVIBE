import React, { useRef } from "react";
import { motion } from "motion/react";
import { Star, Bookmark, Play, ChevronRight, BookmarkCheck, Flame } from "lucide-react";
import { Movie } from "../types";
import { MOVIES } from "../data";

interface ForYouProps {
  currentVibeId: string | null;
  customVibeSearch: string | null;
  filteredMovies: Movie[];
  watchlistIds: string[];
  onToggleWatchlist: (movieId: string) => void;
  onSelectMovie: (movie: string) => void;
  onClearVibe: () => void;
}

export default function ForYou({
  currentVibeId,
  customVibeSearch,
  filteredMovies,
  watchlistIds,
  onToggleWatchlist,
  onSelectMovie,
  onClearVibe
}: ForYouProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += e.deltaY;
    }
  };

  // Get trending movies
  const trendingMovies = MOVIES.filter(m => m.trendingRank !== undefined).sort(
    (a, b) => (a.trendingRank || 0) - (b.trendingRank || 0)
  );

  return (
    <div id="foryou-screen" className="space-y-12">
      {/* Active Vibe Bar indicator if filtering */}
      {(currentVibeId || customVibeSearch) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between bg-primary/10 border border-primary/20 rounded-xl p-4 gap-4"
          id="active-vibe-filter-bar"
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-primary uppercase tracking-wider bg-primary/20 px-2.5 py-1 rounded-full font-semibold">
              VIBE ACTIVE
            </span>
            <span className="text-on-surface text-sm font-sans font-medium">
              Showing matches for{" "}
              <span className="text-primary font-semibold">
                "{customVibeSearch || (currentVibeId === "adrenaline" ? "Adrenaline Rush" : currentVibeId === "heartfelt" ? "Heartfelt Journey" : currentVibeId === "unknown" ? "Into the Unknown" : currentVibeId === "laughs" ? "Late Night Laughs" : "Chills & Thrills")}"
              </span>
            </span>
          </div>
          <button
            onClick={onClearVibe}
            id="clear-vibe-filter-btn"
            className="font-mono text-[10px] text-primary hover:text-white uppercase tracking-widest font-semibold transition-all border border-primary/30 hover:border-primary/60 px-3 py-1.5 rounded-lg active:scale-95"
          >
            Show All Movies
          </button>
        </motion.div>
      )}

      {/* Trending Now Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl md:text-4xl text-on-background tracking-wider uppercase flex items-center gap-2">
            <Flame className="w-6 h-6 text-primary-container animate-pulse" />
            Trending Now
          </h2>
          <button className="text-primary font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 hover:opacity-80 transition-opacity">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal scroll container */}
        <div
          ref={scrollContainerRef}
          onWheel={handleWheel}
          id="trending-horizontal-scroll"
          className="flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-5 px-5 md:mx-0 md:px-0 scroll-smooth cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none" }}
        >
          {trendingMovies.map((movie, idx) => (
            <motion.div
              key={movie.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => onSelectMovie(movie.id)}
              className="flex-none w-64 group cursor-pointer transition-all duration-300 relative"
              id={`trending-card-${movie.id}`}
            >
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {/* Cinema card gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 space-y-2">
                  <span className="font-mono text-[9px] text-secondary-fixed border border-secondary-fixed/40 bg-black/60 px-2 py-0.5 rounded-full inline-block font-semibold">
                    TRENDING #{idx + 1}
                  </span>
                  <h3 className="font-display text-xl text-white tracking-wide uppercase line-clamp-1">
                    {movie.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Matches for Your Vibe Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <h2 className="font-display text-2xl md:text-4xl text-on-background tracking-wider uppercase">
            Matches for Your Vibe
          </h2>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-primary/30 to-transparent hidden md:block"></div>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="text-center py-16 glass-card rounded-2xl border border-primary/10 space-y-4">
            <p className="text-on-surface-variant text-base">No movies match your custom vibe search.</p>
            <button
              onClick={onClearVibe}
              className="px-6 py-2.5 bg-primary/20 text-primary border border-primary/30 rounded-xl hover:bg-primary/30 transition-all font-mono text-xs uppercase tracking-wider font-semibold"
            >
              Reset Vibe
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {filteredMovies.map((movie, idx) => {
              const isBookmarked = watchlistIds.includes(movie.id);
              return (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative group rounded-2xl overflow-hidden border border-primary/10 h-[500px] md:h-[580px] shadow-2xl cursor-pointer"
                  id={`match-movie-${movie.id}`}
                  onClick={(e) => {
                    // Prevent open details if they click bookmark directly
                    const target = e.target as HTMLElement;
                    if (target.closest(".bookmark-toggle-btn")) return;
                    onSelectMovie(movie.id);
                  }}
                >
                  {/* Poster Image Background */}
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  {/* Dramatic Cinematic Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-black/40 to-transparent opacity-95" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-90" />

                  {/* Content overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col gap-5 justify-end">
                    {/* Tags row */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {movie.genres.map(g => (
                          <span
                            key={g}
                            className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full font-mono text-[10px] uppercase font-semibold tracking-wider"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-primary">
                        <Star className="w-4 h-4 fill-primary" />
                        <span className="font-mono text-xs font-bold tracking-wider">
                          {movie.matchPercentage || 95}% MATCH
                        </span>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="space-y-2">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-4xl md:text-5xl text-white leading-none uppercase tracking-wide">
                          {movie.title}
                        </h3>
                        <span className="font-mono text-xs text-on-surface-variant font-medium">
                          {movie.year}
                        </span>
                      </div>
                      <p className="text-on-surface-variant/90 text-xs md:text-sm leading-relaxed max-w-lg line-clamp-2">
                        {movie.synopsis}
                      </p>
                    </div>

                    {/* Actions bar */}
                    <div className="flex gap-3">
                      <button className="bg-primary-container text-on-primary-container px-6 md:px-8 py-3 rounded-full font-sans font-semibold text-sm flex items-center gap-2 shadow-md hover:opacity-90 active:scale-95 transition-all">
                        <Play className="w-4 h-4 fill-current" />
                        Watch Premiere
                      </button>
                      <button
                        onClick={() => onToggleWatchlist(movie.id)}
                        className="bookmark-toggle-btn w-12 h-12 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 active:scale-90 transition-all"
                        title={isBookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
                      >
                        {isBookmarked ? (
                          <BookmarkCheck className="w-5 h-5 text-primary" />
                        ) : (
                          <Bookmark className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
