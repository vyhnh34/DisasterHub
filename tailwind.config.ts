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
        background: "#1F2937", // Tactical Matte Gray
        foreground: "#E5E7EB", // High contrast text

        // Tactical Palette
        "tac-bg": "#1F2937",
        "tac-panel": "#111827", // Darker panel
        "tac-border": "#374151", // Border gray

        // Primary Actions -> Safety Yellow
        "tac-primary": "#FACC15",
        "tac-on-primary": "#000000",

        // Status -> Terminal Green
        "tac-success": "#22C55E",

        // Warnings -> Alert Red
        "tac-alert": "#EF4444",

        // Mppings for legacy compat
        "m3-surface": "#1F2937",
        "m3-surface-container": "#111827",
        "m3-primary": "#FACC15",
        "m3-on-primary": "#000000",
        "m3-secondary": "#22C55E",
        "m3-on-secondary": "#000000",
        "m3-tertiary": "#EF4444",
        "m3-error": "#EF4444",

        void: "#1F2937",
        glass: "#111827",
        "glass-border": "#374151",
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', "Liberation Mono", "Courier New", 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
