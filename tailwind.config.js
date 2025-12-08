/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pastel: {
          purple: "#C7B8FF",
          pink: "#FFCCE1",
          blue: "#C8E7FF",
          peach: "#FFD7C2",
          mint: "#D6FFEA",
        },
      },

      backgroundImage: {
        "pastel-card":
          "linear-gradient(145deg, rgba(255,255,255,0.65), rgba(240,240,255,0.8)), url('/noise.png')",
        "pastel-gradient":
          "linear-gradient(135deg, #E9D5FF 0%, #CDE8FF 50%, #FFE2E0 100%)",
      },

      boxShadow: {
        glass: "0 8px 25px rgba(0,0,0,0.08)",
        soft: "0 4px 15px rgba(0,0,0,0.06)",
        pastel: "0 8px 20px rgba(180,150,255,0.25)",
      },

      backdropBlur: {
        xs: "2px",
      },

      borderRadius: {
        xl2: "1.4rem",
      },

      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
      },

      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
