import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        // 0.5rem (8px) left content nearly flush to the screen edge on
        // phones. Bumped the small-screen gutter only; `lg` keeps the
        // exact 0.75rem desktop value, so ≥1024px is unchanged.
        DEFAULT: "1.25rem",
        lg: "0.75rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1440px",
      },
    },
    extend: {
      colors: {
        brand: {
          orange: "#CF432B",
          sand: "#E4E0DA",
        },
        ink: "#1a1a1a",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
