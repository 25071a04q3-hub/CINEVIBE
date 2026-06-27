import React, { useState } from "react";
import { motion } from "motion/react";
import { Zap, Heart, Rocket, PartyPopper, Skull, Search } from "lucide-react";
import { VIBES } from "../data";
import { Vibe } from "../types";

interface VibeCheckProps {
  onSelectVibe: (vibeId: string) => void;
  selectedVibeId: string | null;
  onCustomVibeSearch: (search: string) => void;
}

export default function VibeCheck({ onSelectVibe, selectedVibeId, onCustomVibeSearch }: VibeCheckProps) {
  const [customVibe, setCustomVibe] = useState("");

  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case "Zap":
        return <Zap className={className} />;
      case "Heart":
        return <Heart className={className} />;
      case "Rocket":
        return <Rocket className={className} />;
      case "PartyPopper":
        return <PartyPopper className={className} />;
      case "Skull":
        return <Skull className={className} />;
      default:
        return <Zap className={className} />;
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customVibe.trim()) {
      onCustomVibeSearch(customVibe);
    }
  };

  return (
    <div id="vibe-check-screen" className="space-y-12">
      {/* Title block */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-3"
      >
        <p className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
          Current Vibe Check
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-on-surface leading-none tracking-wide uppercase">
          How are you feeling tonight?
        </h2>
        <p className="text-on-surface-variant max-w-xl font-sans text-sm md:text-base leading-relaxed opacity-80">
          Pick a predefined cinematic mood below, or type your custom headspace to find matches crafted exactly for your vibe.
        </p>
      </motion.section>

      {/* Predefined Vibes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {VIBES.map((vibe, idx) => {
          const isSelected = selectedVibeId === vibe.id;
          return (
            <motion.div
              key={vibe.id}
              id={`vibe-card-${vibe.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectVibe(vibe.id)}
              className={`glass-card glow-border relative group overflow-hidden rounded-2xl h-64 md:h-72 cursor-pointer border ${
                isSelected ? "border-primary shadow-lg ring-1 ring-primary/30" : "border-primary/10"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={vibe.image}
                  alt={vibe.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${vibe.color}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
              </div>

              {/* Text content overlay */}
              <div className="absolute inset-0 z-10 p-6 flex flex-col justify-end">
                <span className="font-mono text-[10px] md:text-xs text-primary tracking-[0.15em] font-medium mb-1.5 uppercase block">
                  {vibe.subtitle}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-white tracking-wider uppercase leading-none">
                  {vibe.title}
                </h3>
              </div>

              {/* Icon indicator overlay */}
              <div className="absolute top-5 right-5 z-20 bg-black/40 backdrop-blur-md border border-white/10 w-10 h-10 rounded-full flex items-center justify-center text-primary-container opacity-60 group-hover:opacity-100 transition-all duration-300">
                {getIcon(vibe.iconName, "w-5 h-5")}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Custom Vibe search input */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass-card max-w-2xl mx-auto p-6 md:p-8 rounded-2xl border border-primary/10 space-y-4"
        id="custom-vibe-box"
      >
        <h4 className="font-sans font-semibold text-on-surface text-base md:text-lg flex items-center gap-2">
          <Search className="w-5 h-5 text-primary" />
          Got a highly specific headspace?
        </h4>
        <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed opacity-80">
          Type any custom vibe like <span className="text-primary italic font-semibold">"retro cosmic neon"</span>, <span className="text-primary italic font-semibold">"deeply nostalgic rain"</span>, or <span className="text-primary italic font-semibold">"heartbreaking sunset romance"</span> and let CineVibe curate matching films.
        </p>
        <form onSubmit={handleCustomSubmit} className="flex gap-3">
          <input
            type="text"
            id="custom-vibe-input"
            placeholder="Type your current headspace..."
            value={customVibe}
            onChange={(e) => setCustomVibe(e.target.value)}
            className="flex-1 bg-surface/40 border border-primary/20 rounded-xl px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sans"
          />
          <button
            type="submit"
            id="custom-vibe-submit"
            className="px-6 py-3 bg-primary text-on-primary rounded-xl font-mono text-xs uppercase tracking-widest font-semibold active:scale-95 transition-all shadow-md hover:bg-primary/90"
          >
            Find Matches
          </button>
        </form>
      </motion.section>
    </div>
  );
}
