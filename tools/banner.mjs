// Generates assets/banner-dark.svg and assets/banner-light.svg.
// Run: node tools/banner.mjs
import { writeFileSync } from "node:fs";

const W = 1200;
const H = 280;

// Deterministic pseudo-random so the banner does not change between runs.
let seed = 20210101;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);

const themes = {
  dark: {
    bg1: "#0d1117", bg2: "#161b22", text: "#e6edf3", sub: "#9da7b3", mono: "#7ee787",
    cells: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"], accent: "#a371f7",
  },
  light: {
    bg1: "#ffffff", bg2: "#f6f8fa", text: "#1f2328", sub: "#59636e", mono: "#1a7f37",
    cells: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"], accent: "#8250df",
  },
};

function grid(t) {
  // A contribution-style grid on the right, fading in from left to right.
  const size = 14, gap = 4, cols = 30, rows = 7;
  const x0 = W - cols * (size + gap) - 40, y0 = (H - rows * (size + gap)) / 2;
  let out = "";
  for (let c = 0; c < cols; c++) {
    const density = c / cols; // more activity towards "now"
    for (let r = 0; r < rows; r++) {
      const v = rand();
      let level = 0;
      if (v < density * 0.95) level = 1 + Math.min(3, Math.floor(rand() * (1 + density * 4)));
      const op = (0.25 + 0.75 * density).toFixed(2);
      out += `<rect x="${x0 + c * (size + gap)}" y="${y0 + r * (size + gap)}" width="${size}" height="${size}" rx="3" fill="${t.cells[level]}" opacity="${op}"/>`;
    }
  }
  return out;
}

for (const [name, t] of Object.entries(themes)) {
  seed = 20210101;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Łukasz Pełka, product engineer">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient>
  <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.bg1}" stop-opacity="1"/><stop offset="0.55" stop-color="${t.bg1}" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" rx="16" fill="url(#bg)"/>
${grid(t)}
<rect width="${W}" height="${H}" rx="16" fill="url(#fade)"/>
<g font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif">
  <text x="56" y="92" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" font-size="18" fill="${t.mono}">$ whoami</text>
  <text x="56" y="152" font-size="52" font-weight="700" fill="${t.text}">Łukasz Pełka</text>
  <text x="56" y="194" font-size="24" fill="${t.sub}">Product engineer · web products, payments, tools for AI agents</text>
  <rect x="56" y="222" width="64" height="4" rx="2" fill="${t.accent}"/>
</g>
</svg>
`;
  writeFileSync(new URL(`../assets/banner-${name}.svg`, import.meta.url), svg);
}
console.log("banners written");
