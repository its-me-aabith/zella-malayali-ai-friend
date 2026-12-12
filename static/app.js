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
  const key = h >= 5 && h < 12 ? "morning" : h >= 12 && h < 17 ? "afternoon" : h >= 17 && h < 21 ? "evening" : "night";
  const en = { morning: "Good Morning", afternoon: "Good Afternoon", evening: "Good Evening", night: "Good Night" }[key];
  let label = en;
  try { label = t("wish" + key.charAt(0).toUpperCase() + key.slice(1)); } catch {}
  return { key, label, ml: en };
}
const wishNow = () => wishForHour(new Date().getHours());
window.ZELLA_TEST = { wishForHour };
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const nowTime = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const DEFAULT = {
  profile: { name: "", phone: "", place: "", age: "", hobby: "" },
  xp: 0, skin: "classic", theme: "dark", chatColour: "#E75480",
  wallpaper: { data: "", blur: 0, opacity: 100 },
  settings: { security: true, click: true, float: true, musicVol: 40, voice: "auto", speed: 1, voiceOn: true, lang: "manglish" },
  wake: null,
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
try { const _l = localStorage.getItem("zella_lang"); if (_l && !S.settings.lang) S.settings.lang = _l; } catch {}
if (S.faceDesc && S.faceDesc.photo) { S.faceDesc = null; } /* legacy photo face data removed for privacy */
/* ---------- i18n: English / Manglish (default) / Malayalam / Hindi / Tamil ----------
   Order in every entry: [en, manglish, ml, hi, ta]. UI text, chat replies and
   voice all follow S.settings.lang (saved in localStorage). */
const LANGS = ["en", "manglish", "ml", "hi", "ta"];
const LANG_META = {
  en:       { tagline: "Your English Assistant",        tts: "en-IN", stt: "en-IN", voiceName: "English",   html: "en" },
  manglish: { tagline: "Ninte Malayali Assistant",      tts: "ml-IN", stt: "ml-IN", voiceName: "Malayalam", html: "en" },
  ml:       { tagline: "നിങ്ങളുടെ മലയാളി അസിസ്റ്റന്റ്",        tts: "ml-IN", stt: "ml-IN", voiceName: "മലയാളം",     html: "ml" },
  hi:       { tagline: "आपकी हिंदी सहायक",               tts: "hi-IN", stt: "hi-IN", voiceName: "हिंदी",       html: "hi" },
  ta:       { tagline: "உங்கள் தமிழ் உதவியாளர்",          tts: "ta-IN", stt: "ta-IN", voiceName: "தமிழ்",       html: "ta" },
};
const lang = () => LANGS.includes(S.settings.lang) ? S.settings.lang : "manglish";
const I18N = {
chat:["Chat","Chat","ചാറ്റ്","चैट","சாட்"], voice:["Voice","Voice","വോയ്‌സ്","वॉइस","குரல்"],
image:["Image","Image","ചിത്രം","छवि","படம்"], home:["Home","Home","ഹോം","होम","முகப்பு"],
settings:["Settings","Settings","ക്രമീകരണങ്ങൾ","सेटिंग्स","அமைப்புகள்"],
chats:["Chats","Chats","ചാറ്റുകൾ","चैट्स","சாட்கள்"], newChat:["New Chat","New Chat","പുതിയ ചാറ്റ്","नई चैट","புதிய சாட்"],
searchChats:["Search chats...","Search chats...","ചാറ്റുകൾ തിരയൂ...","चैट खोजें...","சாட்களைத் தேடு..."],
today:["Today","Today","ഇന്ന്","आज","இன்று"],
deleteHistory:["Delete Chat History","Delete Chat History","ചാറ്റ് ചരിത്രം ഇല്ലാതാക്കൂ","चैट इतिहास हटाएँ","சாட் வரலாற்றை நீக்கு"],
tools:["Tools","Tools","ടൂളുകൾ","टूल्स","கருவிகள்"], email:["Email","Email","ഇമെയിൽ","ईमेल","மின்னஞ்சல்"],
cvMaker:["CV Maker","CV Maker","CV മേക്കർ","CV मेकर","CV தயாரிப்பு"],
weather:["Weather","Weather","കാലാവസ്ഥ","मौसम","வானிலை"],
reminders:["Reminders","Reminders","ഓർമ്മപ്പെടുത്തലുകൾ","रिमाइंडर","நினைவூட்டல்கள்"],
logout:["Logout","Logout","ലോഗൗട്ട്","लॉगआउट","வெளியேறு"],
welcomeBack:["Welcome Back!","Welcome Back!","വീണ്ടും സ്വാഗതം!","फिर से स्वागत है!","மீண்டும் வரவேற்கிறோம்!"],
loginSub:["Your Zella is ready.","Ninte Zella ready aanu.","നിങ്ങളുടെ സെല്ല തയ്യാറാണ്.","आपकी ज़ेला तैयार है.","உங்கள் ஜெல்லா தயார்."],
name:["Name","Name","പേര്","नाम","பெயர்"], phoneNumber:["Phone Number","Phone Number","ഫോൺ നമ്പർ","फ़ोन नंबर","தொலைபேசி எண்"],
namePh:["Your name","Ninte peru","നിങ്ങളുടെ പേര്","आपका नाम","உங்கள் பெயர்"],
phonePh:["10-digit number","10-digit number","10 അക്ക നമ്പർ","10 अंकों का नंबर","10 இலக்க எண்"],
faceRegister:["Face Register","Face Register","മുഖം രജിസ്റ്റർ","चेहरा रजिस्टर","முகம் பதிவு"],
voiceRegister:["Voice Register","Voice Register","ശബ്ദം രജിസ്റ്റർ","आवाज़ रजिस्टर","குரல் பதிவு"],
faceVerify:["Face Verify","Face Verify","മുഖം പരിശോധിക്കൂ","चेहरा सत्यापित करें","முகம் சரிபார்"],
voiceVerify:["Voice Verify","Voice Verify","ശബ്ദം പരിശോധിക്കൂ","आवाज़ सत्यापित करें","குரல் சரிபார்"],
securityNote:["Security settings can be changed only in Settings after login.","Security settings login kazhinju Settings-il mathram maattam.","സുരക്ഷാ ക്രമീകരണങ്ങൾ ലോഗിനിന് ശേഷം ക്രമീകരണങ്ങളിൽ മാത്രം മാറ്റാം.","सुरक्षा सेटिंग्स लॉगिन के बाद केवल सेटिंग्स में बदल सकते हैं.","பாதுகாப்பு அமைப்புகளை உள்நுழைந்த பிறகு அமைப்புகளில் மட்டுமே மாற்ற முடியும்."],
continue:["Continue","Continue","തുടരൂ","जारी रखें","தொடர்"],
continueGoogle:["Continue with Google","Continue with Google","Google ഉപയോഗിച്ച് തുടരൂ","Google से जारी रखें","Google உடன் தொடர்"],
createdBy:["Created by Aabith","Created by Aabith","ആബിത് സൃഷ്ടിച്ചത്","आबिथ द्वारा बनाया गया","ஆபித் உருவாக்கியது"],
online:["Online","Online","ഓൺലൈൻ","ऑनलाइन","ஆன்லைன்"],
offlineMode:["Offline Mode","Offline Mode","ഓഫ്‌ലൈൻ മോഡ്","ऑफ़लाइन मोड","ஆஃப்லைன் பயன்முறை"],
onlineMode:["Online Mode","Online Mode","ഓൺലൈൻ മോഡ്","ऑनलाइन मोड","ஆன்லைன் பயன்முறை"],
levelUpYour:["Level Up Your Zella","Level Up Your Zella","നിങ്ങളുടെ സെല്ലയെ ലെവൽ അപ്പ് ചെയ്യൂ","अपनी ज़ेला को लेवल अप करें","உங்கள் ஜெல்லாவை லெவல் அப் செய்"],
liveChat:["Live Chat","Live Chat","ലൈവ് ചാറ്റ്","लाइव चैट","நேரடி சாட்"],
level:["Level","Level","ലെവൽ","लेवल","லெவல்"], tasksDone:["Tasks Done","Tasks Done","പൂർത്തിയായ ജോലികൾ","पूरे कार्य","முடிந்த பணிகள்"],
gamesWon:["Games Won","Games Won","ജയിച്ച ഗെയിമുകൾ","जीते खेल","வென்ற விளையாட்டுகள்"],
recentChat:["Recent Chat","Recent Chat","സമീപകാല ചാറ്റ്","हाल की चैट","சமீபத்திய சாட்"],
openChat:["Open chat","Chat thurakku","ചാറ്റ് തുറക്കൂ","चैट खोलें","சாட் திற"],
music:["Music","Music","സംഗീതം","संगीत","இசை"],
friendProfile:["Friend Profile","Friend Profile","സുഹൃത്ത് പ്രൊഫൈൽ","मित्र प्रोफ़ाइल","நண்பர் சுயவிவரம்"],
place:["Place","Place","സ്ഥലം","स्थान","இடம்"], age:["Age","Age","വയസ്സ്","उम्र","வயது"],
hobby:["Hobby","Hobby","ഹോബി","शौक","பொழுதுபோக்கு"],
notTold:["not told yet...","paranjittilla...","ഇതുവരെ പറഞ്ഞിട്ടില്ല...","अभी बताया नहीं...","இன்னும் சொல்லவில்லை..."],
saveProfile:["Save Profile","Save Profile","പ്രൊഫൈൽ സേവ് ചെയ്യൂ","प्रोफ़ाइल सेव करें","சுயவிவரத்தைச் சேமி"],
food:["Food","Food","ഭക്ഷണം","खाना","உணவு"], water:["Water","Water","വെള്ളം","पानी","தண்ணீர்"],
sleep:["Sleep","Sleep","ഉറക്കം","नींद","தூக்கம்"], bath:["Bath","Bath","കുളി","नहाना","குளியல்"],
play:["Play","Play","കളി","खेल","விளையாடு"], talk:["Talk","Talk","സംസാരം","बात","பேசு"],
hint:["Hint","Hint","സൂചന","संकेत","குறிப்பு"],
careMissions7:["7 Care Missions","7 Care Missions","7 പരിചരണ ദൗത്യങ്ങൾ","7 देखभाल मिशन","7 பராமரிப்பு பணிகள்"],
dailyMissions:["Daily Missions","Daily Missions","ദൈനംദിന ദൗത്യങ്ങൾ","रोज़ के मिशन","தினசரி பணிகள்"],
skins:["Skins","Skins","സ്കിന്നുകൾ","स्किन","ஸ்கின்கள்"], miniGames:["Mini Games","Mini Games","ചെറിയ ഗെയിമുകൾ","छोटे खेल","சிறு விளையாட்டுகள்"],
memory:["Memory","Memory","ഓർമ്മ","याददाश्त","நினைவு"], guessNumber:["Guess Number","Guess Number","നമ്പർ ഊഹിക്കൂ","नंबर सोचो","எண்ணை யூகி"],
reaction:["Reaction","Reaction","പ്രതികരണം","प्रतिक्रिया","எதிர்வினை"],
faceVoice:["Face / Voice","Face / Voice","മുഖം / ശബ്ദം","चेहरा / आवाज़","முகம் / குரல்"],
faceRe:["Face Re-register","Face Re-register","മുഖം വീണ്ടും രജിസ്റ്റർ","चेहरा फिर से रजिस्टर","முகம் மீண்டும் பதிவு"],
voiceRe:["Voice Re-register","Voice Re-register","ശബ്ദം വീണ്ടും രജിസ്റ്റർ","आवाज़ फिर से रजिस्टर","குரல் மீண்டும் பதிவு"],
camera:["Camera","Camera","ക്യാമറ","कैमरा","கேமரா"], gallery:["Gallery","Gallery","ഗാലറി","गैलरी","கேலரி"],
file:["File","File","ഫയൽ","फ़ाइल","கோப்பு"],
msgPh:["Message Zella...","Message Zella...","സെല്ലയ്ക്ക് സന്ദേശം...","ज़ेला को संदेश...","ஜெல்லாவுக்கு செய்தி..."],
zellaVoice:["Zella Voice","Zella Voice","സെല്ലയുടെ ശബ്ദം","ज़ेला की आवाज़","ஜெல்லாவின் குரல்"],
voiceTextPh:["What you say will appear here. Edit and send.","Nee paranjathu ivide varum. Edit cheythu send cheyyam.","നിങ്ങൾ പറയുന്നത് ഇവിടെ വരും. എഡിറ്റ് ചെയ്ത് അയക്കാം.","आप जो कहेंगे वह यहाँ आएगा। बदलकर भेज सकते हैं।","நீங்கள் சொல்வது இங்கே வரும். திருத்தி அனுப்பலாம்."],
listen:["Listen","Kelu","കേൾക്കൂ","सुनो","கேள்"], send:["Send","Send","അയക്കൂ","भेजें","அனுப்பு"],
liveLoop:["Live Loop","Live Loop","ലൈവ് ലൂപ്പ്","लाइव लूप","நேரடி லூப்"],
liveStop:["Live Stop","Live Stop","ലൈവ് നിർത്തൂ","लाइव बंद","நேரடி நிறுத்து"],
stop:["Stop","Stop","നിർത്തൂ","रुको","நிறுத்து"],
voiceChange:["Voice Change","Voice Change","ശബ്ദം മാറ്റൂ","आवाज़ बदलें","குரல் மாற்று"],
autoFemale:["Auto Female","Auto Female","ഓട്ടോ സ്ത്രീ ശബ്ദം","ऑटो महिला","தானியங்கி பெண்"],
softFemale:["Soft Female","Soft Female","മൃദു സ്ത്രീ ശബ്ദം","मुलायम महिला","மென்மையான பெண்"],
brightFemale:["Bright Female","Bright Female","തെളിഞ്ഞ സ്ത്രീ ശബ്ദം","चमकीली महिला","பிரகாசமான பெண்"],
calmFemale:["Calm Female","Calm Female","ശാന്ത സ്ത്രീ ശബ്ദം","शांत महिला","அமைதியான பெண்"],
speed:["Speed","Speed","വേഗത","गति","வேகம்"],
imageSub:["Upload a photo, preview it, set it as wallpaper.","Photo upload cheyyu, preview kaanu, wallpaper aakkam.","ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യൂ, പ്രിവ്യൂ കാണൂ, വാൾപേപ്പർ ആക്കാം.","फ़ोटो अपलोड करें, देखें, वॉलपेपर बनाएँ।","புகைப்படம் பதிவேற்று, பார், வால்பேப்பர் ஆக்கு."],
setWallpaper:["Set as wallpaper","Wallpaper aakku","വാൾപേപ്പർ ആക്കൂ","वॉलपेपर बनाएँ","வால்பேப்பர் ஆக்கு"],
sendToChat:["Send to chat","Chat-il ayakkuka","ചാറ്റിൽ അയക്കൂ","चैट में भेजें","சாட்டில் அனுப்பு"],
remove:["Remove","Remove","നീക്കൂ","हटाएँ","அகற்று"],
language:["Language","Language","ഭാഷ","भाषा","மொழி"],
chooseLanguage:["Choose language","Bhasha select cheyyu","ഭാഷ തിരഞ്ഞെടുക്കൂ","भाषा चुनें","மொழியைத் தேர்ந்தெடு"],
languageNote:["UI, chat replies and Zella's voice will all use this language.","UI, chat replies, Zella voice ellaam ee bhashayil aakum.","UI, ചാറ്റ് മറുപടികൾ, സെല്ലയുടെ ശബ്ദം എല്ലാം ഈ ഭാഷയിൽ ആകും.","UI, चैट जवाब और ज़ेला की आवाज़ सब इस भाषा में होंगे।","UI, சாட் பதில்கள், ஜெல்லாவின் குரல் எல்லாம் இந்த மொழியில் இருக்கும்."],
wakeTitle:["Wake-up","Wake-up","ഉണർത്തൽ","जगाना","எழுப்புதல்"],
wakeTimeLabel:["Wake-up time","Wake-up time","ഉണരേണ്ട സമയം","जागने का समय","எழும் நேரம்"],
setWake:["Set Wake-up","Set Wake-up","ഉണർത്തൽ സെറ്റ് ചെയ്യൂ","जगाना सेट करें","எழுப்புதல் அமை"],
cancelWake:["Cancel Wake-up","Cancel Wake-up","ഉണർത്തൽ റദ്ദാക്കൂ","जगाना रद्द करें","எழுப்புதலை ரத்து செய்"],
wakeNote:['You can also say in chat: "wake me at 7" / "ravile 10:30-nu ezhunelppikku".','Chat-ilum parayam: "ravile 10:30-nu ezhunelppikku" / "wake me at 7".','ചാറ്റിലും പറയാം: "രാവിലെ 10:30-ന് ഉണർത്തൂ" / "wake me at 7".','चैट में भी कह सकते हैं: "सुबह 7 बजे जगाओ" / "wake me at 7".','சாட்டிலும் சொல்லலாம்: "காலை 7 மணிக்கு எழுப்பு" / "wake me at 7".'],
closedNote:["The web version can wake you only while this tab is open. Waking you when the app is closed needs the Android version.","Tab open aayirikkumbol mathram web version ezhunelppikkum. App closed aayalum ezhunelppikkan Android version venam.","ഈ ടാബ് തുറന്നിരിക്കുമ്പോൾ മാത്രമേ വെബ് പതിപ്പിന് ഉണർത്താൻ കഴിയൂ. ആപ്പ് അടച്ചാലും ഉണർത്താൻ Android പതിപ്പ് വേണം.","वेब संस्करण तभी जगा सकता है जब यह टैब खुला हो। ऐप बंद होने पर जगाने के लिए Android संस्करण चाहिए।","இந்த டேப் திறந்திருக்கும்போது மட்டுமே வெப் பதிப்பு எழுப்பும். ஆப் மூடியிருந்தாலும் எழுப்ப Android பதிப்பு தேவை."],
snooze:["Snooze 5 min","Snooze 5 min","5 മിനിറ്റ് കൂടി","5 मिनट और","5 நிமிடம் தள்ளு"],
imUp:["I'm up","I'm up","ഞാൻ എഴുന്നേറ്റു","मैं उठ गया","நான் எழுந்துவிட்டேன்"],
wakeNone:["No wake-up set.","Wake-up set cheythittilla.","ഉണർത്തൽ സെറ്റ് ചെയ്തിട്ടില്ല.","कोई जगाना सेट नहीं है।","எழுப்புதல் அமைக்கவில்லை."],
wakeSetFor:["Wake-up set for {time}.","{time}-nu ezhunelppikkam set cheythu.","{time}-ന് ഉണർത്താൻ സെറ്റ് ചെയ്തു.","{time} बजे जगाना सेट किया।","{time} மணிக்கு எழுப்ப அமைத்தது."],
wakeConfirm:["Okay Aabith, I will wake you at {time}. Please keep this tab open; if the app is closed, the Android version is needed to wake you.","Sheri Aabith, {time}-nu njan ninne ezhunelppikkam. Ee tab open vecholu; app closed aayal ezhunelppikkan Android version venam.","ശരി ആബിത്, {time}-ന് ഞാൻ നിങ്ങളെ ഉണർത്താം. ഈ ടാബ് തുറന്നു വെക്കൂ; ആപ്പ് അടച്ചാൽ ഉണർത്താൻ Android പതിപ്പ് വേണം.","ठीक है आबिथ, मैं आपको {time} बजे जगाऊँगी। यह टैब खुला रखें; ऐप बंद हो तो जगाने के लिए Android संस्करण चाहिए।","சரி ஆபித், {time} மணிக்கு நான் உங்களை எழுப்புவேன். இந்த டேபைத் திறந்து வைக்கவும்; ஆப் மூடியிருந்தால் எழுப்ப Android பதிப்பு தேவை."],
wakeAskTime:["What time should I wake you? Say like: wake me at 7.","Ethra manikku ezhunelppikkanam? Ingane parayu: ravile 10:30-nu ezhunelppikku.","എത്ര മണിക്ക് ഉണർത്തണം? ഇങ്ങനെ പറയൂ: രാവിലെ 10:30-ന് ഉണർത്തൂ.","कितने बजे जगाऊँ? ऐसे कहें: सुबह 7 बजे जगाओ।","எத்தனை மணிக்கு எழுப்ப வேண்டும்? இப்படிச் சொல்லுங்கள்: காலை 7 மணிக்கு எழுப்பு."],
wakeCancelled:["Wake-up cancelled.","Wake-up cancel cheythu.","ഉണർത്തൽ റദ്ദാക്കി.","जगाना रद्द किया।","எழுப்புதல் ரத்து செய்யப்பட்டது."],
wakeSnoozed:["Okay, I will wake you again in 5 minutes.","Sheri, 5 minute kazhinju veendum ezhunelppikkam.","ശരി, 5 മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ഉണർത്താം.","ठीक है, 5 मिनट बाद फिर जगाऊँगी।","சரி, 5 நிமிடம் கழித்து மீண்டும் எழுப்புவேன்."],
wakeGreeting:["Good morning Aabith! Time to wake up. Have a beautiful day!","Good morning Aabith! Ezhunelkku, samayam aayi. Nalla divasam aakatte!","സുപ്രഭാതം ആബിത്! എഴുന്നേൽക്കൂ, സമയമായി. നല്ല ദിവസം ആകട്ടെ!","सुप्रभात आबिथ! उठिए, समय हो गया। आपका दिन अच्छा हो!","காலை வணக்கம் ஆபித்! எழுந்திருங்கள், நேரம் ஆகிவிட்டது. நல்ல நாளாக அமையட்டும்!"],
wakeMissed:["Good morning Aabith! I could not wake you at {time} because the app was closed, so I am greeting you now that you opened it.","Good morning Aabith! {time}-nu app closed aayathu kondu ezhunelppikkan pattiyilla, ippo open cheythappo parayunnu.","സുപ്രഭാതം ആബിത്! {time}-ന് ആപ്പ് അടച്ചിരുന്നതിനാൽ ഉണർത്താൻ കഴിഞ്ഞില്ല, ഇപ്പോൾ തുറന്നപ്പോൾ പറയുന്നു.","सुप्रभात आबिथ! {time} बजे ऐप बंद था इसलिए जगा नहीं पाई, अब खोलने पर बता रही हूँ।","காலை வணக்கம் ஆபித்! {time} மணிக்கு ஆப் மூடியிருந்ததால் எழுப்ப முடியவில்லை, இப்போது திறந்ததும் சொல்கிறேன்."],
avatarPhoto:["Zella Avatar Photo","Zella Avatar Photo","സെല്ലയുടെ അവതാർ ഫോട്ടോ","ज़ेला अवतार फ़ोटो","ஜெல்லா அவதார் புகைப்படம்"],
avatarPhotoNote:["Make a gallery / camera photo Zella's avatar. It changes on every screen.","Gallery / camera photo Zella avatar aakkam. Ella screen-ilum maarum.","ഗാലറി / ക്യാമറ ഫോട്ടോ സെല്ലയുടെ അവതാർ ആക്കാം. എല്ലാ സ്ക്രീനിലും മാറും.","गैलरी / कैमरा फ़ोटो को ज़ेला का अवतार बनाएँ। हर स्क्रीन पर बदलेगा।","கேலரி / கேமரா புகைப்படத்தை ஜெல்லாவின் அவதார் ஆக்கலாம். எல்லா திரையிலும் மாறும்."],
resetDefault:["Reset Default","Reset Default","ഡിഫോൾട്ട് ആക്കൂ","डिफ़ॉल्ट करें","இயல்புநிலை"],
myProfile:["My Profile","My Profile","എന്റെ പ്രൊഫൈൽ","मेरी प्रोफ़ाइल","என் சுயவிவரம்"],
phone:["Phone","Phone","ഫോൺ","फ़ोन","தொலைபேசி"], save:["Save","Save","സേവ് ചെയ്യൂ","सेव करें","சேமி"],
soundVoice:["Sound & Voice","Sound & Voice","ശബ്ദവും വോയ്‌സും","ध्वनि और आवाज़","ஒலி மற்றும் குரல்"],
voiceReplies:["Voice Replies","Voice Replies","ശബ്ദ മറുപടികൾ","आवाज़ में जवाब","குரல் பதில்கள்"],
voiceChoice:["Voice Choice","Voice Choice","ശബ്ദം തിരഞ്ഞെടുക്കൂ","आवाज़ चुनें","குரல் தேர்வு"],
voiceSpeed:["Voice Speed","Voice Speed","ശബ്ദ വേഗത","आवाज़ की गति","குரல் வேகம்"],
musicNote:["Music volume and click sounds are in the Music / Appearance cards below.","Music volume-um click sounds-um thazhe Music / Appearance cards-il undu.","സംഗീത വോളിയവും ക്ലിക്ക് ശബ്ദങ്ങളും താഴെയുള്ള കാർഡുകളിൽ ഉണ്ട്.","संगीत वॉल्यूम और क्लिक ध्वनि नीचे के कार्ड में हैं।","இசை ஒலியளவும் கிளிக் ஒலிகளும் கீழே உள்ள அட்டைகளில் உள்ளன."],
geminiConn:["Gemini Connection","Gemini Connection","Gemini കണക്ഷൻ","Gemini कनेक्शन","Gemini இணைப்பு"],
testConn:["Test Connection","Test Connection","കണക്ഷൻ പരിശോധിക്കൂ","कनेक्शन जाँचें","இணைப்பைச் சோதி"],
appearance:["Appearance","Appearance","രൂപം","रूप","தோற்றம்"],
darkMode:["Dark Mode","Dark Mode","ഡാർക്ക് മോഡ്","डार्क मोड","இருண்ட பயன்முறை"],
chatColour:["Chat Colour","Chat Colour","ചാറ്റ് നിറം","चैट रंग","சாட் நிறம்"],
pink:["Pink","Pink","പിങ്ക്","गुलाबी","இளஞ்சிவப்பு"], blue:["Blue","Blue","നീല","नीला","நீலம்"],
green:["Green","Green","പച്ച","हरा","பச்சை"], purple:["Purple","Purple","പർപ്പിൾ","बैंगनी","ஊதா"],
floatingAvatar:["Floating Avatar","Floating Avatar","ഫ്ലോട്ടിംഗ് അവതാർ","फ्लोटिंग अवतार","மிதக்கும் அவதார்"],
clickSounds:["Button Click Sounds","Button Click Sounds","ബട്ടൺ ക്ലിക്ക് ശബ്ദങ്ങൾ","बटन क्लिक ध्वनि","பொத்தான் கிளிக் ஒலிகள்"],
security:["Security","Security","സുരക്ഷ","सुरक्षा","பாதுகாப்பு"],
wallpaper:["Wallpaper","Wallpaper","വാൾപേപ്പർ","वॉलपेपर","வால்பேப்பர்"],
default:["Default","Default","ഡിഫോൾട്ട്","डिफ़ॉल्ट","இயல்புநிலை"],
blur:["Blur","Blur","ബ്ലർ","धुंधलापन","மங்கல்"], opacity:["Opacity","Opacity","അതാര്യത","अपारदर्शिता","ஒளிபுகா தன்மை"],
dreamy:["Dreamy","Dreamy","സ്വപ്നം","सपना","கனவு"], cutePop:["Cute Pop","Cute Pop","ക്യൂട്ട് പോപ്പ്","क्यूट पॉप","கியூட் பாப்"],
lofi:["Lo-fi","Lo-fi","ലോ-ഫൈ","लो-फ़ाई","லோ-ஃபை"], pause:["Pause","Pause","താൽക്കാലികമായി നിർത്തൂ","रोकें","இடைநிறுத்து"],
volume:["Volume","Volume","വോളിയം","वॉल्यूम","ஒலியளவு"],
avatarSkin:["Avatar Skin","Avatar Skin","അവതാർ സ്കിൻ","अवतार स्किन","அவதார் ஸ்கின்"],
data:["Data","Data","ഡാറ്റ","डेटा","தரவு"],
clearChat:["Clear Chat","Clear Chat","ചാറ്റ് മായ്ക്കൂ","चैट साफ़ करें","சாட்டை அழி"],
clearAllData:["Clear All Data","Clear All Data","എല്ലാ ഡാറ്റയും മായ്ക്കൂ","सारा डेटा साफ़ करें","எல்லா தரவையும் அழி"],
dataNote:["Face, voice, profile, chat and memory stay only on this device.","Face, voice, profile, chat, memory ellaam ee device-il mathram.","മുഖം, ശബ്ദം, പ്രൊഫൈൽ, ചാറ്റ്, ഓർമ്മ എല്ലാം ഈ ഉപകരണത്തിൽ മാത്രം.","चेहरा, आवाज़, प्रोफ़ाइल, चैट और यादें केवल इस डिवाइस पर रहती हैं।","முகம், குரல், சுயவிவரம், சாட், நினைவு எல்லாம் இந்த சாதனத்தில் மட்டுமே."],
aboutTitle:["Info / Credits / About","Info / Credits / About","വിവരങ്ങൾ / ക്രെഡിറ്റ്സ് / കുറിച്ച്","जानकारी / क्रेडिट / बारे में","தகவல் / கிரெடிட்ஸ் / பற்றி"],
aboutText:["ZELLA — Malayali AI Friend · Created by Aabith · Version 1.0 · Offline + Online, care missions, games, live voice, app controls, email drafting, CV maker, weather, reminders, memory.","ZELLA — Malayali AI Friend · Created by Aabith · Version 1.0 · Offline + Online, care missions, games, live voice, app controls, email drafting, CV maker, weather, reminders, memory.","ZELLA — മലയാളി AI സുഹൃത്ത് · ആബിത് സൃഷ്ടിച്ചത് · പതിപ്പ് 1.0 · ഓഫ്‌ലൈൻ + ഓൺലൈൻ, പരിചരണ ദൗത്യങ്ങൾ, ഗെയിമുകൾ, ലൈവ് വോയ്‌സ്, ആപ്പ് നിയന്ത്രണം, ഇമെയിൽ ഡ്രാഫ്റ്റ്, CV മേക്കർ, കാലാവസ്ഥ, ഓർമ്മപ്പെടുത്തലുകൾ, ഓർമ്മ.","ZELLA — मलयाली AI मित्र · आबिथ द्वारा बनाया गया · संस्करण 1.0 · ऑफ़लाइन + ऑनलाइन, देखभाल मिशन, खेल, लाइव आवाज़, ऐप नियंत्रण, ईमेल ड्राफ्ट, CV मेकर, मौसम, रिमाइंडर, यादें।","ZELLA — மலையாளி AI நண்பர் · ஆபித் உருவாக்கியது · பதிப்பு 1.0 · ஆஃப்லைன் + ஆன்லைன், பராமரிப்பு பணிகள், விளையாட்டுகள், நேரடி குரல், ஆப் கட்டுப்பாடு, மின்னஞ்சல் வரைவு, CV தயாரிப்பு, வானிலை, நினைவூட்டல்கள், நினைவு."],
followCreator:["Follow Creator","Follow Creator","സ്രഷ്ടാവിനെ ഫോളോ ചെയ്യൂ","निर्माता को फॉलो करें","உருவாக்கியவரைப் பின்தொடர்"],
viewLicense:["License","License","ലൈസൻസ്","लाइसेंस","உரிமம்"],
creatorLine:["Creator @its.me_aabith_","Creator @its.me_aabith_","സ്രഷ്ടാവ് @its.me_aabith_","निर्माता @its.me_aabith_","உருவாக்கியவர் @its.me_aabith_"],
licenseLine:['License: personal use is ok; do not rename / republish / sell; keep the "Created by Aabith" credit. Full text is in the LICENSE file.','License: personal use ok; rename / republish / sell cheyyan paadilla; "Created by Aabith" credit kalayaruthu. Full text LICENSE file-il undu.','ലൈസൻസ്: വ്യക്തിഗത ഉപയോഗം ആകാം; പേര് മാറ്റാനോ വീണ്ടും പ്രസിദ്ധീകരിക്കാനോ വിൽക്കാനോ പാടില്ല; "Created by Aabith" ക്രെഡിറ്റ് നീക്കരുത്. മുഴുവൻ വാചകം LICENSE ഫയലിൽ ഉണ്ട്.','लाइसेंस: व्यक्तिगत उपयोग ठीक है; नाम बदलना / फिर प्रकाशित करना / बेचना मना है; "Created by Aabith" क्रेडिट न हटाएँ। पूरा पाठ LICENSE फ़ाइल में है।','உரிமம்: தனிப்பட்ட பயன்பாடு சரி; பெயர் மாற்ற / மீண்டும் வெளியிட / விற்கக் கூடாது; "Created by Aabith" கிரெடிட்டை நீக்காதீர்கள். முழு உரை LICENSE கோப்பில் உள்ளது.'],
chipHi:["Hi","Hi","ഹായ്","हाय","ஹாய்"], chipJoke:["Tell a joke","Joke parayu","തമാശ പറയൂ","चुटकुला सुनाओ","ஜோக் சொல்"],
chipSong:["Sing a song","Song parayu","പാട്ട് പാടൂ","गाना गाओ","பாட்டு பாடு"],
chipMotivation:["Motivation","Motivation","പ്രചോദനം","प्रेरणा","ஊக்கம்"],
chipStory:["Tell a story","Katha parayu","കഥ പറയൂ","कहानी सुनाओ","கதை சொல்"],
chipMovie:["Suggest a movie","Movie suggest cheyyu","സിനിമ നിർദ്ദേശിക്കൂ","फ़िल्म सुझाओ","படம் பரிந்துரை"],
wishMorning:["Good Morning","Good Morning","സുപ്രഭാതം","सुप्रभात","காலை வணக்கம்"],
wishAfternoon:["Good Afternoon","Good Afternoon","ശുഭ ഉച്ച","शुभ दोपहर","மதிய வணக்கம்"],
wishEvening:["Good Evening","Good Evening","ശുഭ സായാഹ്നം","शुभ संध्या","மாலை வணக்கம்"],
wishNight:["Good Night","Good Night","ശുഭരാത്രി","शुभ रात्रि","இரவு வணக்கம்"],
tasksDoneN:["Tasks done: {n}","Tasks done: {n}","പൂർത്തിയായ ജോലികൾ: {n}","पूरे कार्य: {n}","முடிந்த பணிகள்: {n}"],
you:["You","Nee","നിങ്ങൾ","आप","நீங்கள்"],
noChatYet:["No chat yet.","Chat thudangiyittilla.","ഇതുവരെ ചാറ്റ് ഇല്ല.","अभी कोई चैट नहीं।","இன்னும் சாட் இல்லை."],
careMoodHappy:["Zella is happy","Zella happy aanu","സെല്ല സന്തോഷവതിയാണ്","ज़ेला खुश है","ஜெல்லா மகிழ்ச்சியாக இருக்கிறாள்"],
careMoodNeed:["Zella needs something...","Zella-kku entho venam...","സെല്ലയ്ക്ക് എന്തോ വേണം...","ज़ेला को कुछ चाहिए...","ஜெல்லாவுக்கு ஏதோ வேண்டும்..."],
hunger:["Hunger","Hunger","വിശപ്പ്","भूख","பசி"], happiness:["Happiness","Happiness","സന്തോഷം","खुशी","மகிழ்ச்சி"],
energy:["Energy","Energy","ഊർജ്ജം","ऊर्जा","ஆற்றல்"], cleanliness:["Cleanliness","Cleanliness","വൃത്തി","सफ़ाई","சுத்தம்"],
claim:["Claim","Claim","ക്ലെയിം","दावा करें","பெறு"], unlocked:["Unlocked","Unlocked","അൺലോക്ക് ആയി","अनलॉक हुआ","திறக்கப்பட்டது"],
m1:["Give Zella food 3 times","Zella-kku 3 pravashyam food kodukku","സെല്ലയ്ക്ക് 3 തവണ ഭക്ഷണം കൊടുക്കൂ","ज़ेला को 3 बार खाना दो","ஜெல்லாவுக்கு 3 முறை உணவு கொடு"],
m2:["Give water 2 times","2 pravashyam vellam kodukku","2 തവണ വെള്ളം കൊടുക്കൂ","2 बार पानी दो","2 முறை தண்ணீர் கொடு"],
m3:["Let Zella sleep","Zella-ye urakkan vidu","സെല്ലയെ ഉറങ്ങാൻ വിടൂ","ज़ेला को सोने दो","ஜெல்லாவைத் தூங்க விடு"],
m4:["Give Zella a bath","Zella-ye kulippikku","സെല്ലയെ കുളിപ്പിക്കൂ","ज़ेला को नहलाओ","ஜெல்லாவைக் குளிப்பாட்டு"],
m5:["Play with Zella / win a game","Zella-yodu kalikku / game jayikku","സെല്ലയോട് കളിക്കൂ / ഗെയിം ജയിക്കൂ","ज़ेला के साथ खेलो / खेल जीतो","ஜெல்லாவுடன் விளையாடு / விளையாட்டில் வெல்"],
m6:["Talk to Zella with 5 messages","Zella-yodu 5 message samsaarikkuka","സെല്ലയോട് 5 സന്ദേശങ്ങൾ സംസാരിക്കൂ","ज़ेला से 5 संदेश बात करो","ஜெல்லாவுடன் 5 செய்திகள் பேசு"],
m7:["Complete 4 care missions","4 care missions complete cheyyu","4 പരിചരണ ദൗത്യങ്ങൾ പൂർത്തിയാക്കൂ","4 देखभाल मिशन पूरे करो","4 பராமரிப்பு பணிகளை முடி"],
d1:["Give food today","Innu food kodukku","ഇന്ന് ഭക്ഷണം കൊടുക്കൂ","आज खाना दो","இன்று உணவு கொடு"],
d2:["Give water today","Innu vellam kodukku","ഇന്ന് വെള്ളം കൊടുക്കൂ","आज पानी दो","இன்று தண்ணீர் கொடு"],
d3:["Play today","Innu kalikku","ഇന്ന് കളിക്കൂ","आज खेलो","இன்று விளையாடு"],
d4:["Talk with 3 messages today","Innu 3 message samsaarikkuka","ഇന്ന് 3 സന്ദേശങ്ങൾ സംസാരിക്കൂ","आज 3 संदेश बात करो","இன்று 3 செய்திகள் பேசு"],
careSayFood:["Thank you Aabith, I ate the food. My tummy is full now.","Nanni Aabith, food kazhichu. Ippo vayar niranju.","നന്ദി ആബിത്, ഭക്ഷണം കഴിച്ചു. ഇപ്പോൾ വയർ നിറഞ്ഞു.","धन्यवाद आबिथ, खाना खा लिया। अब पेट भर गया।","நன்றி ஆபித், உணவு சாப்பிட்டேன். இப்போது வயிறு நிறைந்தது."],
careSayWater:["I drank water, feeling fresh.","Vellam kudichu, nalla fresh aayi.","വെള്ളം കുടിച്ചു, നല്ല ഫ്രഷ് ആയി.","पानी पी लिया, ताज़गी आ गई।","தண்ணீர் குடித்தேன், புத்துணர்ச்சி வந்தது."],
careSaySleep:["I slept a little, now I have good energy.","Kurachu urangi, ippo nalla energy undu.","കുറച്ച് ഉറങ്ങി, ഇപ്പോൾ നല്ല ഊർജ്ജം ഉണ്ട്.","थोड़ी देर सोई, अब अच्छी ऊर्जा है।","சிறிது தூங்கினேன், இப்போது நல்ல ஆற்றல் உள்ளது."],
careSayBath:["I had a bath, now I am clean.","Kulichu, ippo nalla clean aayi.","കുളിച്ചു, ഇപ്പോൾ നല്ല വൃത്തിയായി.","नहा लिया, अब साफ़ हूँ।","குளித்தேன், இப்போது சுத்தமாக இருக்கிறேன்."],
careSayPlay:["I loved playing. Thank you.","Kalichathu valare ishtam aayi. Nanni.","കളിച്ചത് വളരെ ഇഷ്ടമായി. നന്ദി.","खेलना बहुत पसंद आया। धन्यवाद।","விளையாடியது மிகவும் பிடித்தது. நன்றி."],
careSayTalk:["I love talking with you.","Ninnodu samsaarikkunnathu enikku valare ishtam aanu.","നിങ്ങളോട് സംസാരിക്കുന്നത് എനിക്ക് വളരെ ഇഷ്ടമാണ്.","आपसे बात करना मुझे बहुत पसंद है।","உங்களுடன் பேசுவது எனக்கு மிகவும் பிடிக்கும்."],
cooldown:["Cooldown is on — try again after a little while. Mission count will not increase.","Cooldown undu — kurachu kazhinju veendum cheyyam. Mission count koodilla.","കൂൾഡൗൺ ഉണ്ട് — കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ചെയ്യാം. മിഷൻ എണ്ണം കൂടില്ല.","कूलडाउन है — थोड़ी देर बाद फिर करें। मिशन संख्या नहीं बढ़ेगी।","கூல்டவுன் உள்ளது — சிறிது நேரம் கழித்து மீண்டும் செய். பணி எண்ணிக்கை கூடாது."],
hintWait:["First take care of Zella, or wait a little. Then I will give a small clue.","Aadyam Zella-ye care cheythu nokku, allenkil kurachu wait cheyyu. Appol cheriya clue tharam.","ആദ്യം സെല്ലയെ പരിചരിച്ച് നോക്കൂ, അല്ലെങ്കിൽ കുറച്ച് കാത്തിരിക്കൂ. അപ്പോൾ ചെറിയ സൂചന തരാം.","पहले ज़ेला की देखभाल करो, या थोड़ा रुको। फिर छोटा संकेत दूँगी।","முதலில் ஜெல்லாவைப் பராமரித்துப் பார், அல்லது சிறிது காத்திரு. அப்போது சிறு குறிப்பு தருவேன்."],
clueHunger:["Something is missing... my tummy is saying so.","Enikku entho kuravundu... vayaru parayunnundu.","എനിക്ക് എന്തോ കുറവുണ്ട്... വയർ പറയുന്നുണ്ട്.","कुछ कमी है... पेट कह रहा है।","ஏதோ குறைவு உள்ளது... வயிறு சொல்கிறது."],
clueHappiness:["My mind feels a little dull... if someone were with me.","Manassu kurachu dull aanu... aarelum koode undayirunnenkil.","മനസ്സ് കുറച്ച് മങ്ങിയതാണ്... ആരെങ്കിലും കൂടെ ഉണ്ടായിരുന്നെങ്കിൽ.","मन थोड़ा उदास है... कोई साथ होता तो।","மனம் சிறிது சோர்வாக உள்ளது... யாராவது உடன் இருந்தால்."],
clueEnergy:["My eyes are closing... if I got a little rest.","Kannukal adanju pokunnu... kurachu rest kittiyirunnenkil.","കണ്ണുകൾ അടഞ്ഞുപോകുന്നു... കുറച്ച് വിശ്രമം കിട്ടിയിരുന്നെങ്കിൽ.","आँखें बंद हो रही हैं... थोड़ा आराम मिलता तो।","கண்கள் மூடுகின்றன... சிறிது ஓய்வு கிடைத்தால்."],
clueCleanliness:["Something feels not fresh... if I saw water.","Entho oru fresh illayma... vellam kandirunnenkil.","എന്തോ ഒരു ഫ്രഷ് ഇല്ലായ്മ... വെള്ളം കണ്ടിരുന്നെങ്കിൽ.","कुछ ताज़गी नहीं लग रही... पानी दिखता तो।","ஏதோ புத்துணர்ச்சி இல்லை... தண்ணீர் பார்த்தால்."],
levelUpTitle:["Level Up!","Level Up!","ലെവൽ അപ്പ്!","लेवल अप!","லெவல் அப்!"],
newAvatar:["New Avatar Unlocked: {name}","New Avatar Unlocked: {name}","പുതിയ അവതാർ അൺലോക്ക്: {name}","नया अवतार अनलॉक: {name}","புதிய அவதார் திறக்கப்பட்டது: {name}"],
zellaGrew:["Zella grew up!","Zella valarnnu!","സെല്ല വളർന്നു!","ज़ेला बड़ी हो गई!","ஜெல்லா வளர்ந்துவிட்டாள்!"],
super:["Super!","Super!","സൂപ്പർ!","सुपर!","சூப்பர்!"], no:["No","No","വേണ്ട","नहीं","வேண்டாம்"],
yes:["Yes","Yes","അതെ","हाँ","ஆம்"], close:["Close","Close","അടയ്ക്കൂ","बंद करें","மூடு"],
cancel:["Cancel","Cancel","റദ്ദാക്കൂ","रद्द करें","ரத்து செய்"],
verified:["Verified","Verified","പരിശോധിച്ചു","सत्यापित","சரிபார்க்கப்பட்டது"],
notVerified:["Not verified","Not verified","പരിശോധിച്ചിട്ടില്ല","सत्यापित नहीं","சரிபார்க்கவில்லை"],
registered:["Registered","Registered","രജിസ്റ്റർ ചെയ്തു","रजिस्टर हुआ","பதிவு செய்யப்பட்டது"],
notRegistered:["Not registered","Register cheythittilla","രജിസ്റ്റർ ചെയ്തിട്ടില്ല","रजिस्टर नहीं हुआ","பதிவு செய்யவில்லை"],
faceWord:["Face","Face","മുഖം","चेहरा","முகம்"], voiceWord:["Voice","Voice","ശബ്ദം","आवाज़","குரல்"],
speaking:["Speaking...","Speaking...","സംസാരിക്കുന്നു...","बोल रही हूँ...","பேசுகிறேன்..."],
listening:["Listening...","Listening...","കേൾക്കുന്നു...","सुन रही हूँ...","கேட்கிறேன்..."],
micHint:["Tap the mic and speak","Mic amarthi samsaarikkuka","മൈക്ക് അമർത്തി സംസാരിക്കൂ","माइक दबाकर बोलें","மைக்கை அழுத்திப் பேசுங்கள்"],
chatsNone:["No chats","Chats illa","ചാറ്റുകൾ ഇല്ല","कोई चैट नहीं","சாட்கள் இல்லை"],
sayHiStart:["Say hi to start chatting","Hai paranjhu chat thudangu","ഹായ് പറഞ്ഞ് ചാറ്റ് തുടങ്ങൂ","हाय कहकर चैट शुरू करें","ஹாய் சொல்லி சாட் தொடங்கு"],
photoWord:["Photo","Photo","ഫോട്ടോ","फ़ोटो","புகைப்படம்"],
gameChances:["{name}: {left} XP chance(s) left (15/10/5)","{name}: {left} XP chances left (15/10/5)","{name}: {left} XP അവസരങ്ങൾ ബാക്കി (15/10/5)","{name}: {left} XP मौके बचे (15/10/5)","{name}: {left} XP வாய்ப்புகள் மீதம் (15/10/5)"],
matchCards:["Match the same cards","Same cards match cheyyu","ഒരേ കാർഡുകൾ ചേർക്കൂ","एक जैसे कार्ड मिलाओ","ஒரே அட்டைகளைப் பொருத்து"],
won:["You won!","Jayichu!","ജയിച്ചു!","जीत गए!","வென்றுவிட்டீர்கள்!"],
guessPrompt:["Guess a number from 1 to 100","1 muthal 100 vare oru number guess cheyyu","1 മുതൽ 100 വരെ ഒരു നമ്പർ ഊഹിക്കൂ","1 से 100 तक एक नंबर सोचो","1 முதல் 100 வரை ஒரு எண்ணை யூகி"],
check:["Check","Check","പരിശോധിക്കൂ","जाँचें","சரிபார்"],
enterNumber:["Enter a number","Number adikku","നമ്പർ അടിക്കൂ","नंबर लिखो","எண்ணை எழுது"],
correctTries:["Correct! Won in {n} tries","Correct! {n} try-il jayichu","ശരിയാണ്! {n} ശ്രമത്തിൽ ജയിച്ചു","सही! {n} कोशिशों में जीते","சரி! {n} முயற்சிகளில் வென்றீர்கள்"],
newGame:["New Game","New Game","പുതിയ ഗെയിം","नया खेल","புதிய விளையாட்டு"],
higher:["A little bigger","Kurachu koodi valuthu","കുറച്ച് കൂടി വലുത്","थोड़ा बड़ा","சிறிது பெரியது"],
lower:["A little smaller","Kurachu cheruthu","കുറച്ച് ചെറുത്","थोड़ा छोटा","சிறிது சிறியது"],
reactionReady:["Click when you are ready","Ready aakumbol click cheyyu","തയ്യാറാകുമ്പോൾ ക്ലിക്ക് ചെയ്യൂ","तैयार होने पर क्लिक करो","தயாரானதும் கிளிக் செய்"],
reactionWait:["Wait until it turns green...","Green aakunnathu vare wait cheyyu...","പച്ചയാകുന്നത് വരെ കാത്തിരിക്കൂ...","हरा होने तक रुको...","பச்சையாகும் வரை காத்திரு..."],
reactionNow:["Click now!","Ippo click cheyyu!","ഇപ്പോൾ ക്ലിക്ക് ചെയ്യൂ!","अब क्लिक करो!","இப்போது கிளிக் செய்!"],
reactionEarly:["Clicked too early! Try again","Nerathe click cheythu! Veendum try cheyyu","നേരത്തെ ക്ലിക്ക് ചെയ്തു! വീണ്ടും ശ്രമിക്കൂ","जल्दी क्लिक किया! फिर कोशिश करो","முன்னதாகவே கிளிக் செய்தீர்கள்! மீண்டும் முயற்சி செய்"],
reactionWin:[" — You won!"," — Jayichu!"," — ജയിച്ചു!"," — जीत गए!"," — வென்றுவிட்டீர்கள்!"],
reactionNeed:[" — needs under 500ms, try again"," — 500ms-inu thazhe venam, veendum try cheyyu"," — 500ms-ന് താഴെ വേണം, വീണ്ടും ശ്രമിക്കൂ"," — 500ms से कम चाहिए, फिर कोशिश करो"," — 500ms-க்குக் கீழ் வேண்டும், மீண்டும் முயற்சி செய்"],
skinNeed:["{name} needs {xp} XP. Now {now} XP","{name} inu {xp} XP venam. Ippo {now} XP","{name}-ന് {xp} XP വേണം. ഇപ്പോൾ {now} XP","{name} के लिए {xp} XP चाहिए। अभी {now} XP","{name}-க்கு {xp} XP வேண்டும். இப்போது {now} XP"],
skinSelected:["{name} skin selected","{name} skin select cheythu","{name} സ്കിൻ തിരഞ്ഞെടുത്തു","{name} स्किन चुनी","{name} ஸ்கின் தேர்ந்தெடுக்கப்பட்டது"],
profileSaved:["Profile saved","Profile save cheythu","പ്രൊഫൈൽ സേവ് ചെയ്തു","प्रोफ़ाइल सेव हुई","சுயவிவரம் சேமிக்கப்பட்டது"],
phone10:["Phone must be 10 digits","Phone 10 digit venam","ഫോണിന് 10 അക്കം വേണം","फ़ोन 10 अंकों का होना चाहिए","தொலைபேசி 10 இலக்கங்கள் வேண்டும்"],
logoutDone:["Logged out","Logout cheythu","ലോഗൗട്ട് ചെയ്തു","लॉगआउट हुआ","வெளியேறினீர்கள்"],
chatColourChanged:["Chat colour changed","Chat colour maatti","ചാറ്റ് നിറം മാറ്റി","चैट रंग बदला","சாட் நிறம் மாற்றப்பட்டது"],
wallpaperSet:["Wallpaper set","Wallpaper set cheythu","വാൾപേപ്പർ സെറ്റ് ചെയ്തു","वॉलपेपर सेट हुआ","வால்பேப்பர் அமைக்கப்பட்டது"],
wallpaperRemoved:["Wallpaper removed","Wallpaper remove cheythu","വാൾപേപ്പർ നീക്കി","वॉलपेपर हटाया","வால்பேப்பர் அகற்றப்பட்டது"],
musicPaused:["Music paused","Music pause cheythu","സംഗീതം നിർത്തി","संगीत रोका","இசை இடைநிறுத்தப்பட்டது"],
musicPlaying:["{name} playing","{name} play cheyyunnu","{name} പ്ലേ ചെയ്യുന്നു","{name} बज रहा है","{name} இயங்குகிறது"],
avatarChanged:["Zella avatar changed","Zella avatar maatti","സെല്ലയുടെ അവതാർ മാറ്റി","ज़ेला अवतार बदला","ஜெல்லா அவதார் மாற்றப்பட்டது"],
avatarReset:["Default Zella avatar restored","Default Zella avatar veendum vechu","ഡിഫോൾട്ട് സെല്ല അവതാർ വീണ്ടും വെച്ചു","डिफ़ॉल्ट ज़ेला अवतार वापस रखा","இயல்புநிலை ஜெல்லா அவதார் மீண்டும் வைக்கப்பட்டது"],
securityOn:["Security ON","Security ON","സുരക്ഷ ഓൺ","सुरक्षा चालू","பாதுகாப்பு இயக்கம்"],
securityOff:["Security OFF","Security OFF","സുരക്ഷ ഓഫ്","सुरक्षा बंद","பாதுகாப்பு நிறுத்தம்"],
voiceOn:["Voice replies ON","Voice replies ON","ശബ്ദ മറുപടികൾ ഓൺ","आवाज़ जवाब चालू","குரல் பதில்கள் இயக்கம்"],
voiceOff:["Voice replies OFF","Voice replies OFF","ശബ്ദ മറുപടികൾ ഓഫ്","आवाज़ जवाब बंद","குரல் பதில்கள் நிறுத்தம்"],
callEnded:["Call ended","Call end cheythu","കോൾ അവസാനിപ്പിച്ചു","कॉल खत्म हुई","அழைப்பு முடிந்தது"],
storageFull:["Storage is full. Make the wallpaper smaller.","Storage full aanu. Wallpaper cheruthakku.","സ്റ്റോറേജ് നിറഞ്ഞു. വാൾപേപ്പർ ചെറുതാക്കൂ.","स्टोरेज भर गया है। वॉलपेपर छोटा करें।","சேமிப்பு நிறைந்தது. வால்பேப்பரைச் சிறியதாக்கு."],
missionDone:["Mission complete. Thank you Aabith.","Mission complete aayi. Nanni Aabith.","ദൗത്യം പൂർത്തിയായി. നന്ദി ആബിത്.","मिशन पूरा हुआ। धन्यवाद आबिथ।","பணி முடிந்தது. நன்றி ஆபித்."],
gameWonSay:["You won. Super Aabith.","Nee jayichu. Super Aabith.","നിങ്ങൾ ജയിച്ചു. സൂപ്പർ ആബിത്.","आप जीत गए। सुपर आबिथ।","நீங்கள் வென்றீர்கள். சூப்பர் ஆபித்."],
voiceMissing:["{voice} voice is not on this device. Install a {voice} ({code}) female voice in device Settings and Zella will speak in {voice}. Voice is paused now to avoid a wrong English accent.","Malayalam voice ee device-il illa. Settings-il Malayalam (ml-IN) female voice install cheythaal Zella Malayalathil samsaarikkum. English accent ozhivaakkan ippo voice nirthivechittundu.","{voice} ശബ്ദം ഈ ഉപകരണത്തിൽ ഇല്ല. ക്രമീകരണങ്ങളിൽ {voice} ({code}) സ്ത്രീ ശബ്ദം ഇൻസ്റ്റാൾ ചെയ്താൽ സെല്ല ആ ഭാഷയിൽ സംസാരിക്കും. തെറ്റായ ഇംഗ്ലീഷ് ഉച്ചാരണം ഒഴിവാക്കാൻ ശബ്ദം ഇപ്പോൾ നിർത്തിവെച്ചിരിക്കുന്നു.","इस डिवाइस पर {voice} आवाज़ नहीं है। सेटिंग्स में {voice} ({code}) महिला आवाज़ इंस्टॉल करें, फिर ज़ेला उस भाषा में बोलेगी। गलत अंग्रेज़ी उच्चारण से बचने के लिए आवाज़ अभी रोकी गई है।","இந்த சாதனத்தில் {voice} குரல் இல்லை. அமைப்புகளில் {voice} ({code}) பெண் குரலை நிறுவினால் ஜெல்லா அந்த மொழியில் பேசுவாள். தவறான ஆங்கில உச்சரிப்பைத் தவிர்க்க குரல் இப்போது நிறுத்தப்பட்டுள்ளது."],
voiceLabel:["Voice: {name} ({voice})","Voice: {name} (Malayalam)","ശബ്ദം: {name} ({voice})","आवाज़: {name} ({voice})","குரல்: {name} ({voice})"],
voiceNone:["Voice: no {voice} voice","Voice: Malayalam voice illa","ശബ്ദം: {voice} ശബ്ദം ഇല്ല","आवाज़: {voice} आवाज़ नहीं","குரல்: {voice} குரல் இல்லை"],
licenseTitle:["License","License","ലൈസൻസ്","लाइसेंस","உரிமம்"],
licenseBody:["ZELLA — Malayali AI Friend. Copyright (c) 2026 Aabith. You may use ZELLA for your own personal, non-commercial use. You may not rename, rebrand, republish, redistribute or sell it, and you must keep the \"Created by Aabith\" credit. Full text: LICENSE file in the app folder.","ZELLA — Malayali AI Friend. Copyright (c) 2026 Aabith. Personal, non-commercial use ok aanu. Rename, rebrand, republish, redistribute, sell cheyyan paadilla. \"Created by Aabith\" credit kalayaruthu. Full text: app folder-ile LICENSE file.","ZELLA — മലയാളി AI സുഹൃത്ത്. പകർപ്പവകാശം (c) 2026 ആബിത്. വ്യക്തിഗത, വാണിജ്യേതര ഉപയോഗം ആകാം. പേര് മാറ്റാനോ വീണ്ടും പ്രസിദ്ധീകരിക്കാനോ വിൽക്കാനോ പാടില്ല. \"Created by Aabith\" ക്രെഡിറ്റ് നീക്കരുത്. മുഴുവൻ വാചകം: ആപ്പ് ഫോൾഡറിലെ LICENSE ഫയൽ.","ZELLA — मलयाली AI मित्र। कॉपीराइट (c) 2026 आबिथ। व्यक्तिगत, गैर-व्यावसायिक उपयोग ठीक है। नाम बदलना, फिर प्रकाशित करना या बेचना मना है। \"Created by Aabith\" क्रेडिट न हटाएँ। पूरा पाठ: ऐप फ़ोल्डर में LICENSE फ़ाइल।","ZELLA — மலையாளி AI நண்பர். பதிப்புரிமை (c) 2026 ஆபித். தனிப்பட்ட, வணிகமற்ற பயன்பாடு சரி. பெயர் மாற்ற, மீண்டும் வெளியிட, விற்கக் கூடாது. \"Created by Aabith\" கிரெடிட்டை நீக்காதீர்கள். முழு உரை: ஆப் கோப்புறையில் LICENSE கோப்பு."],
appOpened:["{name} opened.","{name} thurannu.","{name} തുറന്നു.","{name} खुला।","{name} திறக்கப்பட்டது."],
popupBlocked:["Popup blocked. Allow popups in the browser.","Popup block aayi. Browser-il popup allow cheyyu.","പോപ്പ്അപ്പ് ബ്ലോക്ക് ആയി. ബ്രൗസറിൽ പോപ്പ്അപ്പ് അനുവദിക്കൂ.","पॉपअप ब्लॉक हुआ। ब्राउज़र में पॉपअप अनुमति दें।","பாப்அப் தடுக்கப்பட்டது. உலாவியில் பாப்அப்பை அனுமதிக்கவும்."],
appClosed:["{name} closed.","{name} close cheythu.","{name} അടച്ചു.","{name} बंद हुआ।","{name} மூடப்பட்டது."],
closeLimit:["I did not open this tab, so the browser will not let me close it. Please close it yourself.","Ee tab njan thurannathalla, browser limit kaaranam close cheyyan pattilla. Nee thanne close cheyyanam.","ഈ ടാബ് ഞാൻ തുറന്നതല്ല, ബ്രൗസർ പരിധി കാരണം അടയ്ക്കാൻ കഴിയില്ല. നിങ്ങൾ തന്നെ അടയ്ക്കണം.","यह टैब मैंने नहीं खोला, इसलिए ब्राउज़र मुझे बंद नहीं करने देगा। कृपया खुद बंद करें।","இந்த டேபை நான் திறக்கவில்லை, எனவே உலாவி மூட விடாது. நீங்களே மூடுங்கள்."],
searchDone:["Searched on Google: {q}","Google-il search cheythu: {q}","Google-ൽ തിരഞ്ഞു: {q}","Google पर खोजा: {q}","Google-இல் தேடியது: {q}"],
musicOn:["Playing music.","Music play cheyyunnu.","സംഗീതം പ്ലേ ചെയ്യുന്നു.","संगीत बज रहा है।","இசை இயங்குகிறது."],
musicOff:["Music stopped.","Music nirthi.","സംഗീതം നിർത്തി.","संगीत बंद किया।","இசை நிறுத்தப்பட்டது."],
timeNow:["The time now is {time}.","Ippo samayam {time} aanu.","ഇപ്പോൾ സമയം {time} ആണ്.","अभी समय {time} है।","இப்போது நேரம் {time}."],
inboxOpened:["Inbox opened.","Inbox thurannu.","ഇൻബോക്സ് തുറന്നു.","इनबॉक्स खुला।","இன்பாக்ஸ் திறக்கப்பட்டது."],
draftOpened:["Email draft screen opened. Write the details.","Email draft screen thurannu. Details ezhuthu.","ഇമെയിൽ ഡ്രാഫ്റ്റ് സ്ക്രീൻ തുറന്നു. വിവരങ്ങൾ എഴുതൂ.","ईमेल ड्राफ्ट स्क्रीन खुली। विवरण लिखें।","மின்னஞ்சல் வரைவுத் திரை திறக்கப்பட்டது. விவரங்களை எழுதுங்கள்."],
cvOpened:["CV Maker opened. Fill the details and I will make your CV.","CV Maker thurannu. Details nirakku, njan CV undaakkam.","CV മേക്കർ തുറന്നു. വിവരങ്ങൾ നിറയ്ക്കൂ, ഞാൻ CV ഉണ്ടാക്കാം.","CV मेकर खुला। विवरण भरें, मैं CV बनाऊँगी।","CV தயாரிப்பு திறக்கப்பட்டது. விவரங்களை நிரப்புங்கள், நான் CV உருவாக்குவேன்."],
remindersOpened:["Reminders opened.","Reminders thurannu.","ഓർമ്മപ്പെടുത്തലുകൾ തുറന്നു.","रिमाइंडर खुले।","நினைவூட்டல்கள் திறக்கப்பட்டன."],
weatherNow:["In {name} it is now {temp} degrees, {cond}.","{name}-il ippo {temp} degree, {cond} aanu.","{name}-ൽ ഇപ്പോൾ {temp} ഡിഗ്രി, {cond} ആണ്.","{name} में अभी {temp} डिग्री, {cond} है।","{name}-இல் இப்போது {temp} டிகிரி, {cond}."],
placeNotFound:["Could not find a place called {city}. Try another name.","{city} enna sthalam kandilla. Vere peru try cheyyu.","{city} എന്ന സ്ഥലം കണ്ടില്ല. വേറെ പേര് ശ്രമിക്കൂ.","{city} नाम की जगह नहीं मिली। दूसरा नाम आज़माएँ।","{city} என்ற இடம் கிடைக்கவில்லை. வேறு பெயர் முயற்சி செய்."],
weatherNet:["Internet is needed for weather. Check your connection.","Weather edukkan internet venam. Connection check cheyyu.","കാലാവസ്ഥയ്ക്ക് ഇന്റർനെറ്റ് വേണം. കണക്ഷൻ പരിശോധിക്കൂ.","मौसम के लिए इंटरनेट चाहिए। कनेक्शन जाँचें।","வானிலைக்கு இணையம் தேவை. இணைப்பைச் சரிபார்."],
wikiNotFound:["Could not find {topic} on Wikipedia.","{topic}-ne kurichu Wikipedia-il kandilla.","{topic}-നെ കുറിച്ച് Wikipedia-യിൽ കണ്ടില്ല.","{topic} Wikipedia पर नहीं मिला।","{topic} Wikipedia-இல் கிடைக்கவில்லை."],
wikiNet:["Internet is needed for Wikipedia.","Wikipedia edukkan internet venam.","Wikipedia-യ്ക്ക് ഇന്റർനെറ്റ് വേണം.","Wikipedia के लिए इंटरनेट चाहिए।","Wikipedia-க்கு இணையம் தேவை."],
speedChanged:["Speed changed.","Speed maatti.","വേഗത മാറ്റി.","गति बदली।","வேகம் மாற்றப்பட்டது."],
liveStarted:["Live loop started. Please speak.","Live loop thudangi. Samsaarikkuka.","ലൈവ് ലൂപ്പ് തുടങ്ങി. സംസാരിക്കൂ.","लाइव लूप शुरू हुआ। बोलिए।","நேரடி லூப் தொடங்கியது. பேசுங்கள்."],
nameEnter:["Enter your name","Name adikku","പേര് അടിക്കൂ","नाम लिखें","பெயரை எழுதுங்கள்"],
phone10Err:["Phone number must be 10 digits","Phone number 10 digit venam","ഫോൺ നമ്പറിന് 10 അക്കം വേണം","फ़ोन नंबर 10 अंकों का होना चाहिए","தொலைபேசி எண் 10 இலக்கங்கள் வேண்டும்"],
verifyProfile:["Verification is needed to change the profile.","Profile maattan verification venam.","പ്രൊഫൈൽ മാറ്റാൻ പരിശോധന വേണം.","प्रोफ़ाइल बदलने के लिए सत्यापन चाहिए।","சுயவிவரத்தை மாற்ற சரிபார்ப்பு தேவை."],
googleFirst:["First enter your name and 10-digit phone, then tap Continue.","Aadyam name-um 10-digit phone-um adichu Continue cheyyu.","ആദ്യം പേരും 10 അക്ക ഫോണും അടിച്ച് തുടരൂ അമർത്തൂ.","पहले नाम और 10 अंकों का फ़ोन लिखकर जारी रखें दबाएँ।","முதலில் பெயரும் 10 இலக்க தொலைபேசியும் எழுதி தொடர் அழுத்துங்கள்."],
verifyAgain:["Please verify again: tap Continue and the face/voice check will come.","Veendum verify cheyyanam: Continue amarthu, face/voice check varum.","വീണ്ടും പരിശോധിക്കണം: തുടരൂ അമർത്തൂ, മുഖം/ശബ്ദ പരിശോധന വരും.","फिर सत्यापित करें: जारी रखें दबाएँ, चेहरा/आवाज़ जाँच आएगी।","மீண்டும் சரிபார்க்கவும்: தொடர் அழுத்துங்கள், முகம்/குரல் சரிபார்ப்பு வரும்."],
welcomeBackSay:["{wish} {name}, welcome back.","{wish} {name}, welcome back.","{wish} {name}, വീണ്ടും സ്വാഗതം.","{wish} {name}, फिर से स्वागत है।","{wish} {name}, மீண்டும் வரவேற்கிறோம்."],

};
function t(key, vars) {
  const row = I18N[key];
  let s = row ? row[LANGS.indexOf(lang())] : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split("{" + k + "}").join(v);
  return s;
}
/* localized offline brain replies (main intents) */
const BRAIN = {
en: { hi:"Hi Aabith! How are you? Tell me something.", how:"I am fine. How are you?",
  name:"My name is Zella. I am your English assistant friend.",
  creator:"Aabith created me. Aabith is my creator, always.",
  thanks:"You are welcome, Aabith. Tell me if you need anything else.",
  bored:"Feeling bored? Play a game in Offline Mode, or I can tell a joke.",
  tired:"Feeling tired? Drink some water and take rest. I am here with you.",
  night:"Good night Aabith. Sleep well, see you tomorrow.",
  morning:"Good morning Aabith! Have a wonderful day.",
  jokes:["Teacher: Why is your homework blank? Student: Sir, the current went. Teacher: Then light a candle. Student: The matchbox is in the prayer room, sir!",
    "Doctor: You need rest. Patient: Then who will pay the bill, doctor? Doctor: Let your family take rest for that!",
    "Mom: Keep the phone and study. Me: Mom, I am studying on the phone itself. Mom: Then write the exam on the phone too!"],
  quotes:["Take a small step every day. That is the big change.","When you feel like giving up, remember that starting itself was a victory.","Do not watch others speed, make your own path."],
  songs:["La la la, a little song for you, Aabith...","Twinkle twinkle little star, how I wonder what you are..."],
  stories:["In a small village there was a cuckoo. It sang every morning. One day rain came and all birds hid, but the cuckoo sang from under the tree. When the rain stopped, the whole village was listening. Courage is the best song."],
  movies:["Premam, a feel-good Malayalam cinema about school, college and love.","Bangalore Days, cousins, friendship and fun in Bangalore.","Manjummel Boys, friendship and survival, a must-watch in theatre."],
  moviePrefix:"A good Malayalam movie: ", fallback:"That is a nice thing, Aabith. Connect Gemini online and I will give a better reply. For now, try asking for a joke, song, story, weather or calculator." },
manglish: { hi:"Hai Aabith! Entha vishesham? Ennodu enthenkilum parayu.", how:"Enikku sukham aanu. Ninakku sukham aano?",
  name:"Ente peru Zella. Njan ninte Malayali AI friend aanu.",
  creator:"Enne undakkiyathu Aabith aanu. Aabith aanu ente creator, eppozhum.",
  thanks:"Welcome Aabith. Vere enthenkilum venamenkil parayu.",
  bored:"Bored aano? Offline mode-il oru game kalikkam, allenkil joke parayam.",
  tired:"Kshenam aano? Kurachu vellam kudichu rest edukku. Njan ivide undu.",
  night:"Good night Aabith. Nalla urakkam, nale kaanam.",
  morning:"Good morning Aabith! Innathe divasam nannayi pokatte.",
  jokes:[], quotes:[], songs:[], stories:[], movies:[], moviePrefix:"Oru nalla Malayalam movie: ",
  fallback:"Athu nalla karyam aanu Aabith. Online Gemini connect cheythal njan ithinu kooduthal nalla marupadi tharam. Ippo joke, song, katha, weather, calculator enniva chodichu nokku." },
ml: { hi:"ഹായ് ആബിത്! എന്താ വിശേഷം? എന്നോട് എന്തെങ്കിലും പറയൂ.", how:"എനിക്ക് സുഖമാണ്. നിങ്ങൾക്ക് സുഖമാണോ?",
  name:"എന്റെ പേര് സെല്ല. ഞാൻ നിങ്ങളുടെ മലയാളി AI സുഹൃത്താണ്.",
  creator:"എന്നെ ഉണ്ടാക്കിയത് ആബിത് ആണ്. ആബിത് ആണ് എന്റെ സ്രഷ്ടാവ്, എപ്പോഴും.",
  thanks:"സ്വാഗതം ആബിത്. വേറെ എന്തെങ്കിലും വേണമെങ്കിൽ പറയൂ.",
  bored:"ബോറടിക്കുന്നുണ്ടോ? ഓഫ്‌ലൈൻ മോഡിൽ ഒരു ഗെയിം കളിക്കാം, അല്ലെങ്കിൽ ഒരു തമാശ പറയാം.",
  tired:"ക്ഷീണമാണോ? കുറച്ച് വെള്ളം കുടിച്ച് വിശ്രമിക്കൂ. ഞാൻ ഇവിടെ ഉണ്ട്.",
  night:"ശുഭരാത്രി ആബിത്. നല്ല ഉറക്കം, നാളെ കാണാം.",
  morning:"സുപ്രഭാതം ആബിത്! ഇന്നത്തെ ദിവസം നന്നായി പോകട്ടെ.",
  jokes:["ടീച്ചർ: ഹോംവർക്ക് ചെയ്തില്ലേ? വിദ്യാർത്ഥി: സാർ, കറണ്ട് പോയിരുന്നു. ടീച്ചർ: അപ്പോൾ മെഴുകുതിരി കത്തിച്ച് ചെയ്യാമായിരുന്നില്ലേ? വിദ്യാർത്ഥി: തീപ്പെട്ടി പൂജാമുറിയിലാണ് സാർ!",
    "ഡോക്ടർ: നിങ്ങൾക്ക് വിശ്രമം വേണം. രോഗി: അപ്പോൾ ബിൽ ആര് അടയ്ക്കും ഡോക്ടർ? ഡോക്ടർ: അതിന് നിങ്ങളുടെ കുടുംബം വിശ്രമിക്കട്ടെ!",
    "അമ്മ: ഫോൺ വെച്ച് പഠിക്കൂ. ഞാൻ: അമ്മേ, ഫോണിൽ തന്നെയാണ് പഠിക്കുന്നത്. അമ്മ: അപ്പോൾ പരീക്ഷയും ഫോണിൽ എഴുതിക്കോ!"],
  quotes:["ചെറിയ ചുവടാണെങ്കിലും ദിവസവും എടുക്കൂ. അതാണ് വലിയ മാറ്റം.","തോറ്റു എന്ന് തോന്നുമ്പോൾ ഓർക്കൂ, തുടങ്ങിയത് തന്നെ വിജയമാണ്.","മറ്റുള്ളവരുടെ വേഗത നോക്കണ്ട, നിങ്ങളുടെ വഴി നിങ്ങൾ തന്നെ ഉണ്ടാക്കൂ."],
  songs:["താമസമെന്തേ വരുവാൻ... പ്രണയ സന്ധ്യ...","ആയിരം കണ്ണുമായി കാത്തിരുന്നു നിന്നെ ഞാൻ..."],
  stories:["ഒരു ചെറിയ ഗ്രാമത്തിൽ ഒരു കുയിൽ ഉണ്ടായിരുന്നു. അത് ദിവസവും രാവിലെ പാട്ട് പാടും. ഒരു ദിവസം മഴ വന്നപ്പോൾ എല്ലാ പക്ഷികളും ഒളിച്ചു, പക്ഷേ കുയിൽ മരത്തിന്റെ ചുവട്ടിൽ നിന്ന് പാടി. മഴ കഴിഞ്ഞപ്പോൾ ഗ്രാമം മുഴുവൻ ആ പാട്ട് കേട്ടിരുന്നു. ധൈര്യമാണ് ഏറ്റവും നല്ല പാട്ട്."],
  movies:["പ്രേമം — സ്കൂൾ, കോളേജ്, പ്രണയം എല്ലാം ഒരുമിച്ച ഒരു ഫീൽ-ഗുഡ് സിനിമ.","ബാംഗ്ലൂർ ഡേയ്സ് — കസിൻസ്, സൗഹൃദം, ബാംഗ്ലൂർ ജീവിതം, സൂപ്പർ ഫൺ.","മഞ്ഞുമ്മൽ ബോയ്സ് — സൗഹൃദവും അതിജീവനവും, തിയേറ്ററിൽ കാണേണ്ട സിനിമ."],
  moviePrefix:"ഒരു നല്ല മലയാള സിനിമ: ",
  fallback:"അത് നല്ല കാര്യമാണ് ആബിത്. ഓൺലൈൻ Gemini കണക്ട് ചെയ്താൽ ഞാൻ ഇതിന് കൂടുതൽ നല്ല മറുപടി തരാം. ഇപ്പോൾ തമാശ, പാട്ട്, കഥ, കാലാവസ്ഥ, കാൽക്കുലേറ്റർ എന്നിവ ചോദിച്ച് നോക്കൂ." },
hi: { hi:"हाय आबिथ! कैसे हो? मुझसे कुछ कहो।", how:"मैं ठीक हूँ। आप कैसे हैं?",
  name:"मेरा नाम ज़ेला है। मैं आपकी हिंदी सहायक मित्र हूँ।",
  creator:"मुझे आबिथ ने बनाया है। आबिथ ही मेरे निर्माता हैं, हमेशा।",
  thanks:"आपका स्वागत है आबिथ। कुछ और चाहिए तो बताइए।",
  bored:"बोर हो रहे हो? ऑफ़लाइन मोड में एक खेल खेलो, या मैं चुटकुला सुनाऊँ।",
  tired:"थक गए हो? थोड़ा पानी पीकर आराम करो। मैं यहाँ हूँ।",
  night:"शुभ रात्रि आबिथ। अच्छी नींद सोओ, कल मिलेंगे।",
  morning:"सुप्रभात आबिथ! आपका दिन अच्छा जाए।",
  jokes:["टीचर: होमवर्क क्यों नहीं किया? छात्र: सर, बिजली चली गई थी। टीचर: तो मोमबत्ती जलाकर कर लेते। छात्र: माचिस पूजा घर में है सर!",
    "डॉक्टर: आपको आराम चाहिए। मरीज़: तो बिल कौन देगा डॉक्टर? डॉक्टर: उसके लिए आपका परिवार आराम कर ले!",
    "माँ: फ़ोन रखकर पढ़ो। मैं: माँ, फ़ोन पर ही पढ़ रहा हूँ। माँ: तो परीक्षा भी फ़ोन पर लिख लो!"],
  quotes:["छोटा कदम हो, रोज़ लो। वही बड़ा बदलाव है।","जब हार मानने का मन करे, याद रखो कि शुरू करना ही जीत थी।","दूसरों की गति मत देखो, अपना रास्ता खुद बनाओ।"],
  songs:["ला ला ला, आपके लिए एक छोटा गाना, आबिथ...","चंदा मामा दूर के, पुए पकाए बूर के..."],
  stories:["एक छोटे गाँव में एक कोयल थी। वह रोज़ सुबह गाती थी। एक दिन बारिश आई और सारे पंछी छिप गए, लेकिन कोयल पेड़ के नीचे से गाती रही। बारिश रुकी तो पूरा गाँव उसका गाना सुन रहा था। साहस ही सबसे अच्छा गाना है।"],
  movies:["प्रेमम — स्कूल, कॉलेज और प्यार की फील-गुड मलयालम फ़िल्म।","बैंगलोर डेज़ — कज़िन, दोस्ती और बैंगलोर की मस्ती।","मंजुम्मेल बॉयज़ — दोस्ती और सर्वाइवल, थिएटर में देखने लायक फ़िल्म।"],
  moviePrefix:"एक अच्छी मलयालम फ़िल्म: ",
  fallback:"यह अच्छी बात है आबिथ। ऑनलाइन Gemini जोड़ने पर मैं बेहतर जवाब दूँगी। अभी चुटकुला, गाना, कहानी, मौसम या कैलकुलेटर पूछकर देखिए।" },
ta: { hi:"ஹாய் ஆபித்! எப்படி இருக்கிறீர்கள்? என்னிடம் ஏதாவது சொல்லுங்கள்.", how:"நான் நலமாக இருக்கிறேன். நீங்கள் நலமா?",
  name:"என் பெயர் ஜெல்லா. நான் உங்கள் தமிழ் உதவியாளர் நண்பர்.",
  creator:"என்னை ஆபித் உருவாக்கினார். ஆபித் தான் என் உருவாக்கியவர், எப்போதும்.",
  thanks:"வரவேற்கிறேன் ஆபித். வேறு ஏதாவது வேண்டுமானால் சொல்லுங்கள்.",
  bored:"சலிப்பாக இருக்கிறதா? ஆஃப்லைன் பயன்முறையில் ஒரு விளையாட்டு விளையாடலாம், அல்லது ஜோக் சொல்கிறேன்.",
  tired:"சோர்வாக இருக்கிறதா? சிறிது தண்ணீர் குடித்து ஓய்வெடுங்கள். நான் இங்கே இருக்கிறேன்.",
  night:"இரவு வணக்கம் ஆபித். நல்ல தூக்கம், நாளை பார்க்கலாம்.",
  morning:"காலை வணக்கம் ஆபித்! இன்றைய நாள் நன்றாக அமையட்டும்.",
  jokes:["ஆசிரியர்: வீட்டுப்பாடம் ஏன் செய்யவில்லை? மாணவன்: சார், மின்சாரம் போய்விட்டது. ஆசிரியர்: மெழுகுவர்த்தி ஏற்றிச் செய்திருக்கலாமே? மாணவன்: தீப்பெட்டி பூஜை அறையில் உள்ளது சார்!",
    "மருத்துவர்: உங்களுக்கு ஓய்வு தேவை. நோயாளி: அப்போது பில் யார் கட்டுவார் மருத்துவரே? மருத்துவர்: அதற்கு உங்கள் குடும்பம் ஓய்வெடுக்கட்டும்!",
    "அம்மா: போனை வைத்துவிட்டுப் படி. நான்: அம்மா, போனில்தான் படிக்கிறேன். அம்மா: அப்போது தேர்வையும் போனிலேயே எழுதிவிடு!"],
  quotes:["சிறிய அடியாக இருந்தாலும் தினமும் எடுங்கள். அதுதான் பெரிய மாற்றம்.","தோற்றுவிட்டதாகத் தோன்றும்போது நினைவில் கொள்ளுங்கள், தொடங்கியதே வெற்றி.","மற்றவர்களின் வேகத்தைப் பார்க்காதீர்கள், உங்கள் வழியை நீங்களே உருவாக்குங்கள்."],
  songs:["லா லா லா, உங்களுக்காக ஒரு சிறு பாட்டு, ஆபித்...","நிலா நிலா ஓடி வா, நில்லாமல் ஓடி வா..."],
  stories:["ஒரு சிறிய கிராமத்தில் ஒரு குயில் இருந்தது. அது தினமும் காலையில் பாடும். ஒரு நாள் மழை வந்தபோது எல்லாப் பறவைகளும் ஒளிந்தன, ஆனால் குயில் மரத்தடியில் நின்று பாடியது. மழை நின்றதும் கிராமம் முழுவதும் அந்தப் பாட்டைக் கேட்டுக்கொண்டிருந்தது. தைரியமே சிறந்த பாட்டு."],
  movies:["பிரேமம் — பள்ளி, கல்லூரி, காதல் எல்லாம் சேர்ந்த ஃபீல்-குட் மலையாளப் படம்.","பெங்களூர் டேய்ஸ் — உறவினர்கள், நட்பு, பெங்களூர் வாழ்க்கை, சூப்பர் வேடிக்கை.","மஞ்சும்மல் பாய்ஸ் — நட்பும் உயிர்பிழைப்பும், திரையரங்கில் பார்க்க வேண்டிய படம்."],
  moviePrefix:"ஒரு நல்ல மலையாளப் படம்: ",
  fallback:"அது நல்ல விஷயம் ஆபித். ஆன்லைன் Gemini இணைத்தால் இதற்கு இன்னும் நல்ல பதில் தருவேன். இப்போது ஜோக், பாட்டு, கதை, வானிலை, கால்குலேட்டர் கேட்டுப் பாருங்கள்." },
};
const brain = () => BRAIN[lang()] || BRAIN.manglish;

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(t("storageFull")); } };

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
  toast(t("musicPlaying", { name: tr.name }));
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
function langVoices() {
  if (!("speechSynthesis" in window)) return [];
  const prefix = LANG_META[lang()].tts.split("-")[0];
  const female = /sobhana|heera|kalpana|priya|swara|veena|lekha|female|woman|zira|samantha|google.*(malayalam|hindi|tamil|english)|microsoft.*(heera|kalpana|swara)/i;
  const male = /\bmale\b|david|ravi|arjun|george|mohan|valluvar|hemant/i;
  return speechSynthesis.getVoices()
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith(prefix))
    .sort((a, b) => ((female.test(b.name) ? 1 : 0) - (female.test(a.name) ? 1 : 0)) ||
                    ((male.test(a.name) ? 1 : 0) - (male.test(b.name) ? 1 : 0)));
}
function malayalamVoices() { return langVoices(); }
function pickVoice() {
  const vs = langVoices();
  if (!vs.length) return null;
  const idx = { auto: 0, soft: 0, bright: 1, calm: 2 }[S.settings.voice] || 0;
  return vs[Math.min(idx, vs.length - 1)];
}
let voiceWarned = false;
function updateVoiceWarning() {
  const meta = LANG_META[lang()];
  const has = langVoices().length > 0;
  const msg = t("voiceMissing", { voice: meta.voiceName, code: meta.tts });
  ["#voiceWarning", "#setVoiceWarning", "#langVoiceWarning"].forEach((id) => {
    const el = $(id); if (el) { el.textContent = has ? "" : msg; el.classList.toggle("hidden", has); }
  });
  const vn = $("#voiceName");
  if (vn) { const v = pickVoice(); vn.textContent = v ? t("voiceLabel", { name: v.name, voice: meta.voiceName }) : t("voiceNone", { voice: meta.voiceName }); }
  return has;
}
if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = updateVoiceWarning;
let speaking = false;
function speak(text, onDone, force) {
  /* Manglish is spoken via Malayalam script; other languages as written. */
  const clean = lang() === "manglish" ? manglishToMalayalam(text) : cleanForSpeech(text);
  if ((!force && !S.settings.voiceOn) || !clean || !("speechSynthesis" in window)) { onDone && onDone(); return; }
  if (!updateVoiceWarning()) {
    /* no fake English fallback for Malayalam/Hindi/Tamil/Manglish */
    if (!voiceWarned) { voiceWarned = true; toast(t("voiceNone", { voice: LANG_META[lang()].voiceName })); }
    onDone && onDone(); return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const v = pickVoice(); u.voice = v; u.lang = (v && v.lang) || LANG_META[lang()].tts;
  const presets = { auto: 1.1, soft: 1.0, bright: 1.25, calm: 0.95 };
  u.pitch = presets[S.settings.voice] || 1.1;
  u.rate = Number(S.settings.speed) || 1;
  speaking = true; setVoiceUI(t("speaking"));
  let done = false;
  u.onend = u.onerror = () => { if (done) return; done = true; speaking = false; setVoiceUI(""); onDone && onDone(); };
  speechSynthesis.speak(u);
}
let geminiLabel = "Online";
function setVoiceUI(status) {
  const vs = $("#voiceStatus"), cs = $("#chatStatus"), w = $("#wave");
  if (status) { if (vs) vs.textContent = status; if (cs) cs.textContent = "● " + status; w && w.classList.add("on"); }
  else { if (vs) vs.textContent = t("micHint"); if (cs) cs.textContent = "● " + geminiLabel; w && w.classList.remove("on"); }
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
  $("#homeTasks").textContent = t("tasksDoneN", { n: S.tasksDone });
  $("#offlineXp").textContent = S.xp + " XP · Lv." + l.lv;
  $("#statXp").textContent = S.xp; $("#statLevel").textContent = l.lv;
  $("#statTasks").textContent = S.tasksDone; $("#statGames").textContent = S.gamesWon;
  $("#careLevel").textContent = "Lv." + l.lv + " " + l.name + " · " + S.xp + " XP";
  $("#mpLevel").textContent = "Level " + l.lv + " " + l.name + " · " + S.xp + " XP";
}
function levelUpPopup() {
  const l = levelOf();
  const skin = SKINS.find((s) => s.xp === l.xp);
  openModal(t("levelUpTitle"), `<div style="text-align:center">
    <img class="avatar-lg skin-avatar" src="${window.ZELLA_AVATAR || '/static/zella-avatar.jpg'}">
    <h3>Lv.${l.lv} ${l.name}</h3>
    <p>${skin ? t("newAvatar", { name: skin.name }) : t("zellaGrew")}</p>
    <button class="btn primary" onclick="closeModal()">${t("super")}</button></div>`);
  speak(t("levelUpTitle") + " " + l.lv + ". " + t("missionDone"));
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
    <button class="btn soft" onclick="closeModal()">${t("no")}</button></div>`);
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
$("#logoutBtn").onclick = () => { S.loggedIn = false; save(); closeDrawer(); show("login"); toast(t("logoutDone")); };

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
$("#chatColour").onchange = (e) => { S.chatColour = e.target.value; save(); applyTheme(); toast(t("chatColourChanged")); };
$("#wpBlur").oninput = (e) => { S.wallpaper.blur = +e.target.value; save(); applyTheme(); };
$("#wpOpacity").oninput = (e) => { S.wallpaper.opacity = +e.target.value; save(); applyTheme(); };
$("#wpGallery").onclick = () => $("#wpInput").click();
$("#wpInput").onchange = (e) => readImage(e.target.files[0], (data) => { S.wallpaper.data = data; save(); applyTheme(); toast(t("wallpaperSet")); });
$("#wpDefault").onclick = $("#wpRemove").onclick = () => { S.wallpaper = { data: "", blur: 0, opacity: 100 }; save(); applyTheme(); toast(t("wallpaperRemoved")); };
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
      <div>${icon(s.icon)}${s.name}</div><div class="muted small">${locked ? icon("lock") + s.xp + " XP" : t("unlocked")}</div></button>`;
  }).join("");
}
function renderSkins() {
  $("#skins").innerHTML = skinHTML(); $("#skinsMenu").innerHTML = skinHTML();
  $$(".skin").forEach((b) => b.onclick = () => {
    const s = SKINS.find((x) => x.id === b.dataset.skin);
    if (S.xp < s.xp) { toast(t("skinNeed", { name: s.name, xp: s.xp, now: S.xp })); return; }
    S.skin = s.id; save(); applySkin(); renderSkins(); toast(t("skinSelected", { name: s.name }));
  });
  applySkin();
}

/* ---------- home / profile ---------- */
function renderHome() {
  $("#greeting").textContent = wishNow().label + ", " + (S.profile.name || "Aabith");
  const chat = activeChat();
  const last = chat && chat.msgs.length ? chat.msgs[chat.msgs.length - 1] : null;
  $("#recentChat").textContent = last ? (last.role === "user" ? t("you") + ": " : "Zella: ") + last.text.slice(0, 90) : t("noChatYet");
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
    t("faceWord") + ": " + t(S.faceDesc ? "verified" : "notVerified") + " · " + t("voiceWord") + ": " + t(S.voiceReg ? "verified" : "notVerified");
}
$("#profileSave").onclick = () => {
  S.profile.name = $("#pfName").value.trim(); S.profile.place = $("#pfPlace").value.trim();
  S.profile.age = $("#pfAge").value.trim(); S.profile.hobby = $("#pfHobby").value.trim();
  save(); fillProfile(); renderHome(); toast(t("profileSaved"));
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
  if ($("#mpPhone").value && !/^\d{10}$/.test($("#mpPhone").value.trim())) { toast(t("phone10")); return; }
  S.profile = { name: $("#mpName").value.trim(), phone: $("#mpPhone").value.trim(),
    place: $("#mpPlace").value.trim(), age: $("#mpAge").value.trim(), hobby: $("#mpHobby").value.trim() };
  save(); toast(t("profileSaved"));
};
$("#avatarGalleryBtn").onclick = () => $("#avatarInput").click();
$("#avatarCameraBtn").onclick = () => $("#avatarCameraInput").click();
["#avatarInput", "#avatarCameraInput"].forEach((id) => $(id).onchange = (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  readImage(f, (data) => { S.customAvatar = data; save(); applySkin(); toast(t("avatarChanged")); });
});
$("#avatarResetBtn").onclick = () => { S.customAvatar = ""; save(); applySkin(); toast(t("avatarReset")); };
$("#floatToggle").onchange = (e) => { S.settings.float = e.target.checked; save(); show(currentScreen); };
$("#clickToggle").onchange = (e) => { S.settings.click = e.target.checked; save(); };
$("#securityToggle2").onchange = (e) => { S.settings.security = e.target.checked; save(); toast(t(e.target.checked ? "securityOn" : "securityOff")); };
$("#musicVol").oninput = (e) => { S.settings.musicVol = +e.target.value; save();
  if (musicGain) musicGain.gain.value = S.settings.musicVol / 100 * 0.16; };
$$(".track").forEach((b) => b.onclick = () => playMusic(+b.dataset.track));
$("#musicPause").onclick = () => { stopMusic(); toast(t("musicPaused")); };
$("#clearChatBtn").onclick = () => confirmModal("Clear Chat", "Ella chat history-um delete cheyyatte?", "Yes, clear", () => {
  S.chats = []; S.activeChat = null; save(); renderMessages(); renderChatList(); toast("Chat clear cheythu");
});
$("#clearDataBtn").onclick = () => confirmModal("Clear All Data",
  "Profile, XP, chat, memory, face, voice ellaam delete aakum. Sure aano?", "Yes, delete all", () => {
    localStorage.removeItem(KEY); location.reload();
  });

/* ---------- care system ---------- */
const METERS = [["hunger", "hunger", "food"], ["happiness", "happiness", "smile"], ["energy", "energy", "zap"], ["cleanliness", "cleanliness", "drop"]];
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
    return `<div class="meter"><span>${icon(METERS.find(m=>m[0]===k)[2])}${t(label)}</span><div class="bar"><div class="bar-fill" style="width:${v}%"></div></div><span>${v}%</span></div>`;
  }).join("");
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  $("#careMood").textContent = low[1] < 35 ? t("careMoodNeed") : t("careMoodHappy");
}
const CARE = {
  food: { meter: "hunger", amt: 35, say: "careSayFood", xp: 4 },
  water: { meter: "hunger", amt: 12, say: "careSayWater", xp: 2 },
  sleep: { meter: "energy", amt: 45, say: "careSaySleep", xp: 4 },
  bath: { meter: "cleanliness", amt: 50, say: "careSayBath", xp: 4 },
  play: { meter: "happiness", amt: 35, say: "careSayPlay", xp: 4 },
  talk: { meter: "happiness", amt: 18, say: "careSayTalk", xp: 2 },
};
$$(".care").forEach((b) => b.onclick = () => careAction(b.dataset.care));
function careAction(kind) {
  decayCare();
  const c = CARE[kind], now = Date.now();
  const cooled = now - (S.cooldowns[kind] || 0) < 5 * 60 * 1000;
  if (cooled) { toast(t("cooldown")); renderMeters(); return; }
  S.care[c.meter] = Math.min(100, S.care[c.meter] + c.amt);
  if (kind === "food") S.care.happiness = Math.min(100, S.care.happiness + 8);
  S.counts[kind] = (S.counts[kind] || 0) + 1;
  if (S.daily.counts[kind] !== undefined) S.daily.counts[kind]++;
  S.cooldowns[kind] = now; hintReady = true; addXP(c.xp, "care");
  save(); renderMeters(); renderMissions(); speak(t(c.say));
  if (kind === "talk") show("chat");
}
let hintReady = false, hintTimerStart = 0;
$("#hintBtn").onclick = () => {
  if (!hintReady) {
    if (!hintTimerStart) hintTimerStart = Date.now();
    if (Date.now() - hintTimerStart < 45000) {
      $("#hintText").textContent = t("hintWait");
      return;
    }
    hintReady = true;
  }
  decayCare();
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  const clues = { hunger: t("clueHunger"), happiness: t("clueHappiness"),
    energy: t("clueEnergy"), cleanliness: t("clueCleanliness") };
  $("#hintText").textContent = clues[low[0]];
  speak(clues[low[0]]);
};

/* missions */
const MISSIONS = [
  { id: "m1", label: "m1", get: () => S.counts.food, target: 3 },
  { id: "m2", label: "m2", get: () => S.counts.water, target: 2 },
  { id: "m3", label: "m3", get: () => S.counts.sleep, target: 1 },
  { id: "m4", label: "m4", get: () => S.counts.bath, target: 1 },
  { id: "m5", label: "m5", get: () => S.counts.play + S.gamesWon, target: 2 },
  { id: "m6", label: "m6", get: () => S.counts.talk, target: 5 },
  { id: "m7", label: "m7", get: () => S.missionsClaimed.length, target: 4 },
];
const DAILY = [
  { id: "d1", label: "d1", get: () => S.daily.counts.food, target: 1 },
  { id: "d2", label: "d2", get: () => S.daily.counts.water, target: 1 },
  { id: "d3", label: "d3", get: () => S.daily.counts.play, target: 1 },
  { id: "d4", label: "d4", get: () => S.daily.counts.talk, target: 3 },
];
function missionHTML(list, claimed, xpEach, kind) {
  return list.map((m) => {
    const done = m.get() >= m.target, isClaimed = claimed.includes(m.id);
    return `<div class="mission"><span>${icon(isClaimed ? "check" : done ? "gift" : "square")}</span>
      <div class="grow">${esc(t(m.label))}<span class="muted small">${Math.min(m.get(), m.target)}/${m.target} · +${xpEach} XP</span></div>
      ${done && !isClaimed ? `<button class="btn primary claim" data-kind="${kind}" data-id="${m.id}">${t("claim")}</button>` : ""}</div>`;
  }).join("");
}
function renderMissions() {
  $("#missions").innerHTML = missionHTML(MISSIONS, S.missionsClaimed, 15, "main");
  $("#dailyMissions").innerHTML = missionHTML(DAILY, S.daily.claimed, 3, "daily");
  $$(".claim").forEach((b) => b.onclick = () => {
    if (b.dataset.kind === "main") { S.missionsClaimed.push(b.dataset.id); S.tasksDone++; addXP(15); }
    else { S.daily.claimed.push(b.dataset.id); S.tasksDone++; addXP(3, "care"); }
    save(); renderMissions(); renderXP(); speak(t("missionDone"));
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
    return t("gameChances", { name: n, left });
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
  save(); renderXP(); renderMissions(); renderGameChances(); speak(t("gameWonSay"));
}
$$(".game-open").forEach((b) => b.onclick = () => startGame(b.dataset.game));
function startGame(kind) {
  const area = $("#gameArea"); delete area.dataset.won; renderGameChances();
  if (kind === "memory") {
    const icons = ["apple", "flower", "star"];
    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
    let open = [], matched = 0, lock = false;
    area.innerHTML = `<p class="muted">${t("matchCards")}</p><div class="memory-grid">` +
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
          if (matched === 3 && !area.dataset.won) { area.dataset.won = "1"; area.innerHTML += "<p><b>" + t("won") + "</b></p>"; gameWin("memory"); }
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
    area.innerHTML = `<p class="muted">${t("guessPrompt")}</p>
      <div class="row"><input id="guessIn" type="number" min="1" max="100" placeholder="Number">
      <button class="btn primary" id="guessBtn">${t("check")}</button></div><p id="guessMsg"></p>`;
    let guessWon = false;
    $("#guessBtn").onclick = () => {
      if (guessWon) return;
      const v = +$("#guessIn").value; tries++;
      if (!v) { $("#guessMsg").textContent = t("enterNumber"); return; }
      if (v === target) {
        guessWon = true;
        $("#guessBtn").disabled = true; $("#guessIn").disabled = true;
        $("#guessMsg").innerHTML = `<b>${t("correctTries", { n: tries })}</b> <button class="btn soft" id="guessAgain">${t("newGame")}</button>`;
        $("#guessAgain").onclick = () => startGame("guess");
        gameWin("guess");
      }
      else $("#guessMsg").textContent = v < target ? t("higher") : t("lower");
    };
  }
  if (kind === "reaction") {
    area.innerHTML = `<div id="reactionBox">${t("reactionReady")}</div>`;
    const box = $("#reactionBox"); let state = "idle", start = 0, timer;
    box.onclick = () => {
      if (state === "idle") {
        state = "wait"; box.style.background = "#c62828"; box.textContent = t("reactionWait");
        timer = setTimeout(() => { state = "go"; start = performance.now();
          box.style.background = "#2e7d32"; box.textContent = t("reactionNow"); }, 1200 + Math.random() * 2500);
      } else if (state === "wait") {
        clearTimeout(timer); state = "idle"; box.style.background = "#888";
        box.textContent = t("reactionEarly");
      } else if (state === "go") {
        const ms = Math.round(performance.now() - start); state = "idle"; box.style.background = "#888";
        box.textContent = ms + " ms" + (ms < 500 ? t("reactionWin") : t("reactionNeed"));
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
    : `<p class="muted small">${t("chatsNone")}</p>`;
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
    || `<p class="muted" style="text-align:center">${t("sayHiStart")}</p>`;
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
  return w ? t("appOpened", { name }) : t("popupBlocked");
}
function closeApp(name) {
  const w = openedTabs[name];
  if (w && !w.closed) { w.close(); delete openedTabs[name]; return t("appClosed", { name }); }
  return t("closeLimit");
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
  const wakeCmd = parseWakeCommand(raw) || parseWakeCommand(m);
  if (wakeCmd) {
    if (wakeCmd.cancel) { wakeFiring = false; clearWake(); return t("wakeCancelled"); }
    if (wakeCmd.askTime) return t("wakeAskTime");
    return setWake(wakeCmd.time);
  }
  if (lang() !== "manglish") {
    const b = brain(), r = String(raw || "").toLowerCase();
    if (/joke|चुटकुला|ஜோக்|തമാശ/.test(r) || /joke|thamasam/.test(m)) return pick(b.jokes);
    if (/song|sing|गाना|பாட்டு|പാട്ട്/.test(r) || /song|paattu/.test(m)) return pick(b.songs);
    if (/story|कहानी|கதை|കഥ/.test(r) || /katha|story/.test(m)) return pick(b.stories);
    if (/movie|film|फ़िल्म|படம்|സിനിമ/.test(r) || /movie|cinema/.test(m)) return b.moviePrefix + pick(b.movies);
    if (/motivation|प्रेरणा|ஊக்கம்|പ്രചോദനം/.test(r) || /motivation|dhairyam/.test(m)) return pick(b.quotes);
    if (/creator|who made|who created|निर्माता|உருவாக்கிய|സ്രഷ്ടാവ്|ഉണ്ടാക്കിയ/.test(r) || /creator|undakkiyath/.test(m)) return b.creator;
    if (/bored|बोर|சலிப்பு|ബോറടി/.test(r) || /bored|maduthu/.test(m)) return b.bored;
    if (/tired|थक|சோர்வு|ക്ഷീണം/.test(r) || /tired|kshenam/.test(m)) return b.tired;
    if (/thank|धन्यवाद|நன்றி|നന്ദി/.test(r) || /nanni|thanks/.test(m)) return b.thanks;
    if (/your name|तुम्हारा नाम|आपका नाम|உங்கள் பெயர்|നിങ്ങളുടെ പേര്|എന്റെ പേര്/.test(r)) return b.name;
    if (/how are you|कैसे हो|எப்படி இருக்க|സുഖമാണോ/.test(r) || /sukham/.test(m)) return b.how;
    if (/good night|शुभ रात्रि|இரவு வணக்கம்|ശുഭരാത്രി/.test(r)) return b.night;
    if (/good morning|सुप्रभात|காலை வணக்கம்|സുപ്രഭാതം/.test(r)) return b.morning;
    if (/^(hi|hai|hello|hey|हाय|ஹாய்|ഹായ്)\b/.test(r.trim())) return b.hi;
  }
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
    return t("searchDone", { q: x[1] });
  }
  if (/music (play|idakku|kelkku)/.test(m) || m === "music") { playMusic(0); return t("musicOn"); }
  if (/music (stop|pause|nirthu)/.test(m)) { stopMusic(); return t("musicOff"); }
  if (/light on/.test(m)) { S.home.light = true; save(); return "Light on aakki."; }
  if (/light off/.test(m)) { S.home.light = false; save(); return "Light off aakki."; }
  if (/fan on/.test(m)) { S.home.fan = true; save(); return "Fan on aakki."; }
  if (/fan off/.test(m)) { S.home.fan = false; save(); return "Fan off aakki."; }
  if (/(time|samayam) entha/.test(m) || /what.*time|समय|நேரம்|സമയം/.test(String(raw).toLowerCase())) return t("timeNow", { time: nowTime() });
  if (/email/.test(m) && /(draft|ezhuthu|make|undakku)/.test(m)) { openEmailDraft(); return t("draftOpened"); }
  if (/email|inbox/.test(m)) { openEmail(); return t("inboxOpened"); }
  if (/\bcv\b/.test(m) && /(make|undakku|cheyyu|venam)/.test(m)) { openCV(); return t("cvOpened"); }
  if (/reminder/.test(m)) { openReminders(); return t("remindersOpened"); }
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
    if (!g.results?.length) return t("placeNotFound", { city });
    const { latitude, longitude, name } = g.results[0];
    const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`)).json();
    const codes = { 0: "clear sky", 1: "mostly clear", 2: "partly cloudy", 3: "cloudy", 45: "fog",
      51: "light drizzle", 61: "rain", 63: "rain", 65: "heavy rain", 80: "rain showers", 95: "thunderstorm" };
    return t("weatherNow", { name, temp: Math.round(w.current.temperature_2m),
      cond: codes[w.current.weather_code] || "normal weather" });
  } catch { return t("weatherNet"); }
}
async function wikiText(topic) {
  try {
    const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" +
      encodeURIComponent(topic.trim().replace(/\s+/g, "_")));
    if (!r.ok) return t("wikiNotFound", { topic });
    const d = await r.json();
    return (d.extract || "Details kittiyilla.").slice(0, 600);
  } catch { return t("wikiNet"); }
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
        body: JSON.stringify({ message: text, history: c.msgs.slice(-9, -1), lang: lang() }) });
      const d = await r.json();
      reply = d.reply || brain().fallback;
      if (d.gemini_error) { setGeminiStatus("error", d.gemini_error); toast("Gemini error: " + d.gemini_error + " — offline reply thannu"); }
      else if (d.source === "gemini") setGeminiStatus("connected");
      else refreshGeminiStatus();
    } catch { reply = brain().fallback; }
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
  S.wallpaper.data = pendingImage; save(); applyTheme(); toast(t("wallpaperSet"));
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
function listenOnce(onResult, recLang) {
  if (!SR) { toast(t("voiceNone", { voice: LANG_META[lang()].voiceName })); onResult(""); return; }
  const r = new SR(); recognizer = r;
  r.lang = recLang || LANG_META[lang()].stt; r.interimResults = true; r.maxAlternatives = 5;
  setVoiceUI(t("listening"));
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
    if (/^(stop|nirthu|mathi|रुको|बंद|நிறுத்து|നിർത്തൂ)$/.test(normalizeTranscript(text).trim())) {
      liveLoop = false; syncLiveBtn(); toast("Live loop nirthi"); return;
    }
    $("#voiceText").value = text;
    if (autoSend) sendMessage(text);
  });
}
$("#micBtn").onclick = () => { show("voice"); startListening(false); };
$("#voiceMic").onclick = () => startListening(false);
$("#voiceSend").onclick = () => { const v = $("#voiceText").value; $("#voiceText").value = ""; show("chat"); sendMessage(v); };
function syncLiveBtn() { $("#liveBtn").innerHTML = icon(liveLoop ? "stop" : "repeat") + t(liveLoop ? "liveStop" : "liveLoop"); }
$("#liveBtn").onclick = () => {
  liveLoop = !liveLoop; syncLiveBtn();
  if (liveLoop) { speak(t("liveStarted"), () => liveLoop && startListening(true)); }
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
  S.settings.voice = e.target.value; save(); syncVoiceControls(); speak(brain().hi);
});
["#speedSelect", "#setSpeedSelect"].forEach((id) => $(id).onchange = (e) => {
  S.settings.speed = +e.target.value; save(); syncVoiceControls(); speak(t("speedChanged"));
});
$("#voiceOnToggle").onchange = (e) => {
  S.settings.voiceOn = e.target.checked; save();
  if (!e.target.checked) speechSynthesis.cancel();
  toast(t(e.target.checked ? "voiceOn" : "voiceOff"));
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
  $("#callEnd").onclick = () => { clearInterval(tick); speechSynthesis.cancel(); closeModal(); toast(t("callEnded")); };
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
    if (drag && !moved) speak(wishNow().label + " " + (S.profile.name || "Aabith") + ". " + brain().hi);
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
  openModal(t("weather"), `<label>City<input id="wCity" value="${esc(S.profile.place || "Kozhikode")}"></label>
    <button class="btn primary" id="wGo">Weather kaanikku</button><p id="wOut"></p>`);
  $("#wGo").onclick = async () => {
    $("#wOut").textContent = "Nokkunnu...";
    const t = await weatherText($("#wCity").value.trim() || "Kozhikode");
    $("#wOut").textContent = t; speak(t);
  };
}
function openReminders() {
  openModal(t("reminders"), `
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
  openModal(t("cvMaker"), `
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
    t("faceWord") + ": " + t(S.faceDesc ? "registered" : "notRegistered") +
    " · " + t("voiceWord") + ": " + t(S.voiceReg ? "registered" : "notRegistered");
  $("#faceBtn").innerHTML = icon("smile") + t(S.faceDesc ? "faceVerify" : "faceRegister");
  $("#voiceBtn").innerHTML = icon("mic") + t(S.voiceReg ? "voiceVerify" : "voiceRegister");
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
  speak(t("welcomeBackSay", { wish: wishNow().label, name: S.profile.name || "Aabith" }));
}
$("#continueBtn").onclick = async () => {
  const name = $("#loginName").value.trim(), phone = $("#loginPhone").value.trim();
  if (!name) { $("#loginError").textContent = t("nameEnter"); return; }
  if (!/^\d{10}$/.test(phone)) { $("#loginError").textContent = t("phone10Err"); return; }
  $("#loginError").textContent = "";
  const profileDiffers = (S.profile.name && S.profile.name !== name) ||
    (S.profile.phone && S.profile.phone !== phone);
  if (isRegistered() && profileDiffers && !(await verifyIdentity())) {
    $("#loginError").textContent = t("verifyProfile");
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
      $("#loginError").textContent = t("googleFirst");
      show("login"); return;
    }
    if (!S.profile.name) S.profile.name = "Aabith";
    $("#loginName").value = S.profile.name; $("#loginPhone").value = S.profile.phone;
    save(); enterApp();
  };
};


/* ---------- language apply ---------- */
function applyLanguage() {
  const L = lang(), meta = LANG_META[L];
  document.documentElement.lang = meta.html;
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $$(".tagline-text").forEach((el) => { el.textContent = meta.tagline; });
  $$(".chip").forEach((c) => { if (c.dataset.chip) c.textContent = t(c.dataset.chip); });
  const sel = $("#langSelect"); if (sel) sel.value = L;
  try { localStorage.setItem("zella_lang", L); } catch {}
  /* re-render dynamic, already-translated surfaces */
  renderXP(); renderHome(); renderMeters(); renderMissions(); renderSkins();
  renderChatList(); renderMessages(); renderGameChances(); fillProfile();
  renderRegStatus(); syncLiveBtn(); updateVoiceWarning(); renderWakeStatus();
  if (!speaking) setVoiceUI("");
}
$("#langSelect").onchange = (e) => {
  S.settings.lang = e.target.value; save(); voiceWarned = false;
  applyLanguage(); refreshGeminiStatus();
  speak(brain().hi);
};

/* ---------- wake-up (web: tab must stay open; Android needed when closed) ---------- */
function parseWakeCommand(raw) {
  const s = String(raw || "").toLowerCase();
  const cancel = /(wake|alarm|ezhunelppikk|ezhunelppik|jagao|jaga|uthao|ezhuppu|ഉണർത്ത|എഴുന്നേൽപ്പ|जगाओ|उठाओ|எழுப்பு)/.test(s) &&
    /(cancel|off|stop|venda| venda|रद्द|बंद|ரத்து|വേണ്ട)/.test(s);
  if (cancel) return { cancel: true };
  const wakeWord = /(ezhunelppikk|ezhunelppik|ezhunnelpp|wake me|wake up|wake|jagao|jaga dena|jaga do|uthao|utha dena|ezhuppu|ezhuppi|ഉണർത്തൂ|ഉണർത്ത|എഴുന്നേൽപ്പിക്കൂ|എഴുന്നേൽപ്പി|जगाओ|जगा देना|उठाओ|उठा देना|எழுப்பு|எழுப்பிவிடு)/.test(s);
  if (!wakeWord) return null;
  const m = s.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/);
  if (!m) return { askTime: true };
  let hour = parseInt(m[1], 10); const minute = m[2] ? parseInt(m[2], 10) : 0;
  const ap = (m[3] || "").replace(/\./g, "");
  if (minute > 59 || hour > 23) return { askTime: true };
  if (ap === "pm" && hour < 12) hour += 12;
  if (ap === "am" && hour === 12) hour = 0;
  /* no am/pm: wake-up means morning, so 1-12 is read as AM (12 = midnight) */
  if (!ap && hour === 12) hour = 0;
  const when = new Date(); when.setHours(hour, minute, 0, 0);
  if (when.getTime() <= Date.now()) when.setDate(when.getDate() + 1);
  return { time: when.getTime() };
}
const fmtWakeTime = (ts) => new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
function renderWakeStatus() {
  const el = $("#wakeStatus"); if (!el) return;
  el.textContent = S.wake && S.wake.time ? t("wakeSetFor", { time: fmtWakeTime(S.wake.time) }) : t("wakeNone");
}
function setWake(ts) {
  S.wake = { time: ts, created: Date.now(), snoozes: 0 }; save(); renderWakeStatus();
  if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
  return t("wakeConfirm", { time: fmtWakeTime(ts) });
}
function clearWake() { S.wake = null; save(); renderWakeStatus(); $("#wakeBanner").classList.add("hidden"); }
let wakeFiring = false;
function fireWake(missed) {
  if (wakeFiring || !S.wake) return;
  wakeFiring = true;
  const msg = missed ? t("wakeMissed", { time: fmtWakeTime(S.wake.time) }) : t("wakeGreeting");
  $("#wakeTitle").textContent = t("wishMorning") + "!";
  $("#wakeText").textContent = msg;
  $("#wakeBanner").classList.remove("hidden");
  if ("Notification" in window && Notification.permission === "granted") {
    try { new Notification("ZELLA — " + t("wakeTitle"), { body: msg }); } catch {}
  }
  speak(msg, null, true);
}
function checkWake(fromLoad) {
  if (!S.wake || !S.wake.time || wakeFiring) return;
  if (Date.now() >= S.wake.time) fireWake(!!fromLoad);
}
$("#wakeSnoozeBtn").onclick = () => {
  wakeFiring = false;
  if (S.wake) { S.wake.time = Date.now() + 5 * 60 * 1000; S.wake.snoozes = (S.wake.snoozes || 0) + 1; save(); }
  $("#wakeBanner").classList.add("hidden"); renderWakeStatus();
  toast(t("wakeSnoozed")); speak(t("wakeSnoozed"), null, true);
};
$("#wakeCancelBtn").onclick = () => {
  wakeFiring = false; clearWake();
  toast(t("wakeGreeting")); speak(t("wakeGreeting"), null, true);
};
$("#wakeSetBtn").onclick = () => {
  const v = $("#wakeTimeInput").value;
  if (!v) { toast(t("wakeAskTime")); return; }
  const [h, mi] = v.split(":").map(Number);
  const when = new Date(); when.setHours(h, mi, 0, 0);
  if (when.getTime() <= Date.now()) when.setDate(when.getDate() + 1);
  toast(setWake(when.getTime()));
};
$("#wakeClearBtn").onclick = () => { wakeFiring = false; clearWake(); toast(t("wakeCancelled")); };
setInterval(() => checkWake(false), 10000);
window.ZELLA_TEST = Object.assign(window.ZELLA_TEST || {}, { parseWakeCommand, t, lang, BRAIN, LANG_META });
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkWake(false); });

$("#licenseBtn").onclick = () => openModal(t("licenseTitle"),
  `<p>${esc(t("licenseBody"))}</p><p class="muted small">${esc(t("licenseLine"))}</p>
   <button class="btn primary" onclick="closeModal()">${t("close")}</button>`);

/* ---------- init ---------- */
function init() {
  applyTheme(); applyLanguage(); applySkin(); renderXP(); renderSkins(); renderMissions(); renderMeters();
  $("#loginName").value = S.profile.name; $("#loginPhone").value = S.profile.phone;
  syncVoiceControls(); syncLiveBtn(); renderGameChances();
  renderRegStatus(); decayCare(); renderMeters(); updateVoiceWarning(); refreshGeminiStatus();
  if ("speechSynthesis" in window) speechSynthesis.getVoices();
  if (S.loggedIn && isRegistered() && S.settings.security) {
    S.loggedIn = false; save(); show("login");
    $("#loginError").textContent = t("verifyAgain");
  } else show(S.loggedIn ? "home" : "login");
  checkWake(true); /* passed while closed -> greet on open, noting missed */
}
init();
