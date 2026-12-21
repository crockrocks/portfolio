// Same palette as the GitHub profile README (crockrocks/crockrocks scripts/frame.py):
// lavender for what a model found, lime for signals and evals, on near-black.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0c0b10",
        panel: "#121119",
        line: "#24212e",
        frame: "#3b3749",
        fg: "#ece9f5",
        muted: "#8a8699",
        lav: "#b8a4ff",
        lime: "#c8f560",
      },
      fontFamily: {
        mono: ["ui-monospace", "'SF Mono'", "Menlo", "Consolas", "'Liberation Mono'", "monospace"],
        sans: ["system-ui", "-apple-system", "'Segoe UI'", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
