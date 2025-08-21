const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{vue,js}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
    "./app.vue",
  ],
  theme: {
    fontSize: {
      "5xl": ["3rem", "120%"], // 48px / 16 = 3rem, line-height 140%
      "4xl": ["2.5rem", "120%"], // 40px / 16 = 2.5rem, line-height 140%
      "3xl": ["2.0625rem", "120%"], // 33px / 16 ≈ 2.0625rem, line-height 140%
      "2xl": ["1.75rem", "120%"], // 28px / 16 = 1.75rem, line-height 140%
      xl: ["1.4375rem", "120%"], // 23px / 16 ≈ 1.4375rem, line-height 140%
      24: ["1.5rem"], // 24px / 16 = 1.5rem
      lg: ["1.1875rem", "120%"], // 19px / 16 ≈ 1.1875rem, line-height 120%
      base: ["1rem", "140%"], // 16px / 16 = 1rem, line-height 120%
      sm: ["0.8125rem", "140%"], // 13px / 16 ≈ 0.8125rem, line-height 120%
      xs: ["0.6875rem", "140%"], // 11px / 16 ≈ 0.6875rem, line-height 120%
    },
    container: {
      center: true,
      screens: {
        sm: "100%",
        md: "100%",
        lg: "800px",
        xl: "1024px",
        "2xl": "1360px",
      },
      padding: {
        DEFAULT: "1.25rem",
        sm: "2rem",
        lg: "4rem",
        xl: "1.25rem",
        "2xl": "1.25rem",
      },
    },
    extend: {
      fontFamily: {
        inter: ['"Inter"', ...defaultTheme.fontFamily.sans],
        nsb: ['"Noto Serif Bengali"', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: "var(--clr-primary)",
        secondary: "var(--clr-secondary)",
        stroke: "var(--clr-stroke)",
        body: "var(--clr-body)",
        grey: "var(--clr-grey)",
        gold: "var(--clr-gold)",
        success: "var(--clr-success)",
      },
      screens: {
        "2xl": "1360px",
        "3xl": "1920px",
        xsm: "400px",
      },
      boxShadow: {
        custom: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;",
      },
    },
    keyframes: {
      marquee: {
        "0%": { transform: "translate3d(150px, 0, 0)" },
        "100%": { transform: "translate3d(-100%, 0, 0)" },
      },
      flip: {
        "0%": { transform: "rotateX(0deg)" },
        "50%": { transform: "rotateX(180deg)" },
        "100%": { transform: "rotateX(0deg)" },
      },
    },
    animation: {
      marquee: "marquee 25s linear infinite",
      flip: "flip 4s infinite",
    },
    animationPlayState: {
      paused: "paused",
      running: "running",
    },
    perspective: {
      custom: "1000px", // Custom perspective value
    },
  },
  plugins: [
    require("daisyui"),
    // Plugin to add utilities for animation-play-state
    function ({ addUtilities }) {
      addUtilities({
        ".animate-paused": { animationPlayState: "paused" },
        ".animate-running": { animationPlayState: "running" },
        ".backface-hidden": {
          backfaceVisibility: "hidden", // Custom backface visibility class
        },
        ".transform-style-preserve-3d": {
          transformStyle: "preserve-3d", // Custom transform style class
        },
      });
    },
    require("tailwind-scrollbar"),
  ],
  daisyui: {
    themes: [],
    styled: true,
  },
};
