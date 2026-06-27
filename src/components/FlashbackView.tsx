import { motion } from "motion/react";
import { X, Film, Volume2, VolumeX, Sparkles, AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";

interface FlashbackViewProps {
  onClose: () => void;
  movieTitle?: string;
}

export default function FlashbackView({ onClose, movieTitle = "NEON ECLIPSE" }: FlashbackViewProps) {
  const [countdown, setCountdown] = useState(5);
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);

  // Countdown timer simulation for retro cinema start
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Vintage click-clack / projector hum sound simulation using Web Audio API!
  // Completely local and robust, doesn't need external URLs!
  const startCinemaSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      // Projector hum low frequency
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(45, ctx.currentTime);

      // Lowpass filter for deep hum
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(100, ctx.currentTime);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
      osc.start();

      // Create intervals for projector film clack
      const clickTimer = setInterval(() => {
        if (ctx.state === "running") {
          const clickOsc = ctx.createOscillator();
          const clickGain = ctx.createGain();
          clickOsc.type = "triangle";
          clickOsc.frequency.setValueAtTime(150, ctx.currentTime);
          clickOsc.connect(clickGain);
          clickGain.connect(ctx.destination);

          clickGain.gain.setValueAtTime(0.08, ctx.currentTime);
          clickGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

          clickOsc.start();
          clickOsc.stop(ctx.currentTime + 0.08);
        }
      }, 350);

      setAudioCtx(ctx);
      setOscillator(osc);
      setIsPlayingSound(true);

      // Save clickTimer ref on context object for cleanup
      (ctx as any).clickTimer = clickTimer;
    } catch (err) {
      console.warn("Audio Context not supported or blocked by permissions:", err);
    }
  };

  const stopCinemaSound = () => {
    if (audioCtx) {
      if ((audioCtx as any).clickTimer) {
        clearInterval((audioCtx as any).clickTimer);
      }
      try {
        oscillator?.stop();
        audioCtx.close();
      } catch (e) {}
      setAudioCtx(null);
      setOscillator(null);
      setIsPlayingSound(false);
    }
  };

  useEffect(() => {
    // Start sound on mount if allowed
    return () => {
      if (audioCtx) {
        if ((audioCtx as any).clickTimer) {
          clearInterval((audioCtx as any).clickTimer);
        }
        try {
          oscillator?.stop();
          audioCtx.close();
        } catch (e) {}
      }
    };
  }, [audioCtx, oscillator]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between p-6 overflow-hidden">
      {/* Film projector light beam visual layer */}
      <div className="absolute inset-0 bg-radial-gradient from-zinc-500/5 via-transparent to-transparent pointer-events-none" />
      {/* Horizontal rolling lines simulating dynamic film grain */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-white/5 bg-[length:100%_4px] pointer-events-none opacity-30" />

      {/* Top Header */}
      <div className="flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <Film className="w-5 h-5 text-primary animate-pulse" />
          <span className="font-mono text-xs text-on-surface-variant font-bold tracking-widest uppercase">
            CineVibe Vintage Flashback
          </span>
        </div>
        <button
          onClick={() => {
            stopCinemaSound();
            onClose();
          }}
          className="text-on-surface-variant hover:text-white p-2 rounded-full hover:bg-white/5"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Center projector countdown or retro splash */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        {countdown > 0 ? (
          <motion.div
            key={countdown}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.9 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-[150px] md:text-[220px] text-primary/70 relative select-none leading-none"
          >
            {countdown}
            {/* Projector grid lines */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/20" />
            <div className="absolute left-1/2 top-0 w-0.5 h-full bg-white/20" />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 text-center max-w-lg z-10"
          >
            <Sparkles className="w-12 h-12 text-secondary-fixed mx-auto animate-spin-slow" />
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-primary uppercase tracking-[0.2em] font-semibold">
                NOW RE-PROJECTING
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-white tracking-wider uppercase">
                {movieTitle}
              </h2>
            </div>
            <p className="text-on-surface-variant/80 font-sans text-sm leading-relaxed">
              You are experiencing an ambient reconstruction of your last cinema check. The projection lens is calibrated at 24 frames/sec with analog projector audio synthesis active.
            </p>
          </motion.div>
        )}
      </div>

      {/* Bottom control row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 z-10 pt-4 border-t border-white/10 max-w-5xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (isPlayingSound) {
                stopCinemaSound();
              } else {
                startCinemaSound();
              }
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-xs font-mono uppercase font-bold"
          >
            {isPlayingSound ? (
              <>
                <VolumeX className="w-4 h-4 text-red-400" />
                Mute Projector Hum
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-primary" />
                Hum Projector Sound
              </>
            )}
          </button>
        </div>

        <p className="font-mono text-[9px] text-on-surface-variant/40 tracking-widest uppercase">
          Continuous Film Reel Calibration • 24fps
        </p>
      </div>
    </div>
  );
}
