// ===== ILLUSTRATION ENGINE =====
// Draws coins and banknotes as SVG with the layout of real money: portrait or scene panels, security thread,
// serial numbers, issuer names, coin rims and inscriptions. See data-design.js and data-subjects.js for what
// comes from the real design. These are NOT copies of the real artwork: portraits are generic silhouettes.
let _gid = 0;
const METAL = { copper: "#c8824f", silver: "#cfd3d8", gold: "#dcb94e" };

const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const shade = (h, f) => `rgb(${hex2rgb(h).map(v => Math.max(0, Math.min(255, Math.round(v * f)))).join(",")})`;
function hslHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))));
  return "#" + [f(0), f(8), f(4)].map(v => v.toString(16).padStart(2, "0")).join("");
}
function hashHue(s) { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

function polygon(n, r, rot = -Math.PI / 2) {
  return Array.from({ length: n }, (_, i) => {
    const a = rot + (2 * Math.PI * i) / n;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}
// text that is squeezed to fit a width if it would be too long
function fitText(x, y, text, size, width, extra = "") {
  const t = esc(text), est = text.length * size * 0.56;
  return `<text x="${x}" y="${y}" font-size="${size}" ${extra}${est > width ? ` textLength="${width}" lengthAdjust="spacingAndGlyphs"` : ""}>${t}</text>`;
}


// ===== engraved-style portrait and scene drawing =====
const FEMALE = /\b(viola|elizabeth|queen|mary|edith|nellie|kate|jane|tsuda|umeko|shin|saimdang|gilmore|reibey|cowan|desmond|sheppard)\b/i;
function portrait(cx, top, h, o) {
  const id = "q" + ++_gid, t = o.tint, ink = shade(t, 0.3), skin = shade(t, 1.16), mid = shade(t, 0.85), dark = shade(t, 0.55);
  const seed = Math.abs(hashHue(o.subject || o.code || "x") + (o.label ? o.label.length : 0)), fem = FEMALE.test(o.subject || ""), v = seed % 3, sc = h / 100;
  let hatch = "";
  for (let k = -6; k < 12; k++) hatch += `<line x1="${14 + k * 3}" y1="14" x2="${k * 3 + 30}" y2="54" stroke="${ink}" stroke-opacity=".28" stroke-width=".6"/>`;
  const hair = fem
    ? `<path d="M15 36 Q12 12 30 12 Q48 12 45 36 Q50 52 44 70 L40 52 Q38 30 30 24 Q22 30 20 52 L16 70 Q10 52 15 36 Z" fill="${dark}" opacity=".85"/>`
    : v === 1
    ? `<g fill="${mid}" stroke="${ink}" stroke-width=".5">${[[19,26],[24,17],[31,14],[38,17],[43,26],[17,34],[45,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join("")}</g>`
    : v === 2
    ? `<path d="M16 34 Q14 12 30 12 Q46 12 44 34 Q42 22 34 20 Q24 18 18 28 Z" fill="${dark}" opacity=".85"/>`
    : `<path d="M16 32 Q14 14 30 13 Q46 14 44 32 Q40 24 30 22 Q20 24 16 32 Z" fill="${mid}" stroke="${ink}" stroke-width=".5"/>`;
  const body = fem
    ? `<path d="M0 100 Q2 68 30 62 Q58 68 60 100 Z" fill="${mid}" stroke="${ink}" stroke-width=".8"/><path d="M20 64 Q30 76 40 64" fill="none" stroke="${skin}" stroke-width="3"/>${[22,26,30,34,38].map((x,i)=>`<circle cx="${x}" cy="${70 + Math.abs(i-2) * -1 + 4}" r="1.4" fill="#fff" opacity=".9"/>`).join("")}`
    : `<path d="M0 100 Q2 68 30 62 Q58 68 60 100 Z" fill="${dark}" stroke="${ink}" stroke-width=".8"/><path d="M21 63 L30 80 L39 63 L34 61 L30 66 L26 61 Z" fill="#fff" opacity=".92" stroke="${ink}" stroke-width=".5"/><path d="M28.5 70 L31.5 70 L32.5 92 L30 96 L27.5 92 Z" fill="${ink}" opacity=".8"/>`;
  return `<g transform="translate(${cx - 30 * sc} ${top}) scale(${sc})"><clipPath id="${id}"><ellipse cx="30" cy="36" rx="13" ry="17"/></clipPath>
    <ellipse cx="30" cy="52" rx="32" ry="50" fill="${skin}" opacity=".45"/>
    ${body}<rect x="24" y="48" width="12" height="15" fill="${skin}" stroke="${ink}" stroke-width=".6"/>
    <ellipse cx="17" cy="38" rx="2.4" ry="4" fill="${skin}" stroke="${ink}" stroke-width=".6"/><ellipse cx="43" cy="38" rx="2.4" ry="4" fill="${skin}" stroke="${ink}" stroke-width=".6"/>
    <ellipse cx="30" cy="36" rx="13" ry="17" fill="${skin}" stroke="${ink}" stroke-width=".9"/><g clip-path="url(#${id})">${hatch}</g>
    ${hair}
    <path d="M23 33 q3 -2 6 0 M32 33 q3 -2 6 0" stroke="${ink}" stroke-width=".9" fill="none"/><circle cx="26" cy="36" r="1.1" fill="${ink}"/><circle cx="35" cy="36" r="1.1" fill="${ink}"/>
    <path d="M30 37 q-2 6 0 8 q2 0 3 -1" stroke="${ink}" stroke-width=".8" fill="none"/><path d="M25 49 q5 3 10 0" stroke="${ink}" stroke-width="1" fill="none"/></g>`;
}

function landmark(x, y, w, h, subject, o) {
  const id = "m" + ++_gid, t = o.tint, sky = shade(t, 1.16), light = shade(t, 1.02), mid = shade(t, 0.78), dark = shade(t, 0.55), ink = shade(t, 0.32), sub = (subject || "").toLowerCase();
  const has = re => re.test(sub);
  const mot = typeof motifFor === "function" ? motifFor(sub) : null;
  let art;
  const stroke = `stroke="${ink}" stroke-width=".7"`;
  if (mot) {
    art = motifArt(mot, t);
  } else if (has(/turtle|egret|parrot|tamarin|jaguar|wolf|elephant|lion|leopard|buffalo|rhino|beaver|bear|loon|caribou|echidna|lyrebird|platypus|kangaroo|grouper|eagle/)) {
    const bird = has(/egret|parrot|loon|lyrebird|eagle/), fish = has(/grouper/), turtle = has(/turtle/);
    art = fish ? `<ellipse cx="46" cy="36" rx="26" ry="13" fill="${mid}" ${stroke}/><path d="M70 36 L88 22 L88 50 Z" fill="${mid}" ${stroke}/><circle cx="31" cy="32" r="2" fill="${ink}"/><path d="M42 22 Q50 14 58 24" fill="${dark}"/>`
      : bird ? `<ellipse cx="48" cy="34" rx="20" ry="11" fill="${mid}" ${stroke}/><circle cx="68" cy="22" r="7" fill="${mid}" ${stroke}/><path d="M74 21 L86 24 L74 26 Z" fill="${dark}"/><path d="M28 38 L8 48 L30 44 Z" fill="${dark}"/><path d="M44 45 L44 56 M52 45 L52 56" stroke="${ink}" stroke-width="1.4"/><circle cx="70" cy="20" r="1.2" fill="${ink}"/>`
      : turtle ? `<ellipse cx="50" cy="36" rx="26" ry="15" fill="${mid}" ${stroke}/><path d="M30 36 h40 M38 26 v20 M50 22 v28 M62 26 v20" stroke="${ink}" stroke-opacity=".5"/><ellipse cx="80" cy="34" rx="7" ry="5" fill="${dark}"/><path d="M30 46 L20 56 M70 46 L80 56" stroke="${ink}" stroke-width="3"/>`
      : `<ellipse cx="46" cy="32" rx="24" ry="12" fill="${mid}" ${stroke}/><path d="M64 26 L82 20 L88 30 L76 36 Z" fill="${mid}" ${stroke}/><path d="M70 22 L72 14 L76 21 Z" fill="${dark}"/><path d="M30 42 L28 58 M38 44 L38 58 M56 44 L56 58 M64 42 L66 58" stroke="${ink}" stroke-width="3"/><path d="M22 28 Q10 22 8 34" stroke="${ink}" stroke-width="2.5" fill="none"/><circle cx="80" cy="26" r="1.3" fill="${ink}"/>`;
  } else if (has(/tower|parliament|clock|cathedral|church|spire/)) {
    art = `<g fill="${mid}" ${stroke}><rect x="38" y="30" width="24" height="26"/><path d="M42 30 L50 4 L58 30 Z"/><rect x="14" y="40" width="22" height="16"/><rect x="64" y="40" width="22" height="16"/></g><circle cx="50" cy="38" r="4" fill="${light}" ${stroke}/>${[20,26,70,76].map(a=>`<rect x="${a}" y="44" width="3" height="6" fill="${light}"/>`).join("")}`;
  } else if (has(/pagoda|temple|potala|hampi|konark|ellora|stupa|sanchi|byodoin|phoenix|palace|fort|castle/)) {
    art = `<g fill="${mid}" ${stroke}><rect x="22" y="44" width="56" height="12"/><path d="M16 44 L50 28 L84 44 Z"/><rect x="32" y="30" width="36" height="14"/><path d="M26 30 L50 16 L74 30 Z"/><rect x="40" y="18" width="20" height="12"/><path d="M36 18 L50 6 L64 18 Z"/></g>${[30,40,50,60,70].map(a=>`<rect x="${a}" y="46" width="3" height="10" fill="${dark}"/>`).join("")}`;
  } else if (has(/memorial|monument|capitol|treasury|house|hall|station|independence|building|architecture|dome|stadium/)) {
    art = `<g fill="${mid}" ${stroke}><rect x="10" y="48" width="80" height="8"/><rect x="16" y="26" width="68" height="22"/><path d="M12 26 L50 12 L88 26 Z"/><path d="M38 12 Q50 -4 62 12 Z" fill="${light}"/></g>${[22,32,42,52,62,72].map(a=>`<rect x="${a}" y="28" width="4" height="20" fill="${light}" ${stroke}/>`).join("")}`;
  } else if (has(/bridge/)) {
    art = `<rect x="0" y="34" width="100" height="6" fill="${mid}" ${stroke}/>${[18,50,82].map(a=>`<path d="M${a-16} 56 Q${a} 36 ${a+16} 56" fill="none" stroke="${ink}" stroke-width="3"/>`).join("")}<path d="M0 56 H100" stroke="${ink}" stroke-width="1.5"/>`;
  } else if (has(/wave|river|gorge|lake|sea|water|wisteria|flower/)) {
    art = has(/wisteria|flower/)
      ? `<path d="M10 4 Q50 0 90 4" stroke="${ink}" stroke-width="2" fill="none"/>${[20,34,48,62,76].map((a,i)=>`<g fill="${mid}"><circle cx="${a}" cy="14" r="4"/><circle cx="${a}" cy="22" r="4"/><circle cx="${a}" cy="30" r="3.4"/><circle cx="${a}" cy="38" r="3"/></g>`).join("")}`
      : `<path d="M0 44 Q15 6 40 30 Q50 40 60 22 Q74 4 100 38 L100 60 L0 60 Z" fill="${mid}" ${stroke}/><path d="M10 50 Q25 44 40 50 T70 50 T100 50" stroke="${ink}" fill="none" stroke-opacity=".5"/>`;
  } else {
    art = `<path d="M0 56 L22 22 L40 44 L60 14 L82 42 L100 28 L100 56 Z" fill="${mid}" ${stroke}/><path d="M60 14 L54 26 L60 22 L66 28 Z" fill="${sky}"/>`;
  }
  const sc = Math.min(w / 100, h / 60);
  return `<g><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></clipPath>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${sky}" stroke="${shade(t, 0.55)}" stroke-width="1"/>
    <g clip-path="url(#${id})"><circle cx="${x + w * 0.85}" cy="${y + h * 0.22}" r="${h * 0.1}" fill="${light}" stroke="${shade(t,0.7)}" stroke-width=".5"/>
    <g transform="translate(${x + (w - 100 * sc) / 2} ${y + (h - 60 * sc) / 2}) scale(${sc})">${art}</g>
    <rect x="${x}" y="${y + h - 5}" width="${w}" height="5" fill="${dark}" opacity=".45"/></g></g>`;
}

// ---- coin: o = {label, code, country, currencyName, subject, back, ring, core, sides, square} ----
function coinSVG(o) {
  const id = "c" + ++_gid, ring = METAL[o.ring] || METAL.silver, core = METAL[o.core] || ring, bi = o.core && o.core !== o.ring;
  const grad = (n, c) => `<radialGradient id="${id}${n}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${shade(c, 1.15)}"/><stop offset="1" stop-color="${shade(c, 0.86)}"/></radialGradient>`;
  const shape = (r, fill, stroke, sw) =>
    o.square ? `<rect x="${50 - r}" y="${50 - r}" width="${2 * r}" height="${2 * r}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    : o.sides ? `<polygon points="${polygon(o.sides, r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
    : `<circle cx="50" cy="50" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const ink = shade(core, 0.42), line = shade(ring, 0.6), L = esc(o.label);
  // beaded rim (round coins only)
  let beads = "";
  if (!o.sides && !o.square) for (let k = 0; k < 44; k++) {
    const a = (2 * Math.PI * k) / 44;
    beads += `<circle cx="${(50 + 43.5 * Math.cos(a)).toFixed(1)}" cy="${(50 + 43.5 * Math.sin(a)).toFixed(1)}" r="1" fill="${shade(ring, 1.12)}" stroke="${line}" stroke-width=".25"/>`;
  }
  const arcId = id + "p", r = 36.5;
  const arc = text => `<path id="${arcId}" d="M ${50 - r},50 a ${r},${r} 0 1,1 ${2 * r},0 a ${r},${r} 0 1,1 ${-2 * r},0" fill="none"/>
    <text font-size="5.4" font-weight="700" letter-spacing=".5" fill="${ink}"><textPath href="#${arcId}" startOffset="25%" text-anchor="middle">${esc(clip(text.toUpperCase(), 22))}</textPath></text>`;
  const words = (o.subject || "").split(" "), l1 = [], l2 = [];
  words.forEach(w => ((l1.join(" ") + " " + w).length <= 11 || !l1.length ? l1 : l2).push(w));
  const effigy = !o.back && o.effigy ? `<g transform="translate(50 44) scale(1) translate(-52 -52)"><path d="M36 80 L38 66 Q32 58 34 46 Q34 30 47 25 Q62 22 66 36 L72 42 L66 46 L69 51 L65 54 L67 59 Q64 64 59 63 L58 80 Z" fill="${shade(core, 0.78)}" stroke="${ink}" stroke-width="1.4"/><path d="M40 28 Q50 14 62 26" fill="none" stroke="${ink}" stroke-width="2"/></g>` : "";
  const mot = o.back && o.subject && typeof motifFor === "function" ? motifFor(o.subject) : null;
  const scene = !o.back || !o.subject ? "" : mot
    ? `<g transform="translate(19 25) scale(.62)">${motifArt(mot, core)}</g>`
    : landmark(30, 31, 40, 26, o.subject, { tint: core });
  const face = o.back
    ? `${arc(o.currencyName || o.code)}
       <circle cx="50" cy="50" r="${mot ? 31 : 22}" fill="none" stroke="${line}" stroke-width="1"/>
       ${o.subject ? `${scene}<text x="50" y="${mot ? 68 : 65}" text-anchor="middle" font-size="4.6" font-weight="700" fill="${ink}">${esc(clip(o.subject, 22))}</text>`
         : `<circle cx="50" cy="50" r="11" fill="none" stroke="${line}"/><text x="50" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="${ink}">${esc(o.code)}</text>`}
       ${o.subject ? "" : `<text x="50" y="68" text-anchor="middle" font-size="7" fill="${ink}">★</text>`}`
    : `${arc(o.country || o.currencyName || o.code)}
       ${effigy}${effigy ? `<text x="50" y="77" text-anchor="middle" font-size="8" font-weight="700" fill="${ink}">${L}</text>` : `<text x="50" y="${L.length > 6 ? 55 : 57}" text-anchor="middle" font-size="${L.length > 6 ? 12 : L.length > 4 ? 15 : 21}" font-weight="700" fill="${ink}">${L}</text>
       <text x="50" y="70" text-anchor="middle" font-size="6.5" fill="${ink}">${esc(o.code)}</text>`}`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${L} coin ${o.back ? "back" : "front"}"><defs>${grad("a", ring)}${bi ? grad("b", core) : ""}</defs>
    ${shape(47, `url(#${id}a)`, shade(ring, 0.55), 2)}${beads}
    ${bi ? `<circle cx="50" cy="50" r="31" fill="url(#${id}b)" stroke="${shade(ring, 0.55)}" stroke-width="1.4"/>`
         : `<circle cx="50" cy="50" r="40" fill="none" stroke="${line}" stroke-width=".8"/>`}${face}</svg>`;
}


// ---- polymer note in the style of modern see-through-window notes (e.g. the Canadian Frontier series) ----
function notePolymerSVG(o) {
  const id = "p" + ++_gid, t = o.tint, ink = shade(t, 0.28), line = shade(t, 0.58), light = shade(t, 1.14), dark = shade(t, 0.68), deep = shade(t, 0.5);
  const L = esc(o.label), fs = L.length > 5 ? 20 : L.length > 3 ? 26 : 32;
  const issuer = (o.issuer || o.name || "").toUpperCase(), country = o.country || o.name || "";
  const waves = (x, dir) => `<path d="M${x} 3 q${4 * dir} 6 0 12 t0 12 t0 12 t0 12 t0 12 t0 12 t0 12 t0 12 L${x + dir * 9} 99 L${x + dir * 9} 3 Z" fill="${deep}" opacity=".55"/>`;
  let dots = "";
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) dots += `<circle cx="${(o.back ? 22 : 152) + c * 6}" cy="${38 + r * 7}" r=".8" fill="${deep}" opacity=".35"/>`;
  const leaf = country === "Canada"
    ? `<g transform="translate(25 40) scale(.95)" fill="#fff" fill-opacity=".9" stroke="${deep}" stroke-width=".5"><path d="M0,-10 L2.2,-5 L6,-6.5 L4.8,-1.5 L9,-1 L5.5,2.5 L6.5,5 L1.5,4 L1,9 L-1,9 L-1.5,4 L-6.5,5 L-5.5,2.5 L-9,-1 L-4.8,-1.5 L-6,-6.5 L-2.2,-5 Z"/></g>` : "";
  const tower = x => `<g fill="${dark}" opacity=".7"><path d="M${x + 8} 16 L${x + 11} 42 L${x + 5} 42 Z"/><rect x="${x + 4}" y="42" width="8" height="38"/><rect x="${x + 1}" y="80" width="14" height="9"/></g>`;
  const win = x => `<rect x="${x}" y="3" width="16" height="94" fill="#fff" fill-opacity=".6" stroke="${line}" stroke-opacity=".7"/>${tower(x)}${waves(x, -1)}${waves(x + 16, 1)}`;
  const sub = o.subject ? clip(o.subject, 34) : "";
  const front = `${win(118)}
    ${portrait(84, 4, 94, o)}
    <text x="12" y="19" font-size="11" font-weight="600" font-family="Georgia, serif" fill="${ink}">${esc(clip(country, 16))}</text>${leaf}
    <text x="12" y="90" font-size="${fs}" font-weight="800" fill="${deep}">${L}</text>
    ${sub ? `<rect x="54" y="88" width="60" height="8" rx="2" fill="${light}" opacity=".85"/>${fitText(84, 94, sub, 4.2, 56, `text-anchor="middle" font-weight="700" fill="${ink}"`)}` : ""}
    <text transform="translate(112 50) rotate(-90)" text-anchor="middle" font-size="4.4" font-weight="700" letter-spacing=".4" fill="${ink}">${esc(clip(issuer, 28))}</text>
    <text transform="translate(152 50) rotate(-90)" text-anchor="middle" font-size="4.4" font-weight="700" letter-spacing=".4" fill="${ink}">${esc(clip(issuer, 28))}</text>
    ${dots}<text x="190" y="26" text-anchor="end" font-size="15" font-weight="700" fill="${ink}">${L}</text>`;
  const scene = (x, w) => `<clipPath id="${id}s"><rect x="${x}" y="16" width="${w}" height="56" rx="4"/></clipPath>
    <rect x="${x}" y="16" width="${w}" height="56" rx="4" fill="${light}" stroke="${line}" stroke-width="1.2"/>
    <g clip-path="url(#${id}s)"><circle cx="${x + w - 18}" cy="30" r="6" fill="${dark}" opacity=".35"/>
      <path d="M${x} 72 L${x + w * 0.2} 44 L${x + w * 0.4} 60 L${x + w * 0.62} 36 L${x + w * 0.86} 64 L${x + w} 52 L${x + w} 72 Z" fill="${dark}" opacity=".55"/></g>`;
  const back = `${win(64)}${landmark(92, 16, 96, 56, o.subject || "", o)}
    <text x="12" y="19" font-size="15" font-weight="700" fill="${ink}">${L}</text>
    <text x="190" y="90" text-anchor="end" font-size="${fs}" font-weight="800" fill="${deep}">${L}</text>
    ${sub ? fitText(140, 83, sub, 5, 92, `text-anchor="middle" font-weight="700" fill="${ink}"`) : o.title ? fitText(140, 83, o.title, 5, 92, `text-anchor="middle" font-weight="700" fill="${ink}"`) : ""}
    <text transform="translate(58 50) rotate(-90)" text-anchor="middle" font-size="4.4" font-weight="700" letter-spacing=".4" fill="${ink}">${esc(clip(issuer, 28))}</text>${dots}`;
  return `<svg viewBox="0 0 200 100" role="img" aria-label="${L} note ${o.back ? "back" : "front"}">
    <defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(t, 1.12)}"/><stop offset="1" stop-color="${shade(t, 0.94)}"/></linearGradient></defs>
    <rect x="1.5" y="1.5" width="197" height="97" rx="6" fill="url(#${id}g)" stroke="${line}" stroke-width="2"/>
    <path d="M0 70 C40 55 70 85 110 68 S170 50 200 62 L200 100 L0 100 Z" fill="${light}" opacity=".35"/>
    ${o.back ? back : front}
    <text x="100" y="98" text-anchor="middle" font-size="3.4" fill="${ink}" opacity=".7">ILLUSTRATION · NOT THE REAL DESIGN</text></svg>`;
}

// ---- note: o = {label, code, name, issuer, subject, person, back, tint, accent, polymer, title, year} ----
function noteSVG(o) {
  if (o.polymer) return notePolymerSVG(o);
  const id = "n" + ++_gid, t = o.tint, ink = shade(t, 0.33), line = shade(t, 0.6), light = shade(t, 1.1), dark = shade(t, 0.72);
  const L = esc(o.label), fs = L.length > 9 ? 11 : L.length > 6 ? 15 : 20;
  const issuer = (o.issuer || o.name || o.code || "").toUpperCase();
  const seed = Math.abs(hashHue(o.code + o.label) * 9301 + 49297), serial = "A" + String.fromCharCode(65 + (seed % 26)) + " " + String((seed * 7919) % 10000000).padStart(7, "0");
  let guil = "";
  for (let k = 0; k < 6; k++) guil += `<path d="M0 ${26 + k * 9} q12.5 -9 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" fill="none" stroke="${line}" stroke-opacity=".2" stroke-width=".6"/>`;
  let rosette = "";
  for (let k = 0; k < 5; k++) { const r = 8 + k * 7; rosette += `<ellipse cx="${o.back ? 100 : 150}" cy="52" rx="${r}" ry="${Math.min(r, 34)}" fill="none" stroke="${line}" stroke-opacity=".3"/>`; }

  const person = cx => `<clipPath id="${id}c"><ellipse cx="${cx}" cy="52" rx="21" ry="29"/></clipPath>
    <ellipse cx="${cx}" cy="52" rx="21" ry="29" fill="${light}" stroke="${line}" stroke-width="1.2"/>
    <g clip-path="url(#${id}c)" fill="${dark}" opacity=".6"><circle cx="${cx}" cy="45" r="9.5"/><path d="M${cx - 20} 82 q1 -19 20 -19 q19 0 20 19 z"/></g>`;
  const scene = (x, w) => `<clipPath id="${id}s"><rect x="${x}" y="24" width="${w}" height="50" rx="4"/></clipPath>
    <rect x="${x}" y="24" width="${w}" height="50" rx="4" fill="${light}" stroke="${line}" stroke-width="1.2"/>
    <g clip-path="url(#${id}s)"><circle cx="${x + w - 20}" cy="38" r="6" fill="${dark}" opacity=".35"/>
      <path d="M${x} 74 L${x + w * 0.2} 48 L${x + w * 0.38} 62 L${x + w * 0.6} 40 L${x + w * 0.85} 66 L${x + w} 54 L${x + w} 74 Z" fill="${dark}" opacity=".55"/>
      <rect x="${x}" y="65" width="${w}" height="9" fill="${shade(t, 0.55)}" opacity=".5"/></g>`;
  const panel = (cx, w) => (o.person ? person(cx) : scene(cx - w / 2, w));

  const thread = o.polymer
    ? `<rect x="${o.back ? 24 : 80}" y="28" width="16" height="44" rx="8" fill="#fff" fill-opacity=".55" stroke="${line}" stroke-opacity=".7"/><circle cx="${o.back ? 32 : 88}" cy="42" r="3" fill="${shade(t, 0.8)}" opacity=".6"/>`
    : `<rect x="${o.back ? 30 : 84}" y="8" width="3" height="84" fill="${shade(t, 0.5)}" opacity=".35"/><rect x="${o.back ? 30 : 84}" y="8" width="3" height="84" fill="none" stroke="${ink}" stroke-opacity=".4" stroke-dasharray="1.5 1.5"/>`;
  const watermark = !o.polymer && !o.back ? `<ellipse cx="150" cy="52" rx="15" ry="21" fill="${light}" opacity=".5" stroke="${line}" stroke-opacity=".2"/>` : "";
  const accent = o.accent ? `<rect x="3" y="3" width="8" height="94" rx="2" fill="${o.accent}" opacity=".85"/>` : "";
  const sub = o.subject ? clip(o.subject, 40) : "";

  const front = `${o.person ? portrait(48, 20, 70, o) : landmark(8, 24, 80, 50, o.subject || "", o)}${watermark}
    <text x="10" y="21" font-size="8.5" font-weight="700" fill="${ink}">${L}</text>
    <text x="190" y="21" text-anchor="end" font-size="4.6" fill="${ink}" font-family="monospace">${serial}</text>
    <text x="150" y="${58 + fs / 3}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${ink}">${L}</text>
    <text x="150" y="79" text-anchor="middle" font-size="4.5" fill="${ink}">${esc(clip((o.name || "").toUpperCase(), 30))}</text>
    ${sub ? fitText(48, 89, sub, 4.8, 70, `text-anchor="middle" fill="${ink}" font-weight="700"`) : ""}
    <text x="190" y="92" text-anchor="end" font-size="8.5" font-weight="700" fill="${ink}">${L}</text>`;
  const back = `${o.person ? portrait(100, 20, 70, o) : landmark(52, 24, 96, 50, o.subject || "", o)}
    <text x="10" y="21" font-size="8.5" font-weight="700" fill="${ink}">${L}</text>
    <text x="190" y="21" text-anchor="end" font-size="4.6" fill="${ink}" font-family="monospace">${serial}</text>
    ${sub ? fitText(100, 86, sub, 5.2, 150, `text-anchor="middle" fill="${ink}" font-weight="700"`) : o.title ? fitText(100, 86, o.title, 5.2, 150, `text-anchor="middle" fill="${ink}" font-weight="700"`) : ""}
    <text x="190" y="92" text-anchor="end" font-size="8.5" font-weight="700" fill="${ink}">${L}</text>
    <text x="10" y="92" font-size="8.5" font-weight="700" fill="${ink}">${L}</text>`;

  return `<svg viewBox="0 0 200 100" role="img" aria-label="${L} note ${o.back ? "back" : "front"}">
    <defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(t, 1.08)}"/><stop offset="1" stop-color="${shade(t, 0.93)}"/></linearGradient></defs>
    <rect x="1.5" y="1.5" width="197" height="97" rx="5" fill="url(#${id}g)" stroke="${line}" stroke-width="2"/>
    ${guil}<rect x="7" y="7" width="186" height="86" rx="3" fill="none" stroke="${line}" stroke-width=".8"/>
    <rect x="9.5" y="9.5" width="181" height="81" rx="2" fill="none" stroke="${line}" stroke-width=".4" stroke-dasharray="1 1.2"/>
    ${accent}${o.back ? "" : rosette}${thread}
    ${fitText(100, 15, issuer, 6.2, 128, `text-anchor="middle" font-weight="700" letter-spacing=".5" fill="${ink}"`)}
    ${o.back ? back : front}
    <text x="100" y="97.5" text-anchor="middle" font-size="3.6" fill="${ink}" opacity=".65">ILLUSTRATION · NOT THE REAL DESIGN</text></svg>`;
}

// ---- look up the design for one denomination of a currency ----
function designFor(c, kind, v) {
  if (kind === "coin") {
    const d = (typeof COIN_DESIGN !== "undefined" && COIN_DESIGN[c.c] || {})[v];
    return d ? { known: true, ...d } : { known: false, metal: "silver" };
  }
  const t = (typeof NOTE_DESIGN !== "undefined" && NOTE_DESIGN[c.c] || {})[v];
  const poly = typeof POLYMER !== "undefined" && POLYMER.includes(c.c);
  if (t) { const [base, acc] = Array.isArray(t) ? t : [t]; return { known: true, tint: TINT[base], accent: acc && acc !== base ? TINT[acc] : null, polymer: poly }; }
  return { known: false, tint: hslHex(hashHue(c.c), 38, 80), polymer: false };
}

function denomLabel(c, v) {
  if (typeof v === "string") return (c.labels && c.labels[v]) || v;
  return v < 1 ? Math.round(v * (c.p || 100)) + c.s : c.y + v.toLocaleString("en");
}

// Illustration for one side of a catalogue denomination. Returns {svg, known}
function illustrate(c, kind, v, side) {
  const d = designFor(c, kind, v), label = denomLabel(c, v), back = side === "back";
  const country = c.k.split(/[,(]/)[0].trim();
  if (kind === "coin") {
    const subject = ((typeof COIN_SUBJECT !== "undefined" && COIN_SUBJECT[c.c]) || {})[v] || "";
    return { known: d.known, svg: coinSVG({ label, code: c.c, country, currencyName: c.n, subject, back, effigy: ["CAD","GBP","AUD","NZD"].includes(c.c), ...d, ring: d.ring || d.metal, core: d.core || d.metal }) };
  }
  const s = ((typeof NOTE_SUBJECT !== "undefined" && NOTE_SUBJECT[c.c]) || {})[v] || {};
  const raw = (back ? s.b : s.f) || "";
  const person = raw ? raw.startsWith("@") : !back;   // no subject known: portrait on the front, scene on the back
  const issuer = (typeof ISSUER !== "undefined" && ISSUER[c.c]) || country;
  return { known: d.known, svg: noteSVG({ label, code: c.c, name: c.n, country, issuer, subject: person ? raw.slice(1) : raw, person, back, ...d }) };
}
