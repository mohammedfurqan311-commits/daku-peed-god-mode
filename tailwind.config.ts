import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        rajdhani: ["Rajdhani", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        void: "#050505",
        fire: {
          orange: "#FF6B2B",
          red: "#FF1744",
          purple: "#E040FB",
        },
        holo: {
          cyan: "#00E5FF",
          gold: "#FFD700",
          green: "#00FF88",
        },
        glass: {
          white: "rgba(255,255,255,0.05)",
          border: "rgba(255,255,255,0.1)",
        },
      },
      backgroundImage: {
        "fire-gradient": "linear-gradient(135deg, #FF6B2B 0%, #FF1744 50%, #E040FB 100%)",
        "holo-gradient": "linear-gradient(135deg, #00E5FF 0%, #E040FB 100%)",
        "void-gradient": "radial-gradient(ellipse at center, #0a0a0a 0%, #050505 100%)",
      },
      animation: {
        "fire-pulse": "firePulse 2s ease-in-out infinite",
        "holo-shimmer": "holoShimmer 3s linear infinite",
        "god-glow": "godGlow 1.5s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "scanline": "scanline 4s linear infinite",
        "particle-burst": "particleBurst 0.6s ease-out forwards",
        "spin-slow": "spin 20s linear infinite",
        "bounce-slow": "bounce 3s ease-in-out infinite",
      },
      keyframes: {
        firePulse: {
          "0%, 100%": { opacity: "0.8", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.02)" },
        },
        holoShimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        godGlow: {
          from: { boxShadow: "0 0 20px #FF6B2B, 0 0 40px #FF174450" },
          to: { boxShadow: "0 0 40px #E040FB, 0 0 80px #00E5FF50" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        particleBurst: {
          "0%": { transform: "scale(0)", opacity: "1" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "fire": "0 0 30px rgba(255, 107, 43, 0.5), 0 0 60px rgba(255, 23, 68, 0.3)",
        "holo": "0 0 30px rgba(0, 229, 255, 0.5), 0 0 60px rgba(224, 64, 251, 0.3)",
        "gold": "0 0 20px rgba(255, 215, 0, 0.4)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
