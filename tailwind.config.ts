import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C5CE7",
        secondary: "#FDCB6E",
        accent: "#00B894",
        ink: "#2D3436",
        soft: "#DFE6E9"
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 60px -20px rgba(108, 92, 231, 0.45)"
      },
      backgroundImage: {
        "mesh-gradient":
          "radial-gradient(circle at 20% 20%, rgba(108, 92, 231, 0.35), transparent 45%), radial-gradient(circle at 80% 0%, rgba(0, 184, 148, 0.4), transparent 55%), radial-gradient(circle at 50% 80%, rgba(253, 203, 110, 0.35), transparent 50%)"
      }
    }
  },
  plugins: []
};

export default config;
