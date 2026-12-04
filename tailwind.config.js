/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/data/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F2",
        obsidian: "#0E1117",
        sakura: "#F4A7B9",
        petal: "#E86F8C",
        april: "#7FA6D6",
        golden: "#F2C98A",
        ink: "#1A1D24",
        muted: "#5A606D",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "sheet-staff":
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 11px, rgba(14, 17, 23, 0.055) 11px, rgba(14, 17, 23, 0.055) 12px)",
        "sheet-staff-dark":
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 11px, rgba(250, 247, 242, 0.06) 11px, rgba(250, 247, 242, 0.06) 12px)",
      },
      animation: {
        "marquee-slow": "marquee 36s linear infinite",
        "float-gentle": "floatGentle 7s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatGentle: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(1.5deg)" },
        },
      },
    },
  },
  plugins: [],
};
