import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0b",
        primary: "#a5e7ff",
        secondary: "#ffdb9d",
        error: "#ffb4ab",
        "primary-container": "#00d2ff",
        "primary-fixed-dim": "#47d6ff",
        "surface-container": "#201f20",
        "on-background": "#e5e2e3",
        "outline-variant": "#3c494e",
        cyan: {
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
        }
      },
      fontFamily: {
        "body-base": ["Space Grotesk", "sans-serif"],
        "label-mono": ["Space Grotesk", "monospace"],
        "headline-lg": ["Space Grotesk", "sans-serif"],
        "headline-md": ["Space Grotesk", "sans-serif"],
        "data-point": ["Space Grotesk", "sans-serif"],
      },
      spacing: {
        gutter: "16px",
        margin: "32px",
        "glass-padding": "24px",
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
};
export default config;
