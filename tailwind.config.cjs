/** @type {import('tailwindcss').Config} */
/** @type {import('tailwindcss/defaultTheme')} */

const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{astro,html,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        plane: "var(--plane)",
        mark: "var(--mark)",
      },
      screens: {
        xs: "476px",
        md: "769px",
      },
      fontFamily: {
        sans: ["Hanken Grotesk Variable", ...defaultTheme.fontFamily.sans],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          ...defaultTheme.fontFamily.mono,
        ],
      },
      maxWidth: {
        read: "42rem",
        site: "72rem",
      },
      minHeight: {
        ...defaultTheme.spacing,
      },
      minWidth: {
        ...defaultTheme.spacing,
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
