import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#141218", // M3 Surface
        foreground: "#E6E1E5", // M3 On Surface

        // M3 Sys Colors
        "m3-surface": "#141218",
        "m3-surface-container": "#211F26", // Surface Container
        "m3-surface-container-high": "#2B2930", // Surface Container High

        // Primary Actions -> Safety Yellow
        "m3-primary": "#FACC15",
        "m3-on-primary": "#000000", // High contrast on Yellow
        "m3-primary-container": "#5C4D00", // Darker yellow/gold
        "m3-on-primary-container": "#FFEEA9",

        // Secondary (Volunteers/Brand) -> Purple
        "m3-secondary": "#D0BCFF",
        "m3-on-secondary": "#381E72",

        // Status -> Terminal Green
        "m3-tertiary": "#22C55E",
        "m3-on-tertiary": "#000000",

        // Warnings -> Alert Red
        "m3-error": "#EF4444",
        "m3-on-error": "#FFFFFF",

        // Legacy/Custom mappings
        void: "#141218",
        glass: "#2B2930",
        "glass-border": "#49454F",
      },
    },
  },
  plugins: [],
};
export default config;
