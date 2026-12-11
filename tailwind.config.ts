import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        slate: "#6B7280",
        paper: "#F8F9FA",
        mist: "#F3F4F6",
        line: "#E5E7EB",
        signal: "#E11D48",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(17, 24, 39, 0.07)",
      },
    },
  },
  plugins: [],
};

export default config;
