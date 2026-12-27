/* Orta Dünya Ansiklopedisi — mudroljub/TolkienApi verisiyle */
(() => {
"use strict";

// ---------- yapılandırma ----------
const TYPES = {
  characters: { tr: "Karakterler", one: "Karakter", desc: "Valar'dan hobbitlere, Orta Dünya'nın kişileri.", icon: "person" },
  races:      { tr: "Irklar",      one: "Irk",      desc: "Elfler, İnsanlar, Cüceler ve Arda'nın diğer halkları.", icon: "races" },
  battles:    { tr: "Savaşlar",    one: "Savaş",    desc: "Utumno kuşatmasından Yüzük Savaşı'na çarpışmalar.", icon: "swords" },
  locations:  { tr: "Yerler",      one: "Yer",      desc: "Krallıklar, şehirler, dağlar, ormanlar ve nehirler.", icon: "map" },
  cultures:   { tr: "Kültürler",   one: "Kültür",   desc: "Hanedanlar, halklar, topluluklar ve gruplar.", icon: "banner" },
  artefacts:  { tr: "Eserler",     one: "Eser",     desc: "Kılıçlar, yüzükler, mücevherler ve efsanevi nesneler.", icon: "gem" },
  quotes:     { tr: "Sözler",      one: "Söz",      desc: "Yüzüklerin Efendisi'nden akılda kalan sözler.", icon: "quote" }
};
const ORDER = ["characters", "races", "battles", "locations", "cultures", "artefacts", "quotes"];
// "Arda'nın soyları ve çağları" bölümleri (arda.js)
const ARDAV = {
  "soy-agaci":   { tab: "agac",     tr: "Soy ağacı",   h: "Soy ağacı", p: "Valar, Maiar, Elf, İnsan ve Cüce hanedanları: evlilikler, çocuklar, doğum ve ölüm tarihleri. Bir kişiye dokunun; ataları ve torunları vurgulanır.", icon: "tree", d: "337 kişi, hanedanlara göre; evlilikler ve çocuklar." },
  "harita":      { tab: "harita",   tr: "Harita",      h: "Harita ve zaman çizgisi", p: "Ön Zamanlar'dan Dördüncü Çağ'a 205 olay. Zaman çizgisini sürükleyin; Arda, Beleriand ve Orta Dünya haritaları onunla birlikte değişir.", icon: "compass", d: "205 olay, üç harita, sürüklenebilir zaman çizgisi." },
  "hukumdarlar": { tab: "listeler", tr: "Hükümdarlar", h: "Hükümdar listeleri ve notlar", p: "Númenor, Arnor, Gondor, Kâhyalar, Rohan ve Durin soyu; kaynaklar arasındaki çelişkiler.", icon: "crown", d: "Númenor'dan Rohan'a krallar ve kâhyalar." }
};
const ME2ARDA = {};

const LABELS = {
  other_names: "Diğer adlar", titles: "Unvanlar", birth: "Doğum", death: "Ölüm", race: "Irk", gender: "Cinsiyet",
  culture: "Kültür", spouse: "Eş", rule: "Hüküm", location: "Yer", weapon: "Silah", height: "Boy", hair_color: "Saç",
  eyes: "Göz", type: "Tür", position: "Konum", regions: "Bölgeler", major_towns: "Başlıca yerleşimler", capital: "Başkent",
  governance: "Yönetim", cultures: "Halklar", founded_or_built: "Kuruluş", lifespan: "Ömür / süre", events: "Olaylar",
  description: "Tanım", origins: "Köken", locations: "Yerler", characters: "Bilinen kişiler", languages: "Diller",
  distinctions: "Ayırt edici", skin_color: "Ten", date: "Tarih", conflict: "Çatışma", outcome: "Sonuç",
  character: "Sahibi / ilgili", appearance: "Görünüm", usage: "Kullanım", source: "Kaynak"
};
const FIELDS = {
  characters: ["other_names", "titles", "race", "gender", "culture", "birth", "death", "spouse", "rule", "location", "weapon", "height", "hair_color", "eyes"],
  races: ["other_names", "origins", "lifespan", "height", "distinctions", "skin_color", "hair_color", "languages", "locations", "characters"],
  battles: ["date", "location", "conflict", "outcome"],
  locations: ["type", "other_names", "description", "position", "regions", "capital", "major_towns", "governance", "cultures", "founded_or_built", "lifespan", "events"],
  cultures: ["other_names", "origins", "lifespan", "height", "distinctions", "skin_color", "hair_color", "languages", "locations", "characters"],
  artefacts: ["other_names", "character", "location", "appearance", "usage"]
};
// liste değerlerindeki her öğeyi hangi türde arayacağız
const LINKFIELD = { race: ["races"], culture: ["cultures"], spouse: ["characters"], location: ["locations"], locations: ["locations"],
  characters: ["characters"], character: ["characters"], cultures: ["cultures"], capital: ["locations"], regions: ["locations"],
  major_towns: ["locations"], conflict: ["battles"], events: ["battles"] };

const RACECOL = { Men: "#e8936a", Elves: "#4fc9a6", Hobbits: "#a9cc6a", Dwarves: "#c79d6c", Orcs: "#8f9c62", Valar: "#b59cff",
  Maiar: "#7fb2ff", "Half-elven": "#e4be55", Ents: "#76a35a", Dragons: "#e2604c", "Great Eagles": "#d9c9a3", Balrogs: "#ff7a45",
  Undead: "#9aa3ad", Werewolves: "#8d8176", "Great Spiders": "#a07cb0", Trolls: "#8a9a95" };
const RACETR = { Men: "İnsanlar", Elves: "Elfler", Hobbits: "Hobbitler", Dwarves: "Cüceler", Orcs: "Orklar", Valar: "Valar",
  Maiar: "Maiar", "Half-elven": "Yarı-Elfler", Ents: "Entler", Dragons: "Ejderler", "Great Eagles": "Büyük Kartallar",
  Balrogs: "Balroglar", Undead: "Ölümsüzler", Werewolves: "Kurtadamlar", "Great Spiders": "Büyük Örümcekler", Giants: "Devler",
  "Half-orcs": "Yarı-orklar", Vampires: "Vampirler", Huorns: "Huornlar", Trolls: "Troller", Unknown: "Bilinmiyor", "Great Dogs": "Büyük Köpekler" };
const GENDERTR = { Male: "Erkek", Female: "Kadın" };
const TOPHEAD = /^(Biography|History|Etymology|Characteristics|Appearance|Personality|Description|Names?|Other names|Geography|Culture|Powers and abilities|Relationships|Background|Inhabitants|Origins?|Translations.*|Portrayal.*|Other versions.*|Earlier versions.*|In adaptations|Legacy|Aftermath|The Battle|Prelude|Battle|Notes?|Trivia|Genealogy|Family|Language|Gallery|See also|Inspiration|Location|Overview|Behind the scenes)$/i;
const STOP = new Set(["Region", "Void", "Brand", "Wizards", "Demons", "Giants", "Undead", "Unknown", "Fram", "Folde", "Helm", "Durin", "Bard", "Wulf"]);

const ICONS = {
  person: '<circle cx="24" cy="15" r="7"/><path d="M10 41c1-9 7-14 14-14s13 5 14 14"/>',
  races: '<circle cx="14" cy="17" r="5"/><circle cx="34" cy="17" r="5"/><circle cx="24" cy="13" r="6"/><path d="M4 39c1-7 5-11 10-11M44 39c-1-7-5-11-10-11M13 41c1-8 5-12 11-12s10 4 11 12"/>',
  swords: '<path d="M8 8l22 22M40 8L18 30M10 32l6 6M32 38l6-6M14 34l-6 6M34 34l6 6M8 8h6v6M40 8h-6v6"/>',
  map: '<path d="M5 38l11-22 7 12 6-8 14 18z"/><path d="M27 14a5 5 0 1 1 10 0c0 4-5 9-5 9s-5-5-5-9z"/>',
  banner: '<path d="M12 6v38M12 8h24l-6 8 6 8H12"/>',
  gem: '<circle cx="24" cy="27" r="12"/><circle cx="24" cy="27" r="7"/><path d="M19 8h10l3 5-8 6-8-6z"/>',
  tree: '<circle cx="24" cy="9" r="5"/><circle cx="12" cy="38" r="5"/><circle cx="36" cy="38" r="5"/><circle cx="24" cy="38" r="5"/><path d="M24 14v10M12 33v-5h24v5M24 24v9"/>',
  compass: '<circle cx="24" cy="24" r="18"/><path d="M30 18l-4 10-10 4 4-10z"/><path d="M24 4v5M24 39v5M4 24h5M39 24h5"/>',
  crown: '<path d="M8 36l-2-20 10 8 8-14 8 14 10-8-2 20z"/><path d="M8 41h32"/>',
  quote: '<path d="M10 30c0-9 4-15 11-17M27 30c0-9 4-15 11-17"/><circle cx="14" cy="32" r="5"/><circle cx="31" cy="32" r="5"/>'
};
const icon = k => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

// ---------- yardımcılar ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/^(king|queen|lord|lady|the)\s+/, "").replace(/\s+/g, " ").trim();
const trUpper = s => s.toLocaleUpperCase("tr");
const fmtN = n => n.toLocaleString("tr-TR");

let D = {};                 // tür -> kayıt dizisi
const BY = {};              // tür -> id -> kayıt
const NAMEIX = new Map();   // normalize ad -> [kayıt]
let LINKRE = null, LINKMAP = null;

const href = it => `#/${it._t}/${it._id}`;
const raceCol = r => RACECOL[r] || "#9aa8a3";
const initials = n => {
  const w = String(n).replace(/^(The|King|Lord|Lady)\s+/, "").split(/[\s-]+/).filter(x => x && !/^[IVX]+$/.test(x));
  return ((w[0]?.[0] || "") + (w.length > 1 && /^[A-ZÀ-Þ]/.test(w[w.length - 1][0]) ? w[w.length - 1][0] : "")).toUpperCase();
};
const dotCol = it => it._t === "characters" ? raceCol(it.race) : ({ races: "#e0b85e", battles: "#e2604c", locations: "#76a35a", cultures: "#7fb2ff", artefacts: "#d9c9a3" }[it._t] || "#9aa8a3");
const dot = it => `<span class="dot" style="background:${dotCol(it)}">${esc(initials(it.name))}</span>`;
const chipFor = it => `<a class="chip" href="${href(it)}"><i style="background:${dotCol(it)}"></i>${esc(it.name)}</a>`;

function lookup(name, types) {
  const list = NAMEIX.get(norm(name));
  if (!list) return null;
  return (types ? list.find(x => types.includes(x._t)) : list[0]) || null;
}

// Tarihleri tek bir sıralanabilir sayıya çevir (VY/YT < BÇ < İÇ < ÜÇ < DÇ)
const MONTHS = "january|february|march|april|may|june|july|august|september|october|november|december";
function eraKey(s) {
  if (!s) return null;
  const m = String(s).match(/\b(VY|YT|YOT|FA|SA|TA|FO)\s*(\d{1,4})/i);
  if (m) {
    const e = m[1].toUpperCase(), y = +m[2];
    return { VY: -20000, YT: -10000, YOT: -10000, FA: 0, SA: 600, TA: 4100, FO: 7200 }[e] + y;
  }
  const d = String(s).match(new RegExp(`(?:${MONTHS}|cermië|\\?)[^,]*,\\s*(\\d{3,4})`, "i"));
  if (d) return 4100 + +d[1];
  return null;
}
const ERAS = [[-1e9, "Ön zamanlar ve Ağaçlar Yılları"], [0, "Birinci Çağ"], [600, "İkinci Çağ"], [4100, "Üçüncü Çağ"], [7200, "Dördüncü Çağ"]];
const eraName = k => { let n = ERAS[0][1]; for (const [s, l] of ERAS) if (k > s) n = l; return n; };

// ---------- metin biçimleme ----------
function cleanRaw(t) {
  return String(t || "")
    .replace(/\[_?citation\\? needed_?\]/gi, "")
    .replace(/\[\]/g, "")
    .replace(/\{\{[^}]*\}\}/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/\r/g, "");
}
// Ad bağlantıları için düz metinde yer tutucular kullan, sonra kaçış uygula
function inline(raw, ctx) {
  let s = raw;
  const holds = [];
  if (LINKRE && ctx) {
    s = s.replace(LINKRE, (m, pre, name) => {
      const it = LINKMAP.get(name);
      if (!it || it === ctx.self || ctx.used.has(it)) return m;
      ctx.used.add(it);
      holds.push(`<a class="x" href="${href(it)}">${esc(name)}</a>`);
      return pre + "\u0001" + (holds.length - 1) + "\u0002";
    });
  }
  s = esc(s)
    .replace(/'''(.+?)'''/g, "<b>$1</b>")
    .replace(/''(.+?)''/g, "<i>$1</i>")
    .replace(/(^|[\s(“"'])_([^_\n]{1,80}?)_(?=[\s.,;:!?)”"']|$)/g, "$1<i>$2</i>")
    .replace(/'''/g, "")
    // BÜYÜK HARFLİ madde başlıklarını (GALADRIEL was…) küçük başlık harfine çevir
    .replace(/\b([A-ZÀ-ÞĀ-Ž][A-ZÀ-ÞĀ-Ž'’-]{2,}(?:\s+[A-ZÀ-ÞĀ-Ž][A-ZÀ-ÞĀ-Ž'’-]+)*)\b/g, (m) => {
      if (/^[IVXLCDM]+$/.test(m) || /^(FA|SA|TA|FO|YT|VY|BBC|IPA|LOTR|TV|DVD|USA|UK|II|III)$/.test(m)) return m;
      const t = m.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (a, b, c) => b + c.toUpperCase());
      return `<strong>${t}</strong>`;
    });
  return s.replace(/\u0001(\d+)\u0002/g, (m, i) => holds[+i]);
}
function renderText(text, self) {
  const ctx = { self, used: new Set() };
  const blocks = cleanRaw(text).split(/\n\s*\n+/).map(b => b.trim()).filter(Boolean);
  const out = [], toc = [];
  let first = true, lastWasHead = false;
  blocks.forEach(b => {
    const lines = b.split("\n").map(l => l.trim());
    // liste
    if (/^[-*•]\s+/.test(lines[0])) {
      const items = b.split(/\n(?=\s*[-*•]\s+)/).map(x => x.replace(/^\s*[-*•]\s+/, "").replace(/\n\s*/g, " ").trim())
        .filter(x => x && x !== "&nbsp;");
      if (items.length) out.push("<ul>" + items.map(x => `<li>${inline(x, ctx)}</li>`).join("") + "</ul>");
      lastWasHead = false; return;
    }
    if (b === "&nbsp;") return;
    const one = lines.join(" ").replace(/\s+/g, " ").trim();
    // tablo kalıntıları
    if (/^[-\s]{8,}$/.test(one) || /^-{3,}/.test(one)) return;
    const isHead = lines.length === 1 && one.length < 64 && !/[.,;:!?”"]$/.test(one) && /^[A-Z\[]/.test(one) && !first && !/^\[/.test(one);
    if (isHead) {
      const h = one.replace(/^=+|=+$/g, "").trim();
      const lvl = TOPHEAD.test(h) || !lastWasHead && toc.length === 0 ? 2 : (lastWasHead ? 3 : 2);
      const id = "s-" + toc.length;
      if (lvl === 2) toc.push({ id, h });
      out.push(`<h${lvl} id="${id}">${esc(h)}</h${lvl}>`);
      lastWasHead = true; return;
    }
    out.push(`<p${first ? ' class="lede"' : ""}>${inline(one, ctx)}</p>`);
    first = false; lastWasHead = false;
  });
  return { html: out.join(""), toc };
}
const snippet = (t, n = 170) => {
  const s = cleanRaw(t).replace(/'''|''|_/g, "").replace(/\s+/g, " ").trim();
  const c = s.replace(/^([A-ZÀ-Þ'’ -]{3,})(?=\s)/, m => m.toLowerCase().replace(/(^|\s)(\p{L})/gu, (a, b, x) => b + x.toUpperCase()));
  return c.length > n ? c.slice(0, n).replace(/\s+\S*$/, "") + "…" : c;
};

// ---------- veri yükleme ----------
async function load() {
  if (window.ME_DATA) return window.ME_DATA;
  const out = {};
  await Promise.all(ORDER.map(async k => { const r = await fetch(`data/${k}.json`); out[k] = await r.json(); }));
  return out;
}
function index() {
  ORDER.forEach(t => {
    BY[t] = {};
    (D[t] || []).forEach((it, i) => {
      it._t = t;
      it._id = t === "quotes" ? String(i + 1) : String(it.lotr_page_id || i + 1);
      BY[t][it._id] = it;
      if (t === "quotes") return;
      const add = (n) => { const k = norm(n); if (!k) return; if (!NAMEIX.has(k)) NAMEIX.set(k, []); const a = NAMEIX.get(k); if (!a.includes(it)) a.push(it); };
      add(it.name);
      if (t === "characters") {
        String(it.other_names || "").split(/,|;| or /).map(s => s.replace(/["“”()]/g, "").trim()).filter(s => s.length > 2 && s.length < 40).forEach(add);
        // "Frodo Baggins" -> "Frodo" kısa adı (çakışma yoksa)
        const f = it.name.split(" ")[0];
        if (f.length > 3 && f !== it.name && !NAMEIX.has(norm(f))) add(f);
      }
    });
  });
  // Sözleri karakterlere bağla
  D.quotes.forEach(q => { q._who = lookup(q.character, ["characters"]); });
  // Metin içi otomatik bağlantılar
  LINKMAP = new Map();
  ["artefacts", "battles", "cultures", "races", "locations", "characters"].forEach(t => D[t].forEach(it => {
    const n = it.name;
    if (n.length >= 4 && !STOP.has(n) && /^\p{Lu}/u.test(n)) LINKMAP.set(n, it);
  }));
  const names = [...LINKMAP.keys()].sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  LINKRE = new RegExp(`(^|[^\\p{L}\\p{N}])(${names.join("|")})(?![\\p{L}\\p{N}])`, "gu");
}

// ---------- üst menü ----------
function nav(active) {
  $("#nav").innerHTML = ORDER.map(t => `<a href="#/${t}" class="${t === active ? "on" : ""}">${TYPES[t].tr}</a>`).join("")
    + '<span class="sep" aria-hidden="true"></span>'
    + Object.entries(ARDAV).map(([k, v]) => `<a href="#/${k}" class="${k === active ? "on" : ""}">${v.tr}</a>`).join("");
}
function showArda(k) {
  const v = ARDAV[k]; if (!v) return;
  nav(k);
  const wasHidden = $("#arda").hidden;
  $("#app").hidden = true; $("#arda").hidden = false;
  $("#ardacrumb").textContent = v.h; $("#ardah1").textContent = v.h; $("#ardap").textContent = v.p;
  document.title = v.h + " · Orta Dünya Ansiklopedisi";
  if (wasHidden) window.scrollTo(0, 0);
}
window.ME_SHOW_ARDA = showArda;

// ---------- global arama ----------
function searchAll(q, limit = 12) {
  const k = norm(q);
  if (k.length < 2) return [];
  const res = [];
  ORDER.filter(t => t !== "quotes").forEach(t => D[t].forEach(it => {
    const n = norm(it.name), o = norm(it.other_names || "");
    let s = 0;
    if (n === k) s = 100; else if (n.startsWith(k)) s = 80; else if (n.includes(" " + k)) s = 60; else if (n.includes(k)) s = 45; else if (o.includes(k)) s = 30;
    if (s) res.push({ it, s: s + (t === "characters" ? 3 : 0) + Math.min(5, (it.text || "").length / 4000) });
  }));
  return res.sort((a, b) => b.s - a.s).slice(0, limit).map(r => r.it);
}
let gsel = -1;
function gResults() {
  const q = $("#gq").value, box = $("#gres");
  if (norm(q).length < 2) { box.hidden = true; return; }
  const r = searchAll(q);
  gsel = -1;
  box.innerHTML = r.length ? r.map(it => `<a href="${href(it)}">${dot(it)}<span>${esc(it.name)}</span><small>${TYPES[it._t].one}${it.race ? " · " + esc(RACETR[it.race] || it.race) : ""}</small></a>`).join("")
    + `<a href="#/ara/${encodeURIComponent(q)}"><span>Tüm sonuçlar ve metin içinde ara →</span></a>`
    : `<div class="empty">Sonuç yok. <a href="#/ara/${encodeURIComponent(q)}">Metinlerde ara</a></div>`;
  box.hidden = false;
}
function bindSearch() {
  const gq = $("#gq");
  gq.addEventListener("input", gResults);
  gq.addEventListener("focus", gResults);
  gq.addEventListener("keydown", e => {
    const links = [...$("#gres").querySelectorAll("a")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!links.length) return;
      gsel = (gsel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle("act", i === gsel));
    } else if (e.key === "Enter") {
      e.preventDefault();
      location.hash = gsel >= 0 && links[gsel] ? links[gsel].getAttribute("href") : `#/ara/${encodeURIComponent(gq.value)}`;
      closeG();
    } else if (e.key === "Escape") closeG();
  });
  document.addEventListener("click", e => { if (!e.target.closest(".gres,.gsearch")) $("#gres").hidden = true; });
  $("#gres").addEventListener("click", e => { if (e.target.closest("a")) closeG(); });
}
function closeG() { $("#gres").hidden = true; $("#gq").blur(); }

// ---------- sayfalar ----------
function home() {
  nav("");
  const counts = ORDER.map(t => [t, D[t].length]);
  const feat = ["Gandalf", "Galadriel", "Aragorn", "Frodo Baggins", "Lúthien", "Fëanor", "Túrin", "Sauron", "Elrond", "Thorin", "Melkor", "Éowyn", "Eowyn", "Legolas", "Gimli", "Beren"]
    .map(n => D.characters.find(c => c.name === n)).filter(Boolean).slice(0, 12);
  const ringTxt = "ORTA DÜNYA · ARDA · AMAN · BİRİNCİ ÇAĞ · İKİNCİ ÇAĞ · ÜÇÜNCÜ ÇAĞ · ";
  $("#app").innerHTML = `
  <section class="hero"><div class="wrap">
    <div>
      <h1>Orta Dünya<br><em>Ansiklopedisi</em></h1>
      <p class="lead">${fmtN(D.characters.length)} karakter, ${fmtN(D.locations.length)} yer, ${fmtN(D.battles.length)} savaş ve fazlası. Her madde birbirine bağlı: bir adı tıklayın, hikâyenin içinde dolaşın.</p>
      <form class="bigsearch" id="bigs"><input id="bq" type="search" placeholder="Bir ad, yer ya da eser yazın" aria-label="Ara"><button>Ara</button></form>
      <div class="stats">${counts.map(([t, n]) => `<a href="#/${t}"><b>${fmtN(n)}</b><span>${TYPES[t].tr}</span></a>`).join("")}</div>
    </div>
    <svg class="ring" viewBox="0 0 400 400" aria-hidden="true">
      <defs><radialGradient id="rg" cx="50%" cy="40%"><stop offset="0" stop-color="#ffe7a6"/><stop offset=".55" stop-color="#e0b85e"/><stop offset="1" stop-color="#7c5714"/></radialGradient>
      <path id="rp" d="M200,200 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0"/></defs>
      <circle cx="200" cy="200" r="120" fill="none" stroke="url(#rg)" stroke-width="34"/>
      <circle cx="200" cy="200" r="137" fill="none" stroke="#e0b85e" stroke-width=".8" opacity=".5"/>
      <circle cx="200" cy="200" r="103" fill="none" stroke="#7c5714" stroke-width="1.5" opacity=".7"/>
      <g class="spin"><text><textPath href="#rp">${ringTxt.repeat(2)}</textPath></text></g>
    </svg>
  </div></section>
  <div class="wrap">
    <section class="sec"><div class="qday" id="qday"></div></section>
    <section class="sec"><h2>Soy ağacı, harita ve hükümdarlar</h2><div class="cats">${Object.entries(ARDAV).map(([k, v]) => `<a class="cat tool" href="#/${k}">${icon(v.icon)}<div><h3>${v.h}</h3><p>${v.d}</p></div></a>`).join("")}</div></section>
    <section class="sec"><h2>Ansiklopedi bölümleri</h2><div class="cats">${ORDER.map(t => `<a class="cat" href="#/${t}">${icon(TYPES[t].icon)}<div><h3>${TYPES[t].tr}</h3><p><span class="n">${fmtN(D[t].length)}</span> · ${TYPES[t].desc}</p></div></a>`).join("")}</div></section>
    <section class="sec"><h2>Öne çıkan karakterler</h2><div class="feat">${feat.map(cardHTML).join("")}</div></section>
    <section class="sec"><h2>Rastgele bir madde</h2><div class="feat" id="rnd"></div><button class="more" id="rndb">Başka göster</button></section>
  </div>`;
  const showQ = () => {
    const q = D.quotes[Math.floor(Math.random() * D.quotes.length)];
    $("#qday").innerHTML = `<div><blockquote>${esc(q.text.trim())}</blockquote><cite>— ${q._who ? `<a href="${href(q._who)}">${esc(q.character)}</a>` : esc(q.character)}, <i>${esc(q.source)}</i></cite></div><button id="qn">Başka bir söz</button>`;
    $("#qn").onclick = showQ;
  };
  const showR = () => {
    const pool = ["characters", "locations", "battles", "artefacts", "cultures"].flatMap(t => D[t]).filter(x => (x.text || "").length > 800);
    const pick = []; while (pick.length < 4) { const x = pool[Math.floor(Math.random() * pool.length)]; if (!pick.includes(x)) pick.push(x); }
    $("#rnd").innerHTML = pick.map(cardHTML).join("");
  };
  showQ(); showR();
  $("#rndb").onclick = showR;
  $("#bigs").onsubmit = e => { e.preventDefault(); const v = $("#bq").value.trim(); if (v) location.hash = `#/ara/${encodeURIComponent(v)}`; };
}

function sub(it) {
  switch (it._t) {
    case "characters": return [RACETR[it.race] || it.race, it.culture].filter(Boolean).join(" · ");
    case "battles": return [it.date, it.location].filter(Boolean).join(" · ");
    case "locations": return [it.type, it.position].filter(Boolean).join(" · ").slice(0, 90);
    case "artefacts": return [it.character, it.location].filter(Boolean).join(" · ");
    case "races": case "cultures": return (it.other_names || it.origins || "").slice(0, 90);
  }
  return "";
}
function life(it) {
  const b = (it.birth || "").split(/[(;]/)[0].trim(), d = (it.death || "").split(/[(;]/)[0].trim();
  if (!b && !d) return "";
  return `${b || "?"} – ${d || "?"}`.slice(0, 60);
}
function cardHTML(it) {
  const l = it._t === "characters" ? life(it) : "";
  return `<a class="card" href="${href(it)}">${dot(it)}<div><h3>${esc(it.name)}</h3><p>${esc(sub(it))}${l ? `<br>${esc(l)}` : ""}</p>${it._t !== "characters" ? `<p class="sn">${esc(snippet(it.text, 140))}</p>` : ""}</div></a>`;
}

// liste durumları (her tür için hatırlanır)
const LS = {};
function listState(t) {
  if (!LS[t]) LS[t] = { q: "", facet: new Set(), facet2: new Set(), sort: "az", shown: 60, view: t === "battles" ? "time" : "grid", full: false };
  return LS[t];
}
function facetsFor(t) {
  if (t === "characters") return [
    { key: "race", label: "Irk", get: it => it.race, tr: v => RACETR[v] || v, col: v => raceCol(v) },
    { key: "gender", label: "Cinsiyet", get: it => it.gender, tr: v => GENDERTR[v] || v }];
  if (t === "locations") return [{ key: "type", label: "Tür", get: it => it.type ? it.type.replace(/^(\w)/, c => c.toUpperCase()).replace(/Mountain Range/i, "Mountain range") : "Belirtilmemiş", tr: v => v }];
  if (t === "cultures") return [{ key: "kind", label: "Grup", get: it => cultureKind(it), tr: v => v }];
  if (t === "battles") return [{ key: "era", label: "Çağ", get: it => { const k = eraKey(it.date); return k == null ? "Tarihsiz" : eraName(k); }, tr: v => v }];
  if (t === "artefacts") return [{ key: "own", label: "Sahibi", get: it => it.character, tr: v => v }];
  return [];
}
function cultureKind(it) {
  const s = (it.name + " " + (it.origins || "") + " " + (it.text || "").slice(0, 400)).toLowerCase();
  if (/^house of/i.test(it.name)) return "Hanedanlar";
  if (/dwar/.test(s)) return "Cüceler";
  if (/\belv|\belf|eldar|quendi|noldor|teleri|vanyar|sindar/.test(s)) return "Elfler";
  if (/\borc|uruk|troll|olog|wraith|wight|demon/.test(s)) return "Karanlık güçler";
  if (/hobbit|harfoot|stoor|fallohide|baggins|brandybuck/.test(s)) return "Hobbitler";
  return "İnsanlar ve diğerleri";
}
function list(t) {
  nav(t);
  if (t === "quotes") return quotes();
  const S = listState(t), F = facetsFor(t);
  $("#app").innerHTML = `
  <section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a> / ${TYPES[t].tr}</div><h1>${TYPES[t].tr}</h1><p>${TYPES[t].desc} ${fmtN(D[t].length)} madde.</p></div></section>
  <div class="wrap listgrid">
    <aside class="filters">
      <div><h3>Bu bölümde ara</h3><input type="search" id="lq" value="${esc(S.q)}" placeholder="Ad ya da kelime"></div>
      <label style="display:flex;gap:8px;align-items:center;font-size:14.5px;color:var(--mut)"><input type="checkbox" id="lfull" ${S.full ? "checked" : ""}> Metinlerin içinde de ara</label>
      <div><h3>Sırala</h3><select id="lsort">
        <option value="az">A'dan Z'ye</option><option value="za">Z'den A'ya</option><option value="rich">En ayrıntılı maddeler</option>
        ${t === "characters" || t === "battles" ? `<option value="date">${t === "characters" ? "Doğum tarihine göre" : "Tarihe göre"}</option>` : ""}
      </select></div>
      ${F.map((f, fi) => {
        const cnt = {};
        D[t].forEach(it => { const v = f.get(it); if (v) cnt[v] = (cnt[v] || 0) + 1; });
        const vals = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
        const top = t === "artefacts" ? vals.slice(0, 18) : t === "locations" ? vals.slice(0, 24) : vals;
        return `<div><h3>${f.label}</h3><div class="fchips" data-f="${fi}">${top.map(([v, n]) => `<button aria-pressed="${(fi ? S.facet2 : S.facet).has(v)}" data-v="${esc(v)}">${f.col ? `<i style="background:${f.col(v)}"></i>` : ""}${esc(f.tr(v))} <span>${n}</span></button>`).join("")}</div></div>`;
      }).join("")}
      <button class="more" id="lreset" style="margin:0">Filtreleri temizle</button>
    </aside>
    <div><div class="count"><span id="lcount"></span>${t === "battles" ? `<div class="toggle" role="group" aria-label="Görünüm"><button data-v="time" aria-pressed="${S.view === "time"}">Zaman çizgisi</button><button data-v="grid" aria-pressed="${S.view === "grid"}">Kartlar</button></div>` : ""}</div><div id="lout"></div></div>
  </div>`;
  $("#lsort").value = S.sort;
  const draw = () => {
    const k = norm(S.q);
    let items = D[t].filter(it => {
      if (k && !(norm(it.name).includes(k) || norm(it.other_names || "").includes(k) || (S.full && norm(it.text).includes(k)))) return false;
      if (F[0] && S.facet.size && !S.facet.has(F[0].get(it))) return false;
      if (F[1] && S.facet2.size && !S.facet2.has(F[1].get(it))) return false;
      return true;
    });
    const cmp = (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
    if (S.sort === "az") items.sort(cmp);
    else if (S.sort === "za") items.sort((a, b) => cmp(b, a));
    else if (S.sort === "rich") items.sort((a, b) => b.text.length - a.text.length);
    else if (S.sort === "date") items.sort((a, b) => (eraKey(t === "characters" ? a.birth : a.date) ?? 1e9) - (eraKey(t === "characters" ? b.birth : b.date) ?? 1e9) || cmp(a, b));
    $("#lcount").textContent = `${fmtN(items.length)} sonuç`;
    if (t === "battles" && S.view === "time") {
      const groups = {};
      items.slice().sort((a, b) => (eraKey(a.date) ?? 1e9) - (eraKey(b.date) ?? 1e9)).forEach(it => {
        const kk = eraKey(it.date); const g = kk == null ? "Tarihsiz" : eraName(kk); (groups[g] = groups[g] || []).push(it);
      });
      $("#lout").innerHTML = `<div class="tline">${Object.entries(groups).map(([g, arr]) => `<h3>${esc(g)}</h3>` + arr.map(it => `<div class="tev"><a class="card" href="${href(it)}"><span class="d">${esc(it.date || "Tarih bilinmiyor")}</span><h3>${esc(it.name)}</h3><p>${esc(it.location || "")}${it.outcome ? " · " + esc(it.outcome.slice(0, 120)) : ""}</p></a></div>`).join("")).join("")}</div>`;
      return;
    }
    $("#lout").innerHTML = items.length ? `<div class="cards">${items.slice(0, S.shown).map(cardHTML).join("")}</div>${items.length > S.shown ? `<button class="more" id="lmore">${fmtN(Math.min(60, items.length - S.shown))} tane daha göster</button>` : ""}`
      : `<p style="color:var(--mut)">Bu filtrelerle sonuç yok.</p>`;
    const m = $("#lmore"); if (m) m.onclick = () => { S.shown += 60; draw(); };
  };
  $("#lq").oninput = e => { S.q = e.target.value; S.shown = 60; draw(); };
  $("#lfull").onchange = e => { S.full = e.target.checked; draw(); };
  $("#lsort").onchange = e => { S.sort = e.target.value; draw(); };
  document.querySelectorAll(".fchips").forEach(box => box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const set = box.dataset.f === "1" ? S.facet2 : S.facet, v = b.dataset.v;
    set.has(v) ? set.delete(v) : set.add(v);
    b.setAttribute("aria-pressed", set.has(v)); S.shown = 60; draw();
  }));
  const tg = document.querySelector(".toggle");
  if (tg) tg.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; S.view = b.dataset.v; tg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  $("#lreset").onclick = () => { S.q = ""; S.facet.clear(); S.facet2.clear(); S.full = false; list(t); };
  draw();
}

function quotes() {
  const S = listState("quotes");
  const who = [...new Set(D.quotes.map(q => q.character))].sort();
  $("#app").innerHTML = `
  <section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a> / Sözler</div><h1>Sözler</h1><p>${D.quotes.length} söz, ${who.length} konuşmacı. Bir ada dokunarak o kişinin sözlerini süzün.</p></div></section>
  <div class="wrap" style="padding-top:20px">
    <div class="fchips" id="qf" style="margin-bottom:18px"><button data-v="" aria-pressed="${!S.who}">Hepsi</button>${who.map(w => `<button data-v="${esc(w)}" aria-pressed="${S.who === w}">${esc(w)} <span>${D.quotes.filter(q => q.character === w).length}</span></button>`).join("")}</div>
    <div class="quotes" id="qout"></div>
  </div>`;
  const draw = () => {
    $("#qout").innerHTML = D.quotes.filter(q => !S.who || q.character === S.who).map(q => `<figure class="qcard"><blockquote>${esc(q.text.trim())}</blockquote><cite>${q._who ? `<a href="${href(q._who)}">${esc(q.character)}</a>` : esc(q.character)}<button data-copy="${q._id}">Kopyala</button></cite></figure>`).join("");
  };
  $("#qf").onclick = e => { const b = e.target.closest("button"); if (!b) return; S.who = b.dataset.v; $("#qf").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); };
  $("#qout").onclick = async e => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    const q = BY.quotes[b.dataset.copy];
    try { await navigator.clipboard.writeText(`“${q.text.trim()}” — ${q.character}`); b.textContent = "Kopyalandı"; } catch { b.textContent = "Kopyalanamadı"; }
    setTimeout(() => (b.textContent = "Kopyala"), 1600);
  };
  draw();
}

// alan değerini bağlantılı hale getir
function fieldHTML(key, val) {
  if (key === "race") { const r = lookup(val, ["races"]); return r ? chipFor(r) : esc(RACETR[val] || val); }
  if (key === "gender") return esc(GENDERTR[val] || val);
  const types = LINKFIELD[key];
  if (!types) return esc(val);
  const whole = lookup(val, types);
  if (whole) return chipFor(whole);
  const parts = String(val).split(/,\s*/);
  if (parts.length === 1) return esc(val);
  return parts.map(p => { const it = lookup(p, types); return it ? chipFor(it) : esc(p); }).join(key === "characters" || key === "locations" || key === "cultures" ? " " : ", ");
}
function related(it) {
  const out = [];
  const name = it.name, k = norm(name);
  const box = (title, inner) => inner ? `<section class="box"><h2>${title}</h2>${inner}</section>` : "";
  const chips = arr => arr.length ? `<div class="list">${arr.map(chipFor).join("")}</div>` : "";
  if (it._t === "characters") {
    const qs = D.quotes.filter(q => q._who === it);
    if (qs.length) out.push(box(`Sözleri (${qs.length})`, `<div class="qs">${qs.map(q => `<blockquote>${esc(q.text.trim())}</blockquote>`).join("")}</div>`));
    const first = norm(name.split(" ")[0]);
    out.push(box("Eserleri", chips(D.artefacts.filter(a => { const c = norm(a.character); return c === k || c === first; }))));
    if (it.spouse) { /* infobox'ta */ }
  }
  if (it._t === "races") out.push(box(`Bu ırktan karakterler (${D.characters.filter(c => c.race === name).length})`, chips(D.characters.filter(c => c.race === name).sort((a, b) => b.text.length - a.text.length).slice(0, 40))));
  if (it._t === "cultures") out.push(box("Bu kültürden karakterler", chips(D.characters.filter(c => norm(c.culture) === k))));
  if (it._t === "locations") {
    out.push(box("Burada geçen savaşlar", chips(D.battles.filter(b => norm(b.location) === k))));
    out.push(box("Burayla anılan karakterler", chips(D.characters.filter(c => norm(c.location || "").split(/,\s*/).includes(k)))));
    out.push(box("Burada yaşayan kültürler", chips(D.cultures.filter(c => norm(c.locations || "").split(/,\s*/).includes(k)))));
  }
  // geri bağlantılar: adı metninde geçen diğer maddeler
  if (name.length >= 4 && !STOP.has(name)) {
    const re = new RegExp(`(^|[^\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}])`, "u");
    const back = ["characters", "locations", "battles", "cultures", "artefacts", "races"].flatMap(t => D[t]).filter(x => x !== it && re.test(x.text));
    if (back.length) out.push(box(`Adının geçtiği maddeler (${back.length})`, chips(back.sort((a, b) => b.text.length - a.text.length).slice(0, 30))));
  }
  return out.join("");
}
function detail(t, id) {
  nav(t);
  const it = BY[t]?.[id];
  if (!it) { $("#app").innerHTML = `<div class="wrap"><p class="loading">Madde bulunamadı. <a href="#/${t}">${TYPES[t]?.tr || "Geri"}</a></p></div>`; return; }
  const { html, toc } = renderText(it.text, it);
  const fields = (FIELDS[t] || []).filter(f => it[f] && f !== "other_names");
  const arr = D[t].slice().sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
  const i = arr.indexOf(it), prev = arr[i - 1], next = arr[i + 1];
  const tags = [];
  if (t === "characters") { const r = lookup(it.race, ["races"]); tags.push(r ? chipFor(r) : `<span class="chip">${esc(it.race)}</span>`); if (it.culture) { const c = lookup(it.culture, ["cultures"]); tags.push(c ? chipFor(c) : `<span class="chip">${esc(it.culture)}</span>`); } }
  if (t === "characters" && ME2ARDA[it._id]) tags.push(`<a class="chip tree" href="#/soy-agaci/${ME2ARDA[it._id]}">Soy ağacında göster →</a>`);
  if (t === "battles" && it.date) tags.push(`<span class="chip"><b>Tarih</b> ${esc(it.date)}</span>`);
  if (t === "locations" && it.type) tags.push(`<span class="chip">${esc(it.type)}</span>`);
  $("#app").innerHTML = `
  <section class="dhead"><div class="wrap">
    <div class="crumbs"><a href="#/">Ana sayfa</a> / <a href="#/${t}">${TYPES[t].tr}</a></div>
    <h1>${esc(it.name)}</h1>
    ${it.other_names ? `<p class="aka">${esc(it.other_names)}</p>` : ""}
    ${tags.length ? `<div class="tags">${tags.join("")}</div>` : ""}
  </div></section>
  <div class="wrap dgrid">
    <article>
      ${toc.length >= 3 ? `<nav class="toc" aria-label="İçindekiler"><b>İçindekiler</b>${toc.map(x => `<a href="#s" data-s="${x.id}">${esc(x.h)}</a>`).join("")}</nav>` : ""}
      <div class="art">${html || "<p>Bu madde için metin yok.</p>"}</div>
      <p style="color:var(--mut);font-size:14px;margin-top:24px">Kaynak: The One Wiki to Rule Them All, sayfa ${esc(it.lotr_page_id)} · Metin İngilizce aslındadır.</p>
      <div class="pn">${prev ? `<a href="${href(prev)}">← ${esc(prev.name)}</a>` : "<span></span>"}${next ? `<a href="${href(next)}">${esc(next.name)} →</a>` : ""}</div>
    </article>
    <aside class="side">
      ${fields.length ? `<section class="box"><h2>${TYPES[t].one} bilgileri</h2><dl>${fields.map(f => `<dt>${LABELS[f] || f}</dt><dd>${fieldHTML(f, it[f])}</dd>`).join("")}</dl></section>` : ""}
      ${related(it)}
    </aside>
  </div>`;
  document.querySelectorAll(".toc a").forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.s)?.scrollIntoView({ behavior: "smooth" }); });
}

function searchPage(q) {
  nav("");
  const k = norm(q);
  const byName = searchAll(q, 60);
  const inText = k.length >= 3 ? ORDER.filter(t => t !== "quotes").flatMap(t => D[t]).filter(it => !byName.includes(it) && norm(it.text).includes(k)).slice(0, 120) : [];
  const qs = D.quotes.filter(x => norm(x.text).includes(k) || norm(x.character).includes(k));
  $("#app").innerHTML = `
  <section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Ana sayfa</a> / Arama</div><h1>“${esc(q)}”</h1><p>${byName.length} ad eşleşmesi, ${inText.length}${inText.length === 120 ? "+" : ""} metin eşleşmesi, ${qs.length} söz.</p></div></section>
  <div class="wrap">
    ${byName.length ? `<section class="sec"><h2>Adı eşleşenler</h2><div class="cards">${byName.map(cardHTML).join("")}</div></section>` : ""}
    ${qs.length ? `<section class="sec"><h2>Sözler</h2><div class="quotes">${qs.map(x => `<figure class="qcard"><blockquote>${esc(x.text.trim())}</blockquote><cite>${x._who ? `<a href="${href(x._who)}">${esc(x.character)}</a>` : esc(x.character)}</cite></figure>`).join("")}</div></section>` : ""}
    ${inText.length ? `<section class="sec"><h2>Metninde geçenler</h2><div class="cards">${inText.map(cardHTML).join("")}</div></section>` : ""}
    ${!byName.length && !inText.length && !qs.length ? `<p class="loading">Hiçbir şey bulunamadı.</p>` : ""}
  </div>`;
}

// ---------- yönlendirme ----------
function route() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const [a, ...rest] = h.split("/");
  const b = rest.join("/");
  // eski sayfanın adresleri (#agac, #harita, #listeler)
  const legacy = { agac: "soy-agaci", listeler: "hukumdarlar" };
  if (legacy[a] && !b) { location.replace("#/" + legacy[a]); return; }
  if (ARDAV[a] && window.ARDA) {
    showArda(a); window.ARDA.show(ARDAV[a].tab);
    if (a === "soy-agaci" && b) window.ARDA.select(b);
    return;
  }
  $("#arda").hidden = true; $("#app").hidden = false;
  if (!a) home();
  else if (a === "ara") searchPage(b);
  else if (TYPES[a] && b) detail(a, b);
  else if (TYPES[a]) list(a);
  else home();
  window.scrollTo(0, 0);
  const m = $("main h1"); document.title = (m && a ? m.textContent + " · " : "") + "Orta Dünya Ansiklopedisi";
}

load().then(d => {
  D = d; index(); nav(""); bindSearch();
  Object.entries(window.ARDA2ME || {}).forEach(([aid, cid]) => { ME2ARDA[cid] = aid; });
  addEventListener("hashchange", route); route();
}).catch(err => {
  $("#app").innerHTML = `<p class="loading">Veri yüklenemedi (${esc(err.message)}). Klasör sürümünü bir sunucuyla açın ya da tek dosyalık sürümü kullanın.</p>`;
});
})();
