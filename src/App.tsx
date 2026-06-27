import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Smile, Sparkles, Bookmark, User, Menu, Film } from "lucide-react";
import { Tab, Movie, UserProfile } from "./types";
import { MOVIES, DEFAULT_PROFILE, VIBE_RECOMMENDATIONS } from "./data";
import VibeCheck from "./components/VibeCheck";
import ForYou from "./components/ForYou";
import Watchlist from "./components/Watchlist";
import MovieDetails from "./components/MovieDetails";
import SettingsPanel from "./components/SettingsPanel";
import FlashbackView from "./components/FlashbackView";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("vibe");
  const [currentVibeId, setCurrentVibeId] = useState<string | null>(null);
  const [customVibeSearch, setCustomVibeSearch] = useState<string | null>(null);
  const [activeMovieId, setActiveMovieId] = useState<string | null>(null);

  // States with localStorage persistence
  const [watchlistIds, setWatchlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("cinevibe_watchlist");
    return saved ? JSON.parse(saved) : ["neon-horizon", "the-elysian-gate", "velocity-point", "analog-hearts"];
  });

  const [alreadySeenIds, setAlreadySeenIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("cinevibe_seen");
    return saved ? JSON.parse(saved) : ["silent-echoes", "whispers-in-mist", "guumy-gang", "rouge-courtier"];
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("cinevibe_profile");
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [vignetteEnabled, setVignetteEnabled] = useState(() => {
    const saved = localStorage.getItem("cinevibe_vignette");
    return saved !== "false";
  });

  const [glowEnabled, setGlowEnabled] = useState(() => {
    const saved = localStorage.getItem("cinevibe_glow");
    return saved !== "false";
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFlashbackOpen, setIsFlashbackOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Synchronize localStorage
  useEffect(() => {
    localStorage.setItem("cinevibe_watchlist", JSON.stringify(watchlistIds));
  }, [watchlistIds]);

  useEffect(() => {
    localStorage.setItem("cinevibe_seen", JSON.stringify(alreadySeenIds));
  }, [alreadySeenIds]);

  useEffect(() => {
    localStorage.setItem("cinevibe_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("cinevibe_vignette", String(vignetteEnabled));
  }, [vignetteEnabled]);

  useEffect(() => {
    localStorage.setItem("cinevibe_glow", String(glowEnabled));
  }, [glowEnabled]);

  // Handle movie watchlist toggling
  const handleToggleWatchlist = (movieId: string) => {
    setWatchlistIds((prev) => {
      if (prev.includes(movieId)) {
        return prev.filter((id) => id !== movieId);
      } else {
        return [...prev, movieId];
      }
    });
  };

  const handleToggleSeen = (movieId: string) => {
    setAlreadySeenIds((prev) => {
      if (prev.includes(movieId)) {
        return prev.filter((id) => id !== movieId);
      } else {
        return [...prev, movieId];
      }
    });
  };

  // Movie filtering engine
  const getFilteredMovies = () => {
    let list = [...MOVIES];

    if (customVibeSearch) {
      const q = customVibeSearch.toLowerCase();
      return list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q)) ||
          m.synopsis.toLowerCase().includes(q)
      );
    }

    if (currentVibeId) {
      const allowedIds = VIBE_RECOMMENDATIONS[currentVibeId] || [];
      return list.filter((m) => allowedIds.includes(m.id));
    }

    return list;
  };

  const filteredMovies = getFilteredMovies();

  // Selected Vibe handler
  const handleSelectVibe = (vibeId: string) => {
    setCurrentVibeId(vibeId);
    setCustomVibeSearch(null);
    setActiveTab("foryou"); // Auto transition to For You tab
  };

  // Custom Vibe search handler
  const handleCustomVibeSearch = (searchQuery: string) => {
    setCustomVibeSearch(searchQuery);
    setCurrentVibeId(null);
    setActiveTab("foryou"); // Auto transition to For You tab
  };

  // Clear vibe state
  const handleClearVibe = () => {
    setCurrentVibeId(null);
    setCustomVibeSearch(null);
  };

  // Find active movie details
  const selectedMovie = MOVIES.find((m) => m.id === activeMovieId);

  return (
    <div
      className={`min-h-screen bg-background text-on-background font-sans relative selection:bg-primary-container selection:text-on-primary-container ${
        vignetteEnabled ? "bg-vignette" : ""
      }`}
    >
      {/* Top Application Bar Nav Shell */}
      <header className="fixed top-0 w-full z-40 backdrop-blur-md bg-surface/90 border-b border-primary/10 flex justify-between items-center px-6 md:px-16 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1
            onClick={() => {
              setActiveTab("vibe");
              handleClearVibe();
            }}
            className="font-display text-2xl md:text-3xl text-primary tracking-widest cursor-pointer select-none"
          >
            CINEVIBE
          </h1>
        </div>

        {/* Desktop Navigation links */}
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs font-semibold tracking-widest uppercase">
            <button
              onClick={() => setActiveTab("vibe")}
              className={`transition-colors ${
                activeTab === "vibe" ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Vibe
            </button>
            <button
              onClick={() => setActiveTab("foryou")}
              className={`transition-colors ${
                activeTab === "foryou" ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              For You
            </button>
            <button
              onClick={() => setActiveTab("watchlist")}
              className={`transition-colors ${
                activeTab === "watchlist" ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Watchlist
            </button>
          </nav>

          {/* User profile bubble quick action */}
          <div
            onClick={() => setActiveTab("watchlist")}
            className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden cursor-pointer hover:opacity-90 active:scale-95 transition-all shadow-md shrink-0"
            title="My Profile"
          >
            <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      {/* Main Container Canvas */}
      <main className="relative pt-28 pb-36 px-6 md:px-16 max-w-7xl mx-auto z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            id="tab-view-container"
          >
            {activeTab === "vibe" && (
              <VibeCheck
                onSelectVibe={handleSelectVibe}
                selectedVibeId={currentVibeId}
                onCustomVibeSearch={handleCustomVibeSearch}
              />
            )}

            {activeTab === "foryou" && (
              <ForYou
                currentVibeId={currentVibeId}
                customVibeSearch={customVibeSearch}
                filteredMovies={filteredMovies}
                watchlistIds={watchlistIds}
                onToggleWatchlist={handleToggleWatchlist}
                onSelectMovie={setActiveMovieId}
                onClearVibe={handleClearVibe}
              />
            )}

            {activeTab === "watchlist" && (
              <Watchlist
                watchlistIds={watchlistIds}
                alreadySeenIds={alreadySeenIds}
                onToggleWatchlist={handleToggleWatchlist}
                onToggleSeen={handleToggleSeen}
                onSelectMovie={setActiveMovieId}
                profile={profile}
                onUpdateProfile={setProfile}
                onOpenSettings={() => setIsSettingsOpen(true)}
                onTriggerFlashback={() => setIsFlashbackOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation Capsule (Mobile only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 backdrop-blur-xl border-t border-primary/10 bg-surface/90 shadow-md z-40 rounded-t-3xl">
        <button
          onClick={() => {
            setActiveTab("vibe");
            setIsMobileMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center py-1 px-4 rounded-full active:scale-90 transition-all duration-300 ${
            activeTab === "vibe" ? "text-primary font-bold bg-primary/10" : "text-on-surface-variant/70 hover:text-primary"
          }`}
          id="mobile-nav-vibe"
        >
          <Smile className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] uppercase tracking-wider">Vibe</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("foryou");
            setIsMobileMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center py-1 px-4 rounded-full active:scale-90 transition-all duration-300 ${
            activeTab === "foryou" ? "text-primary font-bold bg-primary/10" : "text-on-surface-variant/70 hover:text-primary"
          }`}
          id="mobile-nav-foryou"
        >
          <Sparkles className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] uppercase tracking-wider">For You</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("watchlist");
            setIsMobileMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center py-1 px-4 rounded-full active:scale-90 transition-all duration-300 ${
            activeTab === "watchlist" ? "text-primary font-bold bg-primary/10" : "text-on-surface-variant/70 hover:text-primary"
          }`}
          id="mobile-nav-watchlist"
        >
          <Bookmark className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] uppercase tracking-wider">Watchlist</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("watchlist"); // Profile and Watchlist share a section beautifully as seen in mockup 4
            setIsMobileMenuOpen(false);
          }}
          className="flex flex-col items-center justify-center py-1 px-4 rounded-full active:scale-90 transition-all duration-300 text-on-surface-variant/70 hover:text-primary"
          id="mobile-nav-profile"
        >
          <User className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] uppercase tracking-wider">Profile</span>
        </button>
      </nav>

      {/* Slide-out Mobile Side Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/60 z-45" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="fixed inset-y-0 left-0 w-64 bg-surface border-r border-primary/10 z-50 p-6 flex flex-col justify-between"
              id="mobile-side-menu"
            >
              <div className="space-y-8">
                <h3 className="font-display text-2xl text-primary tracking-widest uppercase">
                  CINEVIBE
                </h3>
                <nav className="flex flex-col gap-5 font-mono text-xs uppercase tracking-widest font-semibold">
                  <button
                    onClick={() => {
                      setActiveTab("vibe");
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left ${activeTab === "vibe" ? "text-primary" : "text-on-surface-variant"}`}
                  >
                    Vibe Check
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("foryou");
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left ${activeTab === "foryou" ? "text-primary" : "text-on-surface-variant"}`}
                  >
                    Matches For You
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("watchlist");
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left ${activeTab === "watchlist" ? "text-primary" : "text-on-surface-variant"}`}
                  >
                    My Watchlist
                  </button>
                </nav>
              </div>
              <div className="text-center space-y-2 border-t border-primary/10 pt-4">
                <Film className="w-5 h-5 text-primary/30 mx-auto" />
                <p className="font-mono text-[9px] text-on-surface-variant/40 tracking-wider">
                  CineVibe Companion
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Full-screen Overlay for Movie Details (Screen 3) */}
      <AnimatePresence>
        {selectedMovie && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto"
            id="movie-details-modal-wrapper"
          >
            <MovieDetails
              movie={selectedMovie}
              onBack={() => setActiveMovieId(null)}
              watchlistIds={watchlistIds}
              onToggleWatchlist={handleToggleWatchlist}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drawer Overlay for Settings Drawer Panel */}
      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsPanel
            onClose={() => setIsSettingsOpen(false)}
            profile={profile}
            onUpdateProfile={setProfile}
            vignetteEnabled={vignetteEnabled}
            onToggleVignette={() => setVignetteEnabled(!vignetteEnabled)}
            glowEnabled={glowEnabled}
            onToggleGlow={() => setGlowEnabled(!glowEnabled)}
          />
        )}
      </AnimatePresence>

      {/* Cinematic Flashback projection screen (triggered from LAST WATCHED) */}
      <AnimatePresence>
        {isFlashbackOpen && (
          <FlashbackView
            onClose={() => setIsFlashbackOpen(false)}
            movieTitle={watchlistIds.length > 0 ? MOVIES.find(m => m.id === watchlistIds[watchlistIds.length - 1])?.title : "NEON ECLIPSE"}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
