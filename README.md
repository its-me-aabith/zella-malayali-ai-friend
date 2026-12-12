# ZELLA — Malayali AI Friend
Created by Aabith · Version 1.1.0

## Run cheyyan (simple steps)

1. Ee folder open cheyyu.
2. Terminal-il:
   ```
   pip install -r requirements.txt
   python app.py
   ```
3. Browser-il open cheyyu: http://127.0.0.1:5000
4. Server default aayi **127.0.0.1**-il mathram aanu (safe). Phone-il
   same WiFi vazhi kaananamenkil `ZELLA_HOST=0.0.0.0 python app.py`
   run cheyyu — pakshe appol same WiFi-il ullavarkku page-um Gemini
   quota-yum access kittam enna risk undu (rate limit undu enkilum).
   Camera/mic phone-il work cheyyan HTTPS allenkil localhost venam.

## Gemini connect cheyyan

1. `.env` file open cheyyu.
2. `GEMINI_API_KEY=` enna line-il ninte key paste cheyyu (quotes venda).
3. Server restart cheyyu (Ctrl+C, pinne `python app.py`).
4. Check cheyyan: http://127.0.0.1:5000/api/gemini/test (local computer-il
   ninnu mathram work cheyyum — quota protect cheyyan. Status: /api/status)

Key illa enkilum Zella offline brain vechu reply tharum.
**`.env` file aarkkum ayakkanda, key chat-ilum idanda.**

## Features

- **v1.1.0-il puthiyathu:** fingerprint unlock, commands button, CV maker
  ATS & photo templates, language detection, floating Zella screen-share
  help, backup/restore, wake-up alarm, stronger backend security
  (message/history caps, rate + daily limits, local-only Gemini test,
  Gemini safety settings)

- Login: name + 10-digit phone, face register/verify, voice register/verify,
  stranger block "You are not Aabith!", security toggle Settings-il mathram, mock Google login
- Home: greeting, Zella card, offline/online cards, stats, recent chat
- Offline: Talking Tom-style care (food/water/sleep/bath/play/talk),
  hunger/happiness/energy/cleanliness meters, 7 care missions + daily missions,
  hard levels 0/150/350/600 XP (cooldowns, daily caps, no repeat farming),
  skins Classic/Pink Bow/Star/Golden Crown, Memory/Guess/Reaction games
- Online chat: DeepAI-style UI, Chat/Voice/Image tabs, drawer with
  new/search/delete chats, attach camera/gallery/file, quick chips
- Live voice: Manglish/Malayalam mic, edit before send, female voice
  (emojis vaayikkilla), voice change, speed, live loop, call/video screens
- App controls: "YouTube thurakku", search, close, close all, music
  (browser limit: Zella thuranna tabs mathrame close cheyyan pattu)
- Email: mock inbox, read aloud, drafting + preview + save/discard,
  send only after Yes consent
- CV Maker: details nirakku, template preview, print/Save as PDF
- Tools: weather, reminders, calculator, Wikipedia
- Brain: padikku facts, jokes, songs, stories, movies, motivation,
  mood replies, light/fan/time — creator eppozhum Aabith
- UI: website-style dark pink-purple glow, glass cards, glowing avatar
  ring + online dot, pill buttons, smooth animations (bright mode-um undu)
- Languages (Settings): English / Manglish (default) / Malayalam /
  Hindi / Tamil — UI, chat replies, voice ellaam maarum
- Wake-up: "ravile 10:30-nu ezhunelppikku" / "wake me at 7" — tab open
  aayirikkumbol notification + voice greeting + snooze 5 min. App closed
  aayalum ezhunelppikkan Android version venam (web limit)
- License: LICENSE file nokku (personal use ok; rename/republish/sell
  paadilla; "Created by Aabith" credit kalayaruthu)
- Customize: bright/dark mode, own-photo wallpaper (blur/opacity),
  chat colour, 3 music tracks, click sounds, floating draggable avatar

## Privacy

Face, voice, profile, chat, memory ellaam ee device-ile browser
localStorage-il mathram. Online mode-il Gemini use cheyyumbol chat text
mathram Google-ilekku pokum. Email-um Google login-um ippo mock aanu.
