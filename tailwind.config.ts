import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "#0A0A0A",
        card: "#101010",
        "card-hover": "#151515",
        line: "rgba(248,248,248,0.08)",
        "line-strong": "rgba(248,248,248,0.14)",
        gold: {
          DEFAULT: "#D4AF37",
          dim: "#9C8126",
          bright: "#E8CB6A",
          50: "rgba(212,175,55,0.05)",
          100: "rgba(212,175,55,0.1)",
          200: "rgba(212,175,55,0.2)",
        },
        ink: {
          DEFAULT: "#F8F8F8",
          dim: "#9CA3AF",
          faint: "#6B7280",
        },
      },
      fontFamily: {
        display: ["var(--font-clash)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-space)", "monospace"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem, 9vw, 8.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4.2vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(1.75rem, 2.8vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      spacing: {
        "section-y": "clamp(5rem, 10vw, 9rem)",
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
      },
      maxWidth: {
        shell: "1440px",
      },
      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "18px",
        xl: "24px",
        "2xl": "32px",
      },
      backgroundImage: {
        "gold-sheen": "linear-gradient(135deg, #9C8126 0%, #D4AF37 35%, #F3DE8A 50%, #D4AF37 65%, #9C8126 100%)",
        "fade-bottom": "linear-gradient(180deg, rgba(5,5,5,0) 0%, #050505 100%)",
        "fade-top": "linear-gradient(0deg, rgba(5,5,5,0) 0%, #050505 100%)",
        "radial-gold": "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.12) 0%, rgba(5,5,5,0) 60%)",
        noise: "url('/images/noise.png')",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(212,175,55,0.4)" },
          "100%": { boxShadow: "0 0 0 12px rgba(212,175,55,0)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        shimmer: "shimmer 2.5s linear infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite",
        "spin-slow": "spin-slow 18s linear infinite",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
