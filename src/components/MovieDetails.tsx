import { motion } from "motion/react";
import { ArrowLeft, Play, Star, Bookmark, BookmarkCheck, Volume2, Maximize, Pause, ExternalLink, Sparkles } from "lucide-react";
import { Movie } from "../types";
import { useState, useEffect } from "react";

interface MovieDetailsProps {
  movie: Movie;
  onBack: () => void;
  watchlistIds: string[];
  onToggleWatchlist: (movieId: string) => void;
}

export default function MovieDetails({
  movie,
  onBack,
  watchlistIds,
  onToggleWatchlist
}: MovieDetailsProps) {
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const [volume, setVolume] = useState(80);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(144); // 2 mins 24 secs (144s) in duration
  const [waveHeights, setWaveHeights] = useState<number[]>(Array(24).fill(15));

  const isBookmarked = watchlistIds.includes(movie.id);

  // Soundwave generator micro-animations when trailer plays
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingTrailer && isPlayingAudio) {
      interval = setInterval(() => {
        setWaveHeights(
          Array(24)
            .fill(0)
            .map(() => Math.floor(Math.random() * 50) + 10)
        );
        setCurrentTime((prev) => (prev >= duration ? 0 : prev + 1));
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isPlayingTrailer, isPlayingAudio, duration]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining < 10 ? "0" : ""}${remaining}`;
  };

  return (
    <div id="moviedetails-overlay" className="min-h-screen bg-background text-on-background relative z-40 pb-32">
      {/* Top Header navbar inside details page */}
      <header className="absolute top-0 left-0 w-full z-50 backdrop-blur-md bg-black/10 flex justify-between items-center px-6 py-4">
        <button
          onClick={onBack}
          id="detail-back-btn"
          className="flex items-center justify-center p-3 rounded-full bg-black/45 border border-white/10 hover:bg-white/10 active:scale-95 transition-all text-primary"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-2xl md:text-3xl text-primary tracking-widest uppercase">
          CINEVIBE
        </h1>
        <div className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden bg-surface-container-high">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdtuBYs4KDIZNuYS5_JD9xUTV3i3Lmwewx0WjcW_8urc75FeSvBQv07RsrZzSuKfK_Tk0p5LihtN7Yr0t3IIrC0LowyXS9Wi7o-02o0Ckpsx3PNpeCLWewu99flCYXa_J1QBRJFBsRy8vd4UUJUvuq2NlY5aeBfnFFeHIsXus3c85QGFCXVaxgSKluhDOTR2UgKSzv5Yc_dXeLUj6PY_Yg6gkLSNKJf96sIZD1HZBKgnl8u2q90-B91doB8VvW_i-9qXfbHZJJRUU"
            alt="User profile"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </header>

      {/* Hero Movie Banner Backdrop */}
      <section className="relative w-full h-[550px] md:h-[650px] overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 scale-102"
          style={{ backgroundImage: `url('${movie.image}')` }}
        />
        {/* Cinematic shade gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#1A1A1A]" />

        {/* Pulsing play button trigger in Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button
            onClick={() => setIsPlayingTrailer(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-20 h-20 bg-primary-container text-on-primary rounded-full flex items-center justify-center glow-crimson shadow-[0_0_40px_rgba(255,82,92,0.5)] cursor-pointer"
            id="launch-trailer-btn"
          >
            <Play className="w-8 h-8 fill-current ml-1" />
          </motion.button>
        </div>

        {/* Title information overlay */}
        <div className="absolute bottom-0 left-0 w-full px-6 md:px-16 pb-8 space-y-3">
          {movie.trendingRank && (
            <span className="inline-block px-3 py-1 rounded-full border border-white/20 bg-black/60 backdrop-blur-md font-mono text-[10px] uppercase font-bold tracking-wider text-primary">
              TRENDING #{movie.trendingRank}
            </span>
          )}
          <h2 className="font-display text-5xl md:text-8xl text-white leading-none tracking-wide uppercase">
            {movie.title}
          </h2>

          <div className="flex items-center gap-4 text-on-surface-variant font-mono text-[10px] md:text-xs">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-secondary-fixed text-secondary-fixed" />
              <span className="font-bold text-white">{movie.rating}</span>
            </div>
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
            <span>{movie.duration}</span>
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
            <span className="bg-white/10 px-2 py-0.5 rounded font-bold">{movie.ageRating}</span>
          </div>
        </div>
      </section>

      {/* Movie Details Content Grid */}
      <section className="px-6 md:px-16 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
        {/* Left 2 cols: Synopsis & Cast tags */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-display text-2xl text-primary uppercase tracking-wider">
            Synopsis
          </h3>
          <p className="text-on-surface-variant/95 font-sans text-sm md:text-base leading-relaxed">
            {movie.synopsis}
          </p>

          {/* Genre chips row */}
          <div className="flex flex-wrap gap-3 pt-4">
            {movie.genres.map((g) => (
              <span
                key={g}
                className="px-4 py-2 rounded-full bg-surface-container border border-white/10 font-mono text-xs uppercase tracking-wider hover:border-primary/50 transition-colors"
              >
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* Right 1 col: Next Session bento card & Watchlist toggling */}
        <div className="space-y-6">
          {/* Bento card panel */}
          <div className="glass-panel p-6 rounded-2xl border border-white/15 space-y-5 bg-surface-container/60 shadow-xl">
            <div className="space-y-3">
              <h3 className="font-display text-lg text-white uppercase tracking-wider">
                Next Session
              </h3>
              <div className="flex items-center justify-between text-on-surface-variant text-xs font-mono">
                <span className="font-bold">PREMIUM 4D</span>
                <span className="text-primary font-bold">21:45 PM</span>
              </div>
            </div>

            <button
              onClick={() => onToggleWatchlist(movie.id)}
              id="watchlist-action-btn"
              className={`w-full py-3.5 rounded-xl font-sans font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 ${
                isBookmarked
                  ? "bg-white/10 border border-white/10 text-white hover:bg-white/15"
                  : "bg-primary-container text-on-primary-container glow-crimson shadow-[0_4px_20px_rgba(255,82,92,0.3)]"
              }`}
            >
              {isBookmarked ? (
                <>
                  <BookmarkCheck className="w-5 h-5 text-primary" />
                  Added to Watchlist
                </>
              ) : (
                <>
                  <Bookmark className="w-5 h-5" />
                  Add to Watchlist
                </>
              )}
            </button>
          </div>

          {/* Where to Watch channels */}
          <div className="space-y-4">
            <h4 className="font-display text-sm text-primary uppercase tracking-wider">
              Where to Watch
            </h4>
            <div className="flex gap-4">
              {movie.whereToWatch.map((channel) => (
                <div
                  key={channel.name}
                  className="group flex flex-col items-center gap-2 cursor-pointer"
                  id={`channel-${channel.name.toLowerCase()}`}
                >
                  <div className="w-14 h-14 rounded-2xl glass-panel border border-white/10 flex items-center justify-center group-hover:scale-108 group-hover:border-primary/40 transition-all bg-surface-container/40">
                    <span className="font-display text-xs text-primary font-bold">
                      {channel.name === "Netflix" ? "NET" : channel.name === "HBOMax" ? "HBO" : "TV+"}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-on-surface-variant/70 group-hover:text-primary transition-colors">
                    {channel.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Simulated Video Trailer Player View */}
      {isPlayingTrailer && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between p-6">
          {/* Top player controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary animate-spin-slow" />
              <div>
                <h4 className="font-sans font-bold text-white text-sm">PROJECTION SCREEN 1</h4>
                <p className="font-mono text-[10px] text-on-surface-variant uppercase">
                  SIMULATING TRAILER: {movie.title}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsPlayingTrailer(false)}
              className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 text-white font-mono text-xs uppercase font-semibold transition-all"
            >
              Close Screen
            </button>
          </div>

          {/* Giant abstract cinematic simulation in the center */}
          <div className="flex-1 flex flex-col items-center justify-center gap-8 relative">
            <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-transparent to-transparent pointer-events-none" />

            {/* Simulated projection screen */}
            <div className="w-full max-w-3xl aspect-[21/9] bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden flex flex-col items-center justify-center relative shadow-3xl">
              {/* Flashing projector light simulation */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-primary/5 to-transparent animate-pulse" />
              <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-white/10 via-transparent to-transparent transform skew-x-12 opacity-30 animate-pulse-soft" />

              {/* Real-time sound wave dynamic visualizer */}
              <div className="flex items-end gap-1.5 h-32">
                {waveHeights.map((height, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: isPlayingAudio ? height : 4 }}
                    className="w-2.5 bg-gradient-to-t from-primary via-primary-container to-secondary-fixed rounded-t-full shadow-[0_0_12px_rgba(255,82,92,0.4)]"
                  />
                ))}
              </div>

              {/* Watermark */}
              <span className="absolute bottom-3 right-5 font-mono text-[9px] text-on-surface-variant/30 tracking-widest uppercase">
                IMAX SOUNDSTAGE SIMULATOR
              </span>
            </div>

            <p className="text-on-surface-variant/80 font-mono text-xs text-center max-w-md">
              Trailers are played back with a real-time responsive audio synthesis visualization. Turn up the audio projection!
            </p>
          </div>

          {/* Bottom player controls */}
          <div className="max-w-3xl w-full mx-auto space-y-4">
            {/* Timeline track bar */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-on-surface-variant">
                {formatTime(currentTime)}
              </span>
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden relative cursor-pointer">
                <div
                  className="h-full bg-primary rounded-full shadow-[0_0_8px_#ffb3b2]"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                />
              </div>
              <span className="font-mono text-xs text-on-surface-variant">
                {formatTime(duration)}
              </span>
            </div>

            {/* Play bar control keys */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className="text-white hover:text-primary transition-colors p-1"
                >
                  {isPlayingAudio ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                </button>
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-on-surface-variant" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-20 h-1 accent-primary bg-white/20 rounded-lg appearance-none"
                  />
                </div>
              </div>

              <button className="text-white hover:text-primary transition-colors">
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
