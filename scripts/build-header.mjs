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

function ticks(c) {
  let out = "";
  for (let x = 100; x <= 1136; x += 16) {
    const major = (x - 100) % 128 === 0;
    out += `<line x1="${x}" y1="226" x2="${x}" y2="${major ? 235 : 230}"/>`;
  }
  return `<g stroke="${c.line}" stroke-width="1">${out}</g>`;
}

function clip(c, x, y, w, label) {
  return `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="21" rx="3" fill="${c.clip}" stroke="${c.clipLine}"/>
    <text x="${x + 10}" y="${y + 15}">${label}</text>`;
}

function svg(c) {
  const s = c.titiStroke === "none" ? "" : ` stroke="${c.titiStroke}" stroke-width="0.12" stroke-linejoin="round"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 316" width="1200" height="316" role="img" aria-labelledby="t d">
  <title id="t">Carlos Jarero, Software Engineer</title>
  <desc id="d">Titi, a pale lavender ghost with two dark rectangular eyes, next to the name Carlos Jarero and the line: local video tools and Spanish-language skills for AI agents. Below, a video editing timeline with two clips named taller-videos and skills-videos-cortos.</desc>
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
  <text x="278" y="150" font-family="${sans}" font-size="22" fill="${c.muted}">Local video tools and Spanish-language skills for AI agents.</text>
  <text x="278" y="184" font-family="${mono}" font-size="15" fill="${c.muted}">Software Engineer · Albo · Mexico</text>

  ${ticks(c)}
  <g font-family="${mono}" font-size="12" fill="${c.muted}">
    <text x="64" y="257">V1</text>
    <text x="64" y="283">A1</text>
  </g>
  <g font-family="${mono}" font-size="13" fill="${c.fg}">
    ${clip(c, 100, 242, 420, "taller-videos")}
    ${clip(c, 420, 268, 560, "skills-videos-cortos")}
  </g>
  <g fill="${c.accent}" stroke="${c.accent}">
    <line x1="720" y1="222" x2="720" y2="296" stroke-width="2"/>
    <path d="M713 216 H727 V222 L720 228 L713 222 Z" stroke="none"/>
  </g>
</svg>
`;
}

for (const c of Object.values(themes)) writeFileSync(c.file, svg(c));
console.log("wrote", Object.values(themes).map(t => t.file).join(", "));
