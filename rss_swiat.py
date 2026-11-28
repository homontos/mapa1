import hashlib
import html
import json
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

PLIK = "swiat.json"
CACHE = "geokod_cache.json"
KANALY = [
    "https://defence-blog.com/feed/",
    "https://www.navalnews.com/feed/",
    "https://www.aljazeera.com/xml/rss/all.xml",
    "https://www.jpost.com/rss/rssfeedsfrontpage.aspx",
    "https://www.twz.com/feed",
    "http://feeds.bbci.co.uk/news/world/rss.xml",
    ["https://baltic-monitor.com/rss.pl.xml", "https://baltic-monitor.com/rss.en.xml"],
]
REGIONY = ["Europa Wschodnia", "Bliski Wschód", "Azja i Pacyfik", "Afryka", "Ameryki"]
KATEGORIE = ["rakieta", "dron", "starcie", "marynarka", "alarm", "inne"]
MAKS_NOWYCH = 40          # ile artykulow naraz wysylamy do AI
WSAD = 8                  # ile artykulow w jednym zapytaniu do AI
WSAD_ZNAKI = 9000         # i ile znakow lacznie
DNI = 7
DNI_BALTIC = 4
KLUCZ = os.environ.get("GEMINI_API_KEY", "").strip()
SLOWA = re.compile(
    r"missile|drone|uav|strike|attack|airstrike|military|army|navy|naval|warship|troops|shell|rocket|"
    r"offensive|ceasefire|fighter|submarine|artillery|houthi|hezbollah|hamas|idf|invasion|frigate|"
    r"destroyer|bomb|clash|battle|war\b|killed|soldier|defen[cs]e|"
    r"wojsk|dron|rakiet|granic|rosj|prowokacj|dywersj|okręt|armia|nato|eskalacj|obron",
    re.I)

if not KLUCZ:
    raise SystemExit("Brak sekretu GEMINI_API_KEY")


def pobierz(url, dane=None, naglowki=None):
    h = {"User-Agent": "Mozilla/5.0 (compatible; mapa-swiat/1.0; prywatny projekt niekomercyjny)"}
    h.update(naglowki or {})
    zad = urllib.request.Request(url, data=dane, headers=h)
    with urllib.request.urlopen(zad, timeout=60) as r:
        return r.read()


def tag(el):
    return el.tag.split("}")[-1]


def tekst(el, nazwy):
    for c in el:
        if tag(c) in nazwy and (c.text or "").strip():
            return c.text.strip()
    return ""


def czas(s):
    try:
        d = parsedate_to_datetime(s)
    except Exception:
        try:
            d = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except Exception:
            return int(time.time())
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return int(d.timestamp())


def czytaj(url):
    wynik = []
    korzen = ET.fromstring(pobierz(url))
    for el in korzen.iter():
        if tag(el) not in ("item", "entry"):
            continue
        link = tekst(el, ("link",))
        if not link:
            for c in el:
                if tag(c) == "link" and c.get("href"):
                    link = c.get("href")
        surowy = tekst(el, ("description", "summary", "content", "encoded"))
        opis = re.sub(r"<[^>]+>", " ", surowy)
        img = ""
        for c in el.iter():
            u = c.get("url") or ""
            typ = (c.get("type") or "") + (c.get("medium") or "")
            if tag(c) in ("thumbnail", "content", "enclosure") and u.startswith("https://") and (
                    tag(c) == "thumbnail" or "image" in typ or re.search(r"\.(jpe?g|png|webp)(\?|$)", u, re.I)):
                img = u
                break
        if not img:
            m = re.search(r'<img[^>]+src=["\'](https://[^"\']+)', surowy)
            if m:
                img = m.group(1)
        wynik.append({"tytul": tekst(el, ("title",)), "link": link.strip(), "opis": opis[:250], "img": img,
                      "t": czas(tekst(el, ("pubDate", "published", "updated", "date"))),
                      "z": urllib.parse.urlparse(url).netloc.replace("www.", "")})
    return wynik


def pelny_tekst(url):
    """Widoczny tekst strony wydania (do wyciagniecia kilku zdarzen z miejscami)."""
    try:
        h = pobierz(url).decode("utf-8", errors="replace")
        h = re.sub(r"(?is)<(script|style|nav|footer|header|svg)[^>]*>.*?</\1>", " ", h)
        t = re.sub(r"<[^>]+>", " ", h)
        t = re.sub(r"\s+", " ", html.unescape(t)).strip()
        time.sleep(1)
        return t[:3500]
    except Exception as e:
        print("  Blad pobierania wydania:", url[-40:], type(e).__name__)
        return ""


def lista_modeli():
    wymuszony = os.environ.get("GEMINI_MODEL", "").strip()
    if wymuszony:
        return [wymuszony]
    nazwy = []
    try:
        d = json.loads(pobierz("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=" + KLUCZ))
        nazwy = [m["name"].split("/")[-1] for m in d.get("models", [])
                 if "generateContent" in m.get("supportedGenerationMethods", [])]
        print("Dostepnych modeli z generateContent:", len(nazwy))
    except Exception as e:
        print("Nie udalo sie pobrac listy modeli:", type(e).__name__, str(e)[:100])
    zle = ("image", "tts", "audio", "live", "embedding", "vision", "robotics", "computer", "customtools", "omni")
    flash = [n for n in nazwy if "flash" in n and not any(z in n for z in zle)]
    pref = [n for n in ("gemini-flash-lite-latest", "gemini-flash-latest") if n in flash]
    reszta = sorted([n for n in flash if n not in pref], reverse=True)
    reszta.sort(key=lambda n: ("preview" in n or "exp" in n))
    wynik = pref + reszta
    if not wynik:
        wynik = ["gemini-flash-latest", "gemini-flash-lite-latest"]
    print("Modele do proby:", wynik[:5])
    return wynik[:5]


MODELE = None


def ai(pozycje):
    global MODELE
    if MODELE is None:
        MODELE = lista_modeli()
    lista = [{"i": i, "tytul": p["tytul"], "opis": p["opis"]} for i, p in enumerate(pozycje)]
    prompt = (
        "Dostajesz listę depesz prasowych. Dla każdej oceń, czy dotyczy działań militarnych (atak, rakiety, drony, "
        "starcia, ruchy wojsk lub okrętów, prowokacje, alarmy). Zwróć TYLKO tablicę JSON obiektów: "
        "{\"i\": numer depeszy, \"wojsk\": true/false, \"region\": jeden z " + json.dumps(REGIONY, ensure_ascii=False) +
        " (wybierz najbliższy), \"kraj\": nazwa kraju po polsku, \"kat\": jedna z " + json.dumps(KATEGORIE, ensure_ascii=False) +
        ", \"miejsce\": \"Miejscowość, Kraj\" po angielsku, \"tekst\": krótkie streszczenie po polsku w maksymalnie 2 zdaniach, "
        "własnymi słowami, bez cytowania}. ZASADY MIEJSCA: podaj NAJBARDZIEJ SZCZEGÓŁOWE miejsce wydarzenia z tekstu "
        "(miasto, miasteczko, baza wojskowa, port, przejście graniczne, cieśnina, konkretny akwen), np. \"Ludza, Latvia\" albo "
        "\"Narva, Estonia\". Samego kraju lub regionu użyj tylko wtedy, gdy w tekście naprawdę nie ma nic dokładniejszego. "
        "Jeśli jedna depesza (np. dzienny przegląd) opisuje KILKA zdarzeń w różnych miejscach, zwróć dla niej kilka osobnych "
        "obiektów z tym samym \"i\", każdy z własnym miejscem i własnym streszczeniem (maksymalnie 8). "
        "Przeglądy z Baltic Monitor mają region \"Europa Wschodnia\". Depesze: " + json.dumps(lista, ensure_ascii=False))
    ciało = json.dumps({"contents": [{"parts": [{"text": prompt}]}],
                        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2}}).encode()
    ostatni = None
    for idx, model in enumerate(MODELE):
        if idx > 0:
            time.sleep(4)
        url = ("https://generativelanguage.googleapis.com/v1beta/models/" + model +
               ":generateContent?key=" + KLUCZ)
        try:
            odp = json.loads(pobierz(url, ciało, {"Content-Type": "application/json"}))
            dane = json.loads(odp["candidates"][0]["content"]["parts"][0]["text"])
        except urllib.error.HTTPError as e:
            print("Model", model, "- blad HTTP", e.code)
            ostatni = e
            if e.code in (401, 403):
                break
            continue
        except Exception as e:
            print("Model", model, "- blad:", type(e).__name__, str(e)[:100])
            ostatni = e
            continue
        print("Uzyto modelu:", model)
        if isinstance(dane, dict):
            dane = next((v for v in dane.values() if isinstance(v, list)), [])
        return dane
    raise ostatni or RuntimeError("Brak dzialajacego modelu")


def dokladnosc(rank):
    if rank is None:
        return "region"
    if rank <= 4:
        return "kraj"
    if rank <= 12:
        return "region"
    return "miasto"


def geokoduj(miejsce, cache):
    """Zwraca ([lat, lon], dokladnosc) albo (None, None)."""
    w = cache.get(miejsce)
    if w:
        return [w[0], w[1]], (w[2] if len(w) > 2 else "region")
    if miejsce in cache and not w:
        return None, None
    time.sleep(1.1)
    try:
        d = json.loads(pobierz("https://nominatim.openstreetmap.org/search?" +
                               urllib.parse.urlencode({"q": miejsce, "format": "jsonv2", "limit": 1})))
        if d:
            dok = dokladnosc(d[0].get("place_rank"))
            cache[miejsce] = [float(d[0]["lat"]), float(d[0]["lon"]), dok]
        else:
            cache[miejsce] = None
    except Exception as e:
        print("Blad geokodowania", miejsce, str(e)[:80])
        return None, None
    w = cache[miejsce]
    return ([w[0], w[1]], w[2]) if w else (None, None)


def wczytaj(sciezka, domyslnie):
    try:
        with open(sciezka, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return domyslnie


dane_stare = wczytaj(PLIK, {"czas": int(time.time()), "zdarzenia": []})
stare = dane_stare.get("zdarzenia", [])
stary_czas = dane_stare.get("czas", int(time.time()))
znane = {z["id"].split("_")[0] for z in stare}
cache = wczytaj(CACHE, {})
teraz = int(time.time())

kandydaci = []
for wpis in KANALY:
    urls = wpis if isinstance(wpis, list) else [wpis]
    pozycje, uzyty = [], None
    for url in urls:
        try:
            pozycje = czytaj(url)
            uzyty = url
            if pozycje:
                break
        except Exception as e:
            print("Blad kanalu", url, type(e).__name__, str(e)[:80])
    if not uzyty:
        continue
    baltic = "baltic-monitor" in uzyty
    print("Kanal", uzyty.split("/")[2], "- artykulow:", len(pozycje))
    for p in pozycje[:(8 if baltic else 25)]:
        if baltic and p["t"] < teraz - DNI_BALTIC * 86400:
            continue
        pid = hashlib.sha1(p["link"].encode()).hexdigest()[:10]
        if not p["link"] or pid in znane:
            continue
        if baltic:
            pelny = pelny_tekst(p["link"])
            if pelny:
                p["opis"] = pelny
        elif not SLOWA.search(p["tytul"] + " " + p["opis"]):
            continue
        p["id"] = pid
        kandydaci.append(p)
        znane.add(pid)
kandydaci = sorted(kandydaci, key=lambda p: -p["t"])[:MAKS_NOWYCH]
print("Kandydatow do tlumaczenia:", len(kandydaci))
for p in kandydaci:
    print("  kandydat:", time.strftime("%d.%m %H:%M", time.gmtime(p["t"])), p["z"], "|", p["tytul"][:70])

# wsady: nie wiecej niz WSAD artykulow i WSAD_ZNAKI znakow
wsady, biez, zn = [], [], 0
for p in kandydaci:
    dl = len(p["opis"]) + len(p["tytul"])
    if biez and (len(biez) >= WSAD or zn + dl > WSAD_ZNAKI):
        wsady.append(biez)
        biez, zn = [], 0
    biez.append(p)
    zn += dl
if biez:
    wsady.append(biez)

nowe = []
ai_sukces = False
for nr, wsad in enumerate(wsady):
    if nr:
        time.sleep(4)
    try:
        wyniki = ai(wsad)
    except Exception as e:
        print("Blad AI (wsad", nr + 1, "):", type(e).__name__, str(e)[:200])
        continue
    ai_sukces = True
    licznik = {}
    for r in wyniki:
        i = r.get("i")
        if not isinstance(i, int) or i < 0 or i >= len(wsad):
            continue
        p = wsad[i]
        if not r.get("wojsk"):
            print("  odrzucone (nie wojskowe):", p["tytul"][:60])
            continue
        if r.get("region") not in REGIONY or not r.get("miejsce") or not r.get("tekst"):
            print("  odrzucone (region/miejsce):", r.get("region"), "|", r.get("miejsce"), "|", p["tytul"][:50])
            continue
        wsp, dok = geokoduj(r["miejsce"], cache)
        if not wsp:
            print("  odrzucone (brak wspolrzednych):", r["miejsce"], "|", p["tytul"][:50])
            continue
        n = licznik.get(p["id"], 0)
        licznik[p["id"]] = n + 1
        if n >= 8:
            continue
        wpis_id = p["id"] if n == 0 else p["id"] + "_" + str(n + 1)
        nowe.append({"id": wpis_id, "t": p["t"], "kraj": str(r.get("kraj", ""))[:40],
                     "reg": r["region"], "kat": r["kat"] if r.get("kat") in KATEGORIE else "inne",
                     "tekst": str(r["tekst"])[:300], "u": p["link"], "z": p["z"],
                     "lat": round(wsp[0], 3), "lon": round(wsp[1], 3), "dok": dok, "img": p.get("img", "")})
        print("  dodane (" + dok + "):", time.strftime("%d.%m %H:%M", time.gmtime(p["t"])), r["miejsce"], "|", p["tytul"][:50])

if kandydaci and not ai_sukces and not stare:
    raise SystemExit("Brak danych")

granica = int(time.time()) - DNI * 86400
wszystkie = sorted([z for z in stare + nowe if z["t"] >= granica], key=lambda z: -z["t"])
nowy_czas = int(time.time()) if (ai_sukces or not kandydaci) else stary_czas

with open(PLIK, "w", encoding="utf-8") as f:
    json.dump({"czas": nowy_czas, "zdarzenia": wszystkie}, f, ensure_ascii=False, separators=(",", ":"))
with open(CACHE, "w", encoding="utf-8") as f:
    json.dump(cache, f, ensure_ascii=False, separators=(",", ":"))
print("Nowych:", len(nowe), "| lacznie w 7 dniach:", len(wszystkie))
