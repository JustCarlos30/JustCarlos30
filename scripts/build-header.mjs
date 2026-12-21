// Builds assets/header.svg (light) and assets/header-dark.svg from one template.
// Run: node scripts/build-header.mjs
// The background matches GitHub's page colour in each theme, so the header
// reads as part of the page instead of a banner pasted on top.
import { writeFileSync } from "node:fs";

const themes = {
  light: {
    file: "assets/header.svg",
    bg: "#ffffff", fg: "#1f2328", muted: "#59636e", line: "#d1d9e0",
    clip: "#f6f8fa", clipLine: "#d1d9e0", accent: "#8250df",
    titi: "#ecebfa", titiStroke: "#1f2328", eye: "#1f2328",
  },
  dark: {
    file: "assets/header-dark.svg",
    bg: "#0d1117", fg: "#f0f6fc", muted: "#9198a1", line: "#3d444d",
    clip: "#151b23", clipLine: "#3d444d", accent: "#ab7df8",
    titi: "#e4e2f7", titiStroke: "none", eye: "#13121f",
  },
};

const sans = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
const mono = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`;

// A git graph: work branches off main and gets merged back.
const MAIN = 262, UP = 236, DOWN = 288;
const branches = [
  { from: 220, to: 520, lane: UP, commits: [300, 380, 450] },
  { from: 440, to: 820, lane: DOWN, commits: [520, 600, 680, 750] },
  { from: 760, to: 1000, lane: UP, commits: [840, 920] },
];
const mainCommits = [130, 220, 330, 440, 520, 640, 760, 820, 1000];
const HEAD = 1080;

function graph(c) {
  const bend = (x1, y1, x2, y2) => `M${x1} ${y1} C${x1 + 24} ${y1} ${x2 - 24} ${y2} ${x2} ${y2}`;
  let lines = "", dots = "";
  for (const br of branches) {
    const out = br.from + 40, back = br.to - 40;
    lines += `<path d="${bend(br.from, MAIN, out, br.lane)} H${back} ${bend(back, br.lane, br.to, MAIN).replace(/^M[^C]+/, "")}"/>`;
    for (const x of br.commits) dots += `<circle cx="${x}" cy="${br.lane}" r="4.5" fill="${c.bg}" stroke="${c.muted}" stroke-width="2"/>`;
  }
  for (const x of mainCommits) dots += `<circle cx="${x}" cy="${MAIN}" r="5" fill="${c.muted}"/>`;
  return `<g fill="none" stroke="${c.line}" stroke-width="2">${lines}</g>
  <line x1="100" y1="${MAIN}" x2="${HEAD}" y2="${MAIN}" stroke="${c.muted}" stroke-width="2"/>
  ${dots}
  <circle cx="${HEAD}" cy="${MAIN}" r="11" fill="none" stroke="${c.accent}" stroke-width="2"/>
  <circle cx="${HEAD}" cy="${MAIN}" r="5.5" fill="${c.accent}"/>
  <text x="56" y="${MAIN + 4}" font-family="${mono}" font-size="12" fill="${c.muted}">main</text>`;
}

function svg(c) {
  const s = c.titiStroke === "none" ? "" : ` stroke="${c.titiStroke}" stroke-width="0.12" stroke-linejoin="round"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 316" width="1200" height="316" role="img" aria-labelledby="t d">
  <title id="t">Carlos Jarero, Software Engineer</title>
  <desc id="d">Titi, a pale lavender ghost with two dark rectangular eyes, next to the name Carlos Jarero and the line: tools for builders, AI agents, developer workflows and local-first software. Below, a git graph where three branches leave main and merge back.</desc>
  <rect width="1200" height="316" fill="${c.bg}"/>

  <g id="titi" transform="translate(84 58) scale(20)">
    <g${s} fill="${c.titi}">
      <path d="M5.5 3 H7 V4 A1 1 0 0 1 6 5 H5.5 Z"/>
      <path d="M0.5 3 H-1 V4 A1 1 0 0 0 0 5 H0.5 Z"/>
      <path d="M0 1 A1 1 0 0 1 1 0 H5 A1 1 0 0 1 6 1 V6 A0.75 0.75 0 0 1 4.5 6 A0.75 0.75 0 0 1 3 6 A0.75 0.75 0 0 1 1.5 6 A0.75 0.75 0 0 1 0 6 Z"/>
    </g>
    <rect x="1.5" y="3" width="1" height="2" fill="${c.eye}"/>
    <rect x="3.5" y="3" width="1" height="2" fill="${c.eye}"/>
    <rect x="1.6" y="3.1" width="0.3" height="0.3" fill="#ffffff"/>
    <rect x="3.6" y="3.1" width="0.3" height="0.3" fill="#ffffff"/>
  </g>

  <text x="276" y="110" font-family="${sans}" font-size="54" font-weight="600" letter-spacing="-1.2" fill="${c.fg}">Carlos Jarero</text>
  <text x="278" y="150" font-family="${sans}" font-size="22" fill="${c.muted}">Tools for builders: AI agents, developer workflows and local-first software.</text>
  <text x="278" y="184" font-family="${mono}" font-size="15" fill="${c.muted}">Software Engineer · Albo · Mexico</text>

  ${graph(c)}
</svg>
`;
}

for (const c of Object.values(themes)) writeFileSync(c.file, svg(c));
console.log("wrote", Object.values(themes).map(t => t.file).join(", "));
