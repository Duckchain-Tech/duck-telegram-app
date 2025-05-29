import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {},
      backgroundImage: {},
      animation: {
        scalc: "scalc 2s ease-in-out infinite",
        event_scalc: "event_scalc 2s ease-in-out infinite",
        opacity_l: "opacity_l 1.5s linear infinite",
        opacity_r: "opacity_r 1.5s linear infinite",
        // opacity: "opacity 3s linear forwards",
      },
      colors: {},
      boxShadow: {
        box: "0px -2px 2px 0px #00000020 inset",
        "detail-shadow": "0px 0px 16px 0px #FFDA0099",
      },
      keyframes: {
        opacity: {
          from: {
            opacity: "100",
          },
          "50%": { opacity: "60" },
          "70%": { opacity: "30" },
          to: {
            opacity: "0",
            display: "none",
          },
        },
        opacity_l: {
          from: {
            opacity: "20",
            left: "5rem",
            bottom: "0.25rem",
          },
          "50%": { opacity: "100" },
          "70%": { opacity: "100" },
          to: {
            opacity: "0",
            left: "0",
            bottom: "5rem",
          },
        },
        opacity_r: {
          from: {
            opacity: "20",
            right: "5rem",
            bottom: "0.25rem",
          },
          "50%": { opacity: "100" },
          "70%": { opacity: "100" },
          to: {
            opacity: "0",
            right: "0",
            bottom: "5rem",
          },
        },
        scalc: {
          from: {
            transform: "scale(1)",
          },
          "50%": {
            transform: "scale(1.2)",
          },
          to: {
            transform: "scale(1)",
          },
        },
        event_scalc: {
          from: {
            transform: "scale(1)",
            opacity: "100",
          },
          "50%": {
            transform: "scale(0.85)",
            opacity: "0",
          },
          to: {
            transform: "scale(1)",
            opacity: "100",
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
