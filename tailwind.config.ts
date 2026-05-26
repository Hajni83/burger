import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kpred: "#e30613",
        kpdark: "#0a0a0a",
        kpgray: "#1a1a1a",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grunge": "radial-gradient(circle at 20% 20%, rgba(227,6,19,0.08) 0%, transparent 40%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.04) 0%, transparent 50%)",
      },
      animation: {
        "slow-zoom": "slow-zoom 20s ease-in-out infinite alternate",
      },
      keyframes: {
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
