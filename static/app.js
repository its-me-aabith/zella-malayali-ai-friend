"use strict";
/* ZELLA rebuild — Created by Aabith. All personal state in localStorage. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const KEY = "zella2_state";
const LEVELS = [
  { lv: 1, name: "New", xp: 0 }, { lv: 2, name: "Friend", xp: 150 },
  { lv: 3, name: "Smart", xp: 350 }, { lv: 4, name: "Max Zella", xp: 600 },
];
const SKINS = [
  { id: "classic", name: "Classic", xp: 0, icon: "flower" },
  { id: "pinkbow", name: "Pink Bow", xp: 150, icon: "heart" },
  { id: "star", name: "Star", xp: 350, icon: "star" },
  { id: "golden", name: "Golden Crown", xp: 600, icon: "crown" },
];
/* standard SVG line icons (no emoji in UI chrome) */
const ICON_PATHS = {
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 cloud:'<path d="M17.5 19a4.5 4.5 0 0 0 .4-9A7 7 0 0 0 4.6 12 4 4 0 0 0 6 19z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><path d="M16 11h.01M19 14h.01"/>',
 chat:'<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
 music:'<path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
 food:'<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M2 20h20M9 8c0-2 2-2 2-4M14 8c0-2 2-2 2-4"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 bath:'<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0M7 21l-1 1M17 21l1 1"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3.5 3.5 0 0 0-2 6 3.5 3.5 0 0 0 5 3zM15 4a3 3 0 0 1 3 3 3.5 3.5 0 0 1 2 6 3.5 3.5 0 0 1-5 3z"/><path d="M12 4v16"/>',
 hash:'<path d="M9 4 7 20M17 4l-2 16M4 9h17M3 15h17"/>',
 zap:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 video:'<rect x="2" y="6" width="13" height="12" rx="2"/><path d="m15 10 7-3v10l-7-3"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 3 3 3-3 5 5"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
 repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 coffee:'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2a3 3 0 0 1 0 6h-2M7 3v2M11 3v2"/>',
 pause:'<path d="M9 5v14M15 5v14"/>', home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
 check:'<path d="m4 12.5 5 5L20 6.5"/>', gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
 square:'<rect x="5" y="5" width="14" height="14" rx="2"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 flower:'<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5c-3-1-3-6 0-6.5 3 .5 3 5.5 0 6.5zM14.5 12c1-3 6-3 6.5 0-.5 3-5.5 3-6.5 0zM12 14.5c3 1 3 6 0 6.5-3-.5-3-5.5 0-6.5zM9.5 12c-1 3-6 3-6.5 0 .5-3 5.5-3 6.5 0z"/>',
 heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
 crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.5 10h-15z"/>',
 apple:'<path d="M12 8c1-2.5 3-3.5 5-3.5 0 2.5-1.5 4.5-4 4.5M12 8c-4-2.5-8 .5-8 5 0 4 3 8 5.5 8 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5C17 21 20 17 20 13c0-4.5-4-7.5-8-5z"/>',
 pen:'<path d="M17 3a2.8 2.8 0 1 1 4 4L8 20l-5 1 1-5z"/>',
 volume:'<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 reply:'<path d="m9 17-5-5 5-5"/><path d="M4 12h9a7 7 0 0 1 7 7v1"/>',
 alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5h.01"/>',
};
const icon = (name) => `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON_PATHS[name] || ICON_PATHS.star}</svg></span>`;
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => { el.outerHTML = icon(el.dataset.icon); });
}
hydrateIcons();
/* time-based wishes (local time) */
function wishForHour(h) {
  if (h >= 5 && h < 12) return { key: "morning", label: "Good Morning", ml: "Suprabhatham" };
  if (h >= 12 && h < 17) return { key: "afternoon", label: "Good Afternoon", ml: "Good Afternoon" };
  if (h >= 17 && h < 21) return { key: "evening", label: "Good Evening", ml: "Good Evening" };
  return { key: "night", label: "Good Night", ml: "Shubharathri" };
}
const wishNow = () => wishForHour(new Date().getHours());
window.ZELLA_TEST = { wishForHour };
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const nowTime = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const DEFAULT = {
  profile: { name: "", phone: "", place: "", age: "", hobby: "" },
  xp: 0, skin: "classic", theme: "bright", chatColour: "#E75480",
  wallpaper: { data: "", blur: 0, opacity: 100 },
  settings: { security: true, click: true, float: true, musicVol: 40, voice: "auto", speed: 1, voiceOn: true },
  customAvatar: "",
  care: { hunger: 70, happiness: 70, energy: 80, cleanliness: 80, last: Date.now() },
  counts: { food: 0, water: 0, sleep: 0, bath: 0, play: 0, talk: 0 },
  daily: { date: today(), counts: { food: 0, water: 0, play: 0, talk: 0 }, claimed: [] },
  missionsClaimed: [], gamesWon: 0, tasksDone: 0,
  xpDay: { date: today(), chat: 0, care: 0, game: 0, msgs: [] }, cooldowns: {}, lastMsg: "", gameWins: {},
  facts: {}, reminders: [], drafts: [], sent: [], cv: null,
  chats: [], activeChat: null, faceDesc: null, voiceReg: false,
  home: { light: false, fan: false }, loggedIn: false,
};
let S;
try { S = Object.assign(structuredClone(DEFAULT), JSON.parse(localStorage.getItem(KEY) || "{}")); }
catch { S = structuredClone(DEFAULT); }
S.profile = Object.assign({}, DEFAULT.profile, S.profile);
S.settings = Object.assign({}, DEFAULT.settings, S.settings);
S.care = Object.assign({}, DEFAULT.care, S.care);
S.wallpaper = Object.assign({}, DEFAULT.wallpaper, S.wallpaper);
if (S.daily.date !== today()) S.daily = { date: today(), counts: { food: 0, water: 0, play: 0, talk: 0 }, claimed: [] };
if (S.xpDay.date !== today()) S.xpDay = { date: today(), chat: 0, care: 0, game: 0, msgs: [] };
if (!Array.isArray(S.xpDay.msgs)) S.xpDay.msgs = [];
if (!S.gameWins || typeof S.gameWins !== "object") S.gameWins = {};
if (S.faceDesc && S.faceDesc.photo) { S.faceDesc = null; } /* legacy photo face data removed for privacy */
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Storage full aanu. Wallpaper cheruthakku."); } };

let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hidden"), 3200);
}
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

/* ---------- click sound + music (Web Audio) ---------- */
let audioCtx = null, musicTimer = null, musicGain = null, currentTrack = -1;
function ctx() { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); return audioCtx; }
function clickSound() {
  if (!S.settings.click) return;
  try { const c = ctx(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 660; g.gain.setValueAtTime(0.05, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.08);
    o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 0.09); } catch {}
}
document.addEventListener("click", (e) => { if (e.target.closest("button")) clickSound(); });
const TRACKS = [
  { name: "Dreamy", notes: [523, 587, 659, 784, 659, 587], gap: 620, type: "sine" },
  { name: "Cute Pop", notes: [659, 784, 880, 784, 659, 587, 523], gap: 340, type: "triangle" },
  { name: "Lo-fi", notes: [392, 440, 523, 440, 349, 392], gap: 760, type: "sine" },
];
function playMusic(i) {
  stopMusic(); currentTrack = i;
  const c = ctx(); musicGain = c.createGain();
  musicGain.gain.value = S.settings.musicVol / 100 * 0.16; musicGain.connect(c.destination);
  let n = 0; const tr = TRACKS[i];
  const step = () => { const o = c.createOscillator();
    o.type = tr.type; o.frequency.value = tr.notes[n++ % tr.notes.length];
    o.connect(musicGain); o.start(); o.stop(c.currentTime + tr.gap / 1000 * 0.92); };
  step(); musicTimer = setInterval(step, tr.gap);
  toast(tr.name + " play cheyyunnu");
}
function stopMusic() { if (musicTimer) clearInterval(musicTimer); musicTimer = null; currentTrack = -1; }

/* ---------- voice: clean female Malayalam TTS, no emoji reading ---------- */
const ML = { hai:"ഹായ്", hello:"ഹലോ", njan:"ഞാൻ", aanu:"ആണ്", aabith:"ആബിത്", zella:"സെല്ല", entha:"എന്താ",
  sukham:"സുഖം", ninakku:"നിനക്ക്", enikku:"എനിക്ക്", parayu:"പറയൂ", parayam:"പറയാം", nanni:"നന്ദി",
  vellam:"വെള്ളം", food:"ഭക്ഷണം", kazhichu:"കഴിച്ചു", urangam:"ഉറങ്ങാം", kalikkam:"കളിക്കാം",
  snehathode:"സ്നേഹത്തോടെ", nale:"നാളെ", kaanam:"കാണാം", innu:"ഇന്ന്", ippo:"ഇപ്പോൾ", ippol:"ഇപ്പോൾ",
  kurachu:"കുറച്ച്", nalla:"നല്ല", valare:"വളരെ", ishtam:"ഇഷ്ടം", peru:"പേര്", ente:"എന്റെ",
  ninte:"നിന്റെ", athu:"അത്", ithu:"ഇത്", alla:"അല്ല", undu:"ഉണ്ട്", illa:"ഇല്ല", venam:"വേണം",
  cheyyam:"ചെയ്യാം", cheyyu:"ചെയ്യൂ", thurakku:"തുറക്കൂ", pokam:"പോകാം", varu:"വരൂ", kelkku:"കേൾക്കൂ",
  vishesham:"വിശേഷം", ennodu:"എന്നോട്", enthenkilum:"എന്തെങ്കിലും", sheri:"ശരി", sheriyaanu:"ശരിയാണ്",
  welcome:"സ്വാഗതം", back:"തിരികെ", good:"ഗുഡ്", morning:"മോർണിംഗ്", afternoon:"ആഫ്റ്റർനൂൺ",
  evening:"ഈവനിംഗ്", night:"നൈറ്റ്", suprabhatham:"സുപ്രഭാതം", shubharathri:"ശുഭരാത്രി",
  urakkam:"ഉറക്കം", divasam:"ദിവസം", innathe:"ഇന്നത്തെ", nannayi:"നന്നായി", pokatte:"പോകട്ടെ",
  kshenam:"ക്ഷീണം", aano:"ആണോ", rest:"വിശ്രമം", edukku:"എടുക്കൂ", ivide:"ഇവിടെ",
  bored:"ബോറടിക്കുന്നു", game:"ഗെയിം", joke:"തമാശ", song:"പാട്ട്", paattu:"പാട്ട്", katha:"കഥ",
  movie:"സിനിമ", cinema:"സിനിമ", motivation:"പ്രചോദനം", dhairyam:"ധൈര്യം", creator:"സ്രഷ്ടാവ്",
  undakkiyathu:"ഉണ്ടാക്കിയത്", eppozhum:"എപ്പോഴും", friend:"സുഹൃത്ത്", malayali:"മലയാളി",
  profile:"പ്രൊഫൈൽ", save:"സേവ്", cheythu:"ചെയ്തു", place:"സ്ഥലം", age:"വയസ്സ്", hobby:"ഹോബി",
  football:"ഫുട്ബോൾ", kochi:"കൊച്ചി", thrissur:"തൃശ്ശൂർ", kozhikode:"കോഴിക്കോട്", calicut:"കോഴിക്കോട്",
  kerala:"കേരളം", india:"ഇന്ത്യ", veedu:"വീട്", amma:"അമ്മ", achan:"അച്ഛൻ", appan:"അപ്പൻ",
  makan:"മകൻ", kutty:"കുട്ടി", penkutti:"പെൺകുട്ടി", gramam:"ഗ്രാമം", mazha:"മഴ", kadal:"കടൽ",
  maram:"മരം", poovu:"പൂവ്", ila:"ഇല", vithu:"വിത്ത്", sneham:"സ്നേഹം", snehathode:"സ്നേഹത്തോടെ",
  kaathirippu:"കാത്തിരിപ്പ്", valarcha:"വളർച്ച", rahasyam:"രഹസ്യം", daya:"ദയ", sampathu:"സമ്പത്ത്",
  paadum:"പാടും", paadi:"പാടി", daily:"ദിവസവും", ravile:"രാവിലെ", vaikittu:"വൈകിട്ട്",
  samayam:"സമയം", ethra:"എത്ര", aaraanu:"ആരാണ്", enthaanu:"എന്താണ്", engane:"എങ്ങനെ",
  evide:"എവിടെ", eppo:"എപ്പോൾ", enthinu:"എന്തിന്", aaru:"ആര്", ethu:"ഏത്",
  njanum:"ഞാനും", neeyum:"നീയും", nammal:"നമ്മൾ", ningal:"നിങ്ങൾ", avan:"അവൻ", aval:"അവൾ",
  avar:"അവർ", ithokke:"ഇതൊക്കെ", athokke:"അതൊക്കെ", ellam:"എല്ലാം", ellaam:"എല്ലാം",
  onnum:"ഒന്നും", kurach:"കുറച്ച്", kooduthal:"കൂടുതൽ", cheriya:"ചെറിയ", valiya:"വലിയ",
  puthiya:"പുതിയ", pazhaya:"പഴയ", nallathu:"നല്ലത്", mosham:"മോശം", super:"സൂപ്പർ",
  jayichu:"ജയിച്ചു", thottu:"തോറ്റു", kalichu:"കളിച്ചു", kandu:"കണ്ടു", kettu:"കേട്ടു",
  poyi:"പോയി", vannu:"വന്നു", vannittundu:"വന്നിട്ടുണ്ട്", pokunnu:"പോകുന്നു", varunnu:"വരുന്നു",
  cheyyunnu:"ചെയ്യുന്നു", parayunnu:"പറയുന്നു", kelkkunnu:"കേൾക്കുന്നു", nokkunnu:"നോക്കുന്നു",
  aayi:"ആയി", aakum:"ആകും", aakkam:"ആക്കാം", aakki:"ആക്കി", aayirunnu:"ആയിരുന്നു",
  venamenkil:"വേണമെങ്കിൽ", pattum:"പറ്റും", pattilla:"പറ്റില്ല", ariyam:"അറിയാം", ariyilla:"അറിയില്ല",
  orthu:"ഓർത്തു", orkkuka:"ഓർക്കുക", marannu:"മറന്നു", padichu:"പഠിച്ചു", padikkam:"പഠിക്കാം",
  thudangi:"തുടങ്ങി", thudangam:"തുടങ്ങാം", nirthi:"നിർത്തി", nirthu:"നിർത്തൂ", mathi:"മതി",
  veendum:"വീണ്ടും", pinne:"പിന്നെ", aadyam:"ആദ്യം", avasanam:"അവസാനം", ippozhum:"ഇപ്പോഴും",
  appol:"അപ്പോൾ", enkil:"എങ്കിൽ", pakshe:"പക്ഷേ", athukondu:"അതുകൊണ്ട്", kaaranam:"കാരണം",
  vayar:"വയർ", niranju:"നിറഞ്ഞു", vishakkunnu:"വിശക്കുന്നു", kudichu:"കുടിച്ചു", fresh:"ഫ്രഷ്",
  energy:"ഊർജ്ജം", clean:"വൃത്തി", kulichu:"കുളിച്ചു", happy:"സന്തോഷം", manassu:"മനസ്സ്",
  manassil:"മനസ്സിൽ", kannu:"കണ്ണ്", kannil:"കണ്ണിൽ", mukham:"മുഖം", shabdam:"ശബ്ദം",
  thiricharinju:"തിരിച്ചറിഞ്ഞു", register:"രജിസ്റ്റർ", verify:"വെരിഫൈ", security:"സുരക്ഷ",
  settings:"സെറ്റിംഗ്സ്", music:"സംഗീതം", play:"പ്ലേ", pause:"പോസ്", stop:"സ്റ്റോപ്പ്",
  open:"തുറക്കൂ", close:"അടയ്ക്കൂ", search:"തിരയൂ", youtube:"യൂട്യൂബ്", google:"ഗൂഗിൾ",
  instagram:"ഇൻസ്റ്റാഗ്രാം", whatsapp:"വാട്സ്ആപ്പ്", email:"ഇമെയിൽ", inbox:"ഇൻബോക്സ്",
  draft:"ഡ്രാഫ്റ്റ്", send:"അയക്കൂ", ayachu:"അയച്ചു", reminder:"ഓർമ്മപ്പെടുത്തൽ",
  weather:"കാലാവസ്ഥ", degree:"ഡിഗ്രി", rain:"മഴ", cloudy:"മേഘാവൃതം", clear:"തെളിഞ്ഞ",
  light:"ലൈറ്റ്", fan:"ഫാൻ", on:"ഓൺ", off:"ഓഫ്", level:"ലെവൽ", mission:"മിഷൻ",
  complete:"പൂർത്തിയായി", claim:"ക്ലെയിം", skin:"സ്കിൻ", unlocked:"അൺലോക്ക് ആയി",
  photo:"ഫോട്ടോ", camera:"ക്യാമറ", gallery:"ഗാലറി", file:"ഫയൽ", wallpaper:"വാൾപേപ്പർ",
  chat:"ചാറ്റ്", message:"സന്ദേശം", voice:"ശബ്ദം", call:"കോൾ", video:"വീഡിയോ",
  peru:"പേര്", phone:"ഫോൺ", number:"നമ്പർ", digit:"അക്കം", error:"പിശക്",
  connection:"കണക്ഷൻ", online:"ഓൺലൈൻ", offline:"ഓഫ്‌ലൈൻ", server:"സെർവർ",
  try:"ശ്രമിക്കൂ", veendum:"വീണ്ടും", nokku:"നോക്കൂ", nokki:"നോക്കി", kandilla:"കണ്ടില്ല",
  kittiyilla:"കിട്ടിയില്ല", kitti:"കിട്ടി", tharam:"തരാം", tharu:"തരൂ", kodukku:"കൊടുക്കൂ",
  edukkam:"എടുക്കാം", pokaam:"പോകാം", varaam:"വരാം", irikku:"ഇരിക്കൂ", nilkku:"നിൽക്കൂ",
  samsaarikkuka:"സംസാരിക്കൂ", samsaarikkam:"സംസാരിക്കാം", samsaarikkunnu:"സംസാരിക്കുന്നു",
  kelkkam:"കേൾക്കാം", paadam:"പാടാം", ezhutham:"എഴുതാം", vaayikkam:"വായിക്കാം",
  manassilaayi:"മനസ്സിലായി", manassilaayilla:"മനസ്സിലായില്ല", ishtamaayi:"ഇഷ്ടമായി",
  valuthakku:"വലുതാക്കൂ", cheruthakku:"ചെറുതാക്കൂ", thudangiyathu:"തുടങ്ങിയത്",
  vijayam:"വിജയം", strength:"ശക്തി", confidence:"ആത്മവിശ്വാസം", dream:"സ്വപ്നം",
  support:"പിന്തുണ", prayathnam:"പ്രയത്നം", kashtam:"കഷ്ടം", slow:"പതുക്കെ",
  munnottu:"മുന്നോട്ട്", pinnottu:"പിന്നോട്ട്", mukalil:"മുകളിൽ", thazhe:"താഴെ",
  akathu:"അകത്ത്", purathu:"പുറത്ത്", aduthu:"അടുത്ത്", dooram:"ദൂരം",
  teacher:"ടീച്ചർ", student:"വിദ്യാർത്ഥി", doctor:"ഡോക്ടർ", patient:"രോഗി",
  school:"സ്കൂൾ", college:"കോളേജ്", exam:"പരീക്ഷ", homework:"ഹോംവർക്ക്",
  result:"ഫലം", pass:"പാസ്", party:"പാർട്ടി", bus:"ബസ്", ticket:"ടിക്കറ്റ്",
  seat:"സീറ്റ്", yathra:"യാത്ര", dress:"വസ്ത്രം", quality:"ഗുണനിലവാരം",
  size:"വലുപ്പം", gym:"ജിം", weight:"ഭാരം", password:"പാസ്‌വേഡ്",
  comments:"കമന്റുകൾ", followers:"ഫോളോവേഴ്സ്", account:"അക്കൗണ്ട്",
  cinema:"സിനിമ", edit:"എഡിറ്റ്", edits:"എഡിറ്റുകൾ", love:"സ്നേഹം",
  family:"കുടുംബം", emotion:"വികാരം", friendship:"സൗഹൃദം", comedy:"കോമഡി",
  theatre:"തിയേറ്റർ", survival:"അതിജീവനം", feel:"ഫീൽ",
};
function cleanForSpeech(text) {
  return String(text)
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, " ")
    .replace(/[*_#>`~|•·★☆✓✔✕→←↑↓]/g, " ")
    .replace(/https?:\/\/\S+/g, " link ")
    .replace(/\s+/g, " ").trim();
}
/* Manglish -> Malayalam script: dictionary first, then syllable transliteration
   so unknown Manglish words are still spoken as Malayalam, not English. */
const ML_CONS = { kh:"ഖ", gh:"ഘ", ng:"ങ", ch:"ച", jh:"ഝ", nj:"ഞ", th:"ത", dh:"ധ", ph:"ഫ", bh:"ഭ",
  sh:"ശ", zh:"ഴ", k:"ക", g:"ഗ", c:"ക", j:"ജ", t:"ത", d:"ദ", n:"ന", p:"പ", b:"ബ", m:"മ",
  y:"യ", r:"ര", l:"ല", v:"വ", w:"വ", s:"സ", h:"ഹ", f:"ഫ", z:"സ" };
const ML_VOW = { aa:"ാ", ee:"ീ", oo:"ൂ", ai:"ൈ", au:"ൗ", a:"", i:"ി", u:"ു", e:"െ", o:"ൊ" };
const ML_VOW_INIT = { aa:"ആ", ee:"ഈ", oo:"ഊ", ai:"ഐ", au:"ഔ", a:"അ", i:"ഇ", u:"ഉ", e:"എ", o:"ഒ" };
function transliterateWord(w) {
  if (!/^[a-z]+$/.test(w)) return w;
  let out = "", i = 0;
  const two = () => w.slice(i, i + 2);
  while (i < w.length) {
    const pair = two();
    if (ML_VOW[pair] !== undefined && pair.length === 2 && /aa|ee|oo|ai|au/.test(pair)) {
      out += out ? ML_VOW[pair] : ML_VOW_INIT[pair]; i += 2; continue;
    }
    if (ML_CONS[pair]) {
      const cons = ML_CONS[pair]; i += 2;
      const v2 = two();
      if (/aa|ee|oo|ai|au/.test(v2)) { out += cons + ML_VOW[v2]; i += 2; }
      else if (ML_VOW[w[i]] !== undefined && w[i]) { out += cons + ML_VOW[w[i]]; i += 1; }
      else out += cons + "്";
      continue;
    }
    const ch = w[i];
    if (ML_CONS[ch]) {
      const cons = ML_CONS[ch]; i += 1;
      const v2 = two();
      if (/aa|ee|oo|ai|au/.test(v2)) { out += cons + ML_VOW[v2]; i += 2; }
      else if (w[i] && ML_VOW[w[i]] !== undefined) { out += cons + ML_VOW[w[i]]; i += 1; }
      else out += cons + "്";
      continue;
    }
    if (ML_VOW[ch] !== undefined) { out += out ? ML_VOW[ch] : ML_VOW_INIT[ch]; i += 1; continue; }
    out += ch; i += 1;
  }
  return out.replace(/്$/, "്");
}
function manglishToMalayalam(text) {
  return cleanForSpeech(text).split(" ").map((w) => {
    const m = w.match(/^([^A-Za-z]*)([A-Za-z]+)([^A-Za-z]*)$/);
    if (!m) return w;
    const bare = m[2].toLowerCase();
    return m[1] + (ML[bare] || transliterateWord(bare)) + m[3];
  }).join(" ");
}
function malayalamVoices() {
  if (!("speechSynthesis" in window)) return [];
  const female = /sobhana|heera|kalpana|priya|female|woman|google.*malayalam/i;
  const male = /\bmale\b|david|ravi|arjun|george|mohan/i;
  return speechSynthesis.getVoices()
    .filter((v) => /^ml/i.test(v.lang))
    .sort((a, b) => ((female.test(b.name) ? 1 : 0) - (female.test(a.name) ? 1 : 0)) ||
                    ((male.test(a.name) ? 1 : 0) - (male.test(b.name) ? 1 : 0)));
}
function pickVoice() {
  const vs = malayalamVoices();
  if (!vs.length) return null;
  const idx = { auto: 0, soft: 0, bright: 1, calm: 2 }[S.settings.voice] || 0;
  return vs[Math.min(idx, vs.length - 1)];
}
let voiceWarned = false;
function updateVoiceWarning() {
  const has = malayalamVoices().length > 0;
  const msg = "Malayalam voice ee device-il illa. Settings-il Malayalam (ml-IN) female voice install cheythaal Zella Malayalathil samsaarikkum. English accent ozhivaakkan ippo voice nirthivechittundu.";
  ["#voiceWarning", "#setVoiceWarning"].forEach((id) => {
    const el = $(id); if (el) { el.textContent = has ? "" : msg; el.classList.toggle("hidden", has); }
  });
  const vn = $("#voiceName");
  if (vn) { const v = pickVoice(); vn.textContent = v ? "Voice: " + v.name + " (Malayalam)" : "Voice: Malayalam voice illa"; }
  return has;
}
if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = updateVoiceWarning;
let speaking = false;
function speak(text, onDone) {
  const clean = manglishToMalayalam(text);
  if (!S.settings.voiceOn || !clean || !("speechSynthesis" in window)) { onDone && onDone(); return; }
  if (!updateVoiceWarning()) {
    if (!voiceWarned) { voiceWarned = true; toast("Malayalam voice illa — Settings nokku"); }
    onDone && onDone(); return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const v = pickVoice(); u.voice = v; u.lang = v.lang || "ml-IN";
  const presets = { auto: 1.1, soft: 1.0, bright: 1.25, calm: 0.95 };
  u.pitch = presets[S.settings.voice] || 1.1;
  u.rate = Number(S.settings.speed) || 1;
  speaking = true; setVoiceUI("Speaking...");
  let done = false;
  u.onend = u.onerror = () => { if (done) return; done = true; speaking = false; setVoiceUI(""); onDone && onDone(); };
  speechSynthesis.speak(u);
}
let geminiLabel = "Online";
function setVoiceUI(status) {
  const vs = $("#voiceStatus"), cs = $("#chatStatus"), w = $("#wave");
  if (status) { if (vs) vs.textContent = status; if (cs) cs.textContent = "● " + status; w && w.classList.add("on"); }
  else { if (vs) vs.textContent = "Mic amarthi samsaarikkuka"; if (cs) cs.textContent = "● " + geminiLabel; w && w.classList.remove("on"); }
}

/* ---------- XP / levels (hard rules) ---------- */
function levelOf(xp = S.xp) { let cur = LEVELS[0]; for (const l of LEVELS) if (xp >= l.xp) cur = l; return cur; }
function addXP(amount, category) {
  const caps = { chat: 10, care: 30, game: 45 };
  if (category && caps[category] !== undefined) {
    if (S.xpDay[category] >= caps[category]) return 0;
    amount = Math.min(amount, caps[category] - S.xpDay[category]);
    S.xpDay[category] += amount;
  }
  const before = levelOf().lv;
  S.xp += amount; save(); renderXP();
  if (levelOf().lv > before) levelUpPopup();
  else if (amount > 0) toast("+" + amount + " XP");
  return amount;
}
function renderXP() {
  const l = levelOf(), next = LEVELS.find((x) => x.xp > S.xp);
  const pct = next ? Math.round((S.xp - l.xp) / (next.xp - l.xp) * 100) : 100;
  $("#levelBadge").textContent = "Lv." + l.lv;
  $("#xpFill").style.width = pct + "%";
  $("#xpText").textContent = S.xp + " XP" + (next ? " · next " + next.xp : " · MAX");
  $("#homeLevel").textContent = "Lv." + l.lv + " " + l.name;
  $("#homeXpFill").style.width = pct + "%";
  $("#homeTasks").textContent = "Tasks done: " + S.tasksDone;
  $("#offlineXp").textContent = S.xp + " XP · Lv." + l.lv;
  $("#statXp").textContent = S.xp; $("#statLevel").textContent = l.lv;
  $("#statTasks").textContent = S.tasksDone; $("#statGames").textContent = S.gamesWon;
  $("#careLevel").textContent = "Lv." + l.lv + " " + l.name + " · " + S.xp + " XP";
  $("#mpLevel").textContent = "Level " + l.lv + " " + l.name + " · " + S.xp + " XP";
}
function levelUpPopup() {
  const l = levelOf();
  const skin = SKINS.find((s) => s.xp === l.xp);
  openModal("Level Up!", `<div style="text-align:center">
    <img class="avatar-lg skin-avatar" src="${window.ZELLA_AVATAR || '/static/zella-avatar.jpg'}">
    <h3>Lv.${l.lv} ${l.name}</h3>
    <p>${skin ? "New Avatar Unlocked: " + skin.name : "Zella valarnnu!"}</p>
    <button class="btn primary" onclick="closeModal()">Super!</button></div>`);
  speak("Level up. Njan ippo level " + l.lv + " aayi. Nanni Aabith.");
  renderSkins();
}

/* ---------- modal ---------- */
function openModal(title, html) {
  $("#modalTitle").textContent = title; $("#modalBody").innerHTML = html;
  $("#modal").classList.remove("hidden");
}
function closeModal() { $("#modal").classList.add("hidden"); stopCamera(); }
window.closeModal = closeModal;
$("#modalClose").onclick = closeModal;
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
function confirmModal(title, text, yesLabel, onYes) {
  openModal(title, `<p>${esc(text)}</p><div class="row">
    <button class="btn primary" id="cmYes">${esc(yesLabel)}</button>
    <button class="btn soft" onclick="closeModal()">No</button></div>`);
  $("#cmYes").onclick = () => { closeModal(); onYes(); };
}

/* ---------- navigation ---------- */
let currentScreen = "login";
function show(name) {
  currentScreen = name;
  ["login", "home", "offline", "chat", "voice", "image", "profile"].forEach((s) =>
    $("#screen-" + s).classList.toggle("hidden", s !== name));
  const inApp = name !== "login";
  $("#topbar").classList.toggle("hidden", !inApp);
  $("#xpStrip").classList.toggle("hidden", !inApp);
  $("#bottomNav").classList.toggle("hidden", !inApp);
  $("#floatAvatar").classList.toggle("hidden", !inApp || !S.settings.float);
  $$("#bottomNav button").forEach((b) => b.classList.toggle("active", b.dataset.nav === name));
  $$(".tabs .tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  if (name === "home") renderHome();
  if (name === "offline") { decayCare(); renderMeters(); renderMissions(); renderSkins(); fillProfile(); }
  if (name === "chat") { renderMessages(); renderChatList(); }
  if (name === "profile") { fillMenuProfile(); renderSkins(); }
  window.scrollTo(0, 0);
}
$$("#bottomNav button").forEach((b) => b.onclick = () => show(b.dataset.nav));
$$(".tabs .tab").forEach((b) => b.onclick = () => show(b.dataset.tab));
$("#goOffline").onclick = () => show("offline");
$("#goOnline").onclick = () => show("chat");
$("#recentOpen").onclick = () => show("chat");
$("#homeMusic").onclick = () => playMusic(0);
$("#chatMenuBtn").onclick = () => show("profile");

/* drawer */
function openDrawer() { renderChatList(); $("#drawer").classList.remove("hidden"); $("#scrim").classList.remove("hidden"); }
function closeDrawer() { $("#drawer").classList.add("hidden"); $("#scrim").classList.add("hidden"); }
$("#drawerBtn").onclick = openDrawer;
$("#drawerClose").onclick = closeDrawer;
$("#scrim").onclick = closeDrawer;
$("#logoutBtn").onclick = () => { S.loggedIn = false; save(); closeDrawer(); show("login"); toast("Logout cheythu"); };

/* ---------- theme / wallpaper / colour ---------- */
function applyTheme() {
  document.documentElement.dataset.theme = S.theme;
  $("#themeBtn").innerHTML = icon(S.theme === "dark" ? "moon" : "sun");
  $("#darkToggle").checked = S.theme === "dark";
  document.documentElement.style.setProperty("--chat", S.chatColour);
  $("#chatColour").value = S.chatColour;
  const wp = $("#wallpaper");
  if (S.wallpaper.data) {
    wp.style.backgroundImage = `url(${S.wallpaper.data})`;
    wp.style.filter = `blur(${S.wallpaper.blur}px)`;
    wp.style.opacity = S.wallpaper.opacity / 100 * 0.55;
  } else { wp.style.backgroundImage = ""; wp.style.opacity = 0; }
  $("#wpBlur").value = S.wallpaper.blur; $("#blurVal").textContent = S.wallpaper.blur;
  $("#wpOpacity").value = S.wallpaper.opacity; $("#opacityVal").textContent = S.wallpaper.opacity + "%";
}
$("#themeBtn").onclick = () => { S.theme = S.theme === "dark" ? "bright" : "dark"; save(); applyTheme(); };
$("#darkToggle").onchange = (e) => { S.theme = e.target.checked ? "dark" : "bright"; save(); applyTheme(); };
$("#chatColour").onchange = (e) => { S.chatColour = e.target.value; save(); applyTheme(); toast("Chat colour maatti"); };
$("#wpBlur").oninput = (e) => { S.wallpaper.blur = +e.target.value; save(); applyTheme(); };
$("#wpOpacity").oninput = (e) => { S.wallpaper.opacity = +e.target.value; save(); applyTheme(); };
$("#wpGallery").onclick = () => $("#wpInput").click();
$("#wpInput").onchange = (e) => readImage(e.target.files[0], (data) => { S.wallpaper.data = data; save(); applyTheme(); toast("Wallpaper set cheythu"); });
$("#wpDefault").onclick = $("#wpRemove").onclick = () => { S.wallpaper = { data: "", blur: 0, opacity: 100 }; save(); applyTheme(); toast("Wallpaper remove cheythu"); };
function readImage(file, cb) {
  if (!file) return;
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = img.width * scale; c.height = img.height * scale;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); cb(c.toDataURL("image/jpeg", 0.82));
  };
  img.src = url;
}

/* ---------- skins ---------- */
function applyAvatar() {
  const src = S.customAvatar || window.ZELLA_AVATAR || "/static/zella-avatar.jpg";
  $$(".skin-avatar").forEach((img) => { if (img.getAttribute("src") !== src) img.src = src; });
}
function applySkin() {
  applyAvatar();
  $$(".skin-avatar").forEach((img) => {
    img.classList.remove("skin-pinkbow", "skin-star", "skin-golden");
    if (S.skin !== "classic") img.classList.add("skin-" + S.skin);
  });
}
function skinHTML() {
  return SKINS.map((s) => {
    const locked = S.xp < s.xp;
    return `<button class="skin ${locked ? "locked" : ""} ${S.skin === s.id ? "selected" : ""}" data-skin="${s.id}">
      <img class="${s.id !== "classic" ? "skin-" + s.id : ""}" src="${S.customAvatar || window.ZELLA_AVATAR || "/static/zella-avatar.jpg"}">
      <div>${icon(s.icon)}${s.name}</div><div class="muted small">${locked ? icon("lock") + s.xp + " XP" : "Unlocked"}</div></button>`;
  }).join("");
}
function renderSkins() {
  $("#skins").innerHTML = skinHTML(); $("#skinsMenu").innerHTML = skinHTML();
  $$(".skin").forEach((b) => b.onclick = () => {
    const s = SKINS.find((x) => x.id === b.dataset.skin);
    if (S.xp < s.xp) { toast(s.name + " inu " + s.xp + " XP venam. Ippo " + S.xp + " XP"); return; }
    S.skin = s.id; save(); applySkin(); renderSkins(); toast(s.name + " skin select cheythu");
  });
  applySkin();
}

/* ---------- home / profile ---------- */
function renderHome() {
  $("#greeting").textContent = wishNow().label + ", " + (S.profile.name || "Aabith");
  const chat = activeChat();
  const last = chat && chat.msgs.length ? chat.msgs[chat.msgs.length - 1] : null;
  $("#recentChat").textContent = last ? (last.role === "user" ? "Nee: " : "Zella: ") + last.text.slice(0, 90) : "Chat thudangiyittilla.";
  renderXP();
}
function fillProfile() {
  $("#pfName").value = S.profile.name; $("#pfPlace").value = S.profile.place;
  $("#pfAge").value = S.profile.age; $("#pfHobby").value = S.profile.hobby;
  const filled = ["name", "place", "age", "hobby"].filter((k) => String(S.profile[k]).trim()).length;
  const pct = filled * 25;
  $("#profilePct").textContent = pct + "%";
  $("#profileRing").style.strokeDashoffset = 213.6 * (1 - pct / 100);
  $("#verifyStatus").textContent =
    "Face: " + (S.faceDesc ? "Verified" : "Not verified") + " · Voice: " + (S.voiceReg ? "Verified" : "Not verified");
}
$("#profileSave").onclick = () => {
  S.profile.name = $("#pfName").value.trim(); S.profile.place = $("#pfPlace").value.trim();
  S.profile.age = $("#pfAge").value.trim(); S.profile.hobby = $("#pfHobby").value.trim();
  save(); fillProfile(); renderHome(); toast("Profile save cheythu");
};
function fillMenuProfile() {
  $("#mpName").value = S.profile.name; $("#mpPhone").value = S.profile.phone;
  $("#mpPlace").value = S.profile.place; $("#mpAge").value = S.profile.age; $("#mpHobby").value = S.profile.hobby;
  $("#floatToggle").checked = S.settings.float; $("#clickToggle").checked = S.settings.click;
  $("#securityToggle2").checked = S.settings.security; $("#musicVol").value = S.settings.musicVol;
  syncVoiceControls(); updateVoiceWarning(); refreshGeminiStatus();
  renderXP();
}
$("#mpSave").onclick = () => {
  if ($("#mpPhone").value && !/^\d{10}$/.test($("#mpPhone").value.trim())) { toast("Phone 10 digit venam"); return; }
  S.profile = { name: $("#mpName").value.trim(), phone: $("#mpPhone").value.trim(),
    place: $("#mpPlace").value.trim(), age: $("#mpAge").value.trim(), hobby: $("#mpHobby").value.trim() };
  save(); toast("Profile save cheythu");
};
$("#avatarGalleryBtn").onclick = () => $("#avatarInput").click();
$("#avatarCameraBtn").onclick = () => $("#avatarCameraInput").click();
["#avatarInput", "#avatarCameraInput"].forEach((id) => $(id).onchange = (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  readImage(f, (data) => { S.customAvatar = data; save(); applySkin(); toast("Zella avatar maatti"); });
});
$("#avatarResetBtn").onclick = () => { S.customAvatar = ""; save(); applySkin(); toast("Default Zella avatar veendum vechu"); };
$("#floatToggle").onchange = (e) => { S.settings.float = e.target.checked; save(); show(currentScreen); };
$("#clickToggle").onchange = (e) => { S.settings.click = e.target.checked; save(); };
$("#securityToggle2").onchange = (e) => { S.settings.security = e.target.checked; save(); toast(e.target.checked ? "Security ON" : "Security OFF"); };
$("#musicVol").oninput = (e) => { S.settings.musicVol = +e.target.value; save();
  if (musicGain) musicGain.gain.value = S.settings.musicVol / 100 * 0.16; };
$$(".track").forEach((b) => b.onclick = () => playMusic(+b.dataset.track));
$("#musicPause").onclick = () => { stopMusic(); toast("Music pause cheythu"); };
$("#clearChatBtn").onclick = () => confirmModal("Clear Chat", "Ella chat history-um delete cheyyatte?", "Yes, clear", () => {
  S.chats = []; S.activeChat = null; save(); renderMessages(); renderChatList(); toast("Chat clear cheythu");
});
$("#clearDataBtn").onclick = () => confirmModal("Clear All Data",
  "Profile, XP, chat, memory, face, voice ellaam delete aakum. Sure aano?", "Yes, delete all", () => {
    localStorage.removeItem(KEY); location.reload();
  });

/* ---------- care system ---------- */
const METERS = [["hunger", "Hunger", "food"], ["happiness", "Happiness", "smile"], ["energy", "Energy", "zap"], ["cleanliness", "Cleanliness", "drop"]];
function decayCare() {
  const hours = (Date.now() - S.care.last) / 3600000;
  if (hours > 0.01) {
    S.care.hunger = Math.max(0, S.care.hunger - hours * 6);
    S.care.happiness = Math.max(0, S.care.happiness - hours * 4);
    S.care.energy = Math.max(0, S.care.energy - hours * 5);
    S.care.cleanliness = Math.max(0, S.care.cleanliness - hours * 3);
    S.care.last = Date.now(); save();
  }
}
function renderMeters() {
  $("#meters").innerHTML = METERS.map(([k, label]) => {
    const v = Math.round(S.care[k]);
    return `<div class="meter"><span>${icon(METERS.find(m=>m[0]===k)[2])}${label}</span><div class="bar"><div class="bar-fill" style="width:${v}%"></div></div><span>${v}%</span></div>`;
  }).join("");
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  $("#careMood").textContent = low[1] < 35 ? "Zella-kku entho venam..." : "Zella happy aanu";
}
const CARE = {
  food: { meter: "hunger", amt: 35, say: "Nanni Aabith, food kazhichu. Ippo vayar niranju.", xp: 4 },
  water: { meter: "hunger", amt: 12, say: "Vellam kudichu, nalla fresh aayi.", xp: 2 },
  sleep: { meter: "energy", amt: 45, say: "Kurachu urangi, ippo nalla energy undu.", xp: 4 },
  bath: { meter: "cleanliness", amt: 50, say: "Kulichu, ippo nalla clean aayi.", xp: 4 },
  play: { meter: "happiness", amt: 35, say: "Kalichathu valare ishtam aayi. Nanni.", xp: 4 },
  talk: { meter: "happiness", amt: 18, say: "Ninnodu samsaarikkunnathu enikku valare ishtam aanu.", xp: 2 },
};
$$(".care").forEach((b) => b.onclick = () => careAction(b.dataset.care));
function careAction(kind) {
  decayCare();
  const c = CARE[kind], now = Date.now();
  const cooled = now - (S.cooldowns[kind] || 0) < 5 * 60 * 1000;
  if (cooled) { toast("Cooldown undu — kurachu kazhinju veendum cheyyam. Mission count koodilla."); renderMeters(); return; }
  S.care[c.meter] = Math.min(100, S.care[c.meter] + c.amt);
  if (kind === "food") S.care.happiness = Math.min(100, S.care.happiness + 8);
  S.counts[kind] = (S.counts[kind] || 0) + 1;
  if (S.daily.counts[kind] !== undefined) S.daily.counts[kind]++;
  S.cooldowns[kind] = now; hintReady = true; addXP(c.xp, "care");
  save(); renderMeters(); renderMissions(); speak(c.say);
  if (kind === "talk") show("chat");
}
let hintReady = false, hintTimerStart = 0;
$("#hintBtn").onclick = () => {
  if (!hintReady) {
    if (!hintTimerStart) hintTimerStart = Date.now();
    if (Date.now() - hintTimerStart < 45000) {
      $("#hintText").textContent = "Aadyam Zella-ye care cheythu nokku, allenkil kurachu wait cheyyu. Appol cheriya clue tharam.";
      return;
    }
    hintReady = true;
  }
  decayCare();
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  const clues = { hunger: "Enikku entho kuravundu... vayaru parayunnundu.",
    happiness: "Manassu kurachu dull aanu... aarelum koode undayirunnenkil.",
    energy: "Kannukal adanju pokunnu... kurachu rest kittiyirunnenkil.",
    cleanliness: "Entho oru fresh illayma... vellam kandirunnenkil." };
  $("#hintText").textContent = clues[low[0]];
  speak(clues[low[0]]);
};

/* missions */
const MISSIONS = [
  { id: "m1", label: "Zella-kku 3 pravashyam food kodukku", get: () => S.counts.food, target: 3 },
  { id: "m2", label: "2 pravashyam vellam kodukku", get: () => S.counts.water, target: 2 },
  { id: "m3", label: "Zella-ye urakkan vidu", get: () => S.counts.sleep, target: 1 },
  { id: "m4", label: "Zella-ye kulippikku", get: () => S.counts.bath, target: 1 },
  { id: "m5", label: "Zella-yodu kalikku / game jayikku", get: () => S.counts.play + S.gamesWon, target: 2 },
  { id: "m6", label: "Zella-yodu 5 message samsaarikkuka", get: () => S.counts.talk, target: 5 },
  { id: "m7", label: "4 care missions complete cheyyu", get: () => S.missionsClaimed.length, target: 4 },
];
const DAILY = [
  { id: "d1", label: "Innu food kodukku", get: () => S.daily.counts.food, target: 1 },
  { id: "d2", label: "Innu vellam kodukku", get: () => S.daily.counts.water, target: 1 },
  { id: "d3", label: "Innu kalikku", get: () => S.daily.counts.play, target: 1 },
  { id: "d4", label: "Innu 3 message samsaarikkuka", get: () => S.daily.counts.talk, target: 3 },
];
function missionHTML(list, claimed, xpEach, kind) {
  return list.map((m) => {
    const done = m.get() >= m.target, isClaimed = claimed.includes(m.id);
    return `<div class="mission"><span>${icon(isClaimed ? "check" : done ? "gift" : "square")}</span>
      <div class="grow">${esc(m.label)}<span class="muted small">${Math.min(m.get(), m.target)}/${m.target} · +${xpEach} XP</span></div>
      ${done && !isClaimed ? `<button class="btn primary claim" data-kind="${kind}" data-id="${m.id}">Claim</button>` : ""}</div>`;
  }).join("");
}
function renderMissions() {
  $("#missions").innerHTML = missionHTML(MISSIONS, S.missionsClaimed, 15, "main");
  $("#dailyMissions").innerHTML = missionHTML(DAILY, S.daily.claimed, 3, "daily");
  $$(".claim").forEach((b) => b.onclick = () => {
    if (b.dataset.kind === "main") { S.missionsClaimed.push(b.dataset.id); S.tasksDone++; addXP(15); }
    else { S.daily.claimed.push(b.dataset.id); S.tasksDone++; addXP(3, "care"); }
    save(); renderMissions(); renderXP(); speak("Mission complete aayi. Nanni Aabith.");
  });
}

/* ---------- games ---------- */
function gameWinsToday(name) {
  const g = S.gameWins[name];
  return g && g.date === today() ? g.count : 0;
}
function renderGameChances() {
  const el = $("#gameChances"); if (!el) return;
  el.textContent = ["memory", "guess", "reaction"].map((n) => {
    const left = Math.max(0, 3 - gameWinsToday(n));
    return n + ": " + left + " XP chance" + (left === 1 ? "" : "s") + " left (15/10/5)";
  }).join(" · ");
}
function gameWin(name) {
  S.gamesWon++; S.counts.play++;
  if (S.daily.counts.play !== undefined) S.daily.counts.play++;
  const wins = gameWinsToday(name);
  const xpTable = [15, 10, 5];
  if (wins < 3) {
    S.gameWins[name] = { date: today(), count: wins + 1 };
    addXP(xpTable[wins], "game");
    toast("Game XP: +" + xpTable[wins] + " (" + (2 - wins) + " chances left innu)");
  } else toast("Innu ee game-inu XP chances kazhinju. Naale veendum kalikkam.");
  save(); renderXP(); renderMissions(); renderGameChances(); speak("Nee jayichu. Super Aabith.");
}
$$(".game-open").forEach((b) => b.onclick = () => startGame(b.dataset.game));
function startGame(kind) {
  const area = $("#gameArea"); delete area.dataset.won; renderGameChances();
  if (kind === "memory") {
    const icons = ["apple", "flower", "star"];
    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
    let open = [], matched = 0, lock = false;
    area.innerHTML = `<p class="muted">Same cards match cheyyu</p><div class="memory-grid">` +
      deck.map((ic, i) => `<button class="mem-card" data-i="${i}">?</button>`).join("") + "</div>";
    $$(".mem-card").forEach((card) => card.onclick = () => {
      if (lock || card.classList.contains("open")) return;
      const i = +card.dataset.i;
      card.innerHTML = icon(deck[i]); card.classList.add("open"); open.push(card);
      if (open.length === 2) {
        lock = true;
        const [a, b] = open;
        if (deck[+a.dataset.i] === deck[+b.dataset.i]) {
          a.classList.add("done"); b.classList.add("done"); matched++; open = []; lock = false;
          if (matched === 3 && !area.dataset.won) { area.dataset.won = "1"; area.innerHTML += "<p><b>Jayichu!</b></p>"; gameWin("memory"); }
        } else setTimeout(() => {
          [a, b].forEach((c) => { c.textContent = "?"; c.classList.remove("open"); });
          open = []; lock = false;
        }, 750);
      }
    });
  }
  if (kind === "guess") {
    const target = 1 + Math.floor(Math.random() * 100);
    let tries = 0;
    area.innerHTML = `<p class="muted">1 muthal 100 vare oru number guess cheyyu</p>
      <div class="row"><input id="guessIn" type="number" min="1" max="100" placeholder="Number">
      <button class="btn primary" id="guessBtn">Check</button></div><p id="guessMsg"></p>`;
    let guessWon = false;
    $("#guessBtn").onclick = () => {
      if (guessWon) return;
      const v = +$("#guessIn").value; tries++;
      if (!v) { $("#guessMsg").textContent = "Number adikku"; return; }
      if (v === target) {
        guessWon = true;
        $("#guessBtn").disabled = true; $("#guessIn").disabled = true;
        $("#guessMsg").innerHTML = `<b>Correct! ${tries} try-il jayichu</b> <button class="btn soft" id="guessAgain">New Game</button>`;
        $("#guessAgain").onclick = () => startGame("guess");
        gameWin("guess");
      }
      else $("#guessMsg").textContent = v < target ? "Kurachu koodi valuthu" : "Kurachu cheruthu";
    };
  }
  if (kind === "reaction") {
    area.innerHTML = `<div id="reactionBox">Ready aakumbol click cheyyu</div>`;
    const box = $("#reactionBox"); let state = "idle", start = 0, timer;
    box.onclick = () => {
      if (state === "idle") {
        state = "wait"; box.style.background = "#c62828"; box.textContent = "Green aakunnathu vare wait cheyyu...";
        timer = setTimeout(() => { state = "go"; start = performance.now();
          box.style.background = "#2e7d32"; box.textContent = "Ippo click cheyyu!"; }, 1200 + Math.random() * 2500);
      } else if (state === "wait") {
        clearTimeout(timer); state = "idle"; box.style.background = "#888";
        box.textContent = "Nerathe click cheythu! Veendum try cheyyu";
      } else if (state === "go") {
        const ms = Math.round(performance.now() - start); state = "idle"; box.style.background = "#888";
        box.textContent = ms + " ms" + (ms < 500 ? " — Jayichu!" : " — 500ms-inu thazhe venam, veendum try cheyyu");
        if (ms < 500) gameWin("reaction");
      }
    };
  }
}

/* ---------- chats ---------- */
function activeChat() {
  let c = S.chats.find((x) => x.id === S.activeChat);
  if (!c) { c = { id: Date.now(), title: "New Chat", msgs: [] }; S.chats.unshift(c); S.activeChat = c.id; save(); }
  return c;
}
function newChat() {
  const c = { id: Date.now(), title: "New Chat", msgs: [] };
  S.chats.unshift(c); S.activeChat = c.id; save();
  renderMessages(); renderChatList(); show("chat");
}
$("#newChatBtn").onclick = () => { closeDrawer(); newChat(); };
$("#deleteHistoryBtn").onclick = () => confirmModal("Delete Chat History",
  "Ella chats-um delete cheyyatte?", "Yes, delete", () => {
    S.chats = []; S.activeChat = null; save(); renderMessages(); renderChatList(); toast("History delete cheythu");
  });
$("#chatSearch").oninput = () => renderChatList();
function renderChatList() {
  const q = ($("#chatSearch").value || "").toLowerCase();
  const list = S.chats.filter((c) => !q || c.title.toLowerCase().includes(q) ||
    c.msgs.some((m) => m.text.toLowerCase().includes(q)));
  $("#chatList").innerHTML = list.length ? list.map((c) =>
    `<div class="chat-item ${c.id === S.activeChat ? "active" : ""}" data-id="${c.id}">
       <span>${icon("chat")}</span><span class="grow">${esc(c.title)}</span>
       <button class="icon-btn del-chat" data-id="${c.id}" aria-label="Delete">${icon("trash")}</button></div>`).join("")
    : `<p class="muted small">Chats illa</p>`;
  $$(".chat-item").forEach((el) => el.onclick = (e) => {
    if (e.target.closest(".del-chat")) return;
    S.activeChat = +el.dataset.id; save(); closeDrawer(); show("chat");
  });
  $$(".del-chat").forEach((b) => b.onclick = () => {
    S.chats = S.chats.filter((c) => c.id !== +b.dataset.id);
    if (S.activeChat === +b.dataset.id) S.activeChat = S.chats[0]?.id || null;
    save(); renderChatList(); renderMessages();
  });
}
function renderMessages() {
  const c = activeChat();
  $("#messages").innerHTML = c.msgs.map((m) =>
    `<div class="msg ${m.role}">${m.img ? `<img src="${m.img}">` : esc(m.text)}<span class="time">${esc(m.time || "")}${m.role === "user" ? icon("check") : ""}</span></div>`).join("")
    || `<p class="muted" style="text-align:center">Hai paranjhu chat thudangu</p>`;
  window.scrollTo(0, document.body.scrollHeight);
}
function pushMsg(role, text, img) {
  const c = activeChat();
  c.msgs.push({ role, text, img: img || "", time: nowTime() });
  if (role === "user" && c.title === "New Chat") c.title = text.slice(0, 34) || "Photo";
  save(); renderMessages();
}

/* ---------- brain content ---------- */
const JOKES = [
  "Teacher: Homework cheythille? Student: Sir, current poyirunnu. Teacher: Candle kathichu cheyyamayirunnille? Student: Theepetti pooja roomil aanu sir!",
  "Doctor: Ningalkku rest venam. Patient: Appo bill aaru adakkum? Doctor: Athinu family rest edukkatte!",
  "Amma: Phone vechu padikku. Njan: Phone-il thanneyaanu padikkunnathu. Amma: Appo exam-um phone-il ezhuthikko!",
  "Conductor: Ticket edukku. Yathrakkaran: Enikku seat illa. Conductor: Seat-inalla, yathrakkanu ticket!",
  "Friend: Puthiya phone kandayo? Njan: Kandu, charge cheyyan marannu alle? Friend: Engane arinju? Njan: Screen off aanu!",
  "Kutty: Amma, njan astronaut aakum. Amma: Aadyam school bus miss aakkathirikku!",
  "Shopkeeper: Ee dress nalla quality aanu. Customer: Appo ningal thanne idu! Shopkeeper: Enikku size illa!",
  "Appan: Result enthaayi? Makan: Pass aayal party ennu paranjille? Appan: Appo? Makan: Party cancel!",
  "Njan gym-il poyi. Trainer: Weight ethra? Njan: Phone-inte weight mathram!",
  "WiFi password chodichappo friend paranjathu 'parayilla'. Adichu nokkiyappo athu thanne password!",
];
const SONGS = [
  "Thamasamenthe varuvan... pranaya sandhya...",
  "Aayiram kannumayi kaathirunnu ninne njan...",
  "Mizhiyil ninnu mizhiyilekku...",
  "Pularumbol poomaram... oru cheru paattu paadam...",
  "Ente kannil nee mathram... ente manassil nee mathram...",
];
const STORIES = [
  "Oru cheriya gramathil oru kuyil undayirunnu. Athu daily ravile paattu paadum. Oru divasam mazha vannappo ella pakshikalum ollichu, pakshe kuyil marathinte chuvattil ninnu paadi. Mazha kazhinjappo gramam muzhuvan aa paattu kettirunnu. Dhairyam aanu ettavum nalla paattu.",
  "Oru kochu penkutti oru vithu nattu. Daily vellam ozhichu, snehathode nokki. Aadyam onnum vannilla, pakshe aval nirthiyilla. Oru divasam cheriya ila vannu, pinne poovu. Kaathirippum snehavum aanu valarchayude rahasyam.",
  "Oru meen pidikkaran daily kadalil pokum. Oru divasam meen onnum kittiyilla, pakshe kadal theerathu oru kochu aama vazhi thetti kidannu. Ayal athine vellathil vittu. Pinneedu daily aa aama ayale kaanan varumayirunnu. Daya aanu ettavum valiya sampathu.",
];
const MOVIES = [
  "Premam — school, college, love ellaam orumichu oru feel-good cinema.",
  "Bangalore Days — cousins, friendship, Bangalore life, super fun.",
  "Kumbalangi Nights — family-um emotion-um nalla reethiyil paranja cinema.",
  "Aavesham — full energy, comedy, Fahadh-inte mass performance.",
  "Manjummel Boys — friendship-um survival-um, theatre-il kaanenda cinema.",
];
const QUOTES = [
  "Cheriya step aanenkilum daily edukku, athaanu valiya change.",
  "Thottu ennu thonnumbol orkkuka, thudangiyathu thanne vijayam aanu.",
  "Mattullavarude speed nokkanda, ninte vazhi nee undaakku.",
  "Kashtam varumbol nikkanda, slow aayalum munnottu po.",
  "Ninte dream cheruthalla, prayathnam valuthakku.",
  "Innu cheyyan pattunnathu naalekku vekkanda.",
  "Confidence ennal ellam ariyuka alla, padikkan thayyaravuka aanu.",
  "Oru divasam kondu ellaam maarilla, pakshe oru divasam thudangam.",
  "Nee thanneyaanu ninte ettavum valiya support.",
  "Veezhumbol ezhunelkkuka, athaanu real strength.",
];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* app controls */
const openedTabs = {};
const APPS = {
  youtube: "https://www.youtube.com", instagram: "https://www.instagram.com",
  gmail: "https://mail.google.com", whatsapp: "https://web.whatsapp.com",
  spotify: "https://open.spotify.com", google: "https://www.google.com",
  maps: "https://maps.google.com", github: "https://github.com",
  gemini: "https://gemini.google.com",
};
function openApp(name) {
  const w = window.open(APPS[name], "_blank");
  if (w) openedTabs[name] = w;
  return w ? name + " thurannu." : "Popup block aayi. Browser-il popup allow cheyyu.";
}
function closeApp(name) {
  const w = openedTabs[name];
  if (w && !w.closed) { w.close(); delete openedTabs[name]; return name + " close cheythu."; }
  return "Ee tab njan thurannathalla, browser limit kaaranam close cheyyan pattilla. Nee thanne close cheyyanam.";
}

/* ---------- command brain (runs before Gemini) ---------- */
/* Malayalam-script transcript -> Manglish keywords for command matching */
const ML_TO_MANGLISH = { "യൂട്യൂബ്":"youtube", "ഇൻസ്റ്റാഗ്രാം":"instagram", "ഗൂഗിൾ":"google",
  "വാട്സ്ആപ്പ്":"whatsapp", "ജിമെയിൽ":"gmail", "സ്പോട്ടിഫൈ":"spotify", "തുറക്കൂ":"thurakku",
  "തുറക്ക്":"thurakku", "അടയ്ക്കൂ":"close", "അടക്ക്":"close", "നിർത്തൂ":"nirthu", "നിർത്ത്":"nirthu",
  "മതി":"mathi", "സ്റ്റോപ്പ്":"stop", "തിരയൂ":"search", "സെർച്ച്":"search", "ചെയ്യൂ":"cheyyu",
  "ചെയ്യ്":"cheyyu", "പറയൂ":"parayu", "പറയ്":"parayu", "തമാശ":"joke", "പാട്ട്":"song",
  "കഥ":"katha", "സിനിമ":"movie", "സംഗീതം":"music", "ഇമെയിൽ":"email", "കാലാവസ്ഥ":"weather",
  "സമയം":"time", "എന്താ":"entha", "എന്താണ്":"enthaanu", "ആരാണ്":"aaraanu", "ഞാൻ":"njan",
  "ആണ്":"aanu", "ആബിത്":"aabith", "ആബിദ്":"aabith", "സെല്ല":"zella", "ഹായ്":"hai",
  "സുപ്രഭാതം":"good morning", "ശുഭരാത്രി":"good night", "എന്റെ":"ente", "പേര്":"peru",
  "സ്ഥലം":"place", "വയസ്സ്":"vayassu", "ഹോബി":"hobby", "ഫുട്ബോൾ":"football",
  "കൊച്ചി":"kochi", "തൃശ്ശൂർ":"thrissur", "കോഴിക്കോട്":"kozhikode", "വിശക്കുന്നു":"vishakkunnu",
  "ഭക്ഷണം":"food", "തരൂ":"tharu", "കൊടുക്കൂ":"kodukku", "എല്ലാം":"ellaam", "ഓർമ്മപ്പെടുത്തൽ":"reminder" };
function normalizeTranscript(text) {
  let t = String(text || "").toLowerCase();
  for (const [ml, mg] of Object.entries(ML_TO_MANGLISH)) t = t.split(ml).join(" " + mg + " ");
  return t.replace(/\s+/g, " ").trim();
}
const KNOWN_PLACES = ["kochi","thrissur","kozhikode","calicut","kannur","palakkad","malappuram","kottayam",
  "ernakulam","thiruvananthapuram","trivandrum","kollam","alappuzha","idukki","wayanad","kasaragod",
  "pathanamthitta","bangalore","bengaluru","chennai","mumbai","delhi","dubai","qatar","kuwait"];
function autoFillProfile(m) {
  /* questions never fill profile */
  if (/\?/.test(m) || /\b(entha|enthaanu|aaraanu|aara|evide|engane|undo|aano)\b/.test(m)) return "";
  let changed = "", x;
  const cleanVal = (v) => cap(v.trim().replace(/\s+aanu$/i, "").replace(/[^a-z ]/gi, "").trim());
  if ((x = m.match(/ente (?:peru|name) ([a-z]+)(?: aanu)?$/i)) && x[1] !== "entha") {
    S.profile.name = cleanVal(x[1]); changed = "peru";
  } else if ((x = m.match(/ente (?:place|sthalam|naadu) ([a-z]+)(?: aanu)?$/i))) {
    S.profile.place = cleanVal(x[1]); changed = "place";
  } else if ((x = m.match(/njan ([a-z]+)(?:il|ile) aanu$/i)) ||
             ((x = m.match(/njan ([a-z]+) aanu$/i)) && KNOWN_PLACES.includes(x[1]))) {
    S.profile.place = cleanVal(x[1]); changed = "place";
  }
  if ((x = m.match(/ente (?:age|vayassu) (\d{1,3})(?: aanu)?$/i))) { S.profile.age = x[1]; changed = "age"; }
  if ((x = m.match(/ente hobby ([a-z ]+?)(?: aanu)?$/i))) { S.profile.hobby = cleanVal(x[1]); changed = "hobby"; }
  if (changed) { save(); fillProfile(); }
  return changed;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

async function handleCommand(raw) {
  const m = normalizeTranscript(raw);
  const wishMatch = m.match(/good (morning|afternoon|evening|night)/);
  if (wishMatch) {
    const now = wishNow(), said = wishMatch[1];
    const name = S.profile.name || "Aabith";
    if (said === now.key) {
      return now.label + " " + name + "! " + (now.key === "night" ? "Nalla urakkam, nale kaanam." :
        now.key === "morning" ? "Innathe divasam nannayi pokatte." : "Entha vishesham?");
    }
    return "Hehe, ippo " + said + " alla " + name + ", " + now.label.toLowerCase() +
      " aanu samayam. " + now.label + "!";
  }

  if (/close all|ellaam close|ellam close/.test(m)) {
    confirmModal("Close All Apps", "Zella thuranna ella tabs-um close cheyyatte?", "Yes, close all", () => {
      Object.keys(openedTabs).forEach((k) => { try { openedTabs[k].close(); } catch {} delete openedTabs[k]; });
      toast("Ella tabs-um close cheythu");
    });
    return "Confirmation chodichittundu, Yes amarthiyaal close cheyyam.";
  }
  for (const name of Object.keys(APPS)) {
    if (m.includes(name) && /(close|adakku|nirthu)/.test(m)) return closeApp(name);
    if (m.includes(name) && /(thurakku|open|thura)/.test(m)) return openApp(name);
  }
  let x;
  if ((x = m.match(/^(?:search|google search) (.+)/)) || (x = m.match(/(.+) search cheyyu/))) {
    window.open("https://www.google.com/search?q=" + encodeURIComponent(x[1]), "_blank");
    return "Google-il search cheythu: " + x[1];
  }
  if (/music (play|idakku|kelkku)/.test(m) || m === "music") { playMusic(0); return "Music play cheyyunnu."; }
  if (/music (stop|pause|nirthu)/.test(m)) { stopMusic(); return "Music nirthi."; }
  if (/light on/.test(m)) { S.home.light = true; save(); return "Light on aakki."; }
  if (/light off/.test(m)) { S.home.light = false; save(); return "Light off aakki."; }
  if (/fan on/.test(m)) { S.home.fan = true; save(); return "Fan on aakki."; }
  if (/fan off/.test(m)) { S.home.fan = false; save(); return "Fan off aakki."; }
  if (/(time|samayam) entha/.test(m)) return "Ippo samayam " + nowTime() + " aanu.";
  if (/email/.test(m) && /(draft|ezhuthu|make|undakku)/.test(m)) { openEmailDraft(); return "Email draft screen thurannu. Details ezhuthu."; }
  if (/email|inbox/.test(m)) { openEmail(); return "Inbox thurannu."; }
  if (/\bcv\b/.test(m) && /(make|undakku|cheyyu|venam)/.test(m)) { openCV(); return "CV Maker thurannu. Details nirakku, njan CV undaakkam."; }
  if (/reminder/.test(m)) { openReminders(); return "Reminders thurannu."; }
  if ((x = m.match(/weather(?: in| at)? ([a-z ]+)?/)) && /weather|kaalavastha/.test(m)) {
    const city = (x[1] || S.profile.place || "Kozhikode").trim();
    return await weatherText(city);
  }
  if ((x = m.match(/wikipedia (.+)/)) || (x = m.match(/(?:who is|what is|aaraanu|enthaanu) (.+)/))) {
    return await wikiText(x[1].replace(/\?$/, ""));
  }
  if ((x = m.match(/([\d\s+\-*/().%]+)/)) && /[+\-*/]/.test(m) && /\d/.test(m) &&
      (/(ethra|calculate|calculator|=|\?)/.test(m) || /^[\d\s+\-*/().%]+$/.test(m))) {
    try {
      const expr = x[1].trim();
      if (/^[\d\s+\-*/().%]+$/.test(expr)) {
        const val = Function('"use strict";return(' + expr + ")")();
        if (isFinite(val)) return expr + " = " + Math.round(val * 1000) / 1000;
      }
    } catch {}
  }
  if ((x = raw.match(/padikku[, ]+(?:ente )?(.+?) (.+?) aanu/i))) {
    S.facts[x[1].trim().toLowerCase()] = x[2].trim(); save();
    return "Padichu. Ninte " + x[1].trim() + " " + x[2].trim() + " aanennu njan orkunnu.";
  }
  if ((x = m.match(/ente (.+?) entha/)) && S.facts[x[1].trim()]) {
    return "Ninte " + x[1].trim() + " " + S.facts[x[1].trim()] + " aanu. Njan orthu vechittundu.";
  }
  const filled = autoFillProfile(m);
  if (filled) return "Sheri, ninte " + filled + " profile-il save cheythu.";
  if (/joke|thamasam/.test(m)) return pick(JOKES);
  if (/song|paattu|pattu/.test(m)) return pick(SONGS);
  if (/katha|story/.test(m)) return pick(STORIES);
  if (/movie|cinema suggest/.test(m)) return "Oru nalla Malayalam movie: " + pick(MOVIES);
  if (/motivation|dhairyam/.test(m)) return pick(QUOTES);
  if (/creator|undakkiyath|srishtichath/.test(m)) return "Enne undakkiyathu Aabith aanu. Aabith aanu ente creator, eppozhum.";
  if (/bored|maduthu/.test(m)) return "Bored aano? Offline mode-il oru game kalikkam, allenkil joke parayam.";
  if (/tired|kshenam|thalarnnu/.test(m)) return "Kshenam aano? Kurachu vellam kudichu rest edukku. Njan ivide undu.";
  if (/food (tharu|kodukku)|vishakkunnu/.test(m)) { careAction("food"); return "Food kazhichu, nanni."; }
  return null;
}
async function weatherText(city) {
  try {
    const g = await (await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) + "&count=1")).json();
    if (!g.results?.length) return city + " enna sthalam kandilla. Vere peru try cheyyu.";
    const { latitude, longitude, name } = g.results[0];
    const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`)).json();
    const codes = { 0: "clear sky", 1: "mostly clear", 2: "partly cloudy", 3: "cloudy", 45: "fog",
      51: "light drizzle", 61: "rain", 63: "rain", 65: "heavy rain", 80: "rain showers", 95: "thunderstorm" };
    return name + "-il ippo " + Math.round(w.current.temperature_2m) + " degree, " +
      (codes[w.current.weather_code] || "normal weather") + " aanu.";
  } catch { return "Weather edukkan internet venam. Connection check cheyyu."; }
}
async function wikiText(topic) {
  try {
    const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" +
      encodeURIComponent(topic.trim().replace(/\s+/g, "_")));
    if (!r.ok) return topic + "-ne kurichu Wikipedia-il kandilla.";
    const d = await r.json();
    return (d.extract || "Details kittiyilla.").slice(0, 600);
  } catch { return "Wikipedia edukkan internet venam."; }
}

/* ---------- Gemini status ---------- */
function setGeminiStatus(state, detail) {
  geminiLabel = state === "connected" ? "Gemini Connected" :
    state === "error" ? "Gemini Error" : "Offline Mode";
  const cs = $("#chatStatus"); if (cs && !speaking) cs.textContent = "● " + geminiLabel;
  const gs = $("#geminiStatus");
  if (gs) gs.textContent = geminiLabel + (detail ? " — " + detail : "") +
    (state === "offline" ? " (.env-il GEMINI_API_KEY add cheythu server restart cheyyu)" : "");
}
async function refreshGeminiStatus() {
  try {
    const d = await (await fetch("/api/status")).json();
    setGeminiStatus(d.gemini_configured ? "connected" : "offline", d.model ? "model: " + d.model : "");
    return d;
  } catch { setGeminiStatus("error", "server connect aayilla"); return null; }
}

/* ---------- send flow ---------- */
let liveLoop = false;
async function sendMessage(text, speakReply = true) {
  text = (text || "").trim();
  if (!text) return;
  pushMsg("user", text);
  S.counts.talk++; S.daily.counts.talk++;
  const msgKey = normalizeTranscript(text);
  if (!S.xpDay.msgs.includes(msgKey)) { S.xpDay.msgs.push(msgKey); S.lastMsg = msgKey; addXP(1, "chat"); }
  save(); renderMissions();
  const typing = document.createElement("div");
  typing.className = "typing"; typing.textContent = "...";
  $("#messages").appendChild(typing); window.scrollTo(0, document.body.scrollHeight);
  const started = Date.now();
  let reply = await handleCommand(text);
  if (reply === null) {
    try {
      const c = activeChat();
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: c.msgs.slice(-9, -1) }) });
      const d = await r.json();
      reply = d.reply || "Enikku ippo marupadi illa.";
      if (d.gemini_error) { setGeminiStatus("error", d.gemini_error); toast("Gemini error: " + d.gemini_error + " — offline reply thannu"); }
      else if (d.source === "gemini") setGeminiStatus("connected");
      else refreshGeminiStatus();
    } catch { reply = "Server connect aayilla. Pakshe njan ivide undu, joke chodichu nokku."; }
  }
  const wait = Math.max(0, 900 - (Date.now() - started));
  setTimeout(() => {
    typing.remove(); pushMsg("zella", reply);
    if (speakReply) speak(reply, () => { if (liveLoop) startListening(true); });
    else if (liveLoop) startListening(true);
  }, wait);
}
$("#sendBtn").onclick = () => { const v = $("#msgInput").value; $("#msgInput").value = ""; sendMessage(v); };
$("#msgInput").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#sendBtn").click(); });
$$(".chip").forEach((c) => c.onclick = () => sendMessage(c.textContent));

/* attach + image tab */
let pendingImage = "";
$("#attachBtn").onclick = () => $("#attachBar").classList.toggle("hidden");
$("#attachGallery").onclick = () => $("#fileInput").click();
$("#attachFile").onclick = () => $("#fileInput").click();
$("#attachCamera").onclick = () => $("#cameraInput").click();
function onAttach(file, input) {
  if (!file || input?.dataset.mode === "image") return;
  if (file.type.startsWith("image/")) readImage(file, (data) => {
    pushMsg("user", "", data);
    setTimeout(() => { const r = "Photo kandu. Nalla photo aanu! Wallpaper aakkan Image tab-il pokam.";
      pushMsg("zella", r); speak(r); }, 600);
  });
  else { pushMsg("user", "File: " + file.name);
    setTimeout(() => pushMsg("zella", "File kitti: " + file.name), 500); }
  $("#attachBar").classList.add("hidden");
}
$("#fileInput").onchange = (e) => onAttach(e.target.files[0], e.target);
$("#cameraInput").onchange = (e) => onAttach(e.target.files[0], e.target);
$("#imgGallery").onclick = () => { $("#fileInput").dataset.mode = "image"; $("#fileInput").click(); };
$("#imgCamera").onclick = () => { $("#cameraInput").dataset.mode = "image"; $("#cameraInput").click(); };
["fileInput", "cameraInput"].forEach((id) => $("#" + id).addEventListener("change", (e) => {
  if (e.target.dataset.mode === "image" && e.target.files[0]) {
    readImage(e.target.files[0], (data) => {
      pendingImage = data;
      $("#imgPreview").src = data; $("#imgPreview").classList.remove("hidden");
    });
    e.target.dataset.mode = "";
  }
}));
$("#imgWallpaper").onclick = () => {
  if (!pendingImage) { toast("Aadyam photo select cheyyu"); return; }
  S.wallpaper.data = pendingImage; save(); applyTheme(); toast("Wallpaper set cheythu");
};
$("#imgSendChat").onclick = () => {
  if (!pendingImage) { toast("Aadyam photo select cheyyu"); return; }
  show("chat"); pushMsg("user", "", pendingImage);
  setTimeout(() => pushMsg("zella", "Photo chat-il ayachu. Nalla photo!"), 500);
};
$("#imgRemove").onclick = () => { pendingImage = ""; $("#imgPreview").classList.add("hidden"); };

/* ---------- speech recognition ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer = null;
function listenOnce(onResult, lang = "ml-IN") {
  if (!SR) { toast("Ee browser-il voice input illa. Chrome try cheyyu."); onResult(""); return; }
  const r = new SR(); recognizer = r;
  r.lang = lang; r.interimResults = true; r.maxAlternatives = 5;
  setVoiceUI("Listening...");
  let finalText = "", finished = false;
  const finish = () => { if (finished) return; finished = true; setVoiceUI(""); onResult(finalText.trim()); };
  r.onresult = (e) => {
    let interim = "";
    for (const res of e.results) {
      if (res.isFinal) finalText += res[0].transcript;
      else interim += res[0].transcript;
    }
    $("#voiceText").value = finalText || interim;
    $("#msgInput").value = finalText || interim;
  };
  r.onerror = finish;
  r.onend = finish;
  try { r.start(); } catch { finish(); }
}
let emptyTries = 0;
function startListening(autoSend) {
  listenOnce((text) => {
    if (!text) {
      if (liveLoop && ++emptyTries < 3) setTimeout(() => liveLoop && startListening(true), 600);
      else if (liveLoop) { liveLoop = false; emptyTries = 0; syncLiveBtn(); toast("Shabdam kettilla, live loop nirthi"); }
      return;
    }
    emptyTries = 0;
    if (/^(stop|nirthu|mathi)$/.test(normalizeTranscript(text))) {
      liveLoop = false; syncLiveBtn(); toast("Live loop nirthi"); return;
    }
    $("#voiceText").value = text;
    if (autoSend) sendMessage(text);
  });
}
$("#micBtn").onclick = () => { show("voice"); startListening(false); };
$("#voiceMic").onclick = () => startListening(false);
$("#voiceSend").onclick = () => { const v = $("#voiceText").value; $("#voiceText").value = ""; show("chat"); sendMessage(v); };
function syncLiveBtn() { $("#liveBtn").innerHTML = icon(liveLoop ? "stop" : "repeat") + (liveLoop ? "Live Stop" : "Live Loop"); }
$("#liveBtn").onclick = () => {
  liveLoop = !liveLoop; syncLiveBtn();
  if (liveLoop) { speak("Live loop thudangi. Samsaarikkuka.", () => liveLoop && startListening(true)); }
  else { speechSynthesis.cancel(); recognizer && recognizer.stop(); }
};
$("#stopVoiceBtn").onclick = () => {
  liveLoop = false; syncLiveBtn();
  speechSynthesis.cancel(); recognizer && recognizer.stop(); setVoiceUI("");
};
function syncVoiceControls() {
  $("#voiceSelect").value = S.settings.voice; $("#setVoiceSelect").value = S.settings.voice;
  $("#speedSelect").value = String(S.settings.speed); $("#setSpeedSelect").value = String(S.settings.speed);
  $("#voiceOnToggle").checked = S.settings.voiceOn;
}
["#voiceSelect", "#setVoiceSelect"].forEach((id) => $(id).onchange = (e) => {
  S.settings.voice = e.target.value; save(); syncVoiceControls(); speak("Hai Aabith, njan Zella aanu.");
});
["#speedSelect", "#setSpeedSelect"].forEach((id) => $(id).onchange = (e) => {
  S.settings.speed = +e.target.value; save(); syncVoiceControls(); speak("Speed maatti.");
});
$("#voiceOnToggle").onchange = (e) => {
  S.settings.voiceOn = e.target.checked; save();
  if (!e.target.checked) speechSynthesis.cancel();
  toast(e.target.checked ? "Voice replies ON" : "Voice replies OFF");
};
$("#geminiTestBtn").onclick = async () => {
  $("#geminiTestOut").textContent = "Test cheyyunnu...";
  try {
    const d = await (await fetch("/api/gemini/test")).json();
    if (d.ok) { setGeminiStatus("connected", d.model || ""); $("#geminiTestOut").textContent = "Gemini Connected. Reply: " + (d.reply || ""); }
    else { setGeminiStatus(d.error && d.error.includes(".env") ? "offline" : "error", d.error || "");
      $("#geminiTestOut").textContent = "Gemini connect aayilla: " + (d.error || "unknown error"); }
  } catch { setGeminiStatus("error", "server connect aayilla"); $("#geminiTestOut").textContent = "Server connect aayilla."; }
};

/* call / video mock */
function callScreen(video) {
  const started = Date.now();
  openModal(video ? "Video Call" : "Voice Call", `<div style="text-align:center">
    ${video ? `<video class="cam" id="callVideo" autoplay playsinline muted></video>` :
      `<img class="avatar-lg skin-avatar" src="${window.ZELLA_AVATAR || '/static/zella-avatar.jpg'}">`}
    <h3>Zella</h3><p class="muted" id="callTime">00:00</p>
    <p id="callCaption" class="muted">Samsaarikkuka...</p>
    <div class="row"><button class="btn primary" id="callTalk">${icon("mic")}Samsaarikkuka</button>
    <button class="btn soft danger" id="callEnd">End Call</button></div></div>`);
  applySkin();
  const tick = setInterval(() => {
    const el = $("#callTime"); if (!el) { clearInterval(tick); return; }
    const s = Math.floor((Date.now() - started) / 1000);
    el.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }, 500);
  if (video && navigator.mediaDevices) {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((st) => { camStream = st; const v = $("#callVideo"); if (v) v.srcObject = st; })
      .catch(() => { const c = $("#callCaption"); if (c) c.textContent = "Camera permission illa, voice mathram."; });
  }
  speak("Hai Aabith, njan kelkkunnundu.");
  $("#callTalk").onclick = () => listenOnce(async (text) => {
    if (!text) return;
    $("#callCaption").textContent = "Nee: " + text;
    const reply = (await handleCommand(text)) || "Sheri Aabith, njan kettirikkunnu.";
    $("#callCaption").textContent = "Zella: " + reply; speak(reply);
  });
  $("#callEnd").onclick = () => { clearInterval(tick); speechSynthesis.cancel(); closeModal(); toast("Call end cheythu"); };
}
$("#callBtn").onclick = () => callScreen(false);
$("#videoBtn").onclick = () => callScreen(true);

/* floating avatar: drag + tap greet */
(function () {
  const el = $("#floatAvatar"); let drag = null, moved = false;
  el.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop }; moved = false;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const nx = e.clientX - drag.x, ny = e.clientY - drag.y;
    if (Math.abs(nx - el.offsetLeft) + Math.abs(ny - el.offsetTop) > 4) moved = true;
    el.style.left = Math.max(0, Math.min(innerWidth - 70, nx)) + "px";
    el.style.top = Math.max(0, Math.min(innerHeight - 70, ny)) + "px";
    el.style.right = "auto"; el.style.bottom = "auto";
  });
  el.addEventListener("pointerup", () => {
    if (drag && !moved) speak(wishNow().label + " " + (S.profile.name || "Aabith") + ", njan Zella aanu. Entha vishesham?");
    drag = null;
  });
})();

/* ---------- tools: email / CV / weather / reminders ---------- */
const MOCK_EMAILS = [
  { from: "YouTube", email: "noreply@youtube.com", subject: "Ninte video-kku puthiya comments", body: "Hai Aabith, ninte puthiya cinema edit-inu aalukal nalla comments ittittundu. Kaanan YouTube thurakku." },
  { from: "Instagram", email: "no-reply@instagram.com", subject: "Puthiya followers", body: "Ninte AEMP4 account-ilekku puthiya followers vannittundu. Cinema edits ellavarkkum ishtam aanu." },
  { from: "Zella Team", email: "hello@zella.app", subject: "Welcome to ZELLA", body: "Hai Aabith, ZELLA ready aanu. Offline mode-il enne care cheythu level up aakku, online mode-il ennodu samsaarikkuka." },
];
function openEmail() {
  openModal("Email Inbox", MOCK_EMAILS.map((e, i) =>
    `<div class="email-item" data-i="${i}"><b>${esc(e.from)}</b> — ${esc(e.subject)}
     <div class="muted small">${esc(e.body.slice(0, 70))}...</div></div>`).join("") +
    `<div class="row" style="margin-top:1rem"><button class="btn primary" id="newDraft">${icon("pen")}New Draft</button>
     <button class="btn soft" id="savedDrafts">Saved Drafts (${S.drafts.length})</button>
     <button class="btn soft" id="sentList">Sent (${S.sent.length})</button></div>
     <p class="muted small">Ithu mock inbox aanu. Real Gmail pinnedu connect cheyyam.</p>`);
  $$(".email-item").forEach((el) => el.onclick = () => {
    const e = MOCK_EMAILS[+el.dataset.i];
    openModal(e.subject, `<p><b>From:</b> ${esc(e.from)}</p><p>${esc(e.body)}</p>
      <div class="row"><button class="btn primary" id="readMail">${icon("volume")}Read Aloud</button>
      <button class="btn soft" id="replyMail">${icon("reply")}Reply Draft</button></div>`);
    $("#readMail").onclick = () => speak(e.subject + ". " + e.body);
    $("#replyMail").onclick = () => openEmailDraft({ to: e.email, subject: "Re: " + e.subject, body: "" });
  });
  $("#newDraft").onclick = () => openEmailDraft();
  $("#savedDrafts").onclick = () => {
    openModal("Saved Drafts", S.drafts.length ? S.drafts.map((d, i) =>
      `<div class="email-item draft-item" data-i="${i}"><b>${esc(d.subject || "(no subject)")}</b>
       <div class="muted small">To: ${esc(d.to)}</div></div>`).join("")
      : "<p class='muted'>Drafts illa</p>");
    $$(".draft-item").forEach((el) => el.onclick = () => openEmailDraft(S.drafts[+el.dataset.i], +el.dataset.i));
  };
  $("#sentList").onclick = () => {
    openModal("Sent Emails", S.sent.length ? S.sent.map((d, i) =>
      `<div class="email-item sent-item" data-i="${i}"><b>${esc(d.subject || "(no subject)")}</b>
       <div class="muted small">To: ${esc(d.to)} · ${esc(new Date(d.time).toLocaleString())}</div></div>`).join("")
      : "<p class='muted'>Sent emails illa</p>");
    $$(".sent-item").forEach((el) => el.onclick = () => {
      const d = S.sent[+el.dataset.i];
      openModal(d.subject || "Email", `<p><b>To:</b> ${esc(d.to)}</p><p>${esc(d.body)}</p>
        <button class="btn soft" onclick="closeModal()">Close</button>`);
    });
  };
}
function openEmailDraft(draft = {}, index = -1) {
  openModal("Email Draft", `
    <label>To (email)<input id="dTo" type="email" value="${esc(draft.to || "")}" placeholder="name@example.com"></label>
    <label>Subject<input id="dSubject" value="${esc(draft.subject || "")}"></label>
    <label>Body<textarea id="dBody" rows="6">${esc(draft.body || "")}</textarea></label>
    <div class="row"><button class="btn soft" id="dVoice">${icon("mic")}Voice-il parayu</button>
    <button class="btn soft" id="dSave">Save Draft</button></div>
    <div class="row" style="margin-top:.6rem"><button class="btn primary" id="dSend">Send</button>
    <button class="btn soft danger" id="dDiscard">Discard</button></div>`);
  const get = () => ({ to: $("#dTo").value.trim(), subject: $("#dSubject").value.trim(), body: $("#dBody").value.trim() });
  $("#dVoice").onclick = () => {
    const field = !$("#dTo").value.trim() ? "#dTo" : !$("#dSubject").value.trim() ? "#dSubject" : "#dBody";
    toast(field === "#dTo" ? "Email address parayu" : field === "#dSubject" ? "Subject parayu" : "Body parayu");
    listenOnce((t) => { if (t) $(field).value = field === "#dBody" ? ($(field).value + " " + t).trim() : t.replace(/\s+/g, ""); });
  };
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  $("#dSave").onclick = () => {
    const d = get();
    if (d.to && !validEmail(d.to)) { toast("Sheriyaya email address adikku"); return; }
    if (index >= 0) S.drafts[index] = d; else S.drafts.push(d);
    save(); toast("Draft save cheythu"); openEmail();
  };
  $("#dDiscard").onclick = () => {
    if (index >= 0) { S.drafts.splice(index, 1); save(); }
    toast("Draft discard cheythu"); openEmail();
  };
  $("#dSend").onclick = () => {
    const d = get();
    if (!validEmail(d.to)) { toast("Sheriyaya email address adikku (name@example.com)"); return; }
    if (!d.subject) { toast("Subject venam"); return; }
    if (!d.body) { toast("Body venam"); return; }
    openModal("Send cheyyatte?", `<p><b>To:</b> ${esc(d.to)}</p><p><b>Subject:</b> ${esc(d.subject)}</p>
      <p>${esc(d.body)}</p><div class="row">
      <button class="btn primary" id="sendYes">Yes, send cheyyu</button>
      <button class="btn soft" id="sendNo">No</button></div>`);
    $("#sendNo").onclick = () => openEmailDraft(d, index);
    $("#sendYes").onclick = () => {
      S.sent.push({ ...d, time: new Date().toISOString() });
      if (index >= 0) S.drafts.splice(index, 1);
      save(); closeModal(); toast("Email ayachu (mock)"); speak("Email ayachu.");
    };
  };
}
function openWeather() {
  openModal("Weather", `<label>City<input id="wCity" value="${esc(S.profile.place || "Kozhikode")}"></label>
    <button class="btn primary" id="wGo">Weather kaanikku</button><p id="wOut"></p>`);
  $("#wGo").onclick = async () => {
    $("#wOut").textContent = "Nokkunnu...";
    const t = await weatherText($("#wCity").value.trim() || "Kozhikode");
    $("#wOut").textContent = t; speak(t);
  };
}
function openReminders() {
  openModal("Reminders", `
    <label>Reminder<input id="rText" placeholder="entha ormmikkanam"></label>
    <label>Time<input id="rTime" type="datetime-local"></label>
    <button class="btn primary" id="rAdd">Add Reminder</button>
    <div id="rList" style="margin-top:1rem">${reminderHTML()}</div>`);
  $("#rAdd").onclick = () => {
    const text = $("#rText").value.trim(), time = $("#rTime").value;
    if (!text || !time) { toast("Text-um time-um venam"); return; }
    S.reminders.push({ text, time: new Date(time).getTime(), done: false });
    save(); openReminders(); toast("Reminder set cheythu");
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
  };
  bindReminderDelete();
}
function reminderHTML() {
  if (!S.reminders.length) return "<p class='muted'>Reminders illa</p>";
  return S.reminders.map((r, i) => `<div class="mission"><span>${icon(r.done ? "check" : "clock")}</span>
    <div class="grow">${esc(r.text)}<span class="muted small">${new Date(r.time).toLocaleString()}</span></div>
    <button class="icon-btn r-del" data-i="${i}" aria-label="Delete">${icon("trash")}</button></div>`).join("");
}
function bindReminderDelete() {
  $$(".r-del").forEach((b) => b.onclick = () => { S.reminders.splice(+b.dataset.i, 1); save(); openReminders(); });
}
setInterval(() => {
  let changed = false;
  S.reminders.forEach((r) => {
    if (!r.done && Date.now() >= r.time) {
      r.done = true; changed = true;
      toast("Reminder: " + r.text); speak("Reminder. " + r.text);
      if ("Notification" in window && Notification.permission === "granted")
        new Notification("ZELLA Reminder", { body: r.text });
    }
  });
  if (changed) save();
}, 20000);

function openCV() {
  const cv = S.cv || { name: S.profile.name, job: "", place: S.profile.place,
    phone: S.profile.phone, email: "", education: "", skills: "", experience: "", template: "rose" };
  openModal("CV Maker", `
    <label>Full Name<input id="cvName" value="${esc(cv.name)}"></label>
    <label>Job / Role<input id="cvJob" value="${esc(cv.job)}" placeholder="Video Editor"></label>
    <label>Place<input id="cvPlace" value="${esc(cv.place)}"></label>
    <label>Phone<input id="cvPhone" value="${esc(cv.phone)}"></label>
    <label>Email<input id="cvEmail" value="${esc(cv.email)}"></label>
    <label>Education<textarea id="cvEdu" rows="2">${esc(cv.education)}</textarea></label>
    <label>Skills / Tools<textarea id="cvSkills" rows="2">${esc(cv.skills)}</textarea></label>
    <label>Experience<textarea id="cvExp" rows="3">${esc(cv.experience)}</textarea></label>
    <label>Template<select id="cvTemplate">
      <option value="rose" ${cv.template === "rose" ? "selected" : ""}>Rose</option>
      <option value="modern" ${cv.template === "modern" ? "selected" : ""}>Modern Blue</option>
      <option value="classic" ${cv.template === "classic" ? "selected" : ""}>Classic</option></select></label>
    <div class="row"><button class="btn primary" id="cvPreviewBtn">Preview</button>
    <button class="btn soft" id="cvSaveBtn">Save Draft</button></div>
    <div id="cvOut" style="margin-top:1rem"></div>`);
  const get = () => ({ name: $("#cvName").value.trim(), job: $("#cvJob").value.trim(),
    place: $("#cvPlace").value.trim(), phone: $("#cvPhone").value.trim(), email: $("#cvEmail").value.trim(),
    education: $("#cvEdu").value.trim(), skills: $("#cvSkills").value.trim(),
    experience: $("#cvExp").value.trim(), template: $("#cvTemplate").value });
  $("#cvSaveBtn").onclick = () => { S.cv = get(); save(); toast("CV draft save cheythu"); };
  $("#cvPreviewBtn").onclick = () => {
    const d = get(); S.cv = d; save();
    if (!d.name) { toast("Name venam"); return; }
    const sec = (t, v) => v ? `<h3>${t}</h3><p>${esc(v).replace(/\n/g, "<br>")}</p>` : "";
    $("#cvOut").innerHTML = `<div class="cv-preview ${d.template}">
      <h2>${esc(d.name)}</h2>
      ${d.job ? `<p><b>${esc(d.job)}</b></p>` : ""}
      <p>${[d.place, d.phone, d.email].filter(Boolean).map(esc).join(" · ")}</p>
      ${sec("Education", d.education)}${sec("Skills", d.skills)}${sec("Experience", d.experience)}
      </div>
      <div class="row no-print" style="margin-top:.8rem">
      <button class="btn primary" id="cvPrint">${icon("file")}Download / Print PDF</button></div>
      <p class="muted small no-print">Print screen-il "Save as PDF" select cheyyu.</p>`;
    $("#cvPrint").onclick = () => window.print();
  };
}
$$(".tool-open").forEach((b) => b.onclick = () => {
  closeDrawer();
  ({ email: openEmail, cv: openCV, weather: openWeather, reminders: openReminders })[b.dataset.tool]();
});

/* ---------- face register / verify ---------- */
let camStream = null, faceModels = null;
function stopCamera() {
  if (camStream) { camStream.getTracks().forEach((t) => t.stop()); camStream = null; }
}
async function loadFaceModels() {
  if (!window.faceapi) return false;
  if (!faceModels) {
    const url = "https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js@master/weights";
    faceModels = Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(url),
      faceapi.nets.faceLandmark68Net.loadFromUri(url),
      faceapi.nets.faceRecognitionNet.loadFromUri(url),
    ]).then(() => true).catch(() => false);
  }
  return faceModels;
}
function faceFlow(mode) { /* descriptor only; never saves a photo, never self-confirm */
  return new Promise((resolve) => {
    let settled = false;
    const done = (v) => { if (!settled) { settled = true; resolve(v); } };
    openModal(mode === "register" ? "Face Register" : "Face Verify", `
      <video class="cam" id="faceVideo" autoplay playsinline muted></video>
      <p class="muted small" id="faceMsg">Camera nokki nikkuka, nalla light venam.</p>
      <div class="row"><button class="btn primary" id="faceCapture" disabled>${mode === "register" ? "Capture & Save" : "Verify"}</button>
      <button class="btn soft" id="faceCancel">Cancel</button></div>`);
    const video = $("#faceVideo"), msg = $("#faceMsg"), capBtn = $("#faceCapture");
    if (!navigator.mediaDevices?.getUserMedia) {
      msg.textContent = "Ee browser-il camera illa. Chrome-il try cheyyu.";
    } else {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
        .then((st) => { camStream = st; video.srcObject = st; capBtn.disabled = false; })
        .catch(() => { msg.textContent = "Camera permission kittiyilla. Browser settings-il allow cheythu veendum try cheyyu."; });
    }
    $("#faceCancel").onclick = () => { closeModal(); done(false); };
    capBtn.onclick = async () => {
      if (!video.videoWidth) { msg.textContent = "Camera ready alla. Kurachu wait cheythu veendum try cheyyu."; return; }
      capBtn.disabled = true; msg.textContent = "Face nokkunnu...";
      if (!(await loadFaceModels())) {
        msg.textContent = "Face model load aayilla (internet venam). Connection check cheythu Retry amarthu.";
        capBtn.disabled = false; capBtn.textContent = "Retry"; faceModels = null; return;
      }
      const c = document.createElement("canvas");
      c.width = video.videoWidth; c.height = video.videoHeight;
      c.getContext("2d").drawImage(video, 0, 0, c.width, c.height);
      let desc = null;
      try {
        const r = await faceapi.detectSingleFace(c, new faceapi.TinyFaceDetectorOptions())
          .withFaceLandmarks().withFaceDescriptor();
        if (r) desc = Array.from(r.descriptor);
      } catch {}
      if (!desc) {
        msg.textContent = "Face kandilla. Nalla light-il camera nokki veendum try cheyyu.";
        capBtn.disabled = false; return;
      }
      if (mode === "register") {
        S.faceDesc = { desc }; save(); closeModal(); renderRegStatus();
        toast("Face register cheythu"); speak("Face register cheythu."); done(true); return;
      }
      const saved = S.faceDesc;
      if (!saved?.desc) { closeModal(); toast("Face register cheythittilla"); done(false); return; }
      let sum = 0;
      saved.desc.forEach((v, i) => { sum += (v - desc[i]) ** 2; });
      closeModal();
      if (Math.sqrt(sum) < 0.5) { toast("Hai Aabith! Mukham thiricharinju"); done(true); }
      else { strangerBlock(); done(false); }
    };
  });
}
function strangerBlock() {
  openModal("You are not Aabith!",
    `<p style="color:#d32f2f;font-weight:700">Ee mukham / shabdam register cheythathalla.</p>
     <p class="muted">Chat, memory, email onnum kaanan pattilla.</p>
     <button class="btn primary" onclick="closeModal()">OK</button>`);
  speak("You are not Aabith.");
}

/* ---------- voice register / verify ---------- */
function voiceFlow(mode) {
  return new Promise((resolve) => {
    openModal(mode === "register" ? "Voice Register" : "Voice Verify", `
      <p>Parayu: <b>"Hai Zella njan Aabith aanu"</b></p>
      <p class="muted" id="voiceFlowMsg">Ready aakumbol button amarthu</p>
      <div class="row"><button class="btn primary" id="voiceFlowBtn">${icon("mic")}Kelu</button>
      <button class="btn soft" id="voiceFlowCancel">Cancel</button></div>`);
    $("#voiceFlowCancel").onclick = () => { closeModal(); resolve(false); };
    $("#voiceFlowBtn").onclick = () => {
      $("#voiceFlowMsg").textContent = "Kelkkunnu... parayu";
      listenOnce((text) => {
        const norm = normalizeTranscript(text);
        const ok = /(aabith|abith|abit|aabid)/.test(norm);
        if (ok) {
          if (mode === "register") { S.voiceReg = true; save(); renderRegStatus(); toast("Voice register cheythu"); }
          else toast("Shabdam thiricharinju, hai Aabith!");
          closeModal(); resolve(true);
        } else if (mode === "verify" && text) {
          closeModal(); strangerBlock(); resolve(false);
        } else {
          $("#voiceFlowMsg").textContent = "Kettilla: \"" + (text || "...") + "\" — veendum parayu: Hai Zella njan Aabith aanu";
        }
      });
    };
  });
}
function renderRegStatus() {
  $("#regStatus").textContent =
    "Face: " + (S.faceDesc ? "Registered" : "Register cheythittilla") +
    " · Voice: " + (S.voiceReg ? "Registered" : "Register cheythittilla");
  $("#faceBtn").innerHTML = icon("smile") + (S.faceDesc ? "Face Verify" : "Face Register");
  $("#voiceBtn").innerHTML = icon("mic") + (S.voiceReg ? "Voice Verify" : "Voice Register");
  fillProfile();
}
$("#faceBtn").onclick = () => faceFlow(S.faceDesc ? "verify" : "register");
$("#voiceBtn").onclick = () => voiceFlow(S.voiceReg ? "verify" : "register");
$("#faceReBtn").onclick = () => faceFlow("register");
$("#voiceReBtn").onclick = () => voiceFlow("register");

/* ---------- login ---------- */
const isRegistered = () => !!(S.faceDesc || S.voiceReg);
async function verifyIdentity() {
  if (!S.settings.security) return true;
  if (S.faceDesc && !(await faceFlow("verify"))) return false;
  if (S.voiceReg && !(await voiceFlow("verify"))) return false;
  return true;
}
async function enterApp() {
  if (!(await verifyIdentity())) { S.loggedIn = false; save(); show("login"); return; }
  S.loggedIn = true; save(); show("home"); refreshGeminiStatus();
  speak(wishNow().label + " " + (S.profile.name || "Aabith") + ", welcome back.");
}
$("#continueBtn").onclick = async () => {
  const name = $("#loginName").value.trim(), phone = $("#loginPhone").value.trim();
  if (!name) { $("#loginError").textContent = "Name adikku"; return; }
  if (!/^\d{10}$/.test(phone)) { $("#loginError").textContent = "Phone number 10 digit venam"; return; }
  $("#loginError").textContent = "";
  const profileDiffers = (S.profile.name && S.profile.name !== name) ||
    (S.profile.phone && S.profile.phone !== phone);
  if (isRegistered() && profileDiffers && !(await verifyIdentity())) {
    $("#loginError").textContent = "Profile maattan verification venam.";
    return;
  }
  S.profile.name = name; S.profile.phone = phone; save();
  enterApp();
};
$("#googleBtn").onclick = () => {
  openModal("Continue with Google", `
    <p class="muted">Mock Google login aanu. Real Google login pinnedu OAuth vechu connect cheyyam.</p>
    <button class="wide-btn" id="gAccount">${icon("user")}Aabith — aabith@gmail.com</button>
    <button class="wide-btn" onclick="closeModal()">Cancel</button>`);
  $("#gAccount").onclick = () => {
    closeModal();
    if (!/^\d{10}$/.test(S.profile.phone || "")) {
      $("#loginError").textContent = "Aadyam name-um 10-digit phone-um adichu Continue cheyyu.";
      show("login"); return;
    }
    if (!S.profile.name) S.profile.name = "Aabith";
    $("#loginName").value = S.profile.name; $("#loginPhone").value = S.profile.phone;
    save(); enterApp();
  };
};

/* ---------- init ---------- */
function init() {
  applyTheme(); applySkin(); renderXP(); renderSkins(); renderMissions(); renderMeters();
  $("#loginName").value = S.profile.name; $("#loginPhone").value = S.profile.phone;
  syncVoiceControls(); syncLiveBtn(); renderGameChances();
  renderRegStatus(); decayCare(); renderMeters(); updateVoiceWarning(); refreshGeminiStatus();
  if ("speechSynthesis" in window) speechSynthesis.getVoices();
  if (S.loggedIn && isRegistered() && S.settings.security) {
    S.loggedIn = false; save(); show("login");
    $("#loginError").textContent = "Veendum verify cheyyanam: Continue amarthu, face/voice check varum.";
  } else show(S.loggedIn ? "home" : "login");
}
init();
