import { Movie, Vibe, UserProfile } from "./types";

export const VIBES: Vibe[] = [
  {
    id: "adrenaline",
    title: "Adrenaline Rush",
    subtitle: "ACTION / THRILLER",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuT5-0Fy4_R8lgtYHk2ZOWfCR4bZHWJflPEwCToWapq4DbFJoU6h4jaLQZq_Gi_XJ9xdq_AhEgJ3_jeUvxwKTAeAYJpbO3PttE97XFkTOQdECacnvAq-B5hduiFep-QelSNi185PunBrx3wGunzAVqu4RouxygMeLexV0arPxYpjdSCK1IfcSAn4ejjmbjxwkUIIaECChcxPm9kFWsxNTsDxyA2uzBiPJxCY86tndfvXKaKzHnyQZhyWMoRCRlAe1yB6pPxkg9Khw",
    color: "from-red-900/40 via-black/40 to-transparent",
    iconName: "Zap"
  },
  {
    id: "heartfelt",
    title: "Heartfelt Journey",
    subtitle: "DRAMA / ROMANCE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyXc_CdsIhH-bxiLIUCb5H5PuLWQIOjyE1Se-3jHpU0ek19LVGXO_TWdPe3xN7Si1rv3zS7yXm1Ab7cAkhlWBwvwrDTnsfYOI4CL1h3LDCB6zXEFHtMvNN6GQg04eFFn4N7Xc65GSiQPV6Yv8FkAE5lcsORFOmb2f3rDzicO_jSg2rjG6Qy4OQ2YfHAZ0NgcTojVexxwS36t_8K2zLN9UmI9pRmpoy-Nqw7Wv29Vtk4pm5k0UiTXEW3I7n6rBFM6f1wLJI9BhQaCU",
    color: "from-pink-900/40 via-black/40 to-transparent",
    iconName: "Heart"
  },
  {
    id: "unknown",
    title: "Into the Unknown",
    subtitle: "SCI-FI / MYSTERY",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBE9SHD8SZVhMVyvORfBEhgUheoNqsM-nVJWVLE4sXfbUWj__v64zybudtnE1s_7UzIIDc_nQlJ0JoG8wWRT1tCHznO26u1v5tGlw3FsbOfkQfJTkgylnnSVu4xMXsdW7OJa3p7CBcyLzBSOq0_IepfB6Df3EpuBk3sqpPvge3wdShXr02A6lNTd2pOFaIwbh_EPjzTJam2DyYn_TevmJpYioQTRUJHR3AxU-GOpZFUKi-CxIDw1_PyGBVm9GTdgcZVIMOGIZvQRqU",
    color: "from-cyan-900/40 via-black/40 to-transparent",
    iconName: "Rocket"
  },
  {
    id: "laughs",
    title: "Late Night Laughs",
    subtitle: "COMEDY",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvhaSYTYDdluJDw0UjWcVym6FyEcuyGVMFInxYxE1GgGjicc3Pz_vBwtwHT3S8KzOWTQSE9VHSPhV7HYkJPLPUx56Cy5CohRoh7PFycL_zD0x-j-gScgHAjBcbBNnZ0HzOktI9nHtdkiodzTwP_Zpv-7iG7r0Vt1dPZFgRtW2pYMDyZlrVV7a8AXd9Po-rS6Rvg2LeedT-l2bSO3KN-gTZIH29r0JoTy1FsLgXOm4on67pIYYEo7W71Ikze1axOvjS44akvQwlObg",
    color: "from-amber-900/40 via-black/40 to-transparent",
    iconName: "PartyPopper"
  },
  {
    id: "chills",
    title: "Chills & Thrills",
    subtitle: "HORROR",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7EGPcJKctEb5iEL3ONFngyx8FiYCq4kYNtFcfW-CjoaNDZd-GIeZVkyZr7X9tL600iJLIAUJZOtSL7RT7Aem6O-pHXurKF_niE6EFnmFJbzIP35Nybkusz49O7Hv8SIVhG4lbFrqStkI_AO1vlhcGyqvIX0N60oimAcivbc_5l18sjDioQ_qZ7sJB5zCJPuRKiRZcvmEuS29G1JFv6WCGOpc3C5sI9_HIoOP3AtE8_tFY2cvOpS3OO6TJJnb_k_HLrVj4UtUtDsI",
    color: "from-purple-900/40 via-black/40 to-transparent",
    iconName: "Skull"
  }
];

export const MOVIES: Movie[] = [
  {
    id: "neon-eclipse",
    title: "NEON ECLIPSE",
    genre: "Sci-Fi / Thriller",
    genres: ["Sci-Fi", "Neo-Noir", "Thriller"],
    year: 2024,
    rating: 8.9,
    duration: "2h 24m",
    ageRating: "R (17+)",
    synopsis: "In a world where memories can be traded like currency, a disillusioned detective uncovers a conspiracy that threatens to erase the history of humanity itself. As the boundaries between reality and digital simulation blur, he must navigate a labyrinth of synthetic landscapes to preserve the one memory he cannot afford to lose.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy2uPC2nMnIB8gMCD5-cp4RjSPwBtrif69MfaiH6vdtXcfiXkwW9yHrAtzOo98OxMAtNF7O9iVgA8gyVN1jsCGSv1A5aqDS0nhbFXmtlGR4cmZswiLCZyLL9LDSzLf8SeP65R9WX1DC6UAwQ7neKiVqBcO6cA3ko4EZrmD-rpqpXwijQBid92CgLrobmhQauRdlE_nYp0ueHS_RW1kYcDqW4E93KnTRZug4WTzi0hyJ9eNhtPHiM-N_pqBLs9YlVBTMN9E0nh-bcU",
    trendingRank: 1,
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" },
      { name: "HBOMax", icon: "HBOMax" },
      { name: "Apple TV+", icon: "Apple TV+" }
    ]
  },
  {
    id: "neon-genesis",
    title: "NEON GENESIS",
    genre: "Sci-Fi / Thriller",
    genres: ["Sci-Fi", "Epic", "Adventure"],
    year: 2024,
    rating: 8.7,
    duration: "2h 15m",
    ageRating: "PG-13",
    synopsis: "A high-concept sci-fi movie featuring a colossal ring-shaped space station floating above a vibrant nebula. Intense neon colors illuminate the structure as humanity attempts its first intergalactic leap, triggering an ancient dormant entity.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0LHBVjcIKZbp4ndmrcWkXwBkOAtFBTW-FBfi1oEAM1bJ-b1BL7Fwj3AB38F8d69w9w-Nkp79fWtSfm95rbnAvRTks8CBKAhB69bn-bZ8sF2NV2OaYpqBBP2xGseWczl4YW_B75fAojQjQl2yR2IregTma64E8m-js15tpP-b5MwZRFPKol-YoKL0ll7SgKbIym-GYZFyWujf8TCIPbCtANf_q86yIOIhuj3h5amacCWexS0g1YRuHCgiPFfvC_Sumg-y1LdIwYlY",
    trendingRank: 1,
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" },
      { name: "Apple TV+", icon: "Apple TV+" }
    ]
  },
  {
    id: "chrome-rain",
    title: "CHROME RAIN",
    genre: "Noir / Thriller",
    genres: ["Neo-Noir", "Thriller", "Action"],
    year: 2024,
    rating: 8.5,
    duration: "1h 58m",
    ageRating: "R (17+)",
    synopsis: "A moody, atmospheric movie about a noir detective set in a rainy futuristic city. Silhouetted figures stand beneath glowing street signs with sharp Electric Crimson highlights on wet pavement as a dark investigation unfolds.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJsyftMYzEQBNT3f1l4SdWLXBBNa7zAUcjNma3cuZjCb9zsE2WWAMlRw1_ybn_ZWcPjhkRm8Rr7LwkrgoiXWU3GI-Ak1Cd453C8QnmBXhFdy2x0f5S1PEZUm7T0FXB5ezJVGvuRXUKFy-qcD9nmHTXDH-z2MgR2hbdCiLzR_6GPeuwcTaz9EBMzYbhdURL7DZaA1fLGNrEdlecBnfU6y7-gyhQ0CDvFyS4VzIUMS_ionhiX-75Bn3aiRmbQHx6TZcIaGXf-Og2ygk",
    trendingRank: 2,
    whereToWatch: [
      { name: "HBOMax", icon: "HBOMax" },
      { name: "Netflix", icon: "Netflix" }
    ]
  },
  {
    id: "solaris-echo",
    title: "SOLARIS ECHO",
    genre: "Sci-Fi / Adventure",
    genres: ["Sci-Fi", "Adventure", "Epic"],
    year: 2023,
    rating: 8.2,
    duration: "2h 30m",
    ageRating: "PG-13",
    synopsis: "A vibrant and surreal animated movie showcasing a landscape of floating crystalline islands under a triple-sun sunset. The colors are rich golds and deep magentas representing a beautiful cosmic echo of lost coordinates.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWW48WoEpKMc69E5bPH8Y-rQcyCy5vnou00hPkSt0XBbxPZo4XJ0F1UxU-Y3oUKYkJDq75bujwvCaNpk8dnhO0mqeBMZcMSb8KuyBRrZ5yy8U0nECHuof87oyxh0FVUiGNzlHeoxfqci0SHhMABXHF7-oE2GW2YQ9ukxp6Aebxk1er9R5J7yHyHPXi7Q_VcVAPUUABu9wugLn4Rf4tAewBsspYynsfgKX4Ad6Vudohh-H7ELyn-Jv39cLfJp4WfQQhHg_ty8aom4o",
    trendingRank: 3,
    whereToWatch: [
      { name: "Apple TV+", icon: "Apple TV+" },
      { name: "HBOMax", icon: "HBOMax" }
    ]
  },
  {
    id: "valor-redux",
    title: "VALOR REDUX",
    genre: "Drama / History",
    genres: ["History", "Drama", "Epic"],
    year: 2023,
    rating: 8.4,
    duration: "2h 45m",
    ageRating: "R (17+)",
    synopsis: "A gripping historical epic depicting a lone warrior standing on a fog-covered battlefield at dawn. The lighting is cold, with silver and charcoal tones, accented by the soft amber glow of a distant fire. A profound story of redemption.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvR1RPo_kF5pesCs7TdVhYNYzVUFm-MMgxhtqfR0OowPGhnGRuza0wYcQkETJ4h-F_aY3fIGULv_Q1jzw14SWic6oYwkQM8Ss0N_K3-0Nj_Kfw4e2Qu_-cn5DjxFK8rQQwRCo2Zvbu9lyC3Mx91y8PwI8lDVd_c20WRZxUZIgx5vfzXkzkKBAqEKHVe51a2l7bihGIZUQY3gWf7cLlBrEl_GuoQbBFXCE8h2671HZrDsnKHawT68xBKAe4Vr6H9xreUJHXyB9oncs",
    trendingRank: 4,
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" },
      { name: "HBOMax", icon: "HBOMax" }
    ]
  },
  {
    id: "void-runner",
    title: "VOID RUNNER",
    genre: "Sci-Fi / Thriller",
    genres: ["Sci-Fi", "Thriller"],
    year: 2024,
    rating: 8.8,
    duration: "2h 05m",
    ageRating: "R (17+)",
    synopsis: "In a decaying neon future, a retired specialist is pulled back into the shadows to track down a rogue artificial consciousness that claims to be human.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcC496lfASBozb1rjr5DlKRsRdQNo9BMkxOXMCddTp9GlNMOnhITnBNcHh37V0aeGVJIcDfvNAOEJweXJhxCTBUoRF-y5HaRgaRn5ewN1zp5q32ApoFdFY_PIa6pw9fcw2vIPkXKIhA72bBcO2crghDaxljVxHg6SvWDjsCkXwISJQ3LxV0v4UngGzfXlWSwyecczG-vT7xXok6796j6Es8VNO63S2Ene615VqNUMxhymRK4xpyoC7ORACiQIq30Mr8GBVYd-Fk-g",
    matchPercentage: 98,
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" },
      { name: "Apple TV+", icon: "Apple TV+" }
    ]
  },
  {
    id: "dune-born",
    title: "DUNE BORN",
    genre: "Epic / Adventure",
    genres: ["Epic", "Adventure"],
    year: 2023,
    rating: 8.6,
    duration: "2h 38m",
    ageRating: "PG-13",
    synopsis: "A royal exile journeys across a forbidden wasteland to reclaim their family's lost legacy from a cult of nomadic warriors.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcYvZpGbCz-tvbJb9H_A2V167Gh-XGODlTT81pmrdLcA2grtBDaS1u-s7K1EKqWX2NmLmIu0u9lOxbzv12PvEeNojlVWyzK0CrCb0ewVtpEBHyPRLMmqFqJSPj29SDbZTSIRVyJRxrOKec4iiur_wRgNgDrimX1uACf-Q7yl_gQFPSgpbgyw6uFGxovyl4O91RlQOo1b1z2kyDcgvfNT10tQgLiXc1sOmHDvV3W_iIHbRj3HZQ_f2bVxd8tQcbmcohjAgm8GEtNEw",
    matchPercentage: 94,
    whereToWatch: [
      { name: "HBOMax", icon: "HBOMax" },
      { name: "Apple TV+", icon: "Apple TV+" }
    ]
  },
  {
    id: "flora-end",
    title: "FLORA'S END",
    genre: "Fantasy / Mystery",
    genres: ["Fantasy", "Mystery"],
    year: 2024,
    rating: 9.0,
    duration: "2h 12m",
    ageRating: "PG-13",
    synopsis: "When the world's last forest begins to glow with an ancient power, a young botanist discovers the flora is actually an interdimensional beacon.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCz2lO2eZilH9SKEwWUEQIh14xaBt08Qbynb7v_qv4bgyGK5Vpc6sMhOGbVxAq2YtTJXeyCB_UgHJGSVuEhxHyIJv1iglQNsCoZm0UGcHwpY4oQy3lDZbGoAZaDJX3itubGm6_3-nxI0OkRMtnHo0xViknr9Px3mlmWYcPGYauI_ykDfiLemDsH3cYHhIRBRHT94mTO5RwexjeXhhVpXSvMBA2j6SXQRbbA-uRPwkn9T1ltB4bmJbLs9egLxFKOXu9Kz1X9VWbjEb0",
    matchPercentage: 99,
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" },
      { name: "HBOMax", icon: "HBOMax" }
    ]
  },
  {
    id: "neon-horizon",
    title: "NEON HORIZON",
    genre: "Sci-Fi / Thriller",
    genres: ["Sci-Fi", "Thriller"],
    year: 2024,
    rating: 8.4,
    duration: "2h 08m",
    ageRating: "PG-13",
    synopsis: "A lone astronaut walks on a violet-hued alien desert under two setting suns, seeking the source of a repeating distress signal.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcrF1BkXMOh8xnWruQrUznabiZuYlsjicjOQvK4Zpvl2Kaw4uaupDPLOU4o84NWOXYRzPz5SksedvNNrhAZIJtU3SU4gzXmzUa8e_gIZ6KYKx1idlxGTSwRwqJ5Grj2yeNANRaVyNiPOXlGkR-6G4C6hfkXSmfAJSqrMhmdgMjqY5W9KRZeLvv9WPgjcJLtFKKBQ0-ebd9OjFLwYhpaL4IrFUmqgF7CQdpZETQ-56usBRhj_4QTagAkbmluymfaRtMI2-_MaGOtUA",
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" }
    ]
  },
  {
    id: "silent-echoes",
    title: "SILENT ECHOES",
    genre: "Noir / Drama",
    genres: ["Neo-Noir", "Drama"],
    year: 2023,
    rating: 7.9,
    duration: "1h 50m",
    ageRating: "R (17+)",
    synopsis: "A silhouetted detective stands under a streetlamp in a rain-slicked alley as neon glows, investigating a psychological enigma that threatens to uncover his own hidden past.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCXTnel_aZlAJwuIceCKzclg-mHtipx89V3n4NLt6nCQtHpuiJcVwiDphplgRbc3x_Z8urhDBZVYGjB2DPihvoB7tfeEk0MxAM17EzwfjRwTxZTMWtggwlzoRTd_24mtajNaHBt0I-wkU7yyqxm4Ss0bUSvd4DND55ZQ7sXBkggeVdzMSNQE1f1oWl7t4t-7KwY85Cpl8SwWrZl43iOGby2x8n1sSEzmrbWGHmNxeWkKbT1hbbB1JYYIkvyeJGAiMKQSXVJgFZS3Q",
    whereToWatch: [
      { name: "HBOMax", icon: "HBOMax" }
    ]
  },
  {
    id: "the-elysian-gate",
    title: "THE ELYSIAN GATE",
    genre: "Fantasy / Drama",
    genres: ["Fantasy", "Epic"],
    year: 2024,
    rating: 9.1,
    duration: "2h 55m",
    ageRating: "PG",
    synopsis: "An ethereal fantasy journey to a majestic golden palace floating high above clouds, where a dynamic battle of magical legacies defines the future of the cloud realm.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBQ36ziDH59QFBQPWZbmzNKGphtn18iC2-1wYmRBkGgAuf3LWD69ISsIMQoPkJ7PwdCXDBcC_AGtw8kuFA75igMjb4Md4ZN-81isYuTc5HOmZ3zLQg3T3mcs_mf2mQLko0Tc2zT83KGi7vjOaxQ5KMCZJqa_bCI8ZrJWLrxorMQilD_h_mRbmGOWJxuFk8eXEGPTS4fLZ7G_NQRVJJqLES7LRKGoSUHfFBX4tbjm2a77oAHl4r3O4NodNMidGEhiNjS2vJVB3YSkk",
    whereToWatch: [
      { name: "Apple TV+", icon: "Apple TV+" }
    ]
  },
  {
    id: "velocity-point",
    title: "VELOCITY POINT",
    genre: "Action / Thriller",
    genres: ["Action", "Thriller"],
    year: 2024,
    rating: 8.2,
    duration: "1h 44m",
    ageRating: "PG-13",
    synopsis: "High-octane races and futuristic neon car chases across a glowing megacity at night, where stakes are raised to the absolute limit for a brilliant young pilot.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8b9vSs4UJJELmyPV47ExQ2InnnOJHB82fQF6GHLD7hAFtqQkflRGjqT6tgFPyEtgEuHYL7h63iLpVvSrBMDrElWomNtM-xp9wYHBtlt0z2MTjZpggdMGiHK4-yFx-FGs--IbYf1o852OVTHuWS3oQnU4lmrZPkjuUdKkyiboPEEBxth1scgDkerJS3HWS5nvo5BYwhcqJakJAj8OtJCHaHxcCE8cqQyFStY8SNZcBTr31AmaO7fIDjJI1fitSpkpa9iXmyxXImnY",
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" }
    ]
  },
  {
    id: "analog-hearts",
    title: "ANALOG HEARTS",
    genre: "Indie / Drama",
    genres: ["Indie", "Drama", "Romance"],
    year: 2023,
    rating: 8.8,
    duration: "1h 55m",
    ageRating: "PG-13",
    synopsis: "A cozy, nostalgic look at a young composer spinning vinyl, finding connection and romance through acoustic melodies and retro tape recorders in a sunlit cottage.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6eeD6WjCOpUTQQ3krw3o99g8khrF3xnakipIPJWk_pAyaFfD4W93BFuquOX2oIZYCzCGgjVvFp_Eiav6k7w9-oAtO8iJUufHPcH4uXoUL4JSBvF8rM-PnA53YZbvXZAbL7vaHOduDeSfqOLOUSh62CuE4eHXdr6_fil2Ij2j8ikZMiE9OQNpYK9RahWshWKzpkuCm1MDd4UKqNUOefSPnKeDI4w9ken3L9b1G8PlNHWV7--pzmoNrrrd82MWRDTNGiARfJjfL2uU",
    whereToWatch: [
      { name: "Apple TV+", icon: "Apple TV+" }
    ]
  },
  {
    id: "whispers-in-mist",
    title: "WHISPERS IN MIST",
    genre: "Horror / Mystery",
    genres: ["Horror", "Mystery"],
    year: 2024,
    rating: 7.5,
    duration: "1h 48m",
    ageRating: "R (17+)",
    synopsis: "A foggy, atmospheric forest harbors bioluminescent eyes and hidden whispers that pull an unsuspecting group of travelers into a terrifying ancient mystery.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQaL7HnOdZoA6WGHthT5ciakg3eUIhX8HHEN1W03S5ijKenQ7Bjjw-BvXVQrmNsAsuESG_Y2R58n20ls18ZCWE8DQwF4J4h8ZLNtJWNNwjOAT8bGyv4CJnOFDGXmdBd9-otJ3LtSj6YNSP4DrHkd6zkmN8MFRZtUg4Tr5sSlS_1nrxzaPuC5L5M2bUSL2sHb6cVvEVFAmRmNWByjCHPDPjcib63QVfV02QPRAhLeNqGNEb3Q356ZWI0ooPlOEhi4L_1WEij1vg2AI",
    whereToWatch: [
      { name: "HBOMax", icon: "HBOMax" }
    ]
  },
  {
    id: "guumy-gang",
    title: "GUUMY GANG",
    genre: "Animation / Comedy",
    genres: ["Animation", "Comedy", "Family"],
    year: 2023,
    rating: 8.0,
    duration: "1h 36m",
    ageRating: "G",
    synopsis: "An incredibly adorable and colourful gang of fluffy monsters set out on a whimsical adventure through a candy-filled park to save their playground from grumpy grey shadows.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuADF4-nf7FtIzjtfno7LGUL34NNIaYgEC9PLK_ukEEb06KcO3dUd0sDer3ntytdq9NRgo-XYZvalI6xvbpR9QvbwPHc3vRasN3Ff6M60W1LDF-2pLhl6pLpYifef4zsYhse2afqXiZu83x1_9Tdxh1kPKwUyTkYlV7GCACBwJA7zbvRkzfV9nh4KGlanZrb7k_Q5K5ZHXcJ21Ex6o9fPIDPJd9RFUHGAxexxspuJ8Hehtx7JZWCo_5NiS27awAOiCCT1kAkPJIs0iI",
    whereToWatch: [
      { name: "Netflix", icon: "Netflix" }
    ]
  },
  {
    id: "rouge-courtier",
    title: "ROUGE COURTIER",
    genre: "Drama / Romance",
    genres: ["Drama", "Romance", "History"],
    year: 2024,
    rating: 8.6,
    duration: "2h 18m",
    ageRating: "R (17+)",
    synopsis: "Set in 18th century France, a luxurious ball filled with golden chandelier reflections and period costumes serves as the stage for a dangerous love affair that could topple the crown.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgvs4iJi4AAYczRYkmwMP4_AvoQf2chQuX_bjzDmh_T2K2lXOpMAwpCbsQdDJehF6Y3aDVrV6js3CBTl2ZH-OcgYCkoDoV8JZc3QSA2z85MlrQfrr9YVDcX6id-v6Bk7qiNhmEy5PdLotAMCknkqrEE3_sOVfYyQsjlgAS-LWcP88j0wVq4Q7o2ThmMFg_ESunh4sG6JDDLOhE54I7NzdC85H94kmiyLKTCkCaua82if0febABizr6OQfU_-INnlccyPPbHkRVmVU",
    whereToWatch: [
      { name: "Apple TV+", icon: "Apple TV+" },
      { name: "Netflix", icon: "Netflix" }
    ]
  }
];

export const DEFAULT_PROFILE: UserProfile = {
  name: "Alex Mercer",
  role: "PRO MEMBER",
  joined: "JOINED 2023",
  watchlistCount: 124,
  seenCount: 482,
  listsCount: 12,
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQyjbVM-bdGfCTsd9_mIQStRCm2VGkg8E5ChHt_PXAto13vWLR4jYqbSKw79GRdlI0WGQCMTwiFj1vfqK968Mj6Sg05cMuM0BGFoRd37phAoE5uCY6qUuR59iT4mdX3PwMGNVdnazUwWiNkXRtNeDo54xAPb_-brO2wVmP_4KYvUXv8sr6mfT5U_A18LLfysvkThTgM2n6pMg27aQC-kAdJUoy2ddkPSNR4WrJbTMT1C21sHJ5ihiKR8nFh688KdhZcVriV1dhk9w"
};

// Maps vibe category to lists of recommended movie IDs
export const VIBE_RECOMMENDATIONS: Record<string, string[]> = {
  adrenaline: ["neon-eclipse", "velocity-point", "chrome-rain", "void-runner"],
  heartfelt: ["analog-hearts", "rouge-courtier", "valor-redux"],
  unknown: ["neon-genesis", "the-elysian-gate", "solaris-echo", "dune-born", "flora-end"],
  laughs: ["guumy-gang"],
  chills: ["whispers-in-mist", "silent-echoes"]
};
