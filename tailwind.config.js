const labelsClasses = [
  "indigo",
  "gray",
  "green",
  "blue",
  "red",
  "purple",
];

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],
  safelist: labelsClasses.flatMap((label) => [
    `bg-${label}-500`,
    `bg-${label}-200`,
    `text-${label}-400`,
  ]),
  theme: {
    extend: {
      fontFamily: {
        sans: ["Open Sans"]
      },
      gridTemplateColumns: {
        "1/5": "1fr 5fr"
      }
    },
  },
  plugins: [require("@tailwindcss/forms")],
}
