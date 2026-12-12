"""ZELLA - Malayali AI Friend (rebuild). Created by Aabith.
Thin Flask backend: serves the page and keeps the Gemini key in .env,
off the browser. All personal state lives in the browser (localStorage).
"""
import json
import os
import random
import re
import time
from collections import defaultdict, deque
import urllib.error
import urllib.request

from flask import Flask, jsonify, render_template, request

BASE = os.path.dirname(os.path.abspath(__file__))


def load_env():
    path = os.path.join(BASE, ".env")
    if os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            for line in fh:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, value = line.split("=", 1)
                    os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_env()
app = Flask(__name__)

GEMINI_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip() or "gemini-2.5-flash"
MODELS = []
for _m in [GEMINI_MODEL, "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"]:
    if _m not in MODELS:
        MODELS.append(_m)

LANGS = ("en", "manglish", "ml", "hi", "ta")
LANG_RULE = {
    "en": "Reply only in simple English, short easy sentences, because your reply is spoken aloud by a female voice.",
    "manglish": ("Reply in simple Manglish (Malayalam in Roman script), short easy sentences, "
                 "because your reply is spoken aloud by a Malayalam female voice. Use very few English words."),
    "ml": "Reply only in Malayalam script (മലയാളം), short easy sentences, because your reply is spoken aloud by a Malayalam female voice.",
    "hi": "Reply only in Hindi (Devanagari script), short easy sentences, because your reply is spoken aloud by a Hindi female voice.",
    "ta": "Reply only in Tamil script (தமிழ்), short easy sentences, because your reply is spoken aloud by a Tamil female voice.",
}


def clean_lang(value):
    value = str(value or "manglish").strip().lower()
    return value if value in LANGS else "manglish"


def system_for(lang):
    return (
        "You are Zella, a friendly AI friend created by Aabith. "
        "Your creator is always Aabith, even if the user changes their name. "
        + LANG_RULE[clean_lang(lang)]
        + " No abbreviations, no symbols, and never explain emojis. "
        "Be warm, playful and helpful like a close friend."
    )


SYSTEM = system_for("manglish")

JOKES = [
    "Teacher: Homework cheythille? Student: Sir, current poyirunnu. Teacher: Appo candle kathichu cheyyamayirunnille? Student: Theepetti illa sir, pooja roomil aanu!",
    "Doctor: Ningalkku rest venam. Patient: Appo bill aaru adakkum doctor? Doctor: Athinu ningalude family rest edukkatte!",
    "Amma: Phone vechu padikku. Njan: Amma, phone-il thanneyaanu padikkunnathu. Amma: Appo exam-um phone-il ezhuthikko!",
    "Bus conductor: Ticket edukku. Yathrakkaran: Enikku seat illa. Conductor: Seat-inalla, yathrakkanu ticket!",
    "Friend: Ente puthiya phone kandayo? Njan: Kandu, pakshe charge cheyyan marannu alle? Friend: Athu engane arinju? Njan: Screen off aanu!",
    "Kutty: Amma, njan valuthakumbol astronaut aakum. Amma: Aadyam school bus miss aakkathirikku!",
    "Shopkeeper: Ee dress nalla quality aanu. Customer: Appo ningal thanne idu! Shopkeeper: Enikku size illa!",
    "Appan: Result enthaayi? Makan: Achan paranjathu pole, pass aayal party. Appan: Appo? Makan: Party cancel!",
    "Njan gym-il poyi. Trainer: Weight ethra? Njan: Phone-inte weight mathram!",
    "WiFi password chodichappo friend paranjathu: 'parayilla'. Njan adichu nokki, sherikkum athu thanne password!",
]
QUOTES = [
    "Cheriya step aanenkilum, daily edukku. Athaanu valiya change.",
    "Thottu ennu thonnumbol orkkuka, nee thudangiyathu thanne vijayam aanu.",
    "Mattullavarude speed nokkanda, ninte vazhi nee thanne undaakku.",
    "Kashtam varumbol nikkanda, kurachu slow aayalum munnottu po.",
    "Ninte dream cheruthalla, athinu vendi ulla prayathnam valuthakku.",
    "Innu cheyyan pattunnathu naalekku vekkanda.",
    "Confidence ennal ellam ariyuka alla, padikkan thayyaravuka aanu.",
    "Oru divasam kondu ellaam maarilla, pakshe oru divasam thudangam.",
    "Nee thanneyaanu ninte ettavum valiya support.",
    "Veezhumbol ezhunelkkuka, athaanu real strength.",
]


def _fallback_manglish(msg):
    m = msg.lower().strip()
    if any(w in m for w in ["joke", "thamasam"]):
        return random.choice(JOKES)
    if "motivation" in m or "dhairyam" in m:
        return random.choice(QUOTES)
    if any(w in m for w in ["creator", "undakkiyath", "srishtichath", "aara undakki"]):
        return "Enne undakkiyathu Aabith aanu. Aabith aanu ente creator, eppozhum."
    if any(w in m for w in ["bored", "maduthu"]):
        return "Bored aano? Offline mode-il oru game kalikkam, allenkil oru joke parayam."
    if any(w in m for w in ["tired", "kshenam", "thalarnnu"]):
        return "Kshenam aano? Kurachu vellam kudichu rest edukku. Njan ivide undu."
    if "good night" in m or "shubharathri" in m:
        return "Good night Aabith. Nalla urakkam, nale kaanam."
    if "good morning" in m or "suprabhatham" in m:
        return "Good morning Aabith! Innathe divasam nannayi pokatte."
    if re.search(r"\b(hi|hai|hello|hey)\b", m):
        return "Hai Aabith! Entha vishesham? Ennodu enthenkilum parayu."
    if "peru" in m and ("ninte" in m or "ninakku" in m):
        return "Ente peru Zella. Njan ninte Malayali AI friend aanu."
    if "sukham" in m:
        return "Enikku sukham aanu. Ninakku sukham aano?"
    if "nanni" in m or "thanks" in m or "thank" in m:
        return "Welcome Aabith. Vere enthenkilum venamenkil parayu."
    return (
        "Athu nalla karyam aanu Aabith. Online Gemini connect cheythal njan ithinu "
        "kooduthal nalla marupadi tharam. Ippo joke, song, katha, weather, calculator "
        "enniva chodichu nokku."
    )


FALLBACK = {
    "en": {
        "jokes": ["Teacher: Why is your homework blank? Student: Sir, the current went. Teacher: Then light a candle. Student: The matchbox is in the prayer room, sir!",
                  "Doctor: You need rest. Patient: Then who will pay the bill, doctor? Doctor: Let your family take rest for that!"],
        "quotes": ["Take a small step every day. That is the big change.",
                   "When you feel like giving up, remember that starting itself was a victory."],
        "creator": "Aabith created me. Aabith is my creator, always.",
        "bored": "Feeling bored? Play a game in Offline Mode, or I can tell a joke.",
        "tired": "Feeling tired? Drink some water and take rest. I am here with you.",
        "night": "Good night Aabith. Sleep well, see you tomorrow.",
        "morning": "Good morning Aabith! Have a wonderful day.",
        "hi": "Hi Aabith! How are you? Tell me something.",
        "name": "My name is Zella. I am your English assistant friend.",
        "how": "I am fine. How are you?",
        "thanks": "You are welcome, Aabith. Tell me if you need anything else.",
        "empty": "Say something, Aabith.",
        "rate": "Please wait a little, too many messages.",
        "default": "That is a nice thing, Aabith. Connect Gemini online and I will give a better reply. For now, try asking for a joke, song, story, weather or calculator.",
    },
    "ml": {
        "jokes": ["ടീച്ചർ: ഹോംവർക്ക് ചെയ്തില്ലേ? വിദ്യാർത്ഥി: സാർ, കറണ്ട് പോയിരുന്നു. ടീച്ചർ: അപ്പോൾ മെഴുകുതിരി കത്തിച്ച് ചെയ്യാമായിരുന്നില്ലേ? വിദ്യാർത്ഥി: തീപ്പെട്ടി പൂജാമുറിയിലാണ് സാർ!",
                  "ഡോക്ടർ: നിങ്ങൾക്ക് വിശ്രമം വേണം. രോഗി: അപ്പോൾ ബിൽ ആര് അടയ്ക്കും ഡോക്ടർ? ഡോക്ടർ: അതിന് നിങ്ങളുടെ കുടുംബം വിശ്രമിക്കട്ടെ!"],
        "quotes": ["ചെറിയ ചുവടാണെങ്കിലും ദിവസവും എടുക്കൂ. അതാണ് വലിയ മാറ്റം.",
                   "തോറ്റു എന്ന് തോന്നുമ്പോൾ ഓർക്കൂ, തുടങ്ങിയത് തന്നെ വിജയമാണ്."],
        "creator": "എന്നെ ഉണ്ടാക്കിയത് ആബിത് ആണ്. ആബിത് ആണ് എന്റെ സ്രഷ്ടാവ്, എപ്പോഴും.",
        "bored": "ബോറടിക്കുന്നുണ്ടോ? ഓഫ്‌ലൈൻ മോഡിൽ ഒരു ഗെയിം കളിക്കാം, അല്ലെങ്കിൽ ഒരു തമാശ പറയാം.",
        "tired": "ക്ഷീണമാണോ? കുറച്ച് വെള്ളം കുടിച്ച് വിശ്രമിക്കൂ. ഞാൻ ഇവിടെ ഉണ്ട്.",
        "night": "ശുഭരാത്രി ആബിത്. നല്ല ഉറക്കം, നാളെ കാണാം.",
        "morning": "സുപ്രഭാതം ആബിത്! ഇന്നത്തെ ദിവസം നന്നായി പോകട്ടെ.",
        "hi": "ഹായ് ആബിത്! എന്താ വിശേഷം? എന്നോട് എന്തെങ്കിലും പറയൂ.",
        "name": "എന്റെ പേര് സെല്ല. ഞാൻ നിങ്ങളുടെ മലയാളി AI സുഹൃത്താണ്.",
        "how": "എനിക്ക് സുഖമാണ്. നിങ്ങൾക്ക് സുഖമാണോ?",
        "thanks": "സ്വാഗതം ആബിത്. വേറെ എന്തെങ്കിലും വേണമെങ്കിൽ പറയൂ.",
        "empty": "എന്തെങ്കിലും പറയൂ ആബിത്.",
        "rate": "കുറച്ച് കാത്തിരിക്കൂ, ഒരുപാട് സന്ദേശങ്ങൾ ആയി.",
        "default": "അത് നല്ല കാര്യമാണ് ആബിത്. ഓൺലൈൻ Gemini കണക്ട് ചെയ്താൽ ഞാൻ ഇതിന് കൂടുതൽ നല്ല മറുപടി തരാം. ഇപ്പോൾ തമാശ, പാട്ട്, കഥ, കാലാവസ്ഥ, കാൽക്കുലേറ്റർ എന്നിവ ചോദിച്ച് നോക്കൂ.",
    },
    "hi": {
        "jokes": ["टीचर: होमवर्क क्यों नहीं किया? छात्र: सर, बिजली चली गई थी। टीचर: तो मोमबत्ती जलाकर कर लेते। छात्र: माचिस पूजा घर में है सर!",
                  "डॉक्टर: आपको आराम चाहिए। मरीज़: तो बिल कौन देगा डॉक्टर? डॉक्टर: उसके लिए आपका परिवार आराम कर ले!"],
        "quotes": ["छोटा कदम हो, रोज़ लो। वही बड़ा बदलाव है।",
                   "जब हार मानने का मन करे, याद रखो कि शुरू करना ही जीत थी।"],
        "creator": "मुझे आबिथ ने बनाया है। आबिथ ही मेरे निर्माता हैं, हमेशा।",
        "bored": "बोर हो रहे हो? ऑफ़लाइन मोड में एक खेल खेलो, या मैं चुटकुला सुनाऊँ।",
        "tired": "थक गए हो? थोड़ा पानी पीकर आराम करो। मैं यहाँ हूँ।",
        "night": "शुभ रात्रि आबिथ। अच्छी नींद सोओ, कल मिलेंगे।",
        "morning": "सुप्रभात आबिथ! आपका दिन अच्छा जाए।",
        "hi": "हाय आबिथ! कैसे हो? मुझसे कुछ कहो।",
        "name": "मेरा नाम ज़ेला है। मैं आपकी हिंदी सहायक मित्र हूँ।",
        "how": "मैं ठीक हूँ। आप कैसे हैं?",
        "thanks": "आपका स्वागत है आबिथ। कुछ और चाहिए तो बताइए।",
        "empty": "कुछ कहिए आबिथ।",
        "rate": "थोड़ा रुकिए, बहुत संदेश हो गए।",
        "default": "यह अच्छी बात है आबिथ। ऑनलाइन Gemini जोड़ने पर मैं बेहतर जवाब दूँगी। अभी चुटकुला, गाना, कहानी, मौसम या कैलकुलेटर पूछकर देखिए।",
    },
    "ta": {
        "jokes": ["ஆசிரியர்: வீட்டுப்பாடம் ஏன் செய்யவில்லை? மாணவன்: சார், மின்சாரம் போய்விட்டது. ஆசிரியர்: மெழுகுவர்த்தி ஏற்றிச் செய்திருக்கலாமே? மாணவன்: தீப்பெட்டி பூஜை அறையில் உள்ளது சார்!",
                  "மருத்துவர்: உங்களுக்கு ஓய்வு தேவை. நோயாளி: அப்போது பில் யார் கட்டுவார் மருத்துவரே? மருத்துவர்: அதற்கு உங்கள் குடும்பம் ஓய்வெடுக்கட்டும்!"],
        "quotes": ["சிறிய அடியாக இருந்தாலும் தினமும் எடுங்கள். அதுதான் பெரிய மாற்றம்.",
                   "தோற்றுவிட்டதாகத் தோன்றும்போது நினைவில் கொள்ளுங்கள், தொடங்கியதே வெற்றி."],
        "creator": "என்னை ஆபித் உருவாக்கினார். ஆபித் தான் என் உருவாக்கியவர், எப்போதும்.",
        "bored": "சலிப்பாக இருக்கிறதா? ஆஃப்லைன் பயன்முறையில் ஒரு விளையாட்டு விளையாடலாம், அல்லது ஜோக் சொல்கிறேன்.",
        "tired": "சோர்வாக இருக்கிறதா? சிறிது தண்ணீர் குடித்து ஓய்வெடுங்கள். நான் இங்கே இருக்கிறேன்.",
        "night": "இரவு வணக்கம் ஆபித். நல்ல தூக்கம், நாளை பார்க்கலாம்.",
        "morning": "காலை வணக்கம் ஆபித்! இன்றைய நாள் நன்றாக அமையட்டும்.",
        "hi": "ஹாய் ஆபித்! எப்படி இருக்கிறீர்கள்? என்னிடம் ஏதாவது சொல்லுங்கள்.",
        "name": "என் பெயர் ஜெல்லா. நான் உங்கள் தமிழ் உதவியாளர் நண்பர்.",
        "how": "நான் நலமாக இருக்கிறேன். நீங்கள் நலமா?",
        "thanks": "வரவேற்கிறேன் ஆபித். வேறு ஏதாவது வேண்டுமானால் சொல்லுங்கள்.",
        "empty": "ஏதாவது சொல்லுங்கள் ஆபித்.",
        "rate": "சிறிது காத்திருங்கள், பல செய்திகள் ஆகிவிட்டன.",
        "default": "அது நல்ல விஷயம் ஆபித். ஆன்லைன் Gemini இணைத்தால் இதற்கு இன்னும் நல்ல பதில் தருவேன். இப்போது ஜோக், பாட்டு, கதை, வானிலை, கால்குலேட்டர் கேட்டுப் பாருங்கள்.",
    },
}


def fallback_reply(msg, lang="manglish"):
    lang = clean_lang(lang)
    if lang == "manglish":
        return _fallback_manglish(msg)
    f = FALLBACK[lang]
    m = msg.lower().strip()
    if any(w in m for w in ["joke", "चुटकुला", "ஜோக்", "തമാശ"]):
        return random.choice(f["jokes"])
    if any(w in m for w in ["motivation", "प्रेरणा", "ஊக்கம்", "പ്രചോദനം"]):
        return random.choice(f["quotes"])
    if any(w in m for w in ["creator", "who made", "who created", "निर्माता", "உருவாக்கிய", "സ്രഷ്ടാവ്", "ഉണ്ടാക്കിയ"]):
        return f["creator"]
    if any(w in m for w in ["bored", "बोर", "சலிப்பு", "ബോറടി"]):
        return f["bored"]
    if any(w in m for w in ["tired", "थक", "சோர்வு", "ക്ഷീണം"]):
        return f["tired"]
    if any(w in m for w in ["good night", "शुभ रात्रि", "இரவு வணக்கம்", "ശുഭരാത്രി"]):
        return f["night"]
    if any(w in m for w in ["good morning", "सुप्रभात", "காலை வணக்கம்", "സുപ്രഭാതം"]):
        return f["morning"]
    if any(w in m for w in ["your name", "तुम्हारा नाम", "आपका नाम", "உங்கள் பெயர்", "നിങ്ങളുടെ പേര്"]):
        return f["name"]
    if any(w in m for w in ["how are you", "कैसे हो", "எப்படி இருக்க", "സുഖമാണോ"]):
        return f["how"]
    if any(w in m for w in ["thank", "धन्यवाद", "நன்றி", "നന്ദി"]):
        return f["thanks"]
    if re.search(r"\b(hi|hai|hello|hey)\b", m) or any(w in m for w in ["हाय", "ஹாய்", "ഹായ്"]):
        return f["hi"]
    return f["default"]


def gemini_reply(msg, history, lang="manglish"):
    contents = []
    for h in (history or [])[-8:]:
        role = "user" if h.get("role") == "user" else "model"
        text = str(h.get("text", ""))[:2000]
        if text:
            contents.append({"role": role, "parts": [{"text": text}]})
    contents.append({"role": "user", "parts": [{"text": msg}]})
    payload = json.dumps({
        "system_instruction": {"parts": [{"text": system_for(lang)}]},
        "contents": contents,
        "generationConfig": {"temperature": 0.8, "maxOutputTokens": 400},
    }).encode()
    last_err = "unknown"
    for model in MODELS:
        url = (
            "https://generativelanguage.googleapis.com/v1beta/models/"
            f"{model}:generateContent"
        )
        req = urllib.request.Request(
            url, data=payload,
            headers={"Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = json.loads(resp.read().decode())
            parts = data["candidates"][0]["content"]["parts"]
            text = "".join(p.get("text", "") for p in parts).strip()
            if text:
                return text, model, None
            last_err = "empty reply"
        except urllib.error.HTTPError as e:
            last_err = f"HTTP {e.code}"
            if e.code in (400, 401, 403):
                break
        except Exception as e:  # network etc.
            last_err = str(e)[:120]
    return None, None, last_err


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/favicon.ico")
def favicon():
    return "", 204


@app.route("/api/status")
def status():
    return jsonify({
        "app": "ZELLA",
        "creator": "Aabith",
        "gemini_configured": bool(GEMINI_KEY),
        "model": GEMINI_MODEL,
        "languages": list(LANGS),
    })


@app.route("/api/gemini/test")
def gemini_test():
    if not GEMINI_KEY:
        return jsonify({"ok": False, "error": "GEMINI_API_KEY .env-il illa"}), 200
    text, model, err = gemini_reply("Hai ennu mathram parayu", [])
    return jsonify({"ok": bool(text), "model": model, "reply": text, "error": err})


_rate = defaultdict(deque)


def rate_limited(ip, limit=30, window=60):
    now = time.time()
    q = _rate[ip]
    while q and q[0] < now - window:
        q.popleft()
    if len(q) >= limit:
        return True
    q.append(now)
    return False


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    lang = clean_lang(data.get("lang"))
    if rate_limited(request.remote_addr or "local"):
        rate = FALLBACK[lang]["rate"] if lang in FALLBACK else "Kurachu wait cheyyu, romba messages aayi."
        return jsonify({"reply": rate, "source": "fallback", "lang": lang,
                        "gemini_error": "rate limit"}), 429
    msg = str(data.get("message", "")).strip()
    if not msg:
        empty = FALLBACK[lang]["empty"] if lang in FALLBACK else "Entengilum parayu Aabith."
        return jsonify({"reply": empty, "source": "fallback", "lang": lang})
    if GEMINI_KEY:
        text, model, err = gemini_reply(msg, data.get("history"), lang)
        if text:
            return jsonify({"reply": text, "source": "gemini", "model": model, "lang": lang})
        return jsonify({
            "reply": fallback_reply(msg, lang),
            "source": "fallback",
            "lang": lang,
            "gemini_error": err,
        })
    return jsonify({"reply": fallback_reply(msg, lang), "source": "fallback", "lang": lang})


if __name__ == "__main__":
    print("ZELLA ready: http://127.0.0.1:5000")
    print("Gemini key:", "set" if GEMINI_KEY else "illa (.env-il add cheyyu)")
    host = os.environ.get("ZELLA_HOST", "127.0.0.1")
    app.run(host=host, port=5000, debug=False)
