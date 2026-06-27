import { motion } from "motion/react";
import { Star, Plus, Settings, Play, Pencil, Film, Check, Trash2, Search } from "lucide-react";
import { Movie, UserProfile } from "../types";
import { MOVIES } from "../data";
import { useState } from "react";

interface WatchlistProps {
  watchlistIds: string[];
  alreadySeenIds: string[];
  onToggleWatchlist: (movieId: string) => void;
  onToggleSeen: (movieId: string) => void;
  onSelectMovie: (movieId: string) => void;
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  onOpenSettings: () => void;
  onTriggerFlashback: () => void;
}

export default function Watchlist({
  watchlistIds,
  alreadySeenIds,
  onToggleWatchlist,
  onToggleSeen,
  onSelectMovie,
  profile,
  onUpdateProfile,
  onOpenSettings,
  onTriggerFlashback
}: WatchlistProps) {
  const [activeTab, setActiveTab] = useState<"want" | "seen" | "collections" | "recommendations">("want");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Default watchlist movies
  const watchlistMovies = MOVIES.filter(m => watchlistIds.includes(m.id));
  const seenMovies = MOVIES.filter(m => alreadySeenIds.includes(m.id));

  const handleEditName = () => {
    if (isEditingProfile) {
      if (editedName.trim()) {
        onUpdateProfile({ ...profile, name: editedName });
      }
      setIsEditingProfile(false);
    } else {
      setEditedName(profile.name);
      setIsEditingProfile(true);
    }
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 4);
      setIsLoadingMore(false);
    }, 800);
  };

  const availableToAdd = MOVIES.filter(m => {
    if (activeTab === "want") {
      return !watchlistIds.includes(m.id);
    } else {
      return !alreadySeenIds.includes(m.id);
    }
  }).filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleAddMovie = (movieId: string) => {
    if (activeTab === "want") {
      onToggleWatchlist(movieId);
    } else {
      onToggleSeen(movieId);
    }
    setIsAddOpen(false);
    setSearchQuery("");
  };

  return (
    <div id="watchlist-profile-screen" className="space-y-12 relative">
      {/* Profile Header Block */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 bg-surface-container-low/40 p-6 md:p-8 rounded-3xl border border-primary/10 shadow-lg">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          {/* Avatar frame */}
          <div className="relative">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-primary p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-surface-container-high">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <button
              onClick={handleEditName}
              id="edit-profile-avatar-btn"
              className="absolute bottom-1 right-1 bg-primary text-on-primary w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:scale-115 active:scale-95 transition-all"
            >
              {isEditingProfile ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
            </button>
          </div>

          {/* User metadata */}
          <div className="space-y-3">
            {isEditingProfile ? (
              <input
                type="text"
                id="edit-username-input"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleEditName()}
                className="bg-surface-container-high border border-primary/40 rounded-lg px-3 py-1 text-xl md:text-2xl text-on-surface font-sans focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                autoFocus
              />
            ) : (
              <h2 className="font-display text-3xl md:text-5xl text-on-surface tracking-wide uppercase leading-none">
                {profile.name}
              </h2>
            )}
            <p className="text-on-surface-variant font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase font-semibold">
              {profile.role} • {profile.joined}
            </p>

            {/* Stats row */}
            <div className="flex gap-4 justify-center sm:justify-start pt-1">
              <div className="flex flex-col">
                <span className="text-primary font-sans font-bold text-lg leading-tight">
                  {watchlistIds.length}
                </span>
                <span className="text-on-surface-variant/60 font-mono text-[9px] uppercase tracking-wider">
                  WATCHLIST
                </span>
              </div>
              <div className="w-[1px] h-8 bg-primary/10 self-center"></div>
              <div className="flex flex-col">
                <span className="text-primary font-sans font-bold text-lg leading-tight">
                  {alreadySeenIds.length}
                </span>
                <span className="text-on-surface-variant/60 font-mono text-[9px] uppercase tracking-wider">
                  SEEN
                </span>
              </div>
              <div className="w-[1px] h-8 bg-primary/10 self-center"></div>
              <div className="flex flex-col">
                <span className="text-primary font-sans font-bold text-lg leading-tight">
                  {profile.listsCount}
                </span>
                <span className="text-on-surface-variant/60 font-mono text-[9px] uppercase tracking-wider">
                  LISTS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons Action bar */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={onOpenSettings}
            id="settings-trigger-btn"
            className="flex items-center gap-2 px-6 py-3.5 bg-surface-container-highest/20 hover:bg-surface-container-highest/40 border border-primary/10 rounded-full text-on-surface hover:text-primary transition-all active:scale-95 text-xs font-mono font-bold tracking-wider uppercase"
          >
            <Settings className="w-4 h-4" />
            Settings
          </button>
          <button
            onClick={onTriggerFlashback}
            id="flashback-trigger-btn"
            className="flex items-center gap-2 px-6 py-3.5 bg-primary text-on-primary rounded-full font-bold shadow-md hover:opacity-90 transition-all active:scale-95 text-xs font-mono tracking-wider uppercase"
          >
            <Play className="w-4 h-4 fill-current" />
            Last Watched
          </button>
        </div>
      </section>

      {/* Category Tabs Bar */}
      <nav className="flex gap-8 border-b border-white/10 pb-0.5 overflow-x-auto no-scrollbar scroll-smooth" id="watchlist-categories-nav">
        <button
          onClick={() => setActiveTab("want")}
          id="tab-want-to-watch"
          className={`font-mono text-[10px] md:text-xs tracking-wider pb-4 uppercase relative whitespace-nowrap font-semibold ${
            activeTab === "want" ? "text-primary" : "text-on-surface-variant/60 hover:text-on-surface"
          } transition-all duration-300`}
        >
          WANT TO WATCH ({watchlistIds.length})
          {activeTab === "want" && <div className="active-tab-indicator" />}
        </button>
        <button
          onClick={() => setActiveTab("seen")}
          id="tab-already-seen"
          className={`font-mono text-[10px] md:text-xs tracking-wider pb-4 uppercase relative whitespace-nowrap font-semibold ${
            activeTab === "seen" ? "text-primary" : "text-on-surface-variant/60 hover:text-on-surface"
          } transition-all duration-300`}
        >
          ALREADY SEEN ({alreadySeenIds.length})
          {activeTab === "seen" && <div className="active-tab-indicator" />}
        </button>
        <button
          onClick={() => setActiveTab("collections")}
          id="tab-collections"
          className={`font-mono text-[10px] md:text-xs tracking-wider pb-4 uppercase relative whitespace-nowrap font-semibold ${
            activeTab === "collections" ? "text-primary" : "text-on-surface-variant/60 hover:text-on-surface"
          } transition-all duration-300`}
        >
          COLLECTIONS
          {activeTab === "collections" && <div className="active-tab-indicator" />}
        </button>
        <button
          onClick={() => setActiveTab("recommendations")}
          id="tab-recommendations"
          className={`font-mono text-[10px] md:text-xs tracking-wider pb-4 uppercase relative whitespace-nowrap font-semibold ${
            activeTab === "recommendations" ? "text-primary" : "text-on-surface-variant/60 hover:text-on-surface"
          } transition-all duration-300`}
        >
          RECOMMENDATIONS
          {activeTab === "recommendations" && <div className="active-tab-indicator" />}
        </button>
      </nav>

      {/* Watchlist Content Grid */}
      <div>
        {activeTab === "want" || activeTab === "seen" ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {/* Dynamic posters list */}
            {(activeTab === "want" ? watchlistMovies : seenMovies).slice(0, visibleCount).map((movie) => (
              <motion.div
                key={movie.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => onSelectMovie(movie.id)}
                className="group relative overflow-hidden rounded-2xl glass-panel aspect-[2/3] cursor-pointer hover:border-primary/40 border border-white/5 shadow-lg transition-all duration-500"
                id={`watchlist-card-${movie.id}`}
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 poster-gradient opacity-90" />
                <div className="absolute bottom-0 left-0 p-4 w-full space-y-1">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Star className="w-3.5 h-3.5 fill-secondary-fixed text-secondary-fixed" />
                    <span className="text-secondary-fixed font-mono text-[10px] font-bold">
                      {movie.rating}
                    </span>
                  </div>
                  <h3 className="font-display text-base md:text-lg text-on-surface leading-tight uppercase tracking-wider line-clamp-1">
                    {movie.title}
                  </h3>
                  <p className="text-on-surface-variant/70 text-[10px] font-mono uppercase tracking-wide">
                    {movie.genre.split(" / ")[0]} • {movie.year}
                  </p>
                </div>

                {/* Remove item overlay button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (activeTab === "want") {
                      onToggleWatchlist(movie.id);
                    } else {
                      onToggleSeen(movie.id);
                    }
                  }}
                  className="absolute top-3 right-3 bg-red-950/80 border border-red-500/20 text-red-400 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg active:scale-95"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            ))}

            {/* "Add to List" Placeholder card */}
            <motion.div
              onClick={() => setIsAddOpen(true)}
              whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.04)" }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl aspect-[2/3] hover:border-primary/40 group cursor-pointer transition-all duration-300 bg-surface/20"
              id="add-to-list-placeholder-card"
            >
              <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500">
                <Plus className="text-on-surface-variant/40 group-hover:text-primary transition-colors w-7 h-7" />
              </div>
              <p className="mt-4 text-on-surface-variant/40 font-mono text-xs font-semibold uppercase tracking-wider group-hover:text-primary transition-colors">
                ADD TO LIST
              </p>
            </motion.div>
          </div>
        ) : (
          <div className="text-center py-20 bg-surface-container-low/20 border border-white/5 rounded-2xl space-y-3">
            <Film className="w-10 h-10 text-primary/40 mx-auto" />
            <p className="text-on-surface-variant text-sm font-medium">
              This space will expand with your personal lists and custom-curated movie collections.
            </p>
            <p className="text-on-surface-variant/60 text-xs">
              Go to Watchlist or Seen to build your initial libraries!
            </p>
          </div>
        )}
      </div>

      {/* Load More Button */}
      {(activeTab === "want" ? watchlistMovies : seenMovies).length > visibleCount && (
        <div className="flex justify-center pt-4">
          <button
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            id="load-more-movies-btn"
            className="px-8 py-3.5 bg-surface-container-high border border-white/10 rounded-full text-on-surface hover:text-white transition-all hover:border-primary/40 text-xs font-mono tracking-wider uppercase active:scale-95 disabled:opacity-50"
          >
            {isLoadingMore ? "Loading matches..." : "Load More Movies"}
          </button>
        </div>
      )}

      {/* Add Movie Dialog Popup Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface-container border border-white/10 max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl p-6 space-y-6"
            id="add-movie-dialog"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-display text-xl md:text-2xl text-white tracking-wide uppercase">
                Add to your {activeTab === "want" ? "Watchlist" : "Seen List"}
              </h3>
              <button
                onClick={() => {
                  setIsAddOpen(false);
                  setSearchQuery("");
                }}
                className="text-on-surface-variant hover:text-white text-sm"
              >
                Close
              </button>
            </div>

            {/* Search Input inside modal */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search movies in database..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-container-high border border-white/10 rounded-xl px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
              />
            </div>

            {/* Search results listing */}
            <div className="max-h-60 overflow-y-auto space-y-2 pr-1" id="add-dialog-movie-list">
              {availableToAdd.length === 0 ? (
                <p className="text-on-surface-variant text-center py-6 text-sm">
                  No other movies matching search or already added.
                </p>
              ) : (
                availableToAdd.map(movie => (
                  <div
                    key={movie.id}
                    onClick={() => handleAddMovie(movie.id)}
                    className="flex items-center gap-4 bg-surface-container-high hover:bg-surface-container-highest p-3 rounded-xl cursor-pointer border border-white/5 hover:border-primary/20 transition-all group"
                  >
                    <div className="w-10 h-14 rounded overflow-hidden">
                      <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-sans font-semibold text-white text-sm group-hover:text-primary transition-colors">
                        {movie.title}
                      </h4>
                      <p className="text-on-surface-variant/70 text-xs">
                        {movie.genre} • {movie.year}
                      </p>
                    </div>
                    <Plus className="w-5 h-5 text-on-surface-variant group-hover:text-primary" />
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
