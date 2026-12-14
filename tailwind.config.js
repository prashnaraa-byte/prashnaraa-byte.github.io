// Colors now come from CSS variables defined in src/assets/css/index.css (one set for light, one for dark).
// To change the palette, edit the numbers there, not here.
const c = (name) => `rgb(var(--${name}) / <alpha-value>)`;
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { paper: c("paper"), card: c("card"), chip: c("chip"), mist: c("mist"), ink: c("ink"), cobalt: c("cobalt") },
    fontFamily: { display: ["Bricolage Grotesque", "sans-serif"], body: ["IBM Plex Sans", "sans-serif"] },
    keyframes: { meteor: { "0%": { transform: "rotate(215deg) translateX(0)", opacity: 1 }, "70%": { opacity: 1 }, "100%": { transform: "rotate(215deg) translateX(-500px)", opacity: 0 } } },
    animation: { meteor: "meteor 5s linear infinite" } } },
  plugins: [],
};
