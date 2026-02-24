/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("@repo/tailwind-config")],

  content: [
    "./src/**/*.{js,ts,jsx,tsx}",

    "../../packages/**/*.{js,ts,jsx,tsx}",
  ],
};
