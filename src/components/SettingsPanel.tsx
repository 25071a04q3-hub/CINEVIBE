import { motion } from "motion/react";
import { X, Check, Camera, Eye, Palette, Film } from "lucide-react";
import { UserProfile } from "../types";
import { useState } from "react";

interface SettingsPanelProps {
  onClose: () => void;
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  vignetteEnabled: boolean;
  onToggleVignette: () => void;
  glowEnabled: boolean;
  onToggleGlow: () => void;
}

const PORTRAIT_AVATARS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAQyjbVM-bdGfCTsd9_mIQStRCm2VGkg8E5ChHt_PXAto13vWLR4jYqbSKw79GRdlI0WGQCMTwiFj1vfqK968Mj6Sg05cMuM0BGFoRd37phAoE5uCY6qUuR59iT4mdX3PwMGNVdnazUwWiNkXRtNeDo54xAPb_-brO2wVmP_4KYvUXv8sr6mfT5U_A18LLfysvkThTgM2n6pMg27aQC-kAdJUoy2ddkPSNR4WrJbTMT1C21sHJ5ihiKR8nFh688KdhZcVriV1dhk9w",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCZBQqHepZmIVgJxXveKc0eM_IIZIQRkPZcGW8JrK9OgSbI1WNM0tGjajagM212gx_GpX789kAPd7Ic_XuvceN2Xb0DTYiaAhjIiih9GEO2pRqU6QQBuBEVLTXYIJQ9fnBqQ_f7Qh3WU3XXVJgE-Ngeb5rIybCzoHm-5fvS7xdtLIO4QceKFo2nM2iMwC5GqmggH4CE3SsNnrnS3ftLMxTMbMvxlUTQDulRDTRG308Lo4isO8BYHNm5BEsHn2M78fnNOrFjLcQKBpw",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAKMYtJLApsHGLqukphJhgnr8nAx1zlW3z9s5TSqbVjVGo-NUfssYhFAzi4TeCLvzxEW5zqEuFGGxDDEL6zR4rvIjK9ZjiXX6m-IEhdAcTjzG_h5kS9sVmXvaADw9guEe1nDDLCEvd38k-csB9EXPKUy47yk91umRVlf3Aag3UMjrKFMkxBuaeCtA245aHS1MxLyq6FhE2ifyFZ2KR3WLhu_CqPDM_iCdvGDZoxevfa9kkY9MMmE1l3YawaPnxCjO97MyKwq5eG-eI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDc_AdbCtrwZsnm1Os7y-jRNcmWlCw4CA0PldhfH62WxxugY4XJUNzpvm7nDn9xPBC-dri9e4reZjBQ75aC7nG83qlH9yUBTW7n8R_Wf91M5L4F8yLGHI9sPrsaOPVZkEVOzMcos1YZr9ObZgQwytNG93BF300LcWDuMW3444F_ksB20zJGPGTvsOHHHXgSHssul-FB0G2Pdvm10YlODnVMjYIzarzdeV5DWFKIGQ3YHVK1OEsosqBoy1f1q_SLQZyFqdc8zwHtCZM"
];

export default function SettingsPanel({
  onClose,
  profile,
  onUpdateProfile,
  vignetteEnabled,
  onToggleVignette,
  glowEnabled,
  onToggleGlow
}: SettingsPanelProps) {
  const [editedName, setEditedName] = useState(profile.name);

  const handleSaveName = () => {
    if (editedName.trim()) {
      onUpdateProfile({ ...profile, name: editedName });
    }
  };

  const handleSelectAvatar = (url: string) => {
    onUpdateProfile({ ...profile, avatar: url });
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-900/40 backdrop-blur-sm flex justify-end">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="w-full max-w-md h-full bg-surface border-l border-primary/10 flex flex-col justify-between p-6 overflow-y-auto"
        id="settings-panel-container"
      >
        {/* Header bar */}
        <div className="space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-primary/10">
            <h3 className="font-display text-xl md:text-2xl text-on-surface tracking-wider uppercase flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              Settings
            </h3>
            <button
              onClick={onClose}
              id="close-settings-btn"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Portrait Selector Section */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-primary uppercase tracking-widest font-semibold flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Cinematic Avatar
            </h4>
            <div className="grid grid-cols-4 gap-3">
              {PORTRAIT_AVATARS.map((url, i) => {
                const isSelected = profile.avatar === url;
                return (
                  <div
                    key={i}
                    onClick={() => handleSelectAvatar(url)}
                    className={`aspect-square rounded-full overflow-hidden cursor-pointer border-2 transition-all hover:scale-105 relative ${
                      isSelected ? "border-primary" : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                  >
                    <img src={url} alt={`Avatar option ${i + 1}`} className="w-full h-full object-cover" />
                    {isSelected && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <Check className="w-5 h-5 text-on-primary bg-primary rounded-full p-0.5 shadow-md" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Display Name editor */}
          <div className="space-y-3">
            <label className="font-mono text-xs text-primary uppercase tracking-widest font-semibold block">
              Profile Display Name
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="settings-username-input"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="flex-1 bg-surface-container-low border border-primary/10 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
              />
              <button
                onClick={handleSaveName}
                id="settings-save-username-btn"
                className="px-4 py-2.5 bg-primary/20 text-primary border border-primary/30 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold hover:bg-primary/30 active:scale-95 transition-all"
              >
                Save
              </button>
            </div>
          </div>

          {/* Visual Options Toggles */}
          <div className="space-y-4 pt-4 border-t border-primary/10">
            <h4 className="font-mono text-xs text-primary uppercase tracking-widest font-semibold flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Visual Enhancements
            </h4>

            {/* Toggle Ambient Vignette */}
            <div className="flex items-center justify-between p-3.5 bg-surface-container-low border border-primary/10 rounded-2xl">
              <div>
                <span className="font-sans font-semibold text-on-surface text-sm block">
                  Cinematic Vignette
                </span>
                <span className="text-[11px] text-on-surface-variant/70 leading-normal block">
                  Render soft dark vignetting for ultimate cinema immersion
                </span>
              </div>
              <button
                onClick={onToggleVignette}
                id="toggle-vignette-btn"
                className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${
                  vignetteEnabled ? "bg-primary" : "bg-neutral-300"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                    vignetteEnabled ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Toggle Card Glowing Border */}
            <div className="flex items-center justify-between p-3.5 bg-surface-container-low border border-primary/10 rounded-2xl">
              <div>
                <span className="font-sans font-semibold text-on-surface text-sm block">
                  Neon Border Glow
                </span>
                <span className="text-[11px] text-on-surface-variant/70 leading-normal block">
                  Show projector-like light spill glows around active movie cards
                </span>
              </div>
              <button
                onClick={onToggleGlow}
                id="toggle-glow-btn"
                className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${
                  glowEnabled ? "bg-primary" : "bg-neutral-300"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                    glowEnabled ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Credit Line */}
        <div className="pt-6 border-t border-primary/10 text-center space-y-2">
          <Film className="w-5 h-5 text-primary/30 mx-auto" />
          <p className="font-mono text-[9px] text-on-surface-variant/45 tracking-widest uppercase">
            CineVibe Premium Experience v1.2
          </p>
        </div>
      </motion.div>
    </div>
  );
}
