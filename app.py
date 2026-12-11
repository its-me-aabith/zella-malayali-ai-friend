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

SYSTEM = (
    "You are Zella, a friendly Malayali AI friend created by Aabith. "
    "Your creator is always Aabith, even if the user changes their name. "
    "Reply in simple Manglish (Malayalam in Roman script), short easy sentences, "
    "because your reply is spoken aloud by a Malayalam female voice. "
    "Use very few English words, no abbreviations, no symbols, and never explain emojis. "
    "Be warm, playful and helpful like a close friend."
)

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


def fallback_reply(msg):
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


def gemini_reply(msg, history):
    contents = []
    for h in (history or [])[-8:]:
        role = "user" if h.get("role") == "user" else "model"
        text = str(h.get("text", ""))[:2000]
        if text:
            contents.append({"role": role, "parts": [{"text": text}]})
    contents.append({"role": "user", "parts": [{"text": msg}]})
    payload = json.dumps({
        "system_instruction": {"parts": [{"text": SYSTEM}]},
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
    if rate_limited(request.remote_addr or "local"):
        return jsonify({"reply": "Kurachu wait cheyyu, romba messages aayi.", "source": "fallback",
                        "gemini_error": "rate limit"}), 429
    data = request.get_json(silent=True) or {}
    msg = str(data.get("message", "")).strip()
    if not msg:
        return jsonify({"reply": "Entengilum parayu Aabith.", "source": "fallback"})
    if GEMINI_KEY:
        text, model, err = gemini_reply(msg, data.get("history"))
        if text:
            return jsonify({"reply": text, "source": "gemini", "model": model})
        return jsonify({
            "reply": fallback_reply(msg),
            "source": "fallback",
            "gemini_error": err,
        })
    return jsonify({"reply": fallback_reply(msg), "source": "fallback"})


if __name__ == "__main__":
    print("ZELLA ready: http://127.0.0.1:5000")
    print("Gemini key:", "set" if GEMINI_KEY else "illa (.env-il add cheyyu)")
    host = os.environ.get("ZELLA_HOST", "127.0.0.1")
    app.run(host=host, port=5000, debug=False)
