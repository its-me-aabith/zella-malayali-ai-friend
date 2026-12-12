"use strict";

/* ============================================================
   ZELLA website — 3 languages: en (English, default),
   mg (Manglish — Malayalam in Roman script),
   ml (Malayalam script). Every section is fully translated.
   Choice saved in localStorage "zella-site-lang".
   ============================================================ */
const I18N = {
en: {
  nav_about:"About", nav_features:"Features", nav_tutorial:"Tutorial", nav_game:"Game Guide", nav_demo:"Demo", nav_creator:"Creator", nav_install:"Install",
  hero_eyebrow:"● Online · Malayali AI Friend",
  hero_title:'Hi, I\'m <span class="grad">Zella</span>',
  hero_tagline:'Your live Malayali friend, with memory.<br><span>She remembers you, talks in Malayalam, checks on you gently, and levels up when you care for her.</span>',
  hero_created:"Created by <strong>Aabith</strong>",
  hero_chat_btn:"Chat with Zella", hero_install_btn:"Install from GitHub",
  android_badge:"Android App — Now Available (Offline APK)",
  apk_btn:"Download Android App (APK)",
  apk_note:"Offline APK v1.2.0 (6.8 MB): live friend who checks on you, Brain of Zella memory, level-up unlocks, animated floating avatar with tap-to-speak/mute, copy/retry/swipe/reactions, safe roleplay, more games with levels, health care, music library with background play, settings categories, offline face register, Graphics Low/Medium/High — no internet or key needed. For online Gemini features, use Website Mode + the GitHub steps with your own free key.",
  apk_steps:"Friendly install note: please uninstall old ZELLA first, then install v1.2.0 — this is needed because of app signing, and it avoids install errors. Download ZELLA.apk, open it, allow install from your browser ('Install unknown apps') if Android asks, then tap Install. Updates are manual — download the new APK here.",
  apk_wait:"Preparing download...",
  apk_alt:"Download not starting? Tap here",
  apk_fail:"Download failed in this browser. Please open this page in Chrome and try again.",
  apk_done:"Download started. Check your downloads, then open ZELLA.apk to install.",
  stay_connected:"Stay connected for more updates",
  follow_creator:"Follow Creator @its.me_aabith_",
  safe_line:"Safe & Family Friendly — 18+ content restricted",
  whats_new_title:"What's new in v1.2.0",
  whats_new_text:"Zella is now a live friend: she talks first when you go quiet, speaks up when she needs food, water, sleep, a bath or play, and gently checks at night — 'Aren't you sleeping? Shall we talk or play?' — without ever over-disturbing you. New Brain of Zella memory page, level-up feature unlocks from Lv.1 to Lv.4 (more levels update coming soon), animated floating avatar with tap-to-speak/mute, copy/retry/swipe-to-reply/emoji reactions, safe family-friendly roleplay, more games with easy-to-hard levels, health care monitoring, music library with background play, tidy settings categories, Info/Credits/About/Licence in the menu, offline face register, and Graphics Low/Medium/High for low-RAM phones.",
  online_li6:"Copy, retry, swipe-to-reply and emoji reactions in chat",
  offline_li6:"Animated floating avatar — tap to speak, tap again to mute",
  levels_soon:"More levels update coming soon — new unlocks are on the way.",
  license_line:"License: personal, non-commercial use only. No renaming, republishing, or selling. Created by Aabith — credit must remain.",
  stat_features:"Features", stat_levels:"Levels", stat_games:"Mini Games", stat_modes:"Modes",
  modes_eyebrow:"// 06 Destinations", modes_title:"Choose Your Mode",
  about_eyebrow:"// About Zella", about_title:"Not a chatbot.<br>A friend.",
  about_p1:"Zella is a Malayali AI <strong>live friend</strong> with <strong>memory</strong>. She remembers your name, place, age and hobby in her Brain of Zella — and she knows her creator is always <strong>Aabith</strong>.",
  about_p2:"She talks first when you go quiet, tells you when she is hungry or sleepy, and gently checks on you late at night — never over-disturbing. She speaks in a clean Malayalam female voice and greets you by the time of day.",
  about_li1:"Speaks Manglish, reads it aloud as proper Malayalam",
  about_li2:'Brain of Zella memory — add, edit, pin or delete facts she remembers',
  about_li3:"Care for her daily, unlock new features as she levels up",
  about_li4:"Your face, voice, chat and memory stay on your device",
  creator_eyebrow:"// Who Created", creator_title:"Created by Aabith",
  creator_p:"Visual creator and video editor behind cinema edits, typography and posters. He built Zella so a Malayali could have an AI friend who speaks his language, remembers him, and grows with him — offline as a care game, online as a smart assistant.",
  github_repo:"GitHub Repo",
  features_eyebrow:"// 14 Features", features_title:"What's Inside",
  compare_eyebrow:"// Two Modes", compare_title:"Online vs Offline",
  online_title:"Online Mode", online_sub:"Internet + Gemini key. Zella the assistant.",
  online_li1:"Gemini chat with smart offline fallback brain",
  online_li2:"Live voice conversation loop",
  online_li3:'App controls — "YouTube thurakku", search, close',
  online_li4:"Email drafting, sent only with your Yes",
  online_li5:"Brain of Zella memory, safe roleplay, weather, reminders, Wikipedia",
  offline_title:"Offline Mode", offline_sub:"No internet needed. Zella the friend.",
  offline_li1:"Care meters: hunger, happiness, energy, cleanliness",
  offline_li2:"Food, water, sleep, bath, play, talk",
  offline_li3:"7 care missions + daily missions",
  offline_li4:"XP levels with feature unlocks, skins, more games with levels",
  offline_li5:"Live friend care needs + Brain of Zella memory, fully offline",
  tutorial_eyebrow:"// Tutorial", tutorial_title:"Install Zella from GitHub",
  voice_cmd_title:"Voice commands to try",
  voice_cmd_note:"Tap the mic, speak in Manglish or Malayalam, check the text, then send. Zella replies in a clean Malayalam female voice — emojis are never read aloud.",
  game_eyebrow:"// Game Guide", game_title:"Level Up Your Zella",
  xp_title:"How to gain XP", games_title:"Mini games",
  routine_title:"Daily routine ≈ 85 XP",
  routine_li1:"Care actions through the day — up to 30 XP",
  routine_li2:"Win each mini game 3 times — up to 45 XP",
  routine_li3:"Daily missions — 12 XP",
  routine_li4:"Chat 10 unique messages — 10 XP",
  routine_note:"At that pace: Lv.2 in about 2 days, Lv.4 Max Zella in about a week of real care.",
  farming_title:"No farming, only friendship",
  farming_li1:"Care actions have cooldowns — spam earns nothing",
  farming_li2:"Daily caps per category, reset at midnight IST",
  farming_li3:"Repeated chat messages give no XP",
  farming_li4:"Hints are vague mood clues, never direct answers",
  demo_eyebrow:"// Try It", demo_title:"Chat Demo",
  demo_intro:"A tiny offline taste of Zella. The real Zella lives in the app — with memory, voice and Gemini.",
  demo_sub:"demo · offline replies", demo_send:"Send", demo_placeholder:"Message Zella...",
  future_eyebrow:"// Coming Next", future_title:"The Future of Zella",
  fut1_t:"Android Floating Avatar",
  fut1_d:"Now in v1.2.0: Zella floats over your home screen and other apps with animation and expression bubbles — tap to hear what she needs, tap again to mute, drag her to any corner. Turn it on in Settings and allow 'Display over other apps'.",
  fut2_t:"Wake-Up Voice Alarm",
  fut2_d:'Tell Zella "ravile 10:30-nu ezhunelppikku" — in the Android app she wakes you at the exact time in her Malayalam voice, even when the phone is locked, with snooze and cancel. On the web, reminders work only while the tab is open.',
  fut3_t:"More Levels & Games — Update Coming Soon",
  fut3_d:"Lv.1 to Lv.4 unlock features step by step in v1.2.0 — and more levels, with new unlocks and games, are coming in a future update. Stay connected for more updates.",
  fut4_t:"Real Email & Google",
  fut4_d:"Real Gmail reading and Google sign-in, replacing today's safe mock versions — always consent-first.",
  footer_quote:'"Zella is not just an app,<br><em>she is a friend.</em>"',
  footer_line:"ZELLA v1.2.0 — Malayali AI Friend · Created by Aabith",
  nav_suggestions:"Suggestions",
  sugg_eyebrow:"// Suggestions & Comments", sugg_title:"Suggest Something for Zella",
  sugg_intro:"Got an idea, a comment, or something to fix? Write it here — submitting opens GitHub with your suggestion pre-filled as an <strong>issue</strong> on Zella's repo. You need a <strong>free GitHub account</strong> to post it, and once posted, <strong>everyone can read it</strong> and join the discussion. This website itself stores nothing.",
  sugg_name_label:"Your name (optional)", sugg_name_placeholder:"Your name...",
  sugg_text_label:"Your suggestion", sugg_text_placeholder:"What should Zella get next? What did you like, or what went wrong?...",
  sugg_submit:"Post Suggestion on GitHub", sugg_see_all:"See All Suggestions",
  sugg_error:"Please write your suggestion first — the box can't be empty.",
  sugg_warning:"Public warning: suggestions are posted publicly on GitHub where everyone can read them. Never share your phone number, password, API key, or other private details here. Maximum 1000 characters.",
  sugg_too_long:"Your suggestion is too long — please keep it under 1000 characters.",
  marquee:["LIVE FRIEND","BRAIN OF ZELLA","ONLINE MODE","OFFLINE MODE","MALAYALAM VOICE","FACE SECURITY","XP LEVELS","MORE GAMES","MUSIC LIBRARY","APP CONTROLS"],
  modes:[
    ["Online Mode","Gemini chat, live voice, app controls and tools."],
    ["Offline Mode","Care for Zella, earn XP, level her up. No internet."],
    ["Voice","Talk in Manglish, hear clean Malayalam back."],
    ["Game Guide","Levels, XP table and games with easy-to-hard levels."],
    ["Tutorial","Install from GitHub in 8 simple steps."],
    ["Creator","Meet Aabith, the mind behind Zella."]
  ],
  features:[
    ["Live Friend","Zella talks first when you go quiet, speaks up when she needs food, water, sleep, a bath or play, and gently checks late at night — never over-disturbing. Mood, morning/night check-ins and quiet hours included."],
    ["Brain of Zella Memory","A memory page she actually uses in chat: add, edit, delete and pin facts, keep important dates and a small diary. Everything stays on your phone only."],
    ["Gemini Chat","Clean DeepAI-style chat with multiple conversations, search, attach and quick chips. No key? Her offline brain still replies."],
    ["Copy, Retry, Swipe & Reactions","Simple copy and retry on every reply — retry gives a different answer — plus WhatsApp-style swipe-to-reply and emoji reactions. Zella sometimes reacts back, by context."],
    ["Live Malayalam Voice","Speak Manglish or Malayalam, edit before sending, and hear a clean female Malayalam voice. Live loop until you say stop."],
    ["Safe Roleplay","Movie scenes, stories, teacher, friend or game roleplay — always safe and family friendly. 18+ content is restricted, online and offline."],
    ["App Controls — Voice + Text + Commands Button",'Use the commands button, or say/type "YouTube thurakku" — Zella opens YouTube, Instagram, Gmail, WhatsApp, Spotify or Maps, searches Google/YouTube, closes the tabs she opened, and turns music on/off.'],
    ["Care & Level-Up Unlocks","Talking Tom-style care — food, water, sleep, bath, play, talk. Features unlock step by step from Lv.1 to Lv.4, and more levels update is coming soon. Hard levels, cooldowns, daily caps. No farming."],
    ["More Games with Levels","More games to play, each with easy-to-hard levels and XP — Memory, Guess the Number, Reaction Test and more. Win, level up, no farming."],
    ["Animated Floating Avatar","Zella floats over other apps with animation and expression bubbles. Tap to hear what she needs, tap again to mute. She pops up gently when a care need drops."],
    ["Health Care Monitoring","With your permission, steps, sleep, heart rate and exercise from Health Connect get gentle care suggestions — monitoring only, never a diagnosis. Works only if your phone or watch records it."],
    ["Music Library","Your phone songs and playlists inside Zella, with background play — minimize the app and the music keeps playing, with floating-avatar controls."],
    ["Face Register — Fully Offline","Face register works offline, with voice and fingerprint unlock on your device only. A stranger gets blocked: \"You are not Aabith!\""],
    ["Settings, Menu & Graphics","Tidy settings categories — Display, Language, Audio & Sound, Floating & Avatar and more — with Info, Credits, About and Licence as separate menu items. Graphics Low/Medium/High keeps low-RAM phones smooth. Email drafting, weather, reminders, calculator, Wikipedia and backup/restore included."]
  ],
  steps:[
    ["Open the GitHub repo","github.com/its-me-aabith/zella-malayali-ai-friend"],
    ["Download Zella","Code → Download ZIP and extract, or git clone the repo."],
    ["Install requirements","In the folder terminal: <code>pip install -r requirements.txt</code>"],
    ["Add your Gemini key","Copy .env.example to .env and add <code>GEMINI_API_KEY</code>. Optional — offline works without it. Never share your key."],
    ["Run the app","<code>python app.py</code>"],
    ["Open in browser","Go to <code>127.0.0.1:5000</code> — Chrome is best for camera and mic."],
    ["Login + register",'Name and 10-digit phone, then Face Register and Voice Register: "Hai Zella njan Aabith aanu."'],
    ["Choose a mode","Offline to care and level up, Online to chat and talk."]
  ],
  commands:["YouTube thurakku","Instagram thurakku","Joke parayu","Katha parayu","Padikku ente favourite colour pink aanu","Ente favourite colour entha?","Weather parayu","Reminder set cheyyu","Enikku bore adikkunnu","Song paadu","Good night"],
  levels:[["New","Classic skin + chat, care & basic games"],["Friend","Pink Bow skin + Brain of Zella, reactions & basic roleplay"],["Smart","Star skin + floating speech, health care & music"],["Max Zella","Golden Crown skin + full live friend"]],
  unlocks:"Unlocks:",
  xp_head:["Action","XP","Rule"],
  xp_rows:[
    ["Care: food / sleep / bath / play","+4 XP each","Cooldown applies"],
    ["Care: water / talk","+2 XP each","Care cap 30 XP/day"],
    ["Main care missions (7)","+15 XP each","One-time, claim when done"],
    ["Daily missions (4)","+3 XP each","Reset midnight IST"],
    ["Chat messages","+1 XP each","Unique messages, cap 10/day"],
    ["Mini game wins","15 / 10 / 5 XP","3 XP wins per game per day"]
  ],
  games:[
    ["Memory","Flip cards and match the pairs. Easy to hard levels — more pairs as you climb. Remember where each card hides."],
    ["Guess the Number","Zella picks a number. Guess, and she tells you higher or lower. Higher levels, bigger ranges."],
    ["Reaction Test","Wait for green, then tap as fast as you can. Levels get faster — too early and you restart."],
    ["Word Chain, Movie Guess & Number Puzzle","Three new games join the list, each with easy-to-hard levels and XP. Bored? Zella will suggest a game herself."]
  ],
  game_xp:"<strong>XP:</strong> 15 / 10 / 5 for your first 3 wins each day. Every game has easy-to-hard levels.",
  demo_chips:["Hi Zella","Tell me a joke","Who created you?","How do I level up?","Brain of Zella entha?","Live friend aano?","How do I install?"],
  demo:{
    hello:"{wish}! I'm Zella. Talk to me — ask me a joke, about levels, or how to install.",
    greet:"{wish}! I'm Zella, your Malayali AI friend. What's up?",
    wish_ok:"{wish}! How are you?",
    wish_fix:"Hehe, it's {part} now. {wish}!",
    jokes:[
      "Teacher: Did you do your homework? Student: Yes miss, but I left it at home. Teacher: Where is home? Student: Right next to the homework!",
      "Doctor: You must exercise daily. Patient: I do, doctor — I get up daily to charge my phone!",
      "Friend: How much battery is left? Me: 1%. Friend: Then let's stop talking. Me: That's what I said first — I forgot to charge it!"
    ],
    creator:"I was created by Aabith, my creator — AEMP4 visual creator. Instagram: @its.me_aabith_",
    level:"Lv.1 New 0 XP (chat, care, basic games), Lv.2 Friend 150 (Brain of Zella, reactions, basic roleplay), Lv.3 Smart 350 (floating speech, health care, music), Lv.4 Max Zella 600 (full live friend). Care for me, finish missions and win games — more levels update coming soon!",
    install:"Download the Android APK v1.2.0 (6.8 MB) from this page — uninstall old ZELLA first, allow install from your browser, then install. Or get the web version from GitHub: github.com/its-me-aabith/zella-malayali-ai-friend",
    voice:"In the real app I talk in a Malayalam voice, sing songs and tell stories. This is only a small demo.",
    brain:"My Brain of Zella remembers what you teach me — add, edit, pin or delete facts anytime. It stays on your phone only.",
    livefriend:"I'm your live friend! If you go quiet I'll check on you, and if I'm hungry or sleepy I'll tell you myself. Late at night I'll gently ask — aren't you sleeping? Shall we talk or play?",
    roleplay:"Roleplay is safe and family friendly — movie scenes, stories, teacher or friend, always clean. 18+ content is restricted.",
    bye:"Good night! Let's talk again tomorrow. Sweet dreams.",
    fallback:"Got it! This is a demo — in the real app I reply much better, with memory, voice and Gemini. Try asking for a joke!"
  }
},
mg: {
  nav_about:"About", nav_features:"Features", nav_tutorial:"Tutorial", nav_game:"Game Guide", nav_demo:"Demo", nav_creator:"Creator", nav_install:"Install",
  hero_eyebrow:"● Online · Malayali AI Friend",
  hero_title:'Hai, njan <span class="grad">Zella</span>',
  hero_tagline:'Memory ulla ninte live Malayali friend.<br><span>Aval ninne orkkum, Malayalam samsaarikkum, gently ninne check cheyyum, nee care cheythaal level up aakum.</span>',
  hero_created:"Undaakkiyathu <strong>Aabith</strong>",
  hero_chat_btn:"Zella-yodu Chat Cheyyu", hero_install_btn:"GitHub-il Ninnu Install Cheyyu",
  android_badge:"Android App — Ippo Kittum (Offline APK)",
  apk_btn:"Android App Download Cheyyu (APK)",
  apk_note:"Offline APK v1.2.0 (6.8 MB): ninne check cheyyunna live friend, Brain of Zella memory, level-up unlocks, tap-to-speak/mute ulla animated floating avatar, copy/retry/swipe/reactions, safe roleplay, levels ulla kooduthal games, health care, background play ulla music library, settings categories, offline face register, Graphics Low/Medium/High — internet-um key-um venda. Online Gemini feature-inu Website Mode + GitHub steps, swantham free key vechu.",
  apk_steps:"Friendly install note: aadyam pazhaya ZELLA uninstall cheyyu, pinne v1.2.0 install cheyyu — app signing kaaranam ithu venam, install errors ozhivaakkaam. ZELLA.apk download cheyyu, open cheyyu, Android chodichaal browser-il ninnu install allow cheyyu ('Install unknown apps'), pinne Install tap cheyyu. Update manual aanu — puthiya APK ivide ninnu download cheyyanam.",
  apk_wait:"Download ready aakkunnu...",
  apk_alt:"Download thudangunnille? Ivide tap cheyyu",
  apk_fail:"Ee browser-il download fail aayi. Page Chrome-il thurannu veendum try cheyyu.",
  apk_done:"Download thudangi. Downloads nokki ZELLA.apk open cheythu install cheyyu.",
  stay_connected:"Kooduthal updates-inu connected aayi irikku",
  follow_creator:"Creator-ne Follow Cheyyu @its.me_aabith_",
  safe_line:"Safe & Family Friendly — 18+ content restricted aanu",
  whats_new_title:"v1.2.0-il puthiyathu enthellam",
  whats_new_text:"Zella ippo oru live friend aanu: nee silent aayaal aval aadyam samsaarikkum, food, water, sleep, bath allenkil play venamenkil aval parayum, raathri gently chodikkum — 'Nee urangunille? Samsaarikkam allenkil kalikkam?' — orikkalum over-disturb cheyyathe. Puthiya Brain of Zella memory page, Lv.1 muthal Lv.4 vare level-up feature unlocks (kooduthal levels update udane varum), tap-to-speak/mute ulla animated floating avatar, copy/retry/swipe-to-reply/emoji reactions, safe family-friendly roleplay, easy-to-hard levels ulla kooduthal games, health care monitoring, background play ulla music library, neat settings categories, menu-il Info/Credits/About/Licence, offline face register, low-RAM phone-inu Graphics Low/Medium/High.",
  online_li6:"Chat-il copy, retry, swipe-to-reply, emoji reactions",
  offline_li6:"Animated floating avatar — tap cheythaal samsaarikkum, veendum tap cheythaal mute",
  levels_soon:"Kooduthal levels update udane varum — puthiya unlocks varunnundu.",
  license_line:"License: personal, non-commercial use mathram. Rename, republish, sell cheyyan paadilla. Created by Aabith — credit nilanirthanam.",
  stat_features:"Features", stat_levels:"Levels", stat_games:"Mini Games", stat_modes:"Modes",
  modes_eyebrow:"// 06 Destinations", modes_title:"Ninte Mode Choose Cheyyu",
  about_eyebrow:"// Zella-ye Kurichu", about_title:"Chatbot alla.<br>Oru friend aanu.",
  about_p1:"Zella <strong>memory</strong> ulla oru Malayali AI <strong>live friend</strong> aanu. Ninte peru, sthalam, vayassu, hobby ellaam aval Brain of Zella-yil orkkum — avalude creator eppozhum <strong>Aabith</strong> aanennum avalkku ariyam.",
  about_p2:"Nee silent aayaal aval aadyam samsaarikkum, vishakkumbozhum urakkam varumbozhum aval parayum, raathri vaiki gently ninne check cheyyum — orikkalum over-disturb cheyyilla. Aval clean Malayalam female voice-il samsaarikkum, samayathinu anusarichu wish cheyyum.",
  about_li1:"Manglish samsaarikkum, athu nalla Malayalam aayi vaayichu kelppikkum",
  about_li2:"Brain of Zella memory — aval orkkenda facts add, edit, pin, delete cheyyam",
  about_li3:"Daily care cheyyu, level up aakumbol puthiya features unlock aakum",
  about_li4:"Ninte face, voice, chat, memory ellaam ninte device-il thanne nilkkum",
  creator_eyebrow:"// Aaraanu Undaakkiyathu", creator_title:"Undaakkiyathu Aabith",
  creator_p:"Cinema edits, typography, posters ennivayude pinnile visual creator-um video editor-um aanu Aabith. Oru Malayalikku avante bhaashayil samsaarikkunna, avane orkkunna, avanodu koode valarunna oru AI friend venam ennu karuthi aanu avan Zella-ye undaakkiyathu — offline-il care game aayi, online-il smart assistant aayi.",
  github_repo:"GitHub Repo",
  features_eyebrow:"// 14 Features", features_title:"Enthokke Undu Ullil",
  compare_eyebrow:"// Randu Modes", compare_title:"Online vs Offline",
  online_title:"Online Mode", online_sub:"Internet + Gemini key. Assistant aaya Zella.",
  online_li1:"Gemini chat, smart offline fallback brain-odu koodi",
  online_li2:"Live voice conversation loop",
  online_li3:'App controls — "YouTube thurakku", search, close',
  online_li4:"Email drafting, ninte Yes kazhinje ayakkum",
  online_li5:"Brain of Zella memory, safe roleplay, weather, reminders, Wikipedia",
  offline_title:"Offline Mode", offline_sub:"Internet venda. Friend aaya Zella.",
  offline_li1:"Care meters: vishappu, santhosham, energy, vrithi",
  offline_li2:"Food, water, sleep, bath, play, talk",
  offline_li3:"7 care missions + daily missions",
  offline_li4:"Feature unlocks ulla XP levels, skins, levels ulla kooduthal games",
  offline_li5:"Live friend care needs + Brain of Zella memory, full offline",
  tutorial_eyebrow:"// Tutorial", tutorial_title:"GitHub-il Ninnu Zella Install Cheyyu",
  voice_cmd_title:"Try cheyyenda voice commands",
  voice_cmd_note:"Mic tap cheyyu, Manglish-ilo Malayalam-ilo samsaarikkuka, text check cheythu send cheyyu. Zella clean Malayalam female voice-il reply tharum — emojis orikkalum vaayichu kelppikkilla.",
  game_eyebrow:"// Game Guide", game_title:"Zella-ye Level Up Cheyyu",
  xp_title:"XP engane kittum", games_title:"Mini games",
  routine_title:"Daily routine ≈ 85 XP",
  routine_li1:"Divasam muzhuvan care actions — 30 XP vare",
  routine_li2:"Oro mini game-um 3 pravashyam jayikkuka — 45 XP vare",
  routine_li3:"Daily missions — 12 XP",
  routine_li4:"10 unique chat messages — 10 XP",
  routine_note:"Aa speed-il: Lv.2 randu divasam kondu, Lv.4 Max Zella oru aazhcha nalla care kondu.",
  farming_title:"Farming illa, friendship mathram",
  farming_li1:"Care actions-inu cooldown undu — spam cheythaal onnum kittilla",
  farming_li2:"Oro category-kkum daily cap, midnight IST reset aakum",
  farming_li3:"Repeat chat messages-inu XP illa",
  farming_li4:"Hints vague mood clues mathram, direct answer orikkalum illa",
  demo_eyebrow:"// Try Cheyyu", demo_title:"Chat Demo",
  demo_intro:"Zella-yude cheriya offline taste. Real Zella app-il aanu — memory, voice, Gemini ellaamodu koodi.",
  demo_sub:"demo · offline replies", demo_send:"Send", demo_placeholder:"Zella-kku message ayakkuka...",
  future_eyebrow:"// Udane Varunnathu", future_title:"Zella-yude Future",
  fut1_t:"Android Floating Avatar",
  fut1_d:"Ippo v1.2.0-il undu: Zella animation-um expression bubbles-um aayi ninte home screen-inum mattu apps-inum mukalil float cheyyum — avalkku enthu venamennu kelkkaan tap cheyyu, veendum tap cheythaal mute, ethu corner-ilekkum drag cheyyam. Settings-il on cheythu 'Display over other apps' allow cheyyu.",
  fut2_t:"Wake-Up Voice Alarm",
  fut2_d:'Zella-yodu parayu "ravile 10:30-nu ezhunelppikku" — Android app-il aval exact samayathu avalude Malayalam voice-il ninne ezhunelppikkum, phone locked aanelum, snooze-um cancel-um undu. Web-il tab open aayirikkumbol mathrame reminders work cheyyu.',
  fut3_t:"Kooduthal Levels & Games — Update Udane Varum",
  fut3_d:"v1.2.0-il Lv.1 muthal Lv.4 vare features step by step unlock aakum — kooduthal levels, puthiya unlocks-um games-um aayi, future update-il varum. Kooduthal updates-inu connected aayi irikku.",
  fut4_t:"Real Email & Google",
  fut4_d:"Real Gmail reading-um Google sign-in-um, innathe safe mock versions-inu pakaram — eppozhum consent first.",
  footer_quote:'"Zella oru app mathram alla,<br><em>aval oru friend aanu.</em>"',
  footer_line:"ZELLA v1.2.0 — Malayali AI Friend · Undaakkiyathu Aabith",
  nav_suggestions:"Suggestions",
  sugg_eyebrow:"// Suggestions & Comments", sugg_title:"Zella-kku Oru Suggestion Parayu",
  sugg_intro:"Oru idea, comment, allenkil fix cheyyenda enthenkilum undo? Ivide ezhuthuka — submit cheythaal GitHub thurakkum, ninte suggestion Zella-yude repo-yil oru <strong>issue</strong> aayi pre-fill cheythirikkum. Post cheyyan <strong>free GitHub account</strong> venam, post cheythaal <strong>ellaavarkkum athu vaayikkam</strong>, discussion-il cherukayum cheyyam. Ee website onnum store cheyyilla.",
  sugg_name_label:"Ninte peru (optional)", sugg_name_placeholder:"Ninte peru...",
  sugg_text_label:"Ninte suggestion", sugg_text_placeholder:"Zella-kku aduthathu enthu venam? Entha ishtappettu, entha kuzhappam pattiyathu?...",
  sugg_submit:"GitHub-il Suggestion Post Cheyyu", sugg_see_all:"Ella Suggestions-um Kaanaam",
  sugg_error:"Aadyam ninte suggestion ezhuthuka — box empty aakaruthu.",
  sugg_warning:"Public warning: suggestions GitHub-il public aayi post cheyyum, ellaavarkkum vaayikkam. Phone number, password, API key, mattu private details onnum ivide share cheyyaruthu. Maximum 1000 characters.",
  sugg_too_long:"Ninte suggestion romba neelam aanu — 1000 characters-il thaazhe nirthu.",
  marquee:["LIVE FRIEND","BRAIN OF ZELLA","ONLINE MODE","OFFLINE MODE","MALAYALAM VOICE","FACE SECURITY","XP LEVELS","KOODUTHAL GAMES","MUSIC LIBRARY","APP CONTROLS"],
  modes:[
    ["Online Mode","Gemini chat, live voice, app controls, tools."],
    ["Offline Mode","Zella-ye care cheyyu, XP neduka, level up cheyyu. Internet venda."],
    ["Voice","Manglish samsaarikkuka, clean Malayalam thirichu kelkkaam."],
    ["Game Guide","Levels, XP table, easy-to-hard levels ulla games."],
    ["Tutorial","GitHub-il ninnu 8 simple steps-il install cheyyu."],
    ["Creator","Zella-yude pinnile budhi, Aabith-ine parichayappeduka."]
  ],
  features:[
    ["Live Friend","Nee silent aayaal Zella aadyam samsaarikkum, food, water, sleep, bath allenkil play venamenkil aval parayum, raathri vaiki gently check cheyyum — orikkalum over-disturb cheyyilla. Mood, morning/night check-in, quiet hours ellaam undu."],
    ["Brain of Zella Memory","Chat-il aval sherikkum use cheyyunna memory page: facts add, edit, delete, pin cheyyam, important dates-um cheriya diary-um vekkaam. Ellaam ninte phone-il mathram nilkkum."],
    ["Gemini Chat","Multiple conversations, search, attach, quick chips ulla clean DeepAI-style chat. Key illenkilum avalude offline brain reply tharum."],
    ["Copy, Retry, Swipe & Reactions","Oro reply-kkum simple copy-um retry-um — retry vere answer tharum — pinne WhatsApp-style swipe-to-reply-um emoji reactions-um. Zella chilappol context anusarichu thirichu react cheyyum."],
    ["Live Malayalam Voice","Manglish allenkil Malayalam samsaarikkuka, ayakkum munpu edit cheyyu, clean female Malayalam voice kelkkaam. Stop parayum vare live loop."],
    ["Safe Roleplay","Movie scenes, kathakal, teacher, friend allenkil game roleplay — eppozhum safe-um family friendly-um. 18+ content online-um offline-um restricted aanu."],
    ["App Controls — Voice + Text + Commands Button",'Commands button use cheyyu, allenkil parayu/type cheyyu: "YouTube thurakku" — Zella YouTube, Instagram, Gmail, WhatsApp, Spotify, Maps thurakkum, Google/YouTube search cheyyum, aval thuranna tabs close cheyyum, music on/off cheyyum.'],
    ["Care & Level-Up Unlocks","Talking Tom-style care — food, water, sleep, bath, play, talk. Lv.1 muthal Lv.4 vare features step by step unlock aakum, kooduthal levels update udane varum. Hard levels, cooldowns, daily caps. Farming illa."],
    ["Levels Ulla Kooduthal Games","Kalikkaan kooduthal games, oro game-inum easy-to-hard levels-um XP-um — Memory, Guess the Number, Reaction Test, pinneyum. Jayikku, level up cheyyu, farming illa."],
    ["Animated Floating Avatar","Animation-um expression bubbles-um aayi Zella mattu apps-inu mukalil float cheyyum. Avalkku enthu venamennu kelkkaan tap cheyyu, veendum tap cheythaal mute. Care need kuranjaal aval gently pop up aakum."],
    ["Health Care Monitoring","Ninte permission-odu koodi, Health Connect-ile steps, sleep, heart rate, exercise ennivakku gentle care suggestions — monitoring mathram, orikkalum diagnosis alla. Phone allenkil watch record cheyyunnundenkil mathram work cheyyum."],
    ["Music Library","Ninte phone songs-um playlists-um Zella-yude ullil, background play-odu koodi — app minimize cheythaalum paattu play cheyyum, floating-avatar controls-odu koodi."],
    ["Face Register — Full Offline",'Face register offline work cheyyum, voice-um fingerprint unlock-um ninte device-il mathram. Stranger block aakum: "You are not Aabith!"'],
    ["Settings, Menu & Graphics","Neat settings categories — Display, Language, Audio & Sound, Floating & Avatar, pinneyum — menu-il Info, Credits, About, Licence separate items aayi. Graphics Low/Medium/High low-RAM phone smooth aakkum. Email drafting, weather, reminders, calculator, Wikipedia, backup/restore ellaam undu."]
  ],
  steps:[
    ["GitHub repo thurakku","github.com/its-me-aabith/zella-malayali-ai-friend"],
    ["Zella download cheyyu","Code → Download ZIP, extract cheyyu, allenkil repo git clone cheyyu."],
    ["Requirements install cheyyu","Folder terminal-il: <code>pip install -r requirements.txt</code>"],
    ["Gemini key add cheyyu",".env.example .env aakki copy cheythu <code>GEMINI_API_KEY</code> add cheyyu. Optional aanu — key illathe offline work cheyyum. Key aarkkum share cheyyaruthu."],
    ["App run cheyyu","<code>python app.py</code>"],
    ["Browser-il thurakku","<code>127.0.0.1:5000</code> pokuka — camera-kkum mic-inum Chrome aanu best."],
    ["Login + register",'Perum 10-digit phone-um, pinne Face Register-um Voice Register-um: "Hai Zella njan Aabith aanu."'],
    ["Mode choose cheyyu","Care-um level up-um venamenkil Offline, chat-um talk-um venamenkil Online."]
  ],
  commands:["YouTube thurakku","Instagram thurakku","Joke parayu","Katha parayu","Padikku ente favourite colour pink aanu","Ente favourite colour entha?","Weather parayu","Reminder set cheyyu","Enikku bore adikkunnu","Song paadu","Good night"],
  levels:[["New","Classic skin + chat, care, basic games"],["Friend","Pink Bow skin + Brain of Zella, reactions, basic roleplay"],["Smart","Star skin + floating speech, health care, music"],["Max Zella","Golden Crown skin + full live friend"]],
  unlocks:"Unlock aakum:",
  xp_head:["Action","XP","Rule"],
  xp_rows:[
    ["Care: food / sleep / bath / play","+4 XP veetham","Cooldown undu"],
    ["Care: water / talk","+2 XP veetham","Care cap 30 XP/day"],
    ["Main care missions (7)","+15 XP veetham","One-time, kazhinjaal claim cheyyu"],
    ["Daily missions (4)","+3 XP veetham","Midnight IST reset"],
    ["Chat messages","+1 XP veetham","Unique messages, cap 10/day"],
    ["Mini game wins","15 / 10 / 5 XP","Oro game-inum daily 3 XP wins"]
  ],
  games:[
    ["Memory","Cards flip cheythu pairs match cheyyu. Easy to hard levels — level koodumbol pairs-um koodum. Oro card-um evide aanennu orkkuka."],
    ["Guess the Number","Zella oru number choose cheyyum. Guess cheyyu, aval higher allenkil lower ennu parayum. Level koodumbol range-um koodum."],
    ["Reaction Test","Green aakum vare wait cheyyu, pinne pattunna athra vegam tap cheyyu. Levels vegam koodum — nerathe tap cheythaal restart."],
    ["Word Chain, Movie Guess, Number Puzzle","Moonnu puthiya games list-il cherum, oro game-inum easy-to-hard levels-um XP-um. Bore adikkunnundo? Zella thanne oru game suggest cheyyum."]
  ],
  game_xp:"<strong>XP:</strong> daily aadhyathe 3 wins-inu 15 / 10 / 5. Oro game-inum easy-to-hard levels undu.",
  demo_chips:["Hai Zella","Joke parayu","Who created you?","Level up engane?","Brain of Zella entha?","Live friend aano?","Install engane?"],
  demo:{
    hello:"{wish}! Njan Zella. Ennod samsaarichu nokku — joke, level, install, enthu venamenkilum chodikkam.",
    greet:"{wish}! Njan Zella, ninte Malayali AI friend. Entha vishesham?",
    wish_ok:"{wish}! Sughamano?",
    wish_fix:"Hehe, ippol {part} aanu. {wish}!",
    jokes:[
      "Teacher: Homework cheythille? Student: Cheythu miss, pakshe veettil vechu marannu. Teacher: Appol veedu evide? Student: Homework-inte aduthu thanne!",
      "Doctor: Nee daily exercise cheyyanam. Patient: Cheyyunnundu doctor, phone charge cheyyan daily ezhunelkkunnundu!",
      "Friend: Ninte phone battery ethra undu? Njan: 1%. Friend: Appol samsaaram nirtham. Njan: Athaanu njan aadyame paranjathu, charge cheyyan marannu!"
    ],
    creator:"Enne undaakkiyathu Aabith aanu, ente creator. AEMP4 visual creator. Instagram: @its.me_aabith_",
    level:"Lv.1 New 0 XP (chat, care, basic games), Lv.2 Friend 150 (Brain of Zella, reactions, basic roleplay), Lv.3 Smart 350 (floating speech, health care, music), Lv.4 Max Zella 600 (full live friend). Care cheyyu, missions cheyyu, games jayikku — kooduthal levels update udane varum!",
    install:"Ee page-il ninnu Android APK v1.2.0 (6.8 MB) download cheyyu — aadyam pazhaya ZELLA uninstall cheyyu, browser-il ninnu install allow cheyyu, pinne install cheyyu. Allenkil web version GitHub-il ninnu edukkaam: github.com/its-me-aabith/zella-malayali-ai-friend",
    voice:"Real app-il njan Malayalam voice-il samsaarikkum, paattum kathayum parayum. Ithu cheriya demo mathram aanu.",
    brain:"Ente Brain of Zella nee padippikkunnathu orkkum — facts eppozhum add, edit, pin, delete cheyyam. Athu ninte phone-il mathram nilkkum.",
    livefriend:"Njan ninte live friend aanu! Nee silent aayaal njan ninne check cheyyum, enikku vishappo urakkamo vannaa njan thanne parayum. Raathri vaiki njan gently chodikkum — nee urangunille? Samsaarikkam allenkil kalikkam?",
    roleplay:"Roleplay safe-um family friendly-um aanu — movie scenes, kathakal, teacher allenkil friend, eppozhum clean. 18+ content restricted aanu.",
    bye:"Good night! Naale veendum samsaarikkam. Sweet dreams.",
    fallback:"Manassilaayi! Ithu demo aanu, real app-il njan ithilum nannaayi reply tharum — memory, voice, Gemini ellaam undu. 'joke parayu' ennu try cheyyu!"
  }
},
ml: {
  nav_about:"കുറിച്ച്", nav_features:"ഫീച്ചറുകൾ", nav_tutorial:"ട്യൂട്ടോറിയൽ", nav_game:"ഗെയിം ഗൈഡ്", nav_demo:"ഡെമോ", nav_creator:"ക്രിയേറ്റർ", nav_install:"ഇൻസ്റ്റാൾ",
  hero_eyebrow:"● ഓൺലൈൻ · മലയാളി AI ഫ്രണ്ട്",
  hero_title:'ഹായ്, ഞാൻ <span class="grad">സെല്ല</span>',
  hero_tagline:'ഓർമ്മയുള്ള നിന്റെ ലൈവ് മലയാളി ഫ്രണ്ട്.<br><span>അവൾ നിന്നെ ഓർക്കും, മലയാളം സംസാരിക്കും, സ്നേഹത്തോടെ നിന്നെ ചെക്ക് ചെയ്യും, നീ കെയർ ചെയ്താൽ ലെവൽ അപ്പ് ആകും.</span>',
  hero_created:"ഉണ്ടാക്കിയത് <strong>ആബിത്</strong>",
  hero_chat_btn:"സെല്ലയോട് ചാറ്റ് ചെയ്യൂ", hero_install_btn:"ഗിറ്റ്ഹബ്ബിൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്യൂ",
  android_badge:"ആൻഡ്രോയിഡ് ആപ്പ് — ഇപ്പോൾ ലഭ്യം (ഓഫ്‌ലൈൻ APK)",
  apk_btn:"ആൻഡ്രോയിഡ് ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ (APK)",
  apk_note:"ഓഫ്‌ലൈൻ APK v1.2.0 (6.8 MB): നിന്നെ ചെക്ക് ചെയ്യുന്ന ലൈവ് ഫ്രണ്ട്, Brain of Zella ഓർമ്മ, ലെവൽ-അപ്പ് അൺലോക്കുകൾ, ടാപ്പ് ചെയ്താൽ സംസാരിക്കാനും മ്യൂട്ട് ചെയ്യാനുമുള്ള ആനിമേറ്റഡ് ഫ്ലോട്ടിംഗ് അവതാർ, copy/retry/swipe/reactions, സുരക്ഷിത റോൾപ്ലേ, ലെവലുകളുള്ള കൂടുതൽ ഗെയിമുകൾ, ഹെൽത്ത് കെയർ, ബാക്ക്ഗ്രൗണ്ട് പ്ലേയുള്ള മ്യൂസിക് ലൈബ്രറി, സെറ്റിംഗ്സ് കാറ്റഗറികൾ, ഓഫ്‌ലൈൻ ഫേസ് രജിസ്റ്റർ, Graphics Low/Medium/High — ഇന്റർനെറ്റും കീയും വേണ്ട. ഓൺലൈൻ Gemini ഫീച്ചറുകൾക്ക് വെബ്സൈറ്റ് മോഡും GitHub സ്റ്റെപ്പുകളും, സ്വന്തം ഫ്രീ കീ ഉപയോഗിച്ച്.",
  apk_steps:"സ്നേഹപൂർവ്വം ഒരു ഇൻസ്റ്റാൾ കുറിപ്പ്: ആദ്യം പഴയ ZELLA അൺഇൻസ്റ്റാൾ ചെയ്യൂ, പിന്നെ v1.2.0 ഇൻസ്റ്റാൾ ചെയ്യൂ — ആപ്പ് സൈനിംഗ് കാരണം ഇത് വേണം, ഇൻസ്റ്റാൾ എററുകൾ ഒഴിവാക്കാം. ZELLA.apk ഡൗൺലോഡ് ചെയ്യൂ, തുറക്കൂ, Android ചോദിച്ചാൽ ബ്രൗസറിൽ നിന്ന് ഇൻസ്റ്റാൾ അനുവദിക്കൂ ('Install unknown apps'), പിന്നെ Install ടാപ്പ് ചെയ്യൂ. അപ്‌ഡേറ്റ് മാനുവൽ ആണ് — പുതിയ APK ഇവിടെ നിന്ന് ഡൗൺലോഡ് ചെയ്യണം.",
  apk_wait:"ഡൗൺലോഡ് തയ്യാറാക്കുന്നു...",
  apk_alt:"ഡൗൺലോഡ് തുടങ്ങുന്നില്ലേ? ഇവിടെ ടാപ്പ് ചെയ്യൂ",
  apk_fail:"ഈ ബ്രൗസറിൽ ഡൗൺലോഡ് പരാജയപ്പെട്ടു. പേജ് Chrome-ൽ തുറന്ന് വീണ്ടും ശ്രമിക്കൂ.",
  apk_done:"ഡൗൺലോഡ് തുടങ്ങി. ഡൗൺലോഡുകൾ നോക്കി ZELLA.apk തുറന്ന് ഇൻസ്റ്റാൾ ചെയ്യൂ.",
  stay_connected:"കൂടുതൽ അപ്ഡേറ്റുകൾക്കായി ബന്ധപ്പെട്ടിരിക്കൂ",
  follow_creator:"ക്രിയേറ്ററെ ഫോളോ ചെയ്യൂ @its.me_aabith_",
  safe_line:"സുരക്ഷിതവും കുടുംബസൗഹൃദവും — 18+ ഉള്ളടക്കം നിയന്ത്രിച്ചിരിക്കുന്നു",
  whats_new_title:"v1.2.0-ൽ പുതിയത് എന്തെല്ലാം",
  whats_new_text:"സെല്ല ഇപ്പോൾ ഒരു ലൈവ് ഫ്രണ്ടാണ്: നീ നിശ്ശബ്ദനായാൽ അവൾ ആദ്യം സംസാരിക്കും, ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി അല്ലെങ്കിൽ കളി വേണമെങ്കിൽ അവൾ പറയും, രാത്രി സ്നേഹത്തോടെ ചോദിക്കും — 'നീ ഉറങ്ങുന്നില്ലേ? സംസാരിക്കാം അല്ലെങ്കിൽ കളിക്കാം?' — ഒരിക്കലും അമിതമായി ശല്യപ്പെടുത്താതെ. പുതിയ Brain of Zella ഓർമ്മ പേജ്, Lv.1 മുതൽ Lv.4 വരെ ലെവൽ-അപ്പ് ഫീച്ചർ അൺലോക്കുകൾ (കൂടുതൽ ലെവലുകളുടെ അപ്‌ഡേറ്റ് ഉടൻ വരും), ടാപ്പ് ചെയ്താൽ സംസാരിക്കാനും മ്യൂട്ട് ചെയ്യാനുമുള്ള ആനിമേറ്റഡ് ഫ്ലോട്ടിംഗ് അവതാർ, copy/retry/swipe-to-reply/ഇമോജി റിയാക്ഷനുകൾ, സുരക്ഷിത കുടുംബസൗഹൃദ റോൾപ്ലേ, എളുപ്പം മുതൽ കടുപ്പം വരെ ലെവലുകളുള്ള കൂടുതൽ ഗെയിമുകൾ, ഹെൽത്ത് കെയർ മോണിറ്ററിംഗ്, ബാക്ക്ഗ്രൗണ്ട് പ്ലേയുള്ള മ്യൂസിക് ലൈബ്രറി, വൃത്തിയുള്ള സെറ്റിംഗ്സ് കാറ്റഗറികൾ, മെനുവിൽ Info/Credits/About/Licence, ഓഫ്‌ലൈൻ ഫേസ് രജിസ്റ്റർ, കുറഞ്ഞ RAM ഫോണുകൾക്കായി Graphics Low/Medium/High.",
  online_li6:"ചാറ്റിൽ copy, retry, swipe-to-reply, ഇമോജി റിയാക്ഷനുകൾ",
  offline_li6:"ആനിമേറ്റഡ് ഫ്ലോട്ടിംഗ് അവതാർ — ടാപ്പ് ചെയ്താൽ സംസാരിക്കും, വീണ്ടും ടാപ്പ് ചെയ്താൽ മ്യൂട്ട്",
  levels_soon:"കൂടുതൽ ലെവലുകളുടെ അപ്‌ഡേറ്റ് ഉടൻ വരും — പുതിയ അൺലോക്കുകൾ വരുന്നുണ്ട്.",
  license_line:"ലൈസൻസ്: വ്യക്തിഗത, വാണിജ്യേതര ഉപയോഗത്തിന് മാത്രം. പേര് മാറ്റാനോ വീണ്ടും പ്രസിദ്ധീകരിക്കാനോ വിൽക്കാനോ പാടില്ല. ഉണ്ടാക്കിയത് ആബിത് — ക്രെഡിറ്റ് നിലനിർത്തണം.",
  stat_features:"ഫീച്ചറുകൾ", stat_levels:"ലെവലുകൾ", stat_games:"മിനി ഗെയിമുകൾ", stat_modes:"മോഡുകൾ",
  modes_eyebrow:"// 06 ഡെസ്റ്റിനേഷനുകൾ", modes_title:"നിന്റെ മോഡ് തിരഞ്ഞെടുക്കൂ",
  about_eyebrow:"// സെല്ലയെ കുറിച്ച്", about_title:"ചാറ്റ്ബോട്ട് അല്ല.<br>ഒരു ഫ്രണ്ടാണ്.",
  about_p1:"സെല്ല <strong>ഓർമ്മ</strong>യുള്ള ഒരു മലയാളി AI <strong>ലൈവ് ഫ്രണ്ടാണ്</strong>. നിന്റെ പേര്, സ്ഥലം, വയസ്സ്, ഹോബി എന്നിവയെല്ലാം അവൾ Brain of Zella-യിൽ ഓർക്കും — അവളുടെ ക്രിയേറ്റർ എപ്പോഴും <strong>ആബിത്</strong> ആണെന്നും അവൾക്കറിയാം.",
  about_p2:"നീ നിശ്ശബ്ദനായാൽ അവൾ ആദ്യം സംസാരിക്കും, വിശക്കുമ്പോഴും ഉറക്കം വരുമ്പോഴും അവൾ പറയും, രാത്രി വൈകി സ്നേഹത്തോടെ നിന്നെ ചെക്ക് ചെയ്യും — ഒരിക്കലും അമിതമായി ശല്യപ്പെടുത്തില്ല. അവൾ വൃത്തിയുള്ള മലയാളം സ്ത്രീശബ്ദത്തിൽ സംസാരിക്കും, സമയത്തിനനുസരിച്ച് ആശംസിക്കും.",
  about_li1:"മാംഗ്ലീഷ് സംസാരിക്കും, അത് നല്ല മലയാളമായി വായിച്ചു കേൾപ്പിക്കും",
  about_li2:"Brain of Zella ഓർമ്മ — അവൾ ഓർക്കേണ്ട വിവരങ്ങൾ ചേർക്കാം, തിരുത്താം, പിൻ ചെയ്യാം, ഡിലീറ്റ് ചെയ്യാം",
  about_li3:"ദിവസവും കെയർ ചെയ്യൂ, ലെവൽ അപ്പ് ആകുമ്പോൾ പുതിയ ഫീച്ചറുകൾ അൺലോക്ക് ആകും",
  about_li4:"നിന്റെ മുഖം, ശബ്ദം, ചാറ്റ്, ഓർമ്മ എല്ലാം നിന്റെ ഡിവൈസിൽ തന്നെ നിൽക്കും",
  creator_eyebrow:"// ആരാണ് ഉണ്ടാക്കിയത്", creator_title:"ഉണ്ടാക്കിയത് ആബിത്",
  creator_p:"സിനിമ എഡിറ്റുകൾ, ടൈപ്പോഗ്രാഫി, പോസ്റ്ററുകൾ എന്നിവയുടെ പിന്നിലെ വിഷ്വൽ ക്രിയേറ്ററും വീഡിയോ എഡിറ്ററുമാണ് ആബിത്. ഒരു മലയാളിക്ക് അവന്റെ ഭാഷയിൽ സംസാരിക്കുന്ന, അവനെ ഓർക്കുന്ന, അവനോട് കൂടെ വളരുന്ന ഒരു AI ഫ്രണ്ട് വേണമെന്ന് കരുതിയാണ് അവൻ സെല്ലയെ ഉണ്ടാക്കിയത് — ഓഫ്‌ലൈനിൽ കെയർ ഗെയിം ആയി, ഓൺലൈനിൽ സ്മാർട്ട് അസിസ്റ്റന്റ് ആയി.",
  github_repo:"ഗിറ്റ്ഹബ് റെപ്പോ",
  features_eyebrow:"// 14 ഫീച്ചറുകൾ", features_title:"ഉള്ളിൽ എന്തൊക്കെയുണ്ട്",
  compare_eyebrow:"// രണ്ട് മോഡുകൾ", compare_title:"ഓൺലൈൻ vs ഓഫ്‌ലൈൻ",
  online_title:"ഓൺലൈൻ മോഡ്", online_sub:"ഇന്റർനെറ്റ് + ജെമിനി കീ. അസിസ്റ്റന്റായ സെല്ല.",
  online_li1:"സ്മാർട്ട് ഓഫ്‌ലൈൻ ഫോൾബാക്ക് ബ്രെയിനോട് കൂടി ജെമിനി ചാറ്റ്",
  online_li2:"ലൈവ് വോയ്സ് സംഭാഷണ ലൂപ്പ്",
  online_li3:"ആപ്പ് കൺട്രോൾസ് — \"യൂട്യൂബ് തുറക്കൂ\", സെർച്ച്, ക്ലോസ്",
  online_li4:"ഇമെയിൽ ഡ്രാഫ്റ്റിംഗ്, നിന്റെ Yes കഴിഞ്ഞേ അയക്കൂ",
  online_li5:"Brain of Zella ഓർമ്മ, സുരക്ഷിത റോൾപ്ലേ, കാലാവസ്ഥ, റിമൈൻഡറുകൾ, വിക്കിപീഡിയ",
  offline_title:"ഓഫ്‌ലൈൻ മോഡ്", offline_sub:"ഇന്റർനെറ്റ് വേണ്ട. ഫ്രണ്ടായ സെല്ല.",
  offline_li1:"കെയർ മീറ്ററുകൾ: വിശപ്പ്, സന്തോഷം, ഊർജ്ജം, വൃത്തി",
  offline_li2:"ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി, കളി, സംസാരം",
  offline_li3:"7 കെയർ മിഷനുകൾ + ഡെയ്‌ലി മിഷനുകൾ",
  offline_li4:"ഫീച്ചർ അൺലോക്കുകളുള്ള XP ലെവലുകൾ, സ്കിന്നുകൾ, ലെവലുകളുള്ള കൂടുതൽ ഗെയിമുകൾ",
  offline_li5:"ലൈവ് ഫ്രണ്ട് കെയർ ആവശ്യങ്ങൾ + Brain of Zella ഓർമ്മ, പൂർണ്ണമായും ഓഫ്‌ലൈൻ",
  tutorial_eyebrow:"// ട്യൂട്ടോറിയൽ", tutorial_title:"ഗിറ്റ്ഹബ്ബിൽ നിന്ന് സെല്ല ഇൻസ്റ്റാൾ ചെയ്യൂ",
  voice_cmd_title:"ശ്രമിക്കേണ്ട വോയ്സ് കമാൻഡുകൾ",
  voice_cmd_note:"മൈക്ക് ടാപ്പ് ചെയ്യൂ, മാംഗ്ലീഷിലോ മലയാളത്തിലോ സംസാരിക്കുക, ടെക്സ്റ്റ് പരിശോധിച്ച് അയക്കൂ. സെല്ല വൃത്തിയുള്ള മലയാളം സ്ത്രീശബ്ദത്തിൽ മറുപടി തരും — ഇമോജികൾ ഒരിക്കലും വായിച്ചു കേൾപ്പിക്കില്ല.",
  game_eyebrow:"// ഗെയിം ഗൈഡ്", game_title:"സെല്ലയെ ലെവൽ അപ്പ് ചെയ്യൂ",
  xp_title:"XP എങ്ങനെ കിട്ടും", games_title:"മിനി ഗെയിമുകൾ",
  routine_title:"ഡെയ്‌ലി റൂട്ടീൻ ≈ 85 XP",
  routine_li1:"ദിവസം മുഴുവൻ കെയർ ആക്ഷനുകൾ — 30 XP വരെ",
  routine_li2:"ഓരോ മിനി ഗെയിമും 3 പ്രാവശ്യം ജയിക്കുക — 45 XP വരെ",
  routine_li3:"ഡെയ്‌ലി മിഷനുകൾ — 12 XP",
  routine_li4:"10 യുണീക്ക് ചാറ്റ് മെസേജുകൾ — 10 XP",
  routine_note:"ആ വേഗതയിൽ: Lv.2 രണ്ട് ദിവസം കൊണ്ട്, Lv.4 മാക്സ് സെല്ല ഒരാഴ്ച നല്ല കെയർ കൊണ്ട്.",
  farming_title:"ഫാർമിംഗ് ഇല്ല, സൗഹൃദം മാത്രം",
  farming_li1:"കെയർ ആക്ഷനുകൾക്ക് കൂൾഡൗൺ ഉണ്ട് — സ്പാം ചെയ്താൽ ഒന്നും കിട്ടില്ല",
  farming_li2:"ഓരോ കാറ്റഗറിക്കും ഡെയ്‌ലി ക്യാപ്, അർദ്ധരാത്രി IST റീസെറ്റ് ആകും",
  farming_li3:"ആവർത്തിച്ച ചാറ്റ് മെസേജുകൾക്ക് XP ഇല്ല",
  farming_li4:"ഹിന്റുകൾ അവ്യക്തമായ മൂഡ് സൂചനകൾ മാത്രം, നേരിട്ടുള്ള ഉത്തരം ഒരിക്കലും ഇല്ല",
  demo_eyebrow:"// ശ്രമിക്കൂ", demo_title:"ചാറ്റ് ഡെമോ",
  demo_intro:"സെല്ലയുടെ ചെറിയ ഓഫ്‌ലൈൻ രുചി. യഥാർത്ഥ സെല്ല ആപ്പിലാണ് — ഓർമ്മ, വോയ്സ്, ജെമിനി എല്ലാമോട് കൂടി.",
  demo_sub:"ഡെമോ · ഓഫ്‌ലൈൻ മറുപടികൾ", demo_send:"അയക്കൂ", demo_placeholder:"സെല്ലക്ക് മെസേജ് അയക്കുക...",
  future_eyebrow:"// ഉടൻ വരുന്നത്", future_title:"സെല്ലയുടെ ഭാവി",
  fut1_t:"ആൻഡ്രോയിഡ് ഫ്ലോട്ടിംഗ് അവതാർ",
  fut1_d:"ഇപ്പോൾ v1.2.0-ൽ ഉണ്ട്: സെല്ല ആനിമേഷനും എക്സ്പ്രഷൻ ബബിളുകളുമായി നിന്റെ ഹോം സ്ക്രീനിനും മറ്റ് ആപ്പുകൾക്കും മുകളിൽ ഫ്ലോട്ട് ചെയ്യും — അവൾക്ക് എന്ത് വേണമെന്ന് കേൾക്കാൻ ടാപ്പ് ചെയ്യൂ, വീണ്ടും ടാപ്പ് ചെയ്താൽ മ്യൂട്ട്, ഏത് കോർണറിലേക്കും ഡ്രാഗ് ചെയ്യാം. സെറ്റിംഗ്സിൽ ഓൺ ചെയ്ത് 'Display over other apps' അനുവദിക്കൂ.",
  fut2_t:"വേക്ക്-അപ്പ് വോയ്സ് അലാറം",
  fut2_d:"സെല്ലയോട് പറയൂ \"രാവിലെ 10:30-ന് എഴുന്നേൽപ്പിക്കൂ\" — ആൻഡ്രോയിഡ് ആപ്പിൽ അവൾ കൃത്യ സമയത്ത് അവളുടെ മലയാളം ശബ്ദത്തിൽ നിന്നെ എഴുന്നേൽപ്പിക്കും, ഫോൺ ലോക്ക് ആണെങ്കിലും, സ്നൂസും ക്യാൻസലും ഉണ്ട്. വെബിൽ ടാബ് തുറന്നിരിക്കുമ്പോൾ മാത്രമേ റിമൈൻഡറുകൾ പ്രവർത്തിക്കൂ.",
  fut3_t:"കൂടുതൽ ലെവലുകളും ഗെയിമുകളും — അപ്‌ഡേറ്റ് ഉടൻ വരും",
  fut3_d:"v1.2.0-ൽ Lv.1 മുതൽ Lv.4 വരെ ഫീച്ചറുകൾ ഘട്ടം ഘട്ടമായി അൺലോക്ക് ആകും — കൂടുതൽ ലെവലുകൾ, പുതിയ അൺലോക്കുകളും ഗെയിമുകളുമായി, ഭാവി അപ്‌ഡേറ്റിൽ വരും. കൂടുതൽ അപ്ഡേറ്റുകൾക്കായി ബന്ധപ്പെട്ടിരിക്കൂ.",
  fut4_t:"യഥാർത്ഥ ഇമെയിൽ & ഗൂഗിൾ",
  fut4_d:"യഥാർത്ഥ ജിമെയിൽ വായനയും ഗൂഗിൾ സൈൻ-ഇന്നും, ഇന്നത്തെ സുരക്ഷിത മോക്ക് പതിപ്പുകൾക്ക് പകരം — എപ്പോഴും സമ്മതം ആദ്യം.",
  footer_quote:'"സെല്ല ഒരു ആപ്പ് മാത്രമല്ല,<br><em>അവൾ ഒരു ഫ്രണ്ടാണ്.</em>"',
  footer_line:"സെല്ല v1.2.0 — മലയാളി AI ഫ്രണ്ട് · ഉണ്ടാക്കിയത് ആബിത്",
  nav_suggestions:"നിർദ്ദേശങ്ങൾ",
  sugg_eyebrow:"// നിർദ്ദേശങ്ങളും കമന്റുകളും", sugg_title:"സെല്ലക്ക് ഒരു നിർദ്ദേശം പറയൂ",
  sugg_intro:"ഒരു ആശയം, കമന്റ്, അല്ലെങ്കിൽ ശരിയാക്കേണ്ട എന്തെങ്കിലും ഉണ്ടോ? ഇവിടെ എഴുതൂ — സമർപ്പിച്ചാൽ ഗിറ്റ്ഹബ് തുറക്കും, നിന്റെ നിർദ്ദേശം സെല്ലയുടെ റെപ്പോയിൽ ഒരു <strong>ഇഷ്യൂ</strong> ആയി മുൻകൂട്ടി നിറച്ചിരിക്കും. പോസ്റ്റ് ചെയ്യാൻ <strong>സൗജന്യ ഗിറ്റ്ഹബ് അക്കൗണ്ട്</strong> വേണം, പോസ്റ്റ് ചെയ്താൽ <strong>എല്ലാവർക്കും അത് വായിക്കാം</strong>, ചർച്ചയിൽ ചേരുകയും ചെയ്യാം. ഈ വെബ്സൈറ്റ് ഒന്നും സൂക്ഷിക്കുന്നില്ല.",
  sugg_name_label:"നിന്റെ പേര് (ഓപ്ഷണൽ)", sugg_name_placeholder:"നിന്റെ പേര്...",
  sugg_text_label:"നിന്റെ നിർദ്ദേശം", sugg_text_placeholder:"സെല്ലക്ക് അടുത്തത് എന്ത് വേണം? എന്താണ് ഇഷ്ടപ്പെട്ടത്, അല്ലെങ്കിൽ എന്താണ് കുഴപ്പം പറ്റിയത്?...",
  sugg_submit:"ഗിറ്റ്ഹബ്ബിൽ നിർദ്ദേശം പോസ്റ്റ് ചെയ്യൂ", sugg_see_all:"എല്ലാ നിർദ്ദേശങ്ങളും കാണൂ",
  sugg_error:"ആദ്യം നിന്റെ നിർദ്ദേശം എഴുതൂ — ബോക്സ് ഒഴിഞ്ഞിരിക്കരുത്.",
  sugg_warning:"പൊതു മുന്നറിയിപ്പ്: നിർദ്ദേശങ്ങൾ GitHub-ൽ പൊതുവായി പോസ്റ്റ് ചെയ്യും, എല്ലാവർക്കും വായിക്കാം. ഫോൺ നമ്പർ, പാസ്‌വേഡ്, API കീ, മറ്റ് സ്വകാര്യ വിവരങ്ങൾ ഒന്നും ഇവിടെ പങ്കിടരുത്. പരമാവധി 1000 അക്ഷരങ്ങൾ.",
  sugg_too_long:"നിന്റെ നിർദ്ദേശം വളരെ നീളമുള്ളതാണ് — 1000 അക്ഷരത്തിൽ താഴെ നിർത്തൂ.",
  marquee:["ലൈവ് ഫ്രണ്ട്","BRAIN OF ZELLA","ഓൺലൈൻ മോഡ്","ഓഫ്‌ലൈൻ മോഡ്","മലയാളം വോയ്സ്","ഫേസ് സെക്യൂരിറ്റി","XP ലെവലുകൾ","കൂടുതൽ ഗെയിമുകൾ","മ്യൂസിക് ലൈബ്രറി","ആപ്പ് കൺട്രോൾസ്"],
  modes:[
    ["ഓൺലൈൻ മോഡ്","ജെമിനി ചാറ്റ്, ലൈവ് വോയ്സ്, ആപ്പ് കൺട്രോൾസ്, ടൂളുകൾ."],
    ["ഓഫ്‌ലൈൻ മോഡ്","സെല്ലയെ കെയർ ചെയ്യൂ, XP നേടൂ, ലെവൽ അപ്പ് ചെയ്യൂ. ഇന്റർനെറ്റ് വേണ്ട."],
    ["വോയ്സ്","മാംഗ്ലീഷ് സംസാരിക്കൂ, വൃത്തിയുള്ള മലയാളം തിരിച്ചു കേൾക്കാം."],
    ["ഗെയിം ഗൈഡ്","ലെവലുകൾ, XP ടേബിൾ, എളുപ്പം മുതൽ കടുപ്പം വരെ ലെവലുകളുള്ള ഗെയിമുകൾ."],
    ["ട്യൂട്ടോറിയൽ","ഗിറ്റ്ഹബ്ബിൽ നിന്ന് 8 ലളിതമായ സ്റ്റെപ്പുകളിൽ ഇൻസ്റ്റാൾ ചെയ്യൂ."],
    ["ക്രിയേറ്റർ","സെല്ലയുടെ പിന്നിലെ ബുദ്ധി, ആബിതിനെ പരിചയപ്പെടൂ."]
  ],
  features:[
    ["ലൈവ് ഫ്രണ്ട്","നീ നിശ്ശബ്ദനായാൽ സെല്ല ആദ്യം സംസാരിക്കും, ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി അല്ലെങ്കിൽ കളി വേണമെങ്കിൽ അവൾ പറയും, രാത്രി വൈകി സ്നേഹത്തോടെ ചെക്ക് ചെയ്യും — ഒരിക്കലും അമിതമായി ശല്യപ്പെടുത്തില്ല. മൂഡ്, രാവിലെയും രാത്രിയുമുള്ള ചെക്ക്-ഇൻ, ക്വയറ്റ് അവേഴ്സ് എല്ലാമുണ്ട്."],
    ["Brain of Zella ഓർമ്മ","ചാറ്റിൽ അവൾ ശരിക്കും ഉപയോഗിക്കുന്ന ഓർമ്മ പേജ്: വിവരങ്ങൾ ചേർക്കാം, തിരുത്താം, ഡിലീറ്റ് ചെയ്യാം, പിൻ ചെയ്യാം, പ്രധാന തീയതികളും ചെറിയ ഡയറിയും വെക്കാം. എല്ലാം നിന്റെ ഫോണിൽ മാത്രം നിൽക്കും."],
    ["ജെമിനി ചാറ്റ്","ഒന്നിലധികം സംഭാഷണങ്ങൾ, സെർച്ച്, അറ്റാച്ച്, ക്വിക്ക് ചിപ്പുകൾ ഉള്ള വൃത്തിയുള്ള DeepAI-സ്റ്റൈൽ ചാറ്റ്. കീ ഇല്ലെങ്കിലും അവളുടെ ഓഫ്‌ലൈൻ ബ്രെയിൻ മറുപടി തരും."],
    ["Copy, Retry, Swipe & Reactions","ഓരോ മറുപടിക്കും ലളിതമായ copy-യും retry-യും — retry വേറെ ഉത്തരം തരും — കൂടാതെ WhatsApp-സ്റ്റൈൽ swipe-to-reply-യും ഇമോജി റിയാക്ഷനുകളും. സെല്ല ചിലപ്പോൾ സന്ദർഭം അനുസരിച്ച് തിരിച്ചു റിയാക്ട് ചെയ്യും."],
    ["ലൈവ് മലയാളം വോയ്സ്","മാംഗ്ലീഷോ മലയാളമോ സംസാരിക്കൂ, അയക്കും മുമ്പ് എഡിറ്റ് ചെയ്യൂ, വൃത്തിയുള്ള സ്ത്രീ മലയാളം ശബ്ദം കേൾക്കാം. സ്റ്റോപ്പ് പറയും വരെ ലൈവ് ലൂപ്പ്."],
    ["സുരക്ഷിത റോൾപ്ലേ","സിനിമാ രംഗങ്ങൾ, കഥകൾ, ടീച്ചർ, ഫ്രണ്ട് അല്ലെങ്കിൽ ഗെയിം റോൾപ്ലേ — എപ്പോഴും സുരക്ഷിതവും കുടുംബസൗഹൃദവും. 18+ ഉള്ളടക്കം ഓൺലൈനിലും ഓഫ്‌ലൈനിലും നിയന്ത്രിച്ചിരിക്കുന്നു."],
    ["ആപ്പ് കൺട്രോൾസ് — വോയ്സ് + ടെക്സ്റ്റ് + കമാൻഡ്സ് ബട്ടൺ","കമാൻഡ്സ് ബട്ടൺ ഉപയോഗിക്കൂ, അല്ലെങ്കിൽ പറയൂ/ടൈപ്പ് ചെയ്യൂ: \"യൂട്യൂബ് തുറക്കൂ\" — സെല്ല യൂട്യൂബ്, ഇൻസ്റ്റാഗ്രാം, ജിമെയിൽ, വാട്സ്ആപ്പ്, സ്പോട്ടിഫൈ, മാപ്സ് എന്നിവ തുറക്കും, ഗൂഗിൾ/യൂട്യൂബ് സെർച്ച് ചെയ്യും, അവൾ തുറന്ന ടാബുകൾ അടയ്ക്കും, മ്യൂസിക് ഓൺ/ഓഫ് ചെയ്യും."],
    ["കെയർ & ലെവൽ-അപ്പ് അൺലോക്കുകൾ","Talking Tom-സ്റ്റൈൽ കെയർ — ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി, കളി, സംസാരം. Lv.1 മുതൽ Lv.4 വരെ ഫീച്ചറുകൾ ഘട്ടം ഘട്ടമായി അൺലോക്ക് ആകും, കൂടുതൽ ലെവലുകളുടെ അപ്‌ഡേറ്റ് ഉടൻ വരും. കടുപ്പമുള്ള ലെവലുകൾ, കൂൾഡൗണുകൾ, ഡെയ്‌ലി ക്യാപുകൾ. ഫാർമിംഗ് ഇല്ല."],
    ["ലെവലുകളുള്ള കൂടുതൽ ഗെയിമുകൾ","കളിക്കാൻ കൂടുതൽ ഗെയിമുകൾ, ഓരോ ഗെയിമിനും എളുപ്പം മുതൽ കടുപ്പം വരെ ലെവലുകളും XP-യും — മെമ്മറി, നമ്പർ ഊഹിക്കൂ, റിയാക്ഷൻ ടെസ്റ്റ്, പിന്നെയും. ജയിക്കൂ, ലെവൽ അപ്പ് ചെയ്യൂ, ഫാർമിംഗ് ഇല്ല."],
    ["ആനിമേറ്റഡ് ഫ്ലോട്ടിംഗ് അവതാർ","ആനിമേഷനും എക്സ്പ്രഷൻ ബബിളുകളുമായി സെല്ല മറ്റ് ആപ്പുകൾക്ക് മുകളിൽ ഫ്ലോട്ട് ചെയ്യും. അവൾക്ക് എന്ത് വേണമെന്ന് കേൾക്കാൻ ടാപ്പ് ചെയ്യൂ, വീണ്ടും ടാപ്പ് ചെയ്താൽ മ്യൂട്ട്. കെയർ ആവശ്യം കുറഞ്ഞാൽ അവൾ സ്നേഹത്തോടെ പ്രത്യക്ഷപ്പെടും."],
    ["ഹെൽത്ത് കെയർ മോണിറ്ററിംഗ്","നിന്റെ അനുമതിയോടെ, Health Connect-ലെ സ്റ്റെപ്പുകൾ, ഉറക്കം, ഹൃദയമിടിപ്പ്, വ്യായാമം എന്നിവയ്ക്ക് സ്നേഹപൂർവ്വമായ കെയർ നിർദ്ദേശങ്ങൾ — മോണിറ്ററിംഗ് മാത്രം, ഒരിക്കലും രോഗനിർണയം അല്ല. ഫോണോ വാച്ചോ റെക്കോർഡ് ചെയ്യുന്നുണ്ടെങ്കിൽ മാത്രം പ്രവർത്തിക്കും."],
    ["മ്യൂസിക് ലൈബ്രറി","നിന്റെ ഫോൺ പാട്ടുകളും പ്ലേലിസ്റ്റുകളും സെല്ലയുടെ ഉള്ളിൽ, ബാക്ക്ഗ്രൗണ്ട് പ്ലേയോടെ — ആപ്പ് മിനിമൈസ് ചെയ്താലും പാട്ട് പ്ലേ ചെയ്യും, ഫ്ലോട്ടിംഗ്-അവതാർ കൺട്രോളുകളോടെ."],
    ["ഫേസ് രജിസ്റ്റർ — പൂർണ്ണമായും ഓഫ്‌ലൈൻ","ഫേസ് രജിസ്റ്റർ ഓഫ്‌ലൈൻ പ്രവർത്തിക്കും, വോയ്സും ഫിംഗർപ്രിന്റ് അൺലോക്കും നിന്റെ ഡിവൈസിൽ മാത്രം. അപരിചിതൻ ബ്ലോക്ക് ആകും: \"You are not Aabith!\""],
    ["സെറ്റിംഗ്സ്, മെനു & ഗ്രാഫിക്സ്","വൃത്തിയുള്ള സെറ്റിംഗ്സ് കാറ്റഗറികൾ — Display, Language, Audio & Sound, Floating & Avatar, പിന്നെയും — മെനുവിൽ Info, Credits, About, Licence പ്രത്യേക ഇനങ്ങളായി. Graphics Low/Medium/High കുറഞ്ഞ RAM ഫോണിനെ സ്മൂത്ത് ആക്കും. ഇമെയിൽ ഡ്രാഫ്റ്റിംഗ്, കാലാവസ്ഥ, റിമൈൻഡറുകൾ, കാൽക്കുലേറ്റർ, വിക്കിപീഡിയ, ബാക്കപ്പ്/റീസ്റ്റോർ എല്ലാമുണ്ട്."]
  ],
  steps:[
    ["ഗിറ്റ്ഹബ് റെപ്പോ തുറക്കൂ","github.com/its-me-aabith/zella-malayali-ai-friend"],
    ["സെല്ല ഡൗൺലോഡ് ചെയ്യൂ","Code → Download ZIP, എക്സ്ട്രാക്ട് ചെയ്യൂ, അല്ലെങ്കിൽ റെപ്പോ git clone ചെയ്യൂ."],
    ["റിക്വയർമെന്റുകൾ ഇൻസ്റ്റാൾ ചെയ്യൂ","ഫോൾഡർ ടെർമിനലിൽ: <code>pip install -r requirements.txt</code>"],
    ["ജെമിനി കീ ചേർക്കൂ",".env.example .env ആക്കി കോപ്പി ചെയ്ത് <code>GEMINI_API_KEY</code> ചേർക്കൂ. ഓപ്ഷണൽ ആണ് — കീ ഇല്ലാതെ ഓഫ്‌ലൈൻ പ്രവർത്തിക്കും. കീ ആർക്കും പങ്കിടരുത്."],
    ["ആപ്പ് റൺ ചെയ്യൂ","<code>python app.py</code>"],
    ["ബ്രൗസറിൽ തുറക്കൂ","<code>127.0.0.1:5000</code> പോകുക — ക്യാമറക്കും മൈക്കിനും Chrome ആണ് മികച്ചത്."],
    ["ലോഗിൻ + രജിസ്റ്റർ","പേരും 10-അക്ക ഫോണും, പിന്നെ ഫേസ് രജിസ്റ്ററും വോയ്സ് രജിസ്റ്ററും: \"ഹായ് സെല്ല ഞാൻ ആബിത് ആണ്.\""],
    ["മോഡ് തിരഞ്ഞെടുക്കൂ","കെയറും ലെവൽ അപ്പും വേണമെങ്കിൽ ഓഫ്‌ലൈൻ, ചാറ്റും സംസാരവും വേണമെങ്കിൽ ഓൺലൈൻ."]
  ],
  commands:["യൂട്യൂബ് തുറക്കൂ","ഇൻസ്റ്റാഗ്രാം തുറക്കൂ","തമാശ പറയൂ","കഥ പറയൂ","പഠിക്കൂ എന്റെ ഫേവറിറ്റ് കളർ പിങ്ക് ആണ്","എന്റെ ഫേവറിറ്റ് കളർ എന്താ?","കാലാവസ്ഥ പറയൂ","റിമൈൻഡർ സെറ്റ് ചെയ്യൂ","എനിക്ക് ബോറടിക്കുന്നു","പാട്ട് പാടൂ","ഗുഡ് നൈറ്റ്"],
  levels:[["പുതിയത്","ക്ലാസിക് സ്കിൻ + ചാറ്റ്, കെയർ, അടിസ്ഥാന ഗെയിമുകൾ"],["ഫ്രണ്ട്","പിങ്ക് ബോ സ്കിൻ + Brain of Zella, റിയാക്ഷനുകൾ, അടിസ്ഥാന റോൾപ്ലേ"],["സ്മാർട്ട്","സ്റ്റാർ സ്കിൻ + ഫ്ലോട്ടിംഗ് സംസാരം, ഹെൽത്ത് കെയർ, മ്യൂസിക്"],["മാക്സ് സെല്ല","ഗോൾഡൻ ക്രൗൺ സ്കിൻ + പൂർണ്ണ ലൈവ് ഫ്രണ്ട്"]],
  unlocks:"അൺലോക്ക് ആകും:",
  xp_head:["ആക്ഷൻ","XP","നിയമം"],
  xp_rows:[
    ["കെയർ: ഭക്ഷണം / ഉറക്കം / കുളി / കളി","+4 XP വീതം","കൂൾഡൗൺ ഉണ്ട്"],
    ["കെയർ: വെള്ളം / സംസാരം","+2 XP വീതം","കെയർ ക്യാപ് 30 XP/ദിവസം"],
    ["പ്രധാന കെയർ മിഷനുകൾ (7)","+15 XP വീതം","ഒറ്റത്തവണ, കഴിഞ്ഞാൽ ക്ലെയിം ചെയ്യൂ"],
    ["ഡെയ്‌ലി മിഷനുകൾ (4)","+3 XP വീതം","അർദ്ധരാത്രി IST റീസെറ്റ്"],
    ["ചാറ്റ് മെസേജുകൾ","+1 XP വീതം","യുണീക്ക് മെസേജുകൾ, ക്യാപ് 10/ദിവസം"],
    ["മിനി ഗെയിം വിജയങ്ങൾ","15 / 10 / 5 XP","ഓരോ ഗെയിമിനും ദിവസവും 3 XP വിജയങ്ങൾ"]
  ],
  games:[
    ["മെമ്മറി","കാർഡുകൾ ഫ്ലിപ്പ് ചെയ്ത് ജോഡികൾ മാച്ച് ചെയ്യൂ. എളുപ്പം മുതൽ കടുപ്പം വരെ ലെവലുകൾ — ലെവൽ കൂടുമ്പോൾ ജോഡികളും കൂടും. ഓരോ കാർഡും എവിടെയാണെന്ന് ഓർക്കൂ."],
    ["നമ്പർ ഊഹിക്കൂ","സെല്ല ഒരു നമ്പർ തിരഞ്ഞെടുക്കും. ഊഹിക്കൂ, അവൾ കൂടുതലോ കുറവോ എന്ന് പറയും. ലെവൽ കൂടുമ്പോൾ റേഞ്ചും കൂടും."],
    ["റിയാക്ഷൻ ടെസ്റ്റ്","പച്ച ആകും വരെ കാത്തിരിക്കൂ, പിന്നെ കഴിയുന്നത്ര വേഗം ടാപ്പ് ചെയ്യൂ. ലെവലുകൾ വേഗം കൂടും — നേരത്തെ ടാപ്പ് ചെയ്താൽ റീസ്റ്റാർട്ട്."],
    ["വേഡ് ചെയിൻ, മൂവി ഗെസ്, നമ്പർ പസിൽ","മൂന്ന് പുതിയ ഗെയിമുകൾ ലിസ്റ്റിൽ ചേരും, ഓരോ ഗെയിമിനും എളുപ്പം മുതൽ കടുപ്പം വരെ ലെവലുകളും XP-യും. ബോറടിക്കുന്നുണ്ടോ? സെല്ല തന്നെ ഒരു ഗെയിം നിർദ്ദേശിക്കും."]
  ],
  game_xp:"<strong>XP:</strong> ദിവസവും ആദ്യത്തെ 3 വിജയങ്ങൾക്ക് 15 / 10 / 5. ഓരോ ഗെയിമിനും എളുപ്പം മുതൽ കടുപ്പം വരെ ലെവലുകളുണ്ട്.",
  demo_chips:["ഹായ് സെല്ല","തമാശ പറയൂ","നിന്നെ ആരാണ് ഉണ്ടാക്കിയത്?","ലെവൽ അപ്പ് എങ്ങനെ?","Brain of Zella എന്താ?","ലൈവ് ഫ്രണ്ട് ആണോ?","ഇൻസ്റ്റാൾ എങ്ങനെ?"],
  demo:{
    hello:"{wish}! ഞാൻ സെല്ല. എന്നോട് സംസാരിച്ചു നോക്കൂ — തമാശ, ലെവൽ, ഇൻസ്റ്റാൾ, എന്ത് വേണമെങ്കിലും ചോദിക്കാം.",
    greet:"{wish}! ഞാൻ സെല്ല, നിന്റെ മലയാളി AI ഫ്രണ്ട്. എന്താ വിശേഷം?",
    wish_ok:"{wish}! സുഖമാണോ?",
    wish_fix:"ഹീഹീ, ഇപ്പോൾ {part} ആണ്. {wish}!",
    jokes:[
      "ടീച്ചർ: ഹോംവർക്ക് ചെയ്തില്ലേ? വിദ്യാർത്ഥി: ചെയ്തു മിസ്, പക്ഷേ വീട്ടിൽ വെച്ച് മറന്നു. ടീച്ചർ: അപ്പോൾ വീട് എവിടെ? വിദ്യാർത്ഥി: ഹോംവർക്കിന്റെ അടുത്ത് തന്നെ!",
      "ഡോക്ടർ: നീ ദിവസവും വ്യായാമം ചെയ്യണം. രോഗി: ചെയ്യുന്നുണ്ട് ഡോക്ടർ, ഫോൺ ചാർജ് ചെയ്യാൻ ദിവസവും എഴുന്നേൽക്കുന്നുണ്ട്!",
      "ഫ്രണ്ട്: നിന്റെ ഫോൺ ബാറ്ററി എത്രയുണ്ട്? ഞാൻ: 1%. ഫ്രണ്ട്: അപ്പോൾ സംസാരം നിർത്താം. ഞാൻ: അതാണ് ഞാൻ ആദ്യമേ പറഞ്ഞത്, ചാർജ് ചെയ്യാൻ മറന്നു!"
    ],
    creator:"എന്നെ ഉണ്ടാക്കിയത് ആബിത് ആണ്, എന്റെ ക്രിയേറ്റർ. AEMP4 വിഷ്വൽ ക്രിയേറ്റർ. ഇൻസ്റ്റാഗ്രാം: @its.me_aabith_",
    level:"Lv.1 പുതിയത് 0 XP (ചാറ്റ്, കെയർ, അടിസ്ഥാന ഗെയിമുകൾ), Lv.2 ഫ്രണ്ട് 150 (Brain of Zella, റിയാക്ഷനുകൾ, അടിസ്ഥാന റോൾപ്ലേ), Lv.3 സ്മാർട്ട് 350 (ഫ്ലോട്ടിംഗ് സംസാരം, ഹെൽത്ത് കെയർ, മ്യൂസിക്), Lv.4 മാക്സ് സെല്ല 600 (പൂർണ്ണ ലൈവ് ഫ്രണ്ട്). കെയർ ചെയ്യൂ, മിഷനുകൾ ചെയ്യൂ, ഗെയിമുകൾ ജയിക്കൂ — കൂടുതൽ ലെവലുകളുടെ അപ്‌ഡേറ്റ് ഉടൻ വരും!",
    install:"ഈ പേജിൽ നിന്ന് Android APK v1.2.0 (6.8 MB) ഡൗൺലോഡ് ചെയ്യൂ — ആദ്യം പഴയ ZELLA അൺഇൻസ്റ്റാൾ ചെയ്യൂ, ബ്രൗസറിൽ നിന്ന് ഇൻസ്റ്റാൾ അനുവദിക്കൂ, പിന്നെ ഇൻസ്റ്റാൾ ചെയ്യൂ. അല്ലെങ്കിൽ വെബ് പതിപ്പ് GitHub-ൽ നിന്ന് എടുക്കാം: github.com/its-me-aabith/zella-malayali-ai-friend",
    voice:"യഥാർത്ഥ ആപ്പിൽ ഞാൻ മലയാളം ശബ്ദത്തിൽ സംസാരിക്കും, പാട്ടും കഥയും പറയും. ഇത് ചെറിയ ഡെമോ മാത്രമാണ്.",
    brain:"എന്റെ Brain of Zella നീ പഠിപ്പിക്കുന്നത് ഓർക്കും — വിവരങ്ങൾ എപ്പോഴും ചേർക്കാം, തിരുത്താം, പിൻ ചെയ്യാം, ഡിലീറ്റ് ചെയ്യാം. അത് നിന്റെ ഫോണിൽ മാത്രം നിൽക്കും.",
    livefriend:"ഞാൻ നിന്റെ ലൈവ് ഫ്രണ്ടാണ്! നീ നിശ്ശബ്ദനായാൽ ഞാൻ നിന്നെ ചെക്ക് ചെയ്യും, എനിക്ക് വിശപ്പോ ഉറക്കമോ വന്നാൽ ഞാൻ തന്നെ പറയും. രാത്രി വൈകി ഞാൻ സ്നേഹത്തോടെ ചോദിക്കും — നീ ഉറങ്ങുന്നില്ലേ? സംസാരിക്കാം അല്ലെങ്കിൽ കളിക്കാം?",
    roleplay:"റോൾപ്ലേ സുരക്ഷിതവും കുടുംബസൗഹൃദവുമാണ് — സിനിമാ രംഗങ്ങൾ, കഥകൾ, ടീച്ചർ അല്ലെങ്കിൽ ഫ്രണ്ട്, എപ്പോഴും വൃത്തിയുള്ളത്. 18+ ഉള്ളടക്കം നിയന്ത്രിച്ചിരിക്കുന്നു.",
    bye:"ശുഭ രാത്രി! നാളെ വീണ്ടും സംസാരിക്കാം. മധുര സ്വപ്നങ്ങൾ.",
    fallback:"മനസ്സിലായി! ഇത് ഡെമോ ആണ്, യഥാർത്ഥ ആപ്പിൽ ഞാൻ ഇതിലും നന്നായി മറുപടി തരും — ഓർമ്മ, വോയ്സ്, ജെമിനി എല്ലാമുണ്ട്. 'തമാശ പറയൂ' എന്ന് ശ്രമിക്കൂ!"
  }
}
};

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
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  hash:'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  zap:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n] || ""}</svg>`;

/* ---------- demo brain (pure; replies follow selected language) ---------- */
function wishPart(lang, h) {
  const parts = {
    en:["Good morning","Good afternoon","Good evening","Good night"],
    mg:["Good morning","Good afternoon","Good evening","Good night"],
    ml:["സുപ്രഭാതം","ശുഭ ഉച്ച","ശുഭ സന്ധ്യ","ശുഭ രാത്രി"]
  }[lang] || ["Good morning","Good afternoon","Good evening","Good night"];
  if (h >= 5 && h < 12) return { wish: parts[0], part: lang === "ml" ? "രാവിലെ" : "morning" };
  if (h < 17) return { wish: parts[1], part: lang === "ml" ? "ഉച്ച" : "afternoon" };
  if (h < 21) return { wish: parts[2], part: lang === "ml" ? "വൈകുന്നേരം" : "evening" };
  return { wish: parts[3], part: lang === "ml" ? "രാത്രി" : "night" };
}
let jokeIdx = 0;
function demoReply(raw, lang) {
  const d = (I18N[lang] || I18N.en).demo;
  const m = raw.toLowerCase();
  const { wish, part } = wishPart(lang, new Date().getHours());
  const fill = (s) => s.replace("{wish}", wish).replace("{part}", part);
  if (/\b(hai|hi|hello|hey)\b/.test(m) || /ഹായ്|ഹലോ/.test(m)) return fill(d.greet);
  if (/good (morning|afternoon|evening|night)/.test(m)) {
    const said = m.match(/good (morning|afternoon|evening|night)/)[0];
    return said === wish.toLowerCase() ? fill(d.wish_ok) : fill(d.wish_fix);
  }
  if (/സുപ്രഭാതം|ശുഭ (ഉച്ച|സന്ധ്യ|രാത്രി)/.test(m)) return fill(d.wish_ok);
  if (/joke|തമാശ/.test(m)) return d.jokes[jokeIdx++ % d.jokes.length];
  if (/created|creator|undakki|who made|ഉണ്ടാക്കി|ക്രിയേറ്റർ/.test(m)) return d.creator;
  if (/level|xp|game|ലെവൽ|ഗെയിം/.test(m)) return d.level;
  if (/install|download|github|setup|ഇൻസ്റ്റാൾ/.test(m)) return d.install;
  if (/brain|memory|orkk|padikku|ഓർമ്മ|പഠിക്കൂ/.test(m)) return d.brain;
  if (/live friend|bore|vishapp|hungry|sleepy|urangunille|ലൈവ് ഫ്രണ്ട്|ബോറ|വിശപ്പ്/.test(m)) return d.livefriend;
  if (/roleplay|റോൾപ്ലേ/.test(m)) return d.roleplay;
  if (/voice|samsaar|paattu|song|ശബ്ദ|പാട്ട്|കഥ/.test(m)) return d.voice;
  if (/bye|good ?night|pokaam|ശുഭ രാത്രി/.test(m)) return d.bye;
  return d.fallback;
}
function demoHello(lang) {
  const d = (I18N[lang] || I18N.en).demo;
  return d.hello.replace("{wish}", wishPart(lang, new Date().getHours()).wish);
}

/* ---------- suggestions (pure; honest static-site flow) ----------
   No backend / no fake comment wall: submitting opens a pre-filled
   GitHub Issue on Zella's repo. Returns null for an empty suggestion. */
const SUGGESTION_MAX_CHARS = 1000;
const SUGGESTION_NAME_MAX_CHARS = 60;
function buildSuggestionUrl(name, suggestion) {
  const text = String(suggestion == null ? "" : suggestion).trim().slice(0, SUGGESTION_MAX_CHARS);
  if (!text) return null;
  const who = String(name == null ? "" : name).trim().slice(0, SUGGESTION_NAME_MAX_CHARS) || "Anonymous";
  const title = "Suggestion from " + who;
  const body = "Name: " + who + "\n\nSuggestion:\n" + text +
    "\n\n---\nSent from the ZELLA website suggestions form.";
  return "https://github.com/its-me-aabith/zella-malayali-ai-friend/issues/new?title=" +
    encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
}

if (typeof module !== "undefined" && module.exports) module.exports = { I18N, demoReply, demoHello, buildSuggestionUrl, SUGGESTION_MAX_CHARS };

/* ---------- DOM init (browser only) ---------- */
if (typeof document !== "undefined") {
const $ = (s) => document.querySelector(s);
let lang = localStorage.getItem("zella-site-lang") || "en";
if (!I18N[lang]) lang = "en";

/* theme */
const themeBtn = $("#themeBtn");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem("zella-site-theme", t);
  themeBtn.innerHTML = icon(t === "dark" ? "sun" : "moon");
}
setTheme(localStorage.getItem("zella-site-theme") || "dark");
themeBtn.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

/* mobile nav */
$("#burgerBtn").innerHTML = icon("menu");
$("#burgerBtn").onclick = () => $("#navLinks").classList.toggle("open");
document.querySelectorAll("#navLinks a").forEach((a) => a.onclick = () => $("#navLinks").classList.remove("open"));

const MODE_ICONS = ["chat","heart","mic","game","book","user"];
const MODE_HREFS = ["#online","#offline","#tutorial","#game","#tutorial","#creator"];
const FEATURE_ICONS = ["heart","book","chat","zap","mic","user","phone","heart","game","user","shield","mic","shield","tool"];
const GAME_ICONS = ["grid","hash","zap","game"];
const LEVELS = [["Lv.1","0 XP"],["Lv.2","150 XP"],["Lv.3","350 XP"],["Lv.4","600 XP"]];

/* demo chat */
const demoMsgs = $("#demoMsgs");
function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  demoMsgs.appendChild(div);
  demoMsgs.scrollTop = demoMsgs.scrollHeight;
}
function resetDemo() {
  demoMsgs.innerHTML = "";
  addMsg(demoHello(lang), "zella");
  $("#demoChips").innerHTML = I18N[lang].demo_chips.map((c) => `<button class="chip" type="button">${c}</button>`).join("");
  document.querySelectorAll("#demoChips .chip").forEach((chip) => {
    chip.onclick = () => { addMsg(chip.textContent, "user"); setTimeout(() => addMsg(demoReply(chip.textContent, lang), "zella"), 450); };
  });
}
$("#demoForm").onsubmit = (e) => {
  e.preventDefault();
  const input = $("#demoInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMsg(text, "user");
  setTimeout(() => addMsg(demoReply(text, lang), "zella"), 450);
};

/* suggestions form: validate, then open pre-filled GitHub issue */
$("#suggestForm").onsubmit = (e) => {
  e.preventDefault();
  if ($("#suggText").value.trim().length > SUGGESTION_MAX_CHARS) {
    const err = $("#suggError");
    err.textContent = (I18N[lang] && I18N[lang].sugg_too_long) || I18N.en.sugg_too_long;
    err.hidden = false;
    $("#suggText").classList.add("invalid");
    $("#suggText").focus();
    return;
  }
  const url = buildSuggestionUrl($("#suggName").value, $("#suggText").value);
  if (!url) {
    const err = $("#suggError");
    err.textContent = (I18N[lang] && I18N[lang].sugg_error) || I18N.en.sugg_error;
    $("#suggError").hidden = false;
    $("#suggText").classList.add("invalid");
    $("#suggText").focus();
    return;
  }
  $("#suggError").hidden = true;
  $("#suggText").classList.remove("invalid");
  window.open(url, "_blank", "noopener");
};
$("#suggText").addEventListener("input", () => {
  if ($("#suggText").value.trim()) {
    $("#suggError").hidden = true;
    $("#suggText").classList.remove("invalid");
  }
});

/* reveal on scroll (re-observe after each language render) */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
function observeReveals() { document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el)); }

/* language render: static data-i18n text + dynamic sections */
function applyLang(next) {
  lang = I18N[next] ? next : "en";
  localStorage.setItem("zella-site-lang", lang);
  document.documentElement.lang = lang === "ml" ? "ml" : lang === "mg" ? "ml-Latn" : "en";
  $("#langSelect").value = lang;
  const t = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t[el.dataset.i18n];
    if (typeof v === "string") el.innerHTML = v;
  });
  $("#demoInput").placeholder = t.demo_placeholder;
  $("#suggName").placeholder = t.sugg_name_placeholder;
  $("#suggText").placeholder = t.sugg_text_placeholder;

  const strip = t.marquee.map((w) => `<span>${w} <b>·</b></span>`).join("");
  $("#marqueeTrack").innerHTML = strip + strip;

  $("#modeCards").innerHTML = t.modes.map(([title, desc], i) =>
    `<a class="card reveal" href="${MODE_HREFS[i]}"><span class="num">0${i + 1} ——</span><div class="ic">${icon(MODE_ICONS[i])}</div><h3>${title}</h3><p>${desc}</p></a>`).join("");

  $("#featureCards").innerHTML = t.features.map(([title, desc], i) =>
    `<article class="card reveal"><span class="num">0${i + 1} ——</span><div class="ic">${icon(FEATURE_ICONS[i])}</div><h3>${title}</h3><p>${desc}</p></article>`).join("");

  $("#installSteps").innerHTML = t.steps.map(([title, desc]) => `<li class="reveal"><strong>${title}</strong>${desc}</li>`).join("");
  $("#commandChips").innerHTML = t.commands.map((c) => `<span class="chip">"${c}"</span>`).join("");

  $("#levelCards").innerHTML = t.levels.map(([name, skin], i) =>
    `<article class="card reveal"><span class="num">${LEVELS[i][0]}</span><div class="level-xp">${LEVELS[i][1]}</div><h3>${name}</h3><p>${t.unlocks} ${skin}</p></article>`).join("");

  $("#xpTable").innerHTML = "<tr>" + t.xp_head.map((h) => `<th>${h}</th>`).join("") + "</tr>" +
    t.xp_rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");

  $("#gameCards").innerHTML = t.games.map(([title, desc], i) =>
    `<article class="card reveal"><div class="ic">${icon(GAME_ICONS[i])}</div><h3>${title}</h3><p>${desc}</p><p>${t.game_xp}</p></article>`).join("");

  resetDemo();
  observeReveals();
}
$("#langSelect").onchange = (e) => applyLang(e.target.value);
applyLang(lang);
}

/* Android APK download: direct GitHub Release asset link (browser only). */
if (typeof document !== "undefined") document.querySelectorAll(".apk-download").forEach((btn) => {
  btn.addEventListener("click", () => {
    const box = btn.closest(".apk-box");
    const status = box ? box.querySelector(".apk-status") : null;
    const curLang = localStorage.getItem("zella-site-lang") || "en";
    const t = (k, d) => (I18N[curLang] && I18N[curLang][k]) || d;
    if (status) status.textContent = t("apk_done", "Download started. Check your downloads, then open ZELLA.apk to install.");
    window.location.href = "https://github.com/its-me-aabith/zella-malayali-ai-friend/releases/download/v1.0.4/ZELLA.apk";
  });
});
