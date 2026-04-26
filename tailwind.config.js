/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        "panel-soft": "rgb(var(--color-panel-soft) / <alpha-value>)",
        text: "rgb(var(--color-text) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        "accent-strong": "rgb(var(--color-accent-strong) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        success: "rgb(var(--color-success) / <alpha-value>)",
        warning: "rgb(var(--color-warning) / <alpha-value>)",
        danger: "rgb(var(--color-danger) / <alpha-value>)"
      },
      boxShadow: {
        lift: "0 24px 80px rgba(2, 12, 27, 0.18)",
        glass: "0 18px 65px rgba(10, 18, 32, 0.22)"
      },
      fontFamily: {
        display: ["\"Space Grotesk\"", "ui-sans-serif", "system-ui"],
        body: ["\"Instrument Sans\"", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        glow: "radial-gradient(circle at top, rgba(27, 180, 170, 0.22), transparent 45%), radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.12), transparent 28%)"
      }
    }
  },
  plugins: [],
};
