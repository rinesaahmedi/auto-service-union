/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        union: {
          bg: "#0B0F14",
          panel: "#111827",
          blue: "#2563EB",
          electric: "#38BDF8",
          text: "#F8FAFC",
          muted: "#94A3B8",
        },
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 34px rgba(56, 189, 248, 0.28)",
        "glow-strong": "0 0 56px rgba(37, 99, 235, 0.42)",
      },
      backgroundImage: {
        "blue-radial":
          "radial-gradient(circle at center, rgba(56,189,248,0.18), transparent 42%)",
      },
    },
  },
  plugins: [],
};
