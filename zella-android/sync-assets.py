#!/usr/bin/env python3
"""Copy the ZELLA web UI into Android assets, adapted for offline APK use.
Source of truth stays ../zella-app/ — never reads .env or any key."""
import pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent
APP = ROOT.parent / "zella-app"
ASSETS = ROOT / "assets"

def main():
    html = (APP / "templates" / "index.html").read_text(encoding="utf-8")
    # relative asset paths for file:///android_asset/
    html = html.replace('href="/static/', 'href="static/')
    html = html.replace('src="/static/', 'src="static/')
    # face-api CDN needs internet; face flow already fails gracefully without it
    html = "\n".join(l for l in html.splitlines() if "face-api" not in l)
    # Android glue must load before app.js
    html = html.replace('<script src="static/app.js"></script>',
                        '<script src="android.js"></script>\n'
                        '<script src="static/app.js"></script>')
    assert "android.js" in html and "/static/" not in html, "asset path patch failed"
    ASSETS.mkdir(parents=True, exist_ok=True)
    (ASSETS / "index.html").write_text(html, encoding="utf-8")

    js = (APP / "static" / "app.js").read_text(encoding="utf-8")
    js = js.replace('src="/static/zella-avatar.jpg"', 'src="static/zella-avatar.jpg"')
    js = js.replace("src='/static/zella-avatar.jpg'", "src='static/zella-avatar.jpg'")
    (ASSETS / "static").mkdir(exist_ok=True)
    (ASSETS / "static" / "app.js").write_text(js, encoding="utf-8")
    shutil.copy(APP / "static" / "style.css", ASSETS / "static" / "style.css")
    shutil.copy(APP / "static" / "zella-avatar.jpg", ASSETS / "static" / "zella-avatar.jpg")
    shutil.copy(ROOT / "android.js", ASSETS / "android.js")
    shutil.copy(APP / "LICENSE", ASSETS / "LICENSE.txt")
    print("assets synced:", sorted(str(p.relative_to(ASSETS)) for p in ASSETS.rglob("*") if p.is_file()))

if __name__ == "__main__":
    sys.exit(main())
