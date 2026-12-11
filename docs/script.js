"use strict";
const $ = (s) => document.querySelector(s);

/* ---------- icons (inline SVG line icons) ---------- */
const I = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  heart:'<path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 12C19 16.4 12 21 12 21z"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/>',
  game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="11.5" r=".5"/><circle cx="18.5" cy="14" r=".5"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  shield:'<path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  tool:'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3z"/>',
  star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  hash:'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  zap:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n] || ""}</svg>`;

/* ---------- theme ---------- */
const themeBtn = $("#themeBtn");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem("zella-site-theme", t);
  themeBtn.innerHTML = icon(t === "dark" ? "sun" : "moon");
}
setTheme(localStorage.getItem("zella-site-theme") || "dark");
themeBtn.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

/* ---------- mobile nav ---------- */
$("#burgerBtn").innerHTML = icon("menu");
$("#burgerBtn").onclick = () => $("#navLinks").classList.toggle("open");
document.querySelectorAll("#navLinks a").forEach((a) => a.onclick = () => $("#navLinks").classList.remove("open"));

/* ---------- marquee ---------- */
const words = ["ONLINE MODE","OFFLINE MODE","MALAYALAM VOICE","FACE SECURITY","XP LEVELS","MINI GAMES","MEMORY","CV MAKER"];
const strip = words.map((w) => `<span>${w} <b>·</b></span>`).join("");
$("#marqueeTrack").innerHTML = strip + strip;

/* ---------- mode cards ---------- */
const modes = [
  ["chat","Online Mode","Gemini chat, live voice, app controls and tools.","#online"],
  ["heart","Offline Mode","Care for Zella, earn XP, level her up. No internet.","#offline"],
  ["mic","Voice","Talk in Manglish, hear clean Malayalam back.","#tutorial"],
  ["game","Game Guide","Levels, XP table and the 3 mini games.","#game"],
  ["book","Tutorial","Install from GitHub in 8 simple steps.","#tutorial"],
  ["user","Creator","Meet Aabith, the mind behind Zella.","#creator"]
];
$("#modeCards").innerHTML = modes.map(([ic,t,d,href],i) =>
  `<a class="card reveal" href="${href}"><span class="num">0${i+1} ——</span><div class="ic">${icon(ic)}</div><h3>${t}</h3><p>${d}</p></a>`).join("");

/* ---------- feature cards ---------- */
const features = [
  ["chat","Gemini Chat","Clean DeepAI-style chat with multiple conversations, search, attach and quick chips. No key? Her offline brain still replies."],
  ["mic","Live Malayalam Voice","Speak Manglish or Malayalam, edit before sending, and hear a clean female Malayalam voice. Live loop until you say stop."],
  ["heart","Care & Level Up","Talking Tom-style care — food, water, sleep, bath, play, talk. Hard levels, cooldowns and daily caps. No farming."],
  ["shield","Face / Voice Security","Face and voice register on your device only. A stranger gets blocked: \"You are not Aabith!\""],
  ["mail","Email Drafting + CV Maker","Draft emails by voice or text — sent only after your Yes. Build a CV step by step and print it as PDF."],
  ["tool","Tools & Brain","Weather, reminders, calculator, Wikipedia, padikku memory, jokes, songs, stories, movie picks and motivation."]
];
$("#featureCards").innerHTML = features.map(([ic,t,d],i) =>
  `<article class="card reveal"><span class="num">0${i+1} ——</span><div class="ic">${icon(ic)}</div><h3>${t}</h3><p>${d}</p></article>`).join("");

/* ---------- install steps ---------- */
const steps = [
  ["Open the GitHub repo","github.com/its-me-aabith/zella-malayali-ai-friend"],
  ["Download Zella","Code → Download ZIP and extract, or git clone the repo."],
  ["Install requirements","In the folder terminal: <code>pip install -r requirements.txt</code>"],
  ["Add your Gemini key","Copy .env.example to .env and add <code>GEMINI_API_KEY</code>. Optional — offline works without it. Never share your key."],
  ["Run the app","<code>python app.py</code>"],
  ["Open in browser","Go to <code>127.0.0.1:5000</code> — Chrome is best for camera and mic."],
  ["Login + register","Name and 10-digit phone, then Face Register and Voice Register: \"Hai Zella njan Aabith aanu.\""],
  ["Choose a mode","Offline to care and level up, Online to chat and talk."]
];
$("#installSteps").innerHTML = steps.map(([t,d]) => `<li class="reveal"><strong>${t}</strong>${d}</li>`).join("");

const commands = ["YouTube thurakku","Joke parayu","Katha parayu","Padikku ente favourite colour pink aanu","Ente favourite colour entha?","Weather parayu","Reminder set cheyyu","CV make cheyyu","Song paadu","Good night"];
$("#commandChips").innerHTML = commands.map((c) => `<span class="chip">"${c}"</span>`).join("");

/* ---------- levels ---------- */
const levels = [
  ["Lv.1","New","0 XP","Classic skin"],
  ["Lv.2","Friend","150 XP","Pink Bow skin"],
  ["Lv.3","Smart","350 XP","Star skin"],
  ["Lv.4","Max Zella","600 XP","Golden Crown skin"]
];
$("#levelCards").innerHTML = levels.map(([lv,name,xp,skin]) =>
  `<article class="card reveal"><span class="num">${lv}</span><div class="level-xp">${xp}</div><h3>${name}</h3><p>Unlocks: ${skin}</p></article>`).join("");

/* ---------- XP table ---------- */
const xpRows = [
  ["Care: food / sleep / bath / play","+4 XP each","Cooldown applies"],
  ["Care: water / talk","+2 XP each","Care cap 30 XP/day"],
  ["Main care missions (7)","+15 XP each","One-time, claim when done"],
  ["Daily missions (4)","+3 XP each","Reset midnight IST"],
  ["Chat messages","+1 XP each","Unique messages, cap 10/day"],
  ["Mini game wins","15 / 10 / 5 XP","3 XP wins per game per day"]
];
$("#xpTable").innerHTML = "<tr><th>Action</th><th>XP</th><th>Rule</th></tr>" +
  xpRows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");

/* ---------- mini games ---------- */
const games = [
  ["grid","Memory","Flip cards and match all 3 pairs. Remember where each card hides — fewer flips, faster win."],
  ["hash","Guess the Number","Zella picks a number from 1 to 100. Guess, and she tells you higher or lower until you find it."],
  ["zap","Reaction Test","Wait for green, then tap as fast as you can. Under 500ms wins — too early and you restart."]
];
$("#gameCards").innerHTML = games.map(([ic,t,d]) =>
  `<article class="card reveal"><div class="ic">${icon(ic)}</div><h3>${t}</h3><p>${d}</p><p><strong>XP:</strong> 15 / 10 / 5 for your first 3 wins each day.</p></article>`).join("");

/* ---------- demo chat ---------- */
const demoMsgs = $("#demoMsgs");
function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  demoMsgs.appendChild(div);
  demoMsgs.scrollTop = demoMsgs.scrollHeight;
}
function wishNow() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 21) return "Good evening";
  return "Good night";
}
const jokes = [
  "Teacher: Homework cheythille? Student: Cheythu miss, pakshe veettil vechu marannu. Teacher: Appol veedu evide? Student: Homework-inte aduthu thanne!",
  "Doctor: Nee daily exercise cheyyanam. Patient: Cheyyunnundu doctor, phone charge cheyyan daily ezhunelkkunnundu!",
  "Friend: Ninte phone battery ethra undu? Njan: 1%. Friend: Appol samsaaram nirtham. Njan: Athaanu njan aadyame paranjathu, charge cheyyan marannu!"
];
let jokeIdx = 0;
function demoReply(raw) {
  const m = raw.toLowerCase();
  if (/\b(hai|hi|hello|hey)\b/.test(m)) return `${wishNow()}! Njan Zella, ninte Malayali AI friend. Entha vishesham?`;
  if (/good (morning|afternoon|evening|night)/.test(m)) {
    const said = m.match(/good (morning|afternoon|evening|night)/)[0];
    const now = wishNow().toLowerCase();
    return said === now ? `${wishNow()}! Sughamano?` : `Hehe, ippol ${now.replace("good ","")} aanu. ${wishNow()}!`;
  }
  if (/joke/.test(m)) return jokes[jokeIdx++ % jokes.length];
  if (/created|creator|undakki|aara.*ninte|who made/.test(m)) return "Enne undaakkiyathu Aabith aanu, ente creator. AEMP4 visual creator. Instagram: @its.me_aabith_";
  if (/level|xp|game/.test(m)) return "Lv.1 New 0 XP, Lv.2 Friend 150, Lv.3 Smart 350, Lv.4 Max Zella 600. Care cheyyu, missions cheyyu, games jayikku — appol njan level up aakum!";
  if (/install|download|github|setup/.test(m)) return "GitHub-il ninnu download cheyyu: github.com/its-me-aabith/zella-malayali-ai-friend — pinne pip install, python app.py, athra thanne!";
  if (/voice|samsaar|paattu|song/.test(m)) return "Real app-il njan Malayalam voice-il samsaarikkum, paattum kathayum parayum. Ithu cheriya demo mathram aanu.";
  if (/bye|good ?night|pokaam/.test(m)) return "Good night! Naale veendum samsaarikkam. Sweet dreams.";
  return "Manassilaayi! Ithu demo aanu, real app-il njan ithilum nannaayi reply tharum — memory, voice, Gemini ellaam undu. 'joke parayu' ennu try cheyyu!";
}
addMsg(`${wishNow()}! Njan Zella. Ennod samsaarichu nokku — joke, level, install, enthu venamenkilum chodikkam.`, "zella");
const demoChips = ["Hai Zella","Joke parayu","Who created you?","Level up engane?","Install engane?"];
$("#demoChips").innerHTML = demoChips.map((c) => `<button class="chip" type="button">${c}</button>`).join("");
document.querySelectorAll("#demoChips .chip").forEach((chip) => {
  chip.onclick = () => { addMsg(chip.textContent, "user"); setTimeout(() => addMsg(demoReply(chip.textContent), "zella"), 450); };
});
$("#demoForm").onsubmit = (e) => {
  e.preventDefault();
  const input = $("#demoInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMsg(text, "user");
  setTimeout(() => addMsg(demoReply(text), "zella"), 450);
};

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
