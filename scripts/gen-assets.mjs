import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const OUT = fileURLToPath(new URL('../assets/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });

const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`;
const BG = '#0A0E15';
const CARD = '#111722';
const LINE = '#1E2633';
const TXT = '#F2F5F9';
const MUTED = '#9AA6B8';
const DIM = '#5E6A7D';
const A1 = '#2DD4BF'; // teal
const A2 = '#8B5CF6'; // violet
const style = `<style>
.s{font-family:${SANS}}
.m{font-family:${MONO}}
</style>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const write = (name, s) => fs.writeFileSync(`${OUT}/${name}`, s.trim() + '\n');

const frame = (w, h, inner, defs = '', title = '') => `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
${style}
<defs>
<linearGradient id="acc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient>
<clipPath id="round"><rect width="${w}" height="${h}" rx="20"/></clipPath>
${defs}
</defs>
<g clip-path="url(#round)">
<rect width="${w}" height="${h}" fill="${BG}"/>
${inner}
</g>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="19.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.08"/>
</svg>`;

/* ---------- banner ---------- */
{
  const W = 1280, H = 400;
  const lanesY = [124, 162, 200, 238, 276];
  const mx = 1092, cx = 1134, cy = 200;
  const lanes = lanesY.map((y, i) => {
    const dx = 900 + ((i * 37) % 70);
    return `<path d="M800 ${y} H950 C1010 ${y} 1030 ${cy} ${mx} ${cy}" fill="none" stroke="url(#laneG)" stroke-width="2" stroke-linecap="round"/>
<circle cx="${dx}" cy="${y}" r="4" fill="${BG}" stroke="${A1}" stroke-width="2"/>`;
  }).join('\n');
  const defs = `
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#FFFFFF" stroke-opacity="0.055" stroke-width="1"/></pattern>
<radialGradient id="fade" cx="0.72" cy="0.5" r="0.6"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
<radialGradient id="glowT" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${A1}" stop-opacity="0.22"/><stop offset="1" stop-color="${A1}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowV" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${A2}" stop-opacity="0.20"/><stop offset="1" stop-color="${A2}" stop-opacity="0"/></radialGradient>
<linearGradient id="laneG" gradientUnits="userSpaceOnUse" x1="800" y1="0" x2="${mx}" y2="0"><stop offset="0" stop-color="${A1}" stop-opacity="0"/><stop offset="0.25" stop-color="${A1}" stop-opacity="0.9"/><stop offset="1" stop-color="${A2}"/></linearGradient>
<linearGradient id="ringG" gradientUnits="userSpaceOnUse" x1="${cx - 42}" y1="${cy - 42}" x2="${cx + 42}" y2="${cy + 42}"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient>
<linearGradient id="topLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${A1}" stop-opacity="0"/><stop offset="0.5" stop-color="${A1}" stop-opacity="0.7"/><stop offset="1" stop-color="${A2}" stop-opacity="0"/></linearGradient>`;
  const inner = `
<rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#gridMask)"/>
<ellipse cx="1040" cy="210" rx="300" ry="220" fill="url(#glowT)"/>
<ellipse cx="1160" cy="150" rx="220" ry="180" fill="url(#glowV)"/>
<rect x="0" y="0" width="${W}" height="1.5" fill="url(#topLine)"/>
<text x="80" y="116" class="m" font-size="14" letter-spacing="3" fill="${A1}">CLAUDE CODE SKILL</text>
<text x="78" y="196" class="s" font-size="76" font-weight="700" letter-spacing="-2.5" fill="${TXT}">vibe-code-<tspan fill="url(#acc)">audit</tspan></text>
<text x="80" y="252" class="s" font-size="24" fill="${MUTED}">Your AI-built app works when you click through it.</text>
<text x="80" y="286" class="s" font-size="24" fill="${MUTED}">This finds what breaks when someone else looks harder.</text>
<text x="80" y="340" class="m" font-size="13" letter-spacing="1" fill="${DIM}">find  ·  fix  ·  test  ·  merge  ·  fresh-eyes review</text>
${lanes}
<circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="url(#ringG)" stroke-opacity="0.18" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="42" fill="#0E1420" stroke="url(#ringG)" stroke-width="2.5"/>
<path d="M${cx - 17} ${cy + 1} L${cx - 5} ${cy + 13} L${cx + 18} ${cy - 12}" fill="none" stroke="url(#ringG)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  write('banner.svg', frame(W, H, inner, defs, 'vibe-code-audit: Your AI-built app works when you click through it. This finds what breaks when someone else looks harder.'));
}

/* ---------- run (stat tiles) ---------- */
const tiles = [
  { v: '60+', l: ['agents, running', 'in parallel'] },
  { v: '300+', l: ['fixes committed,', 'each with a test'] },
  { v: '0', l: ['critical or high left', 'after 11 rounds'] },
  { v: '85 → 650+', l: ['tests', 'before and after'] },
  { v: 'Every', l: ['page checked by eye,', 'phone + desktop,', 'light + dark'] },
];
function runSvg({ W, cols, tileH, vSize, lSize, pad, gap, headSize, file }) {
  const head = cols < 3 ? 76 : 64;
  const rows = Math.ceil(tiles.length / cols);
  const H = pad + head + rows * tileH + (rows - 1) * gap + pad;
  const tw = (W - 2 * pad - (cols - 1) * gap) / cols;
  let out = `<text x="${pad}" y="${pad + headSize + 6}" class="m" font-size="${headSize}" letter-spacing="2.5" fill="${A1}">ONE REAL RUN</text>
<text x="${W - pad}" y="${pad + headSize + 6}" text-anchor="end" class="m" font-size="${headSize}" fill="${DIM}">production CRM · Next.js · Supabase · 7 outside services</text>`;
  if (cols < 3) out = `<text x="${pad}" y="${pad + headSize + 6}" class="m" font-size="${headSize}" letter-spacing="2.5" fill="${A1}">ONE REAL RUN</text>
<text x="${pad}" y="${pad + headSize * 2 + 18}" class="m" font-size="${headSize * 0.85}" fill="${DIM}">production CRM · Next.js · Supabase · 7 outside services</text>`;
  const headH = cols < 3 ? head + headSize * 1.6 : head;
  const Hh = H + (cols < 3 ? headSize * 1.6 : 0);
  tiles.forEach((t, i) => {
    let r = Math.floor(i / cols), c = i % cols;
    let w = tw;
    if (cols === 2 && i === tiles.length - 1) w = W - 2 * pad;
    const x = pad + c * (tw + gap), y = pad + headH + r * (tileH + gap);
    out += `
<rect x="${x}" y="${y}" width="${w}" height="${tileH}" rx="12" fill="${CARD}" stroke="${LINE}"/>
<rect x="${x + 20}" y="${y}" width="28" height="2" fill="url(#acc)"/>
<text x="${x + 20}" y="${y + 24 + vSize}" class="s" font-size="${vSize}" font-weight="700" letter-spacing="-1" fill="${TXT}">${esc(t.v)}</text>
<text x="${x + 20}" y="${y + 24 + vSize + lSize * 1.9}" class="s" font-size="${lSize}" fill="${MUTED}">${esc(t.l[0])}</text>
`;
    (w > tw ? [t.l.slice(1).join(' ')] : t.l.slice(1)).forEach((line, k) => { out += `<text x="${x + 20}" y="${y + 24 + vSize + lSize * (3.3 + k * 1.4)}" class="s" font-size="${lSize}" fill="${DIM}">${esc(line)}</text>`; });
  });
  write(file, frame(W, Math.round(Hh), out, '', 'One real run: 60+ agents in parallel, 300+ fixes each with a test, no critical or high issues left after 11 rounds, tests 85 to 650+, every page checked by eye'));
}
runSvg({ W: 1280, cols: 5, tileH: 170, vSize: 40, lSize: 15.5, pad: 32, gap: 14, headSize: 14, file: 'run.svg' });
runSvg({ W: 720, cols: 2, tileH: 178, vSize: 52, lSize: 21, pad: 36, gap: 18, headSize: 20, file: 'run-narrow.svg' });

/* ---------- flow ---------- */
const S = {
  1: ['Inventory', ['read-only']],
  2: ['Brief', ['+ safety rules']],
  3: ['Find and fix', ['one agent per area,', 'in parallel']],
  4: ['Second opinion', ['Codex CLI']],
  5: ['Visual pass', ['every page,', 'every state']],
  6: ['Merge', ['tests green']],
  7: ['Review rounds', ['fresh eyes']],
  8: ['Deploy', ['rollback ready']],
  9: ['REVIEW.md', ['for outside', 'reviewers']],
};
function node(n, x, y, w, h, f, opts = {}) {
  const [t, sub] = S[n];
  const hi = opts.hi;
  let s = '';
  if (opts.stack) {
    s += `<rect x="${x + 12}" y="${y - 12}" width="${w}" height="${h}" rx="12" fill="${CARD}" stroke="${LINE}" opacity="0.45"/>
<rect x="${x + 6}" y="${y - 6}" width="${w}" height="${h}" rx="12" fill="${CARD}" stroke="${LINE}" opacity="0.75"/>`;
  }
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${CARD}" stroke="${hi ? 'url(#accD)' : LINE}" stroke-width="${hi ? 1.5 : 1}"/>
<text x="${x + f.px}" y="${y + f.px + f.num}" class="m" font-size="${f.num}" fill="${A1}">${String(n).padStart(2, '0')}</text>
<text x="${x + f.px}" y="${y + f.px + f.num + f.title * 1.55}" class="s" font-size="${f.title}" font-weight="650" fill="${TXT}">${esc(t)}</text>`;
  sub.forEach((line, i) => {
    s += `<text x="${x + f.px}" y="${y + f.px + f.num + f.title * 1.55 + f.sub * (1.55 + i * 1.3)}" class="s" font-size="${f.sub}" fill="${MUTED}">${esc(line)}</text>`;
  });
  return s;
}
const arrowDefs = `<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L8 5 L1 9" fill="none" stroke="${MUTED}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="ahA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L8 5 L1 9" fill="none" stroke="${A2}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>
<linearGradient id="accD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient>`;
const ln = (d, accent) => `<path d="${d}" fill="none" stroke="${accent ? A2 : '#4A5568'}" stroke-width="1.5" ${accent ? 'stroke-dasharray="4 4"' : ''} marker-end="url(#${accent ? 'ahA' : 'ah'})"/>`;
{
  const W = 1440, H = 480, pad = 32, nw = 152, nh = 120;
  const gap = (W - 2 * pad - 8 * nw) / 7;
  const col = (i) => pad + i * (nw + gap);
  const yM = 200, yT = 92, yB = 308; // node top-left y's
  const f = { px: 16, num: 12, title: 16.5, sub: 14 };
  const mid = (y) => y + nh / 2;
  let s = `<text x="${pad}" y="${pad + 14}" class="m" font-size="13" letter-spacing="2.5" fill="${A1}">HOW IT WORKS</text>
<text x="${W - pad}" y="${pad + 14}" text-anchor="end" class="m" font-size="13" fill="${DIM}">9 steps · parallel lanes merge at step 6</text>`;
  // lane labels
  s += `<text x="${col(2)}" y="${yT - 22}" class="m" font-size="11.5" letter-spacing="1.5" fill="${DIM}">LANE A · PARALLEL AGENTS</text>`;
  s += `<text x="${col(2)}" y="${yB + nh + 26}" class="m" font-size="11.5" letter-spacing="1.5" fill="${DIM}">LANE B · OUTSIDE OPINION</text>`;
  // edges
  const r = (i) => col(i) + nw, l = (i) => col(i);
  s += ln(`M${r(0)} ${mid(yM)} H${l(1) - 3}`);
  s += ln(`M${r(1)} ${mid(yM)} C${r(1) + gap * 0.6} ${mid(yM)} ${l(2) - gap * 0.6} ${mid(yT)} ${l(2) - 3} ${mid(yT)}`);
  s += ln(`M${r(1)} ${mid(yM)} C${r(1) + gap * 0.6} ${mid(yM)} ${l(2) - gap * 0.6} ${mid(yB)} ${l(2) - 3} ${mid(yB)}`);
  s += ln(`M${r(2) + 12} ${mid(yT)} H${l(3) - 3}`);
  s += ln(`M${r(3)} ${mid(yT)} C${r(3) + gap * 0.6} ${mid(yT)} ${l(4) - gap * 0.6} ${mid(yM) - 18} ${l(4) - 3} ${mid(yM) - 18}`);
  s += ln(`M${r(2)} ${mid(yB)} H${r(3)} C${r(3) + gap * 0.6} ${mid(yB)} ${l(4) - gap * 0.6} ${mid(yM) + 18} ${l(4) - 3} ${mid(yM) + 18}`);
  s += ln(`M${r(4)} ${mid(yM)} H${l(5) - 3}`);
  s += ln(`M${r(5)} ${mid(yM)} H${l(6) - 3}`);
  s += ln(`M${r(6)} ${mid(yM)} H${l(7) - 3}`);
  // loop on 7
  const lx = col(5), ly = yM;
  s += `<path d="M${lx + nw - 34} ${ly} C${lx + nw - 34} ${ly - 70} ${lx + 34} ${ly - 70} ${lx + 34} ${ly - 4}" fill="none" stroke="${A2}" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#ahA)"/>
<rect x="${lx + nw / 2 - 62}" y="${ly - 66}" width="124" height="24" rx="12" fill="${BG}" stroke="${A2}" stroke-opacity="0.6"/>
<text x="${lx + nw / 2}" y="${ly - 49.5}" text-anchor="middle" class="m" font-size="12" fill="#C4B5FD">until no P0–P2</text>`;
  // nodes
  s += node(1, col(0), yM, nw, nh, f);
  s += node(2, col(1), yM, nw, nh, f);
  s += node(3, col(2), yT, nw, nh, f, { stack: true });
  s += node(4, col(2), yB, nw, nh, f);
  s += node(5, col(3), yT, nw, nh, f);
  s += node(6, col(4), yM, nw, nh, f, { hi: true });
  s += node(7, col(5), yM, nw, nh, f, { hi: true });
  s += node(8, col(6), yM, nw, nh, f);
  s += node(9, col(7), yM, nw, nh, f);
  write('flow.svg', frame(W, H, s, arrowDefs, 'How it works: 1 Inventory, 2 Brief, then in parallel 3 Find and fix with 5 Visual pass, and 4 Second opinion; both merge at 6 Merge, 7 Review rounds repeat until no P0-P2, 8 Deploy, 9 REVIEW.md'));
}
{
  // narrow vertical
  const W = 720, pad = 36, nh = 132, gapY = 44;
  const f = { px: 22, num: 17, title: 25, sub: 19 };
  const full = W - 2 * pad, half = (full - 28) / 2;
  let y = pad;
  let s = '';
  const cxF = pad + full / 2, cxL = pad + (half - 12) / 2, cxR = W - pad - half / 2;
  const nhTall = 158;
  s += node(1, pad, y, full, nh, f); s += ln(`M${cxF} ${y + nh} V${y + nh + gapY - 3}`); y += nh + gapY;
  s += node(2, pad, y, full, nh, f);
  const y3 = y + nh + gapY + 10;
  s += ln(`M${cxF} ${y + nh} C${cxF} ${y + nh + 24} ${cxL} ${y3 - 30} ${cxL} ${y3 - 15}`);
  s += ln(`M${cxF} ${y + nh} C${cxF} ${y + nh + 24} ${cxR} ${y3 - 30} ${cxR} ${y3 - 3}`);
  s += node(3, pad, y3, half - 12, nhTall, f, { stack: true });
  s += node(4, W - pad - half, y3, half, nhTall, f);
  const y5 = y3 + nhTall + gapY;
  s += ln(`M${cxL} ${y3 + nhTall} V${y5 - 3}`);
  s += node(5, pad, y5, half - 12, nhTall, f);
  const y6 = y5 + nhTall + gapY;
  s += ln(`M${cxL} ${y5 + nhTall} C${cxL} ${y5 + nhTall + 24} ${cxF - 40} ${y6 - 26} ${cxF - 40} ${y6 - 3}`);
  s += ln(`M${cxR} ${y3 + nhTall} V${y5 + nhTall} C${cxR} ${y5 + nhTall + 24} ${cxF + 40} ${y6 - 26} ${cxF + 40} ${y6 - 3}`);
  s += node(6, pad, y6, full, nh, f, { hi: true });
  let y7 = y6 + nh + gapY;
  s += ln(`M${cxF} ${y6 + nh} V${y7 - 3}`);
  s += node(7, pad, y7, full - 210, nh, f, { hi: true });
  // loop on right side of 7
  const lx = pad + full - 210;
  s += `<path d="M${lx} ${y7 + 34} C${lx + 70} ${y7 + 34} ${lx + 70} ${y7 + nh - 34} ${lx + 3} ${y7 + nh - 34}" fill="none" stroke="${A2}" stroke-width="2" stroke-dasharray="5 5" marker-end="url(#ahA)"/>
<text x="${lx + 78}" y="${y7 + nh / 2 - 6}" class="m" font-size="18" fill="#C4B5FD">until no</text>
<text x="${lx + 78}" y="${y7 + nh / 2 + 20}" class="m" font-size="18" fill="#C4B5FD">P0–P2</text>`;
  y = y7 + nh + gapY;
  s += ln(`M${pad + (full - 210) / 2} ${y7 + nh} V${y - 3}`);
  s += node(8, pad, y, half, nh, f);
  s += ln(`M${pad + half} ${y + nh / 2} H${W - pad - half - 3}`);
  s += node(9, W - pad - half, y, half, nh + 22, f);
  const H = y + nh + 22 + pad;
  write('flow-narrow.svg', frame(W, H, s, arrowDefs, 'How it works, 9 steps'));
}

/* ---------- levels ---------- */
{
  const W = 960, H = 210, pad = 32;
  const chips = [['P0', '#F87171'], ['P1', '#FB923C'], ['P2', '#FBBF24'], ['P3', '#94A3B8']];
  const cw = 120, ch = 52, g = 16;
  let s = `<text x="${pad}" y="${pad + 14}" class="m" font-size="13" letter-spacing="2.5" fill="${A1}">LEVELS</text>
<text x="${W - pad}" y="${pad + 14}" text-anchor="end" class="m" font-size="13" fill="${DIM}">done = a fresh-eyes round with no P0, P1 or P2</text>`;
  const y = 84;
  chips.forEach(([t, c], i) => {
    const x = pad + i * (cw + g) + (i === 3 ? 40 : 0);
    s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="${ch / 2}" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-opacity="0.55"/>
<circle cx="${x + 28}" cy="${y + ch / 2}" r="5" fill="${c}"/>
<text x="${x + 44}" y="${y + ch / 2 + 8}" class="m" font-size="22" font-weight="700" fill="${c}">${t}</text>`;
  });
  const bx1 = pad, bx2 = pad + 3 * cw + 2 * g;
  s += `<path d="M${bx1 + 4} ${y + ch + 14} V${y + ch + 22} H${bx2 - 4} V${y + ch + 14}" fill="none" stroke="${DIM}" stroke-width="1.2"/>
<text x="${(bx1 + bx2) / 2}" y="${y + ch + 44}" text-anchor="middle" class="s" font-size="16" fill="${MUTED}">Fix before anything ships</text>`;
  const x3 = pad + 3 * (cw + g) + 40;
  s += `<path d="M${x3 + 4} ${y + ch + 14} V${y + ch + 22} H${x3 + cw - 4} V${y + ch + 14}" fill="none" stroke="${DIM}" stroke-width="1.2"/>
<text x="${x3}" y="${y + ch + 44}" class="s" font-size="16" fill="${MUTED}">Fix if quick, otherwise list in REVIEW.md</text>`;
  write('levels.svg', frame(W, H, s, '', 'Levels: P0, P1, P2 fix before anything ships; P3 fix if quick, otherwise list in REVIEW.md'));
}

/* ---------- badges ---------- */
function badge(file, left, right, wl, wr) {
  const h = 22, w = wl + wr;
  const s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(left)}: ${esc(right)}">
<title>${esc(left)}: ${esc(right)}</title>
<style>.t{font-family:${SANS};font-size:11.5px}</style>
<defs><clipPath id="c"><rect width="${w}" height="${h}" rx="6"/></clipPath>
<linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0F766E"/><stop offset="1" stop-color="#5B21B6"/></linearGradient></defs>
<g clip-path="url(#c)"><rect width="${wl}" height="${h}" fill="#1A212D"/><rect x="${wl}" width="${wr}" height="${h}" fill="url(#b)"/></g>
<text class="t" x="${wl / 2}" y="15" text-anchor="middle" fill="#C9D1DB">${esc(left)}</text>
<text class="t" x="${wl + wr / 2}" y="15" text-anchor="middle" fill="#FFFFFF" font-weight="600">${esc(right)}</text>
</svg>`;
  write(file, s);
}
const bw = (t) => Math.round(t.length * 6.9 + 18);
for (const [f, l, r] of [
  ['badge-skill.svg', 'Claude Code', 'skill'],
  ['badge-steps.svg', 'workflow', '9 steps'],
  ['badge-agents.svg', 'agents', 'parallel'],
  ['badge-codex.svg', 'Codex CLI', 'optional'],
  ['badge-license.svg', 'license', 'proprietary'],
]) badge(f, l, r, bw(l), bw(r));
console.log('ok');
