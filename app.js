/* Orta Dünya Ansiklopedisi — mudroljub/TolkienApi verisiyle. Türkçe / English */
(() => {
"use strict";

// ---------- dil ----------
let LANG = "tr";
try { LANG = localStorage.getItem("me-lang") === "en" ? "en" : "tr"; } catch {}
// Arayüz metinleri Türkçe yazılır; İngilizce karşılıkları burada.
const EN = {
  "Karakterler": "Characters", "Karakter": "Character", "Irklar": "Races", "Irk": "Race", "Savaşlar": "Battles", "Savaş": "Battle",
  "Yerler": "Locations", "Yer": "Location", "Kültürler": "Cultures", "Kültür": "Culture", "Eserler": "Artefacts", "Eser": "Artefact",
  "Sözler": "Quotes", "Söz": "Quote",
  "Valar'dan hobbitlere, Orta Dünya'nın kişileri.": "The people of Middle-earth, from the Valar to the hobbits.",
  "Elfler, İnsanlar, Cüceler ve Arda'nın diğer halkları.": "Elves, Men, Dwarves and the other peoples of Arda.",
  "Utumno kuşatmasından Yüzük Savaşı'na çarpışmalar.": "Battles from the siege of Utumno to the War of the Ring.",
  "Krallıklar, şehirler, dağlar, ormanlar ve nehirler.": "Kingdoms, cities, mountains, forests and rivers.",
  "Hanedanlar, halklar, topluluklar ve gruplar.": "Houses, peoples, fellowships and groups.",
  "Kılıçlar, yüzükler, mücevherler ve efsanevi nesneler.": "Swords, rings, jewels and legendary objects.",
  "Yüzüklerin Efendisi'nden akılda kalan sözler.": "Memorable lines from The Lord of the Rings.",
  "Soy ağacı": "Family tree", "Harita": "Map", "Hükümdarlar": "Rulers", "Harita ve zaman çizgisi": "Map and timeline",
  "Hükümdar listeleri ve notlar": "Ruler lists and notes",
  "337 kişi, hanedanlara göre; evlilikler ve çocuklar.": "337 people by house; marriages and children.",
  "205 olay, üç harita, sürüklenebilir zaman çizgisi.": "205 events, three maps, a draggable timeline.",
  "Númenor'dan Rohan'a krallar ve kâhyalar.": "Kings and stewards from Númenor to Rohan.",
  "Bu bölüm şimdilik yalnızca Türkçe.": "This section is currently available in Turkish only.",
  "Diğer adlar": "Other names", "Unvanlar": "Titles", "Doğum": "Born", "Ölüm": "Died", "Cinsiyet": "Gender", "Eş": "Spouse",
  "Hüküm": "Rule", "Silah": "Weapon", "Boy": "Height", "Saç": "Hair", "Göz": "Eyes", "Tür": "Type", "Konum": "Position",
  "Bölgeler": "Regions", "Başlıca yerleşimler": "Major towns", "Başkent": "Capital", "Yönetim": "Governance", "Halklar": "Peoples",
  "Kuruluş": "Founded", "Ömür / süre": "Lifespan", "Olaylar": "Events", "Tanım": "Description", "Köken": "Origins",
  "Bilinen kişiler": "Notable people", "Diller": "Languages", "Ayırt edici": "Distinctions", "Ten": "Skin", "Tarih": "Date",
  "Çatışma": "Conflict", "Sonuç": "Outcome", "Sahibi / ilgili": "Owner / related", "Görünüm": "Appearance", "Kullanım": "Usage", "Kaynak": "Source",
  "Erkek": "Male", "Kadın": "Female",
  "Ön zamanlar ve Ağaçlar Yılları": "Before time and the Years of the Trees", "Birinci Çağ": "First Age", "İkinci Çağ": "Second Age",
  "Üçüncü Çağ": "Third Age", "Dördüncü Çağ": "Fourth Age", "Tarihsiz": "Undated",
  "Hanedanlar": "Houses", "Cüceler": "Dwarves", "Elfler": "Elves", "Karanlık güçler": "Dark powers", "Hobbitler": "Hobbits",
  "İnsanlar ve diğerleri": "Men and others", "Belirtilmemiş": "Unspecified", "Grup": "Group", "Çağ": "Age", "Sahibi": "Owner",
  "Tüm sonuçlar ve metin içinde ara →": "All results and full-text search →", "Sonuç yok.": "No results.", "Metinlerde ara": "Search the texts",
  "Ana sayfa": "Home", "Ara": "Search", "Orta Dünya": "Middle-earth", "Ansiklopedisi": "Encyclopedia",
  "Orta Dünya Ansiklopedisi": "Middle-earth Encyclopedia",
  "{c} karakter, {l} yer, {b} savaş ve fazlası. Her madde birbirine bağlı: bir adı tıklayın, hikâyenin içinde dolaşın.": "{c} characters, {l} locations, {b} battles and more. Every entry is linked: click a name and wander through the story.",
  "Bir ad, yer ya da eser yazın": "Type a name, place or artefact",
  "Soy ağacı, harita ve hükümdarlar": "Family tree, maps and rulers", "Ansiklopedi bölümleri": "Encyclopedia sections",
  "Öne çıkan karakterler": "Featured characters", "Rastgele bir madde": "A random entry", "Başka göster": "Show another",
  "Başka bir söz": "Another quote", "Yüzüklerin Efendisi": "The Lord of the Rings",
  "Bu bölümde ara": "Search this section", "Ad ya da kelime": "Name or word", "Metinlerin içinde de ara": "Also search inside texts",
  "Sırala": "Sort", "A'dan Z'ye": "A to Z", "Z'den A'ya": "Z to A", "En ayrıntılı maddeler": "Most detailed entries",
  "Doğum tarihine göre": "By date of birth", "Tarihe göre": "By date", "Filtreleri temizle": "Clear filters",
  "Görünüm seçimi": "View", "Zaman çizgisi": "Timeline", "Kartlar": "Cards", "{n} sonuç": "{n} results", "{n} madde.": "{n} entries.",
  "Tarih bilinmiyor": "Date unknown", "{n} tane daha göster": "Show {n} more", "Bu filtrelerle sonuç yok.": "No results with these filters.",
  "{n} söz, {w} konuşmacı. Bir ada dokunarak o kişinin sözlerini süzün.": "{n} quotes, {w} speakers. Tap a name to filter by speaker.",
  "Hepsi": "All", "Kopyala": "Copy", "Kopyalandı": "Copied", "Kopyalanamadı": "Couldn't copy",
  "Sözleri ({n})": "Quotes ({n})", "Eserleri": "Artefacts", "Bu ırktan karakterler ({n})": "Characters of this race ({n})",
  "Bu kültürden karakterler": "Characters of this culture", "Burada geçen savaşlar": "Battles fought here",
  "Burayla anılan karakterler": "Characters associated with this place", "Burada yaşayan kültürler": "Cultures living here",
  "Adının geçtiği maddeler ({n})": "Entries that mention this ({n})",
  "Madde bulunamadı.": "Entry not found.", "Geri": "Back", "Soy ağacında göster →": "Show in family tree →",
  "İçindekiler": "Contents", "Bu madde için metin yok.": "No text for this entry.",
  "{t} bilgileri": "{t} details",
  "Arama": "Search", "{a} ad eşleşmesi, {b} metin eşleşmesi, {c} söz.": "{a} name matches, {b} text matches, {c} quotes.",
  "Adı eşleşenler": "Name matches", "Metninde geçenler": "Mentioned in text", "Hiçbir şey bulunamadı.": "Nothing found.",
  "Veri yüklenemedi ({e}). Klasör sürümünü bir sunucuyla açın ya da tek dosyalık sürümü kullanın.": "Could not load data ({e}). Serve the folder version over HTTP or use the single-file build.",
  "Ara: Galadriel, Moria, Sting…": "Search: Galadriel, Moria, Sting…", "Her yerde ara": "Search everywhere",
  "Bu maddenin Türkçe çevirisi henüz yok; İngilizce aslı gösteriliyor.": "",
  "Kaynak: The One Wiki to Rule Them All, sayfa {p}.": "Source: The One Wiki to Rule Them All, page {p}.",
  "Türkçe çeviri.": "", "Çeviri yok": "",
  "Arşiv açılıyor…": "Opening the archive…", "Dil": "Language",
  "Valar, Maiar, Elf, İnsan ve Cüce hanedanları: evlilikler, çocuklar, doğum ve ölüm tarihleri. Bir kişiye dokunun; ataları ve torunları vurgulanır.": "Houses of the Valar, Maiar, Elves, Men and Dwarves: marriages, children, births and deaths. Tap a person to highlight their ancestors and descendants.",
  "Ön Zamanlar'dan Dördüncü Çağ'a 205 olay. Zaman çizgisini sürükleyin; Arda, Beleriand ve Orta Dünya haritaları onunla birlikte değişir.": "205 events from before time to the Fourth Age. Drag the timeline; the maps of Arda, Beleriand and Middle-earth follow it.",
  "Númenor, Arnor, Gondor, Kâhyalar, Rohan ve Durin soyu; kaynaklar arasındaki çelişkiler.": "Númenor, Arnor, Gondor, the Stewards, Rohan and Durin's line; conflicts between the sources.",
  "Mutfak": "Kitchen", "Orta Dünya mutfağı": "Middle-earth kitchen", "Tarif": "Recipe",
  "Lembastan Sam'in yahnisine, kitaplarda geçen yemeklerin tarifleri.": "Recipes for the dishes in the books, from lembas to Sam's stew.",
  "Kitaplarda geçen yemekler, bugünün mutfağında yapılabilecek tariflerle. Bir tarife dokunun; malzemeleri işaretleyerek ilerleyin.": "Dishes from the books, as recipes you can make in a modern kitchen. Open a recipe and tick off the ingredients as you go.",
  "{n} tarif": "{n} recipes", "Malzemeler": "Ingredients", "Yapılışı": "Method", "İpuçları": "Tips", "Kitapta": "In the books",
  "Süre": "Time", "Miktar": "Makes", "Tarifin kaynağı": "Recipe source", "İlgili maddeler": "Related entries",
  "Malzemeyi işaretlemek için dokunun.": "Tap an ingredient to tick it off.", "Videoda bu adım": "This step in the video",
  "Bu tarif {c} kanalındaki “{t}” videosundan alınmıştır.": "This recipe is taken from the video “{t}” on the {c} channel.",
  "Videoyu YouTube'da izleyin": "Watch the video on YouTube",
  "Bu tarif kitaptaki sahneden yola çıkılarak bu site için hazırlanmış bir uyarlamadır; Tolkien kitaplarında yemeklerin tarifini vermez.": "This recipe is an adaptation written for this site from the scene in the book; Tolkien does not give recipes in his books.",
  "Tarif bulunamadı.": "Recipe not found.", "Et seçenekleri": "Meat options", "Tüm tarifler": "All recipes"
};
const T = (s, v) => {
  let r = LANG === "en" && EN[s] !== undefined ? EN[s] : s;
  if (v) r = r.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);
  return r;
};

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
  "Half-orcs": "Yarı-orklar", Vampires: "Vampirler", Huorns: "Huornlar", Trolls: "Troller", Unknown: "Bilinmiyor", "Great Dogs": "Büyük Köpekler",
  Wizards: "Büyücüler" };
const TOPHEAD = /^(Biography|History|Etymology|Characteristics|Appearance|Personality|Description|Names?|Other names|Geography|Culture|Powers and abilities|Relationships|Background|Inhabitants|Origins?|Translations.*|Portrayal.*|Other versions.*|Earlier versions.*|In adaptations|Legacy|Aftermath|The Battle|Prelude|Battle|Notes?|Trivia|Genealogy|Family|Language|Gallery|See also|Inspiration|Location|Overview|Behind the scenes|Biyografi|Tarihçe|Etimoloji|Özellikler|Görünüş|Kişilik|Tanım|Adlar|Diğer adlar|Coğrafya|Kültür|Güçler ve yetenekler|İlişkiler|Arka plan|Köken|Çeviriler|Diğer (anlatı|versiyon).*|Erken versiyonlar.*|Uyarlamalar.*|Miras|Sonrası|Savaş|Notlar?|Ayrıca bakınız|Esin kaynağı|Genel bakış|Açıklama|Tarih|Yazıtlar?)$/i;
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
  quote: '<path d="M10 30c0-9 4-15 11-17M27 30c0-9 4-15 11-17"/><circle cx="14" cy="32" r="5"/><circle cx="31" cy="32" r="5"/>',
  bowl: '<path d="M6 24h36c0 9-7 16-18 16S6 33 6 24z"/><path d="M17 40h14M18 18c-2-3 2-5 0-8M24 18c-2-3 2-5 0-8M30 18c-2-3 2-5 0-8"/>',
  bread: '<rect x="8" y="12" width="32" height="26" rx="4"/><path d="M16 19l16 12M32 19L16 31"/>',
  cake: '<path d="M8 40h32V24H8z"/><path d="M8 30c4 3 8-3 12 0s8 3 12 0 6-2 8 0"/><path d="M24 24v-7M24 13c-2-2 0-5 0-5s2 3 0 5z"/>',
  mushroom: '<path d="M6 24C6 14 14 8 24 8s18 6 18 16z"/><path d="M18 24v12a6 6 0 0 0 12 0V24"/><circle cx="16" cy="16" r="2"/><circle cx="29" cy="14" r="2"/>',
  pie: '<ellipse cx="24" cy="26" rx="18" ry="9"/><path d="M6 26v4c0 5 8 9 18 9s18-4 18-9v-4"/><path d="M14 24l20 0M17 20l14 8M31 20l-14 8"/>'
};
const icon = k => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

// ---------- yardımcılar ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("tr").replace(/ı/g, "i")
  .replace(/^(king|queen|lord|lady|the)\s+/, "").replace(/\s+/g, " ").trim();
const fmtN = n => n.toLocaleString(LANG === "en" ? "en-US" : "tr-TR");

let D = {};                 // tür -> kayıt dizisi
let TR = { fields: {}, map: {}, quotes: [], text: {}, names: {} };  // Türkçe çeviriler
const BY = {};              // tür -> id -> kayıt
const NAMEIX = new Map();   // normalize ad -> [kayıt]
let LINKRE = null, LINKMAP = null;

// Türkçe modda alan değeri, metin ve söz
const fv = (it, f) => {
  const v = it[f];
  if (!v || LANG !== "tr") return v;
  if (f === "gender") return T(v === "Male" ? "Erkek" : v === "Female" ? "Kadın" : v);
  return (TR.fields[it._t] || []).includes(f) ? (TR.map[v] ?? v) : v;
};
const trText = it => (TR.text[it._t] || {})[it._id];
const txt = it => (LANG === "tr" && trText(it)) || it.text || "";
const qtext = q => ((LANG === "tr" && TR.quotes[+q._id - 1]) || q.text).trim();
const raceName = r => LANG === "tr" ? (RACETR[r] || r) : r;
// Türkçe görünen ad (savaş, kültür, eser ve ırk adları); bağlantılar ve adresler özgün adı kullanır
const dname = it => LANG !== "tr" ? it.name : (TR.names[it._t + ":" + it._id] || (it._t === "races" ? RACETR[it.name] : null) || it.name);

const href = it => `#/${it._t}/${it._id}`;
const raceCol = r => RACECOL[r] || "#9aa8a3";
const initials = n => {
  const w = String(n).replace(/^(The|King|Lord|Lady)\s+/, "").split(/[\s-]+/).filter(x => x && !/^[IVX]+$/.test(x));
  return ((w[0]?.[0] || "") + (w.length > 1 && /^[A-ZÀ-Þ]/.test(w[w.length - 1][0]) ? w[w.length - 1][0] : "")).toUpperCase();
};
const dotCol = it => it._t === "characters" ? raceCol(it.race) : ({ races: "#e0b85e", battles: "#e2604c", locations: "#76a35a", cultures: "#7fb2ff", artefacts: "#d9c9a3" }[it._t] || "#9aa8a3");
const dot = it => `<span class="dot" style="background:${dotCol(it)}">${esc(initials(dname(it)))}</span>`;
const chipFor = it => `<a class="chip" href="${href(it)}"><i style="background:${dotCol(it)}"></i>${esc(dname(it))}</a>`;

function lookup(name, types) {
  const list = NAMEIX.get(norm(name));
  if (!list) return null;
  return (types ? list.find(x => types.includes(x._t)) : list[0]) || null;
}

// Tarihleri tek bir sıralanabilir sayıya çevir (VY/YT < BÇ < İÇ < ÜÇ < DÇ). Ham (İngilizce) değer üzerinde çalışır.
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
    .replace(/(?<![\p{L}\p{N}])(\p{Lu}[\p{Lu}'’-]{2,}(?:\s+\p{Lu}[\p{Lu}'’-]+)*)(?![\p{L}\p{N}])/gu, (m) => {
      if (/^[IVXLCDM]+$/.test(m) || /^(FA|SA|TA|FO|YT|VY|BBC|IPA|LOTR|TV|DVD|USA|UK|II|III|AY|BÇ|İÇ|ÜÇ|DÇ)$/.test(m)) return m;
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
    const isHead = lines.length === 1 && one.length < 64 && !/[.,;:!?”"]$/.test(one) && /^[\p{Lu}\[]/u.test(one) && !first && !/^\[/.test(one);
    if (isHead) {
      const h = one.replace(/^=+|=+$/g, "").trim();
      const lvl = TOPHEAD.test(h) || !lastWasHead ? 2 : 3;
      const id = "s-" + toc.length + "-" + out.length;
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
const TRTEXT = ["characters", "races", "battles", "locations", "cultures", "artefacts"];
async function load() {
  if (window.ME_DATA) return window.ME_DATA;
  const get = async (p, fb) => { try { const r = await fetch(p); if (!r.ok) return fb; return await r.json(); } catch { return fb; } };
  const out = {};
  await Promise.all(ORDER.map(async k => { const r = await fetch(`data/${k}.json`); out[k] = await r.json(); }));
  const f = await get("data/tr/fields.json", { fields: {}, map: {} });
  out.tr = { fields: f.fields, map: f.map, quotes: await get("data/tr/quotes.json", []), text: {}, names: await get("data/tr/names.json", {}) };
  await Promise.all(TRTEXT.map(async k => { out.tr.text[k] = await get(`data/tr/text/${k}.json`, {}); }));
  out.recipes = await get("data/recipes.json", []);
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
  (D.recipes || []).forEach(r => { r._t = "mutfak"; });
  // Sözleri karakterlere bağla
  D.quotes.forEach(q => { q._who = lookup(q.character, ["characters"]); });
  // Metin içi otomatik bağlantılar
  LINKMAP = new Map();
  ["artefacts", "battles", "cultures", "races", "locations", "characters"].forEach(t => D[t].forEach(it => {
    const n = it.name;
    if (n.length >= 4 && !STOP.has(n) && /^\p{Lu}/u.test(n)) LINKMAP.set(n, it);
    const tn = (TR.names || {})[t + ":" + it._id] || (t === "races" ? RACETR[n] : null);
    if (tn && tn !== n && tn.length >= 5 && !LINKMAP.has(tn)) LINKMAP.set(tn.replace(/\s*\(.*\)$/, ""), it);
  }));
  const names = [...LINKMAP.keys()].sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  LINKRE = new RegExp(`(^|[^\\p{L}\\p{N}])(${names.join("|")})(?![\\p{L}\\p{N}])`, "gu");
}

// ---------- üst menü ve dil ----------
function nav(active) {
  $("#nav").innerHTML = ORDER.map(t => `<a href="#/${t}" class="${t === active ? "on" : ""}">${T(TYPES[t].tr)}</a>`).join("")
    + '<span class="sep" aria-hidden="true"></span>'
    + Object.entries(ARDAV).map(([k, v]) => `<a href="#/${k}" class="${k === active ? "on" : ""}">${T(v.tr)}</a>`).join("")
    + `<a href="#/mutfak" class="${active === "mutfak" ? "on" : ""}">${T("Mutfak")}</a>`;
}
function chrome() {
  document.documentElement.lang = LANG;
  $("#gq").placeholder = T("Ara: Galadriel, Moria, Sting…");
  document.querySelector(".gsearch .sr").textContent = T("Her yerde ara");
  document.querySelector(".brand span").textContent = T("Orta Dünya");
  document.querySelectorAll("#lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === LANG));
  const ft = $("#foot");
  if (ft) ft.innerHTML = LANG === "en"
    ? `Data: <a href="https://github.com/mudroljub/TolkienApi">mudroljub/TolkienApi</a>. Entry texts come from The One Wiki to Rule Them All (Fandom) and are licensed CC BY-SA. Quotes are from J.R.R. Tolkien's <i>The Lord of the Rings</i>.`
    : `Veri: <a href="https://github.com/mudroljub/TolkienApi">mudroljub/TolkienApi</a>. Madde metinleri The One Wiki to Rule Them All (Fandom) kaynaklıdır ve CC BY-SA lisanslıdır; Türkçe çeviriler bu sitenindir. Sözler J.R.R. Tolkien'in <i>Yüzüklerin Efendisi</i> eserindendir.`;
}
function setLang(l) {
  if (l === LANG) return;
  LANG = l;
  try { localStorage.setItem("me-lang", l); } catch {}
  chrome(); route(true);
}
function showArda(k) {
  const v = ARDAV[k]; if (!v) return;
  nav(k);
  const wasHidden = $("#arda").hidden;
  $("#app").hidden = true; $("#arda").hidden = false;
  $("#ardacrumb").textContent = T(v.h); $("#ardah1").textContent = T(v.h);
  $("#ardap").textContent = T(v.p) + (LANG === "en" ? " " + T("Bu bölüm şimdilik yalnızca Türkçe.") : "");
  document.querySelector("#arda .crumbs a").textContent = T("Ana sayfa");
  document.title = T(v.h) + " · " + T("Orta Dünya Ansiklopedisi");
  if (wasHidden) window.scrollTo(0, 0);
}
window.ME_SHOW_ARDA = showArda;

// ---------- global arama ----------
function searchAll(q, limit = 12) {
  const k = norm(q);
  if (k.length < 2) return [];
  const res = [];
  ORDER.filter(t => t !== "quotes").forEach(t => D[t].forEach(it => {
    const n = norm(it.name), o = norm(it.other_names || "") + " " + norm(dname(it)) + " " + norm((TR.names || {})[it._t + ":" + it._id] || "");
    let s = 0;
    if (n === k) s = 100; else if (n.startsWith(k)) s = 80; else if (n.includes(" " + k)) s = 60; else if (n.includes(k)) s = 45; else if (o.includes(k)) s = 30;
    if (s) res.push({ it, s: s + (t === "characters" ? 3 : 0) + Math.min(5, (it.text || "").length / 4000) });
  }));
  (D.recipes || []).forEach(r => {
    const n = norm(rv(r.name)), o = norm(r.name.tr + " " + r.name.en + " " + rv(r.sub));
    let s = 0;
    if (n === k) s = 100; else if (n.startsWith(k)) s = 80; else if (n.includes(k) || o.includes(k)) s = 40;
    if (s) res.push({ it: r, s });
  });
  return res.sort((a, b) => b.s - a.s).slice(0, limit).map(r => r.it);
}
let gsel = -1;
function gResults() {
  const q = $("#gq").value, box = $("#gres");
  if (norm(q).length < 2) { box.hidden = true; return; }
  const r = searchAll(q);
  gsel = -1;
  box.innerHTML = r.length ? r.map(it => it._t === "mutfak"
    ? `<a href="#/mutfak/${it.id}"><span class="dot" style="background:#d9a05b">${icon(it.icon)}</span><span>${esc(rv(it.name))}</span><small>${T("Tarif")}</small></a>`
    : `<a href="${href(it)}">${dot(it)}<span>${esc(dname(it))}</span><small>${T(TYPES[it._t].one)}${it.race ? " · " + esc(raceName(it.race)) : ""}</small></a>`).join("")
    + `<a href="#/ara/${encodeURIComponent(q)}"><span>${T("Tüm sonuçlar ve metin içinde ara →")}</span></a>`
    : `<div class="empty">${T("Sonuç yok.")} <a href="#/ara/${encodeURIComponent(q)}">${T("Metinlerde ara")}</a></div>`;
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
  $("#lang").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setLang(b.dataset.l); });
}
function closeG() { $("#gres").hidden = true; $("#gq").blur(); }

// ---------- sayfalar ----------
function home() {
  nav("");
  const counts = ORDER.map(t => [t, D[t].length]);
  const feat = ["Gandalf", "Galadriel", "Aragorn", "Frodo Baggins", "Lúthien", "Fëanor", "Túrin", "Sauron", "Elrond", "Thorin", "Melkor", "Éowyn", "Eowyn", "Legolas", "Gimli", "Beren"]
    .map(n => D.characters.find(c => c.name === n)).filter(Boolean).slice(0, 12);
  $("#app").innerHTML = `
  <section class="hero"><div class="wrap">
    <div>
      <h1>${T("Orta Dünya")}<br><em>${T("Ansiklopedisi")}</em></h1>
      <p class="lead">${T("{c} karakter, {l} yer, {b} savaş ve fazlası. Her madde birbirine bağlı: bir adı tıklayın, hikâyenin içinde dolaşın.", { c: fmtN(D.characters.length), l: fmtN(D.locations.length), b: fmtN(D.battles.length) })}</p>
      <form class="bigsearch" id="bigs"><input id="bq" type="search" placeholder="${T("Bir ad, yer ya da eser yazın")}" aria-label="${T("Ara")}"><button>${T("Ara")}</button></form>
      <div class="stats">${counts.map(([t, n]) => `<a href="#/${t}"><b>${fmtN(n)}</b><span>${T(TYPES[t].tr)}</span></a>`).join("")}</div>
    </div>
    <svg class="ring" viewBox="0 0 400 400" aria-hidden="true">
      <defs><radialGradient id="rg" cx="50%" cy="40%"><stop offset="0" stop-color="#ffe7a6"/><stop offset=".55" stop-color="#e0b85e"/><stop offset="1" stop-color="#7c5714"/></radialGradient>
      <filter id="fire" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" result="b"/><feFlood flood-color="#ff3b00" flood-opacity=".9"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <circle cx="200" cy="200" r="120" fill="none" stroke="url(#rg)" stroke-width="40"/>
      <circle cx="200" cy="200" r="140" fill="none" stroke="#e0b85e" stroke-width=".8" opacity=".5"/>
      <circle cx="200" cy="200" r="100" fill="none" stroke="#7c5714" stroke-width="1.5" opacity=".7"/>
      <g class="spin"><path class="tw" d="${window.RING_TENGWAR || ""}"/></g>
    </svg>
  </div></section>
  <div class="wrap">
    <section class="sec"><div class="qday" id="qday"></div></section>
    <section class="sec"><h2>${T("Soy ağacı, harita ve hükümdarlar")}</h2><div class="cats">${Object.entries(ARDAV).map(([k, v]) => `<a class="cat tool" href="#/${k}">${icon(v.icon)}<div><h3>${T(v.h)}</h3><p>${T(v.d)}</p></div></a>`).join("")}</div></section>
    ${(D.recipes || []).length ? `<section class="sec"><h2><a class="h2link" href="#/mutfak">${T("Orta Dünya mutfağı")}</a></h2><div class="rgrid">${D.recipes.slice(0, 4).map(rcard).join("")}</div></section>` : ""}
    <section class="sec"><h2>${T("Ansiklopedi bölümleri")}</h2><div class="cats">${ORDER.map(t => `<a class="cat" href="#/${t}">${icon(TYPES[t].icon)}<div><h3>${T(TYPES[t].tr)}</h3><p><span class="n">${fmtN(D[t].length)}</span> · ${T(TYPES[t].desc)}</p></div></a>`).join("")}</div></section>
    <section class="sec"><h2>${T("Öne çıkan karakterler")}</h2><div class="feat">${feat.map(cardHTML).join("")}</div></section>
    <section class="sec"><h2>${T("Rastgele bir madde")}</h2><div class="feat" id="rnd"></div><button class="more" id="rndb">${T("Başka göster")}</button></section>
  </div>`;
  const showQ = () => {
    const q = D.quotes[Math.floor(Math.random() * D.quotes.length)];
    $("#qday").innerHTML = `<div><blockquote>${esc(qtext(q))}</blockquote><cite>— ${q._who ? `<a href="${href(q._who)}">${esc(q.character)}</a>` : esc(q.character)}, <i>${T("Yüzüklerin Efendisi")}</i></cite></div><button id="qn">${T("Başka bir söz")}</button>`;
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
    case "characters": return [raceName(it.race), it.culture].filter(Boolean).join(" · ");
    case "battles": return [fv(it, "date"), it.location].filter(Boolean).join(" · ");
    case "locations": return [fv(it, "type"), fv(it, "position")].filter(Boolean).join(" · ").slice(0, 90);
    case "artefacts": return [it.character, it.location].filter(Boolean).join(" · ");
    case "races": case "cultures": return (it.other_names || fv(it, "origins") || "").slice(0, 90);
  }
  return "";
}
function life(it) {
  const b = (fv(it, "birth") || "").split(/[(;]/)[0].trim(), d = (fv(it, "death") || "").split(/[(;]/)[0].trim();
  if (!b && !d) return "";
  return `${b || "?"} – ${d || "?"}`.slice(0, 60);
}
function cardHTML(it) {
  if (it._t === "mutfak") return rcard(it);
  const l = it._t === "characters" ? life(it) : "";
  return `<a class="card" href="${href(it)}">${dot(it)}<div><h3>${esc(dname(it))}</h3><p>${esc(sub(it))}${l ? `<br>${esc(l)}` : ""}</p>${it._t !== "characters" ? `<p class="sn">${esc(snippet(txt(it), 140))}</p>` : ""}</div></a>`;
}

// liste durumları (her tür için hatırlanır)
const LS = {};
function listState(t) {
  if (!LS[t]) LS[t] = { q: "", facet: new Set(), facet2: new Set(), sort: "az", shown: 60, view: t === "battles" ? "time" : "grid", full: false };
  return LS[t];
}
function facetsFor(t) {
  if (t === "characters") return [
    { key: "race", label: "Irk", get: it => it.race, tr: v => raceName(v), col: v => raceCol(v) },
    { key: "gender", label: "Cinsiyet", get: it => it.gender, tr: v => T(v === "Male" ? "Erkek" : v === "Female" ? "Kadın" : v) }];
  if (t === "locations") return [{ key: "type", label: "Tür", get: it => it.type || "", tr: v => v ? (LANG === "tr" ? (TR.map[v] ?? v) : v) : T("Belirtilmemiş") }];
  if (t === "cultures") return [{ key: "kind", label: "Grup", get: it => cultureKind(it), tr: v => T(v) }];
  if (t === "battles") return [{ key: "era", label: "Çağ", get: it => { const k = eraKey(it.date); return k == null ? "Tarihsiz" : eraName(k); }, tr: v => T(v) }];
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
  <section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">${T("Ana sayfa")}</a> / ${T(TYPES[t].tr)}</div><h1>${T(TYPES[t].tr)}</h1><p>${T(TYPES[t].desc)} ${T("{n} madde.", { n: fmtN(D[t].length) })}</p></div></section>
  <div class="wrap listgrid">
    <aside class="filters">
      <div><h3>${T("Bu bölümde ara")}</h3><input type="search" id="lq" value="${esc(S.q)}" placeholder="${T("Ad ya da kelime")}"></div>
      <label style="display:flex;gap:8px;align-items:center;font-size:14.5px;color:var(--mut)"><input type="checkbox" id="lfull" ${S.full ? "checked" : ""}> ${T("Metinlerin içinde de ara")}</label>
      <div><h3>${T("Sırala")}</h3><select id="lsort">
        <option value="az">${T("A'dan Z'ye")}</option><option value="za">${T("Z'den A'ya")}</option><option value="rich">${T("En ayrıntılı maddeler")}</option>
        ${t === "characters" || t === "battles" ? `<option value="date">${T(t === "characters" ? "Doğum tarihine göre" : "Tarihe göre")}</option>` : ""}
      </select></div>
      ${F.map((f, fi) => {
        const cnt = {};
        D[t].forEach(it => { const v = f.get(it); if (v || t === "locations") cnt[v] = (cnt[v] || 0) + 1; });
        const vals = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
        const top = t === "artefacts" ? vals.slice(0, 18) : t === "locations" ? vals.slice(0, 24) : vals;
        return `<div><h3>${T(f.label)}</h3><div class="fchips" data-f="${fi}">${top.map(([v, n]) => `<button aria-pressed="${(fi ? S.facet2 : S.facet).has(v)}" data-v="${esc(v)}">${f.col ? `<i style="background:${f.col(v)}"></i>` : ""}${esc(f.tr(v))} <span>${n}</span></button>`).join("")}</div></div>`;
      }).join("")}
      <button class="more" id="lreset" style="margin:0">${T("Filtreleri temizle")}</button>
    </aside>
    <div><div class="count"><span id="lcount"></span>${t === "battles" ? `<div class="toggle" role="group" aria-label="${T("Görünüm seçimi")}"><button data-v="time" aria-pressed="${S.view === "time"}">${T("Zaman çizgisi")}</button><button data-v="grid" aria-pressed="${S.view === "grid"}">${T("Kartlar")}</button></div>` : ""}</div><div id="lout"></div></div>
  </div>`;
  $("#lsort").value = S.sort;
  const draw = () => {
    const k = norm(S.q);
    let items = D[t].filter(it => {
      if (k && !(norm(it.name).includes(k) || norm(dname(it)).includes(k) || norm(it.other_names || "").includes(k) || (S.full && (norm(it.text).includes(k) || norm(trText(it)).includes(k))))) return false;
      if (F[0] && S.facet.size && !S.facet.has(F[0].get(it))) return false;
      if (F[1] && S.facet2.size && !S.facet2.has(F[1].get(it))) return false;
      return true;
    });
    const cmp = (a, b) => dname(a).localeCompare(dname(b), LANG, { sensitivity: "base" });
    if (S.sort === "az") items.sort(cmp);
    else if (S.sort === "za") items.sort((a, b) => cmp(b, a));
    else if (S.sort === "rich") items.sort((a, b) => b.text.length - a.text.length);
    else if (S.sort === "date") items.sort((a, b) => (eraKey(t === "characters" ? a.birth : a.date) ?? 1e9) - (eraKey(t === "characters" ? b.birth : b.date) ?? 1e9) || cmp(a, b));
    $("#lcount").textContent = T("{n} sonuç", { n: fmtN(items.length) });
    if (t === "battles" && S.view === "time") {
      const groups = {};
      items.slice().sort((a, b) => (eraKey(a.date) ?? 1e9) - (eraKey(b.date) ?? 1e9)).forEach(it => {
        const kk = eraKey(it.date); const g = kk == null ? "Tarihsiz" : eraName(kk); (groups[g] = groups[g] || []).push(it);
      });
      $("#lout").innerHTML = `<div class="tline">${Object.entries(groups).map(([g, arr]) => `<h3>${esc(T(g))}</h3>` + arr.map(it => `<div class="tev"><a class="card" href="${href(it)}"><span class="d">${esc(fv(it, "date") || T("Tarih bilinmiyor"))}</span><h3>${esc(dname(it))}</h3><p>${esc(it.location || "")}${it.outcome ? " · " + esc(fv(it, "outcome").slice(0, 120)) : ""}</p></a></div>`).join("")).join("")}</div>`;
      return;
    }
    $("#lout").innerHTML = items.length ? `<div class="cards">${items.slice(0, S.shown).map(cardHTML).join("")}</div>${items.length > S.shown ? `<button class="more" id="lmore">${T("{n} tane daha göster", { n: fmtN(Math.min(60, items.length - S.shown)) })}</button>` : ""}`
      : `<p style="color:var(--mut)">${T("Bu filtrelerle sonuç yok.")}</p>`;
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
  <section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">${T("Ana sayfa")}</a> / ${T("Sözler")}</div><h1>${T("Sözler")}</h1><p>${T("{n} söz, {w} konuşmacı. Bir ada dokunarak o kişinin sözlerini süzün.", { n: D.quotes.length, w: who.length })}</p></div></section>
  <div class="wrap" style="padding-top:20px">
    <div class="fchips" id="qf" style="margin-bottom:18px"><button data-v="" aria-pressed="${!S.who}">${T("Hepsi")}</button>${who.map(w => `<button data-v="${esc(w)}" aria-pressed="${S.who === w}">${esc(w)} <span>${D.quotes.filter(q => q.character === w).length}</span></button>`).join("")}</div>
    <div class="quotes" id="qout"></div>
  </div>`;
  const draw = () => {
    $("#qout").innerHTML = D.quotes.filter(q => !S.who || q.character === S.who).map(q => `<figure class="qcard"><blockquote>${esc(qtext(q))}</blockquote><cite>${q._who ? `<a href="${href(q._who)}">${esc(q.character)}</a>` : esc(q.character)}<button data-copy="${q._id}">${T("Kopyala")}</button></cite></figure>`).join("");
  };
  $("#qf").onclick = e => { const b = e.target.closest("button"); if (!b) return; S.who = b.dataset.v; $("#qf").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); };
  $("#qout").onclick = async e => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    const q = BY.quotes[b.dataset.copy];
    try { await navigator.clipboard.writeText(`“${qtext(q)}” — ${q.character}`); b.textContent = T("Kopyalandı"); } catch { b.textContent = T("Kopyalanamadı"); }
    setTimeout(() => (b.textContent = T("Kopyala")), 1600);
  };
  draw();
}

// alan değerini bağlantılı hale getir
function fieldHTML(it, key) {
  const val = it[key];
  if (key === "race") { const r = lookup(val, ["races"]); return r ? chipFor(r) : esc(raceName(val)); }
  const types = LINKFIELD[key];
  if (!types) return esc(fv(it, key));
  const whole = lookup(val, types);
  if (whole) return chipFor(whole);
  const parts = String(val).split(/,\s*/);
  const tv = p => esc(LANG === "tr" ? (TR.map[p.trim()] ?? p) : p);
  if (parts.length === 1) return tv(val);
  return parts.map(p => { const x = lookup(p, types); return x ? chipFor(x) : tv(p); }).join(key === "characters" || key === "locations" || key === "cultures" ? " " : ", ");
}
function related(it) {
  const out = [];
  const name = it.name, k = norm(name);
  const box = (title, inner) => inner ? `<section class="box"><h2>${title}</h2>${inner}</section>` : "";
  const chips = arr => arr.length ? `<div class="list">${arr.map(chipFor).join("")}</div>` : "";
  if (it._t === "characters") {
    const qs = D.quotes.filter(q => q._who === it);
    if (qs.length) out.push(box(T("Sözleri ({n})", { n: qs.length }), `<div class="qs">${qs.map(q => `<blockquote>${esc(qtext(q))}</blockquote>`).join("")}</div>`));
    const first = norm(name.split(" ")[0]);
    out.push(box(T("Eserleri"), chips(D.artefacts.filter(a => { const c = norm(a.character); return c === k || c === first; }))));
  }
  if (it._t === "races") { const cs = D.characters.filter(c => c.race === name); out.push(box(T("Bu ırktan karakterler ({n})", { n: cs.length }), chips(cs.sort((a, b) => b.text.length - a.text.length).slice(0, 40)))); }
  if (it._t === "cultures") out.push(box(T("Bu kültürden karakterler"), chips(D.characters.filter(c => norm(c.culture) === k))));
  if (it._t === "locations") {
    out.push(box(T("Burada geçen savaşlar"), chips(D.battles.filter(b => norm(b.location) === k))));
    out.push(box(T("Burayla anılan karakterler"), chips(D.characters.filter(c => norm(c.location || "").split(/,\s*/).includes(k)))));
    out.push(box(T("Burada yaşayan kültürler"), chips(D.cultures.filter(c => norm(c.locations || "").split(/,\s*/).includes(k)))));
  }
  // geri bağlantılar: adı metninde geçen diğer maddeler
  if (name.length >= 4 && !STOP.has(name)) {
    const re = new RegExp(`(^|[^\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}])`, "u");
    const back = ["characters", "locations", "battles", "cultures", "artefacts", "races"].flatMap(t => D[t]).filter(x => x !== it && re.test(x.text));
    if (back.length) out.push(box(T("Adının geçtiği maddeler ({n})", { n: back.length }), chips(back.sort((a, b) => b.text.length - a.text.length).slice(0, 30))));
  }
  return out.join("");
}
function detail(t, id) {
  nav(t);
  const it = BY[t]?.[id];
  if (!it) { $("#app").innerHTML = `<div class="wrap"><p class="loading">${T("Madde bulunamadı.")} <a href="#/${t}">${TYPES[t] ? T(TYPES[t].tr) : T("Geri")}</a></p></div>`; return; }
  const translated = LANG === "tr" && !!trText(it);
  const { html, toc } = renderText(txt(it), it);
  const fields = (FIELDS[t] || []).filter(f => it[f] && f !== "other_names");
  const arr = D[t].slice().sort((a, b) => dname(a).localeCompare(dname(b), LANG, { sensitivity: "base" }));
  const i = arr.indexOf(it), prev = arr[i - 1], next = arr[i + 1];
  const tags = [];
  if (t === "characters") { const r = lookup(it.race, ["races"]); tags.push(r ? chipFor(r) : `<span class="chip">${esc(raceName(it.race))}</span>`); if (it.culture) { const c = lookup(it.culture, ["cultures"]); tags.push(c ? chipFor(c) : `<span class="chip">${esc(it.culture)}</span>`); } }
  if (t === "characters" && ME2ARDA[it._id]) tags.push(`<a class="chip tree" href="#/soy-agaci/${ME2ARDA[it._id]}">${T("Soy ağacında göster →")}</a>`);
  if (t === "battles" && it.date) tags.push(`<span class="chip"><b>${T("Tarih")}</b> ${esc(fv(it, "date"))}</span>`);
  if (t === "locations" && it.type) tags.push(`<span class="chip">${esc(fv(it, "type"))}</span>`);
  const note = LANG === "tr" && !translated ? `<p class="trnote">${T("Bu maddenin Türkçe çevirisi henüz yok; İngilizce aslı gösteriliyor.")}</p>` : "";
  $("#app").innerHTML = `
  <section class="dhead"><div class="wrap">
    <div class="crumbs"><a href="#/">${T("Ana sayfa")}</a> / <a href="#/${t}">${T(TYPES[t].tr)}</a></div>
    <h1>${esc(dname(it))}</h1>
    ${dname(it) !== it.name ? `<p class="aka">${esc(it.name)}</p>` : ""}
    ${it.other_names ? `<p class="aka">${esc(it.other_names)}</p>` : ""}
    ${tags.length ? `<div class="tags">${tags.join("")}</div>` : ""}
  </div></section>
  <div class="wrap dgrid">
    <article>
      ${note}
      ${toc.length >= 3 ? `<nav class="toc" aria-label="${T("İçindekiler")}"><b>${T("İçindekiler")}</b>${toc.map(x => `<a href="#s" data-s="${x.id}">${esc(x.h)}</a>`).join("")}</nav>` : ""}
      <div class="art"${!translated && LANG === "tr" ? ' lang="en"' : ""}>${html || `<p>${T("Bu madde için metin yok.")}</p>`}</div>
      <p style="color:var(--mut);font-size:14px;margin-top:24px">${T("Kaynak: The One Wiki to Rule Them All, sayfa {p}.", { p: esc(it.lotr_page_id) })} ${translated ? T("Türkçe çeviri.") : ""}</p>
      <div class="pn">${prev ? `<a href="${href(prev)}">← ${esc(dname(prev))}</a>` : "<span></span>"}${next ? `<a href="${href(next)}">${esc(dname(next))} →</a>` : ""}</div>
    </article>
    <aside class="side">
      ${fields.length ? `<section class="box"><h2>${T("{t} bilgileri", { t: T(TYPES[t].one) })}</h2><dl>${fields.map(f => `<dt>${T(LABELS[f] || f)}</dt><dd>${fieldHTML(it, f)}</dd>`).join("")}</dl></section>` : ""}
      ${related(it)}
    </aside>
  </div>`;
  document.querySelectorAll(".toc a").forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.s)?.scrollIntoView({ behavior: "smooth" }); });
}

// ---------- Orta Dünya mutfağı ----------
const rv = o => (o && typeof o === "object" ? (o[LANG] ?? o.tr) : o) || "";
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
function rcard(r) {
  return `<a class="rcard" href="#/mutfak/${r.id}"><span class="ri">${icon(r.icon)}</span><div><h3>${esc(rv(r.name))}</h3><p>${esc(rv(r.sub))}</p><p class="rmeta">${esc(rv(r.people))} · ${esc(rv(r.time))}</p></div></a>`;
}
function kitchen() {
  nav("mutfak");
  const R = D.recipes || [];
  $("#app").innerHTML = `
  <section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">${T("Ana sayfa")}</a> / ${T("Mutfak")}</div><h1>${T("Orta Dünya mutfağı")}</h1><p>${T("Kitaplarda geçen yemekler, bugünün mutfağında yapılabilecek tariflerle. Bir tarife dokunun; malzemeleri işaretleyerek ilerleyin.")}</p></div></section>
  <div class="wrap" style="padding-top:22px"><p class="count">${T("{n} tarif", { n: R.length })}</p><div class="rgrid">${R.map(rcard).join("")}</div></div>`;
}
const DONE = {};
function recipe(id) {
  nav("mutfak");
  if (id === "tavsan-yahnisi") { location.replace("#/mutfak/sam-yahnisi"); return; }
  const R = D.recipes || [], r = R.find(x => x.id === id);
  if (!r) { $("#app").innerHTML = `<div class="wrap"><p class="loading">${T("Tarif bulunamadı.")} <a href="#/mutfak">${T("Tüm tarifler")}</a></p></div>`; return; }
  const done = DONE[id] || (DONE[id] = new Set());
  const i = R.indexOf(r), prev = R[i - 1], next = R[i + 1];
  const src = r.source;
  const vlink = s => src && s != null ? ` <a class="vt" href="${esc(src.url)}&t=${s}" target="_blank" rel="noopener" title="${T("Videoda bu adım")}">▶ ${mmss(s)}</a>` : "";
  const rel = (r.related || []).map(([t, rid]) => BY[t]?.[rid]).filter(Boolean);
  $("#app").innerHTML = `
  <section class="dhead"><div class="wrap">
    <div class="crumbs"><a href="#/">${T("Ana sayfa")}</a> / <a href="#/mutfak">${T("Mutfak")}</a></div>
    <div class="rhead"><span class="ri big">${icon(r.icon)}</span><div>
      <h1>${esc(rv(r.name))}</h1><p class="aka">${esc(rv(r.sub))}</p>
      <div class="tags"><span class="chip"><b>${T("Süre")}</b> ${esc(rv(r.time))}</span><span class="chip"><b>${T("Miktar")}</b> ${esc(rv(r.serves))}</span><span class="chip">${esc(rv(r.people))}</span></div>
    </div></div>
  </div></section>
  <div class="wrap rgrid2">
    <aside class="side">
      <section class="box ingr"><h2>${T("Malzemeler")}</h2><p class="hint">${T("Malzemeyi işaretlemek için dokunun.")}</p>
        <ul id="ingr">${r.ingredients.map((g, k) => `<li><label><input type="checkbox" data-k="${k}"${done.has(k) ? " checked" : ""}><span>${esc(rv(g))}</span></label></li>`).join("")}</ul>
      </section>
      ${rel.length ? `<section class="box"><h2>${T("İlgili maddeler")}</h2><div class="list">${rel.map(chipFor).join("")}</div></section>` : ""}
    </aside>
    <article>
      <section class="rstory"><h2>${T("Kitapta")}</h2><p>${esc(rv(r.story))}</p></section>
      ${r.variants ? `<h2 class="rh">${T("Et seçenekleri")}</h2><div class="rvars">${r.variants.map(v => { const [h, t] = v[LANG] || v.tr; return `<div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`; }).join("")}</div>` : ""}
      <h2 class="rh">${T("Yapılışı")}</h2>
      <ol class="steps">${r.steps.map(st => { const [h, t] = st[LANG] || st.tr; return `<li><h3>${esc(h)}${vlink(st.at)}</h3><p>${esc(t)}</p></li>`; }).join("")}</ol>
      ${rv(r.notes).length ? `<h2 class="rh">${T("İpuçları")}</h2><ul class="rnotes">${rv(r.notes).map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
      <section class="rsrc">
        ${src ? `<h2>${T("Tarifin kaynağı")}</h2><p>${T("Bu tarif {c} kanalındaki “{t}” videosundan alınmıştır.", { c: `<b>${esc(src.channel)}</b>`, t: esc(rv(src.title)) })}</p><p><a href="${esc(src.url)}" target="_blank" rel="noopener">${T("Videoyu YouTube'da izleyin")}</a> · <span class="url">${esc(src.url)}</span></p>`
          : `<p>${T("Bu tarif kitaptaki sahneden yola çıkılarak bu site için hazırlanmış bir uyarlamadır; Tolkien kitaplarında yemeklerin tarifini vermez.")}</p>`}
      </section>
      <div class="pn">${prev ? `<a href="#/mutfak/${prev.id}">← ${esc(rv(prev.name))}</a>` : "<span></span>"}${next ? `<a href="#/mutfak/${next.id}">${esc(rv(next.name))} →</a>` : ""}</div>
    </article>
  </div>`;
  $("#ingr").onchange = e => { const k = +e.target.dataset.k; e.target.checked ? done.add(k) : done.delete(k); };
}

function searchPage(q) {
  nav("");
  const k = norm(q);
  const byName = searchAll(q, 60);
  const inText = k.length >= 3 ? ORDER.filter(t => t !== "quotes").flatMap(t => D[t]).filter(it => !byName.includes(it) && (norm(it.text).includes(k) || norm(trText(it)).includes(k))).slice(0, 120) : [];
  const qs = D.quotes.filter(x => norm(qtext(x)).includes(k) || norm(x.text).includes(k) || norm(x.character).includes(k));
  $("#app").innerHTML = `
  <section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">${T("Ana sayfa")}</a> / ${T("Arama")}</div><h1>“${esc(q)}”</h1><p>${T("{a} ad eşleşmesi, {b} metin eşleşmesi, {c} söz.", { a: byName.length, b: inText.length + (inText.length === 120 ? "+" : ""), c: qs.length })}</p></div></section>
  <div class="wrap">
    ${byName.length ? `<section class="sec"><h2>${T("Adı eşleşenler")}</h2><div class="cards">${byName.map(cardHTML).join("")}</div></section>` : ""}
    ${qs.length ? `<section class="sec"><h2>${T("Sözler")}</h2><div class="quotes">${qs.map(x => `<figure class="qcard"><blockquote>${esc(qtext(x))}</blockquote><cite>${x._who ? `<a href="${href(x._who)}">${esc(x.character)}</a>` : esc(x.character)}</cite></figure>`).join("")}</div></section>` : ""}
    ${inText.length ? `<section class="sec"><h2>${T("Metninde geçenler")}</h2><div class="cards">${inText.map(cardHTML).join("")}</div></section>` : ""}
    ${!byName.length && !inText.length && !qs.length ? `<p class="loading">${T("Hiçbir şey bulunamadı.")}</p>` : ""}
  </div>`;
}

// ---------- yönlendirme ----------
function route(keepScroll) {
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
  else if (a === "mutfak") b ? recipe(b) : kitchen();
  else if (TYPES[a] && b) detail(a, b);
  else if (TYPES[a]) list(a);
  else home();
  if (keepScroll !== true) window.scrollTo(0, 0);
  const m = $("main h1"); document.title = (m && a ? m.textContent + " · " : "") + T("Orta Dünya Ansiklopedisi");
}

chrome();
$("#app").innerHTML = `<p class="loading">${T("Arşiv açılıyor…")}</p>`;
load().then(d => {
  D = d; TR = d.tr || TR; index(); nav(""); bindSearch();
  Object.entries(window.ARDA2ME || {}).forEach(([aid, cid]) => { ME2ARDA[cid] = aid; });
  addEventListener("hashchange", () => route()); route();
}).catch(err => {
  $("#app").innerHTML = `<p class="loading">${T("Veri yüklenemedi ({e}). Klasör sürümünü bir sunucuyla açın ya da tek dosyalık sürümü kullanın.", { e: esc(err.message) })}</p>`;
});
})();
