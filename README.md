# ZELLA — Malayali AI Friend
Created by Aabith · Version 1.0 (Rebuild)

## Install from GitHub

1. Ee repo-il **Code > Download ZIP** click cheythu extract cheyyu, allenkil `git clone https://github.com/its-me-aabith/zella-malayali-ai-friend.git`.
2. Folder open cheyyu.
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

1. `.env.example` copy cheythu `.env` ennu rename cheyyu.
2. Athil `GEMINI_API_KEY=` enna line-il ninte key paste cheyyu (quotes venda).
3. Server restart cheyyu (Ctrl+C, pinne `python app.py`).
4. Check cheyyan: http://127.0.0.1:5000/api/gemini/test

Key illa enkilum Zella offline brain vechu reply tharum.
**`.env` file aarkkum ayakkanda, key chat-ilum idanda.**

## Features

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
- Customize: bright/dark mode, own-photo wallpaper (blur/opacity),
  chat colour, 3 music tracks, click sounds, floating draggable avatar

## Privacy

Face, voice, profile, chat, memory ellaam ee device-ile browser
localStorage-il mathram. Online mode-il Gemini use cheyyumbol chat text
mathram Google-ilekku pokum. Email-um Google login-um ippo mock aanu.

## Creator

Created by **Aabith** · Instagram [@its.me_aabith_](https://www.instagram.com/its.me_aabith_)
