/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0c0f14",
        night: "#0f1116",
        ember: "#f4b16d",
        mist: "#cbd0d8",
        panel: "#1a1f27",
      },
      fontFamily: {
        display: ["Sora", "system-ui", "sans-serif"],
        body: ["Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 60px rgba(244, 177, 109, 0.18)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 20% 20%, rgba(244,177,109,0.12), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 45%), linear-gradient(180deg, #0b0e13 0%, #0f1116 100%)",
      },
    },
  },
  plugins: [],
};
