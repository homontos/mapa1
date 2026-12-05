import hashlib
import html as htmllib
import io
import json
import math
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

STRONY = ["https://www.bhmw.gov.pl/warnings/current/", "https://bhmw.gov.pl/en/warnings/current/"]
PLIK = "zamkniecia.geojson"
CACHE = "zamkniecia_cache.json"
KLUCZ = os.environ.get("GEMINI_API_KEY", "").strip()
MAKS_NOWYCH = 25           # ile nowych dokumentow przetwarzamy w jednym przebiegu
WSAD = 4                   # dokumentow w jednym zapytaniu do AI
PRZEGLADARKA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/120.0 Safari/537.36")
TYPY = ["zamkniecie", "cwiczenia", "strzelania", "prace", "przeszkoda", "inne"]

if not KLUCZ:
    raise SystemExit("Brak sekretu GEMINI_API_KEY")


def pobierz(url, dane=None, naglowki=None, ua=PRZEGLADARKA, limit=None):
    h = {"User-Agent": ua}
    h.update(naglowki or {})
    zad = urllib.request.Request(url, data=dane, headers=h)
    with urllib.request.urlopen(zad, timeout=60) as r:
        return r.read(limit) if limit else r.read()


def czysty(h):
    t = htmllib.unescape(re.sub(r"<[^>]+>", " ", h))
    return re.sub(r"\s+", " ", t).strip()


def wczytaj(sciezka, domyslnie):
    try:
        with open(sciezka, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return domyslnie


# ---------- Strona BHMW ----------
adres, html = None, ""
for url in STRONY:
    try:
        html = pobierz(url).decode("utf-8", errors="replace")
        adres = url
        print("Strona BHMW:", url, "| dlugosc HTML:", len(html))
        break
    except Exception as e:
        print("Blad strony", url, type(e).__name__, str(e)[:80])
if not adres:
    raise SystemExit("Nie udalo sie pobrac strony BHMW")

linki, pdf = 0, []
for m in re.finditer(r'<a\b[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', html, re.S | re.I):
    href = urllib.parse.urljoin(adres, htmllib.unescape(m.group(1)))
    linki += 1
    if re.search(r"\.pdf(\?|#|$)", href, re.I) and href not in [p[0] for p in pdf]:
        pdf.append((href, czysty(m.group(2))[:120]))
print("Linkow na stronie:", linki, "| PDF:", len(pdf))
for p in pdf[:5]:
    print("  PDF:", p[0][-70:], "|", p[1][:50])
tekst_strony = czysty(re.sub(r"(?is)<(script|style|nav|footer|header|svg)[^>]*>.*?</\1>", " ", html))
print("Tekst strony:", len(tekst_strony), "znakow. Poczatek:", tekst_strony[:200])
print("Skrypty strony:", re.findall(r'<script[^>]+src=["\']([^"\']+)', html)[:10])
print("Adresy danych w HTML:", list(dict.fromkeys(re.findall(
    r"""["'](\S*?(?:\.geojson|\.json|/api/|/wms|wfs)[^"'\s]*)["']""", html, re.I)))[:12])
print("Znaczniki/wspolrzedne w HTML:", len(re.findall(r"lat(?:itude)?['\"]?\s*[:=]", html, re.I)),
      "| Leaflet/marker:", len(re.findall(r"marker|L\.map|ol\.Map|maplibre", html, re.I)))
_n = 0
for blok in re.findall(r"(?is)<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", html):
    if re.search(r"\bL\.|marker|leaflet", blok, re.I) and _n < 3:
        _n += 1
        print("Skrypt inline (", len(blok), "znakow):", re.sub(r"\s+", " ", blok)[:700])
cache = wczytaj(CACHE, {})
teraz = datetime.now(timezone.utc)

# ---------- Dokumenty do przetworzenia ----------
dokumenty = []                 # (klucz, tresc)
klucze_aktualne = set()
if pdf:
    for href, opis in pdf:
        klucz = "pdf:" + href
        klucze_aktualne.add(klucz)
        if klucz in cache or len(dokumenty) >= MAKS_NOWYCH:
            continue
        try:
            from pypdf import PdfReader
            dane = pobierz(href, limit=4_000_000)
            tr = "\n".join((p.extract_text() or "") for p in PdfReader(io.BytesIO(dane)).pages[:3])
            tr = re.sub(r"[ \t]+", " ", tr).strip()[:3500]
        except Exception as e:
            print("  Blad PDF:", href[-50:], type(e).__name__, str(e)[:60])
            continue
        if len(tr) < 40:
            print("  PDF bez tekstu:", href[-50:])
            cache[klucz] = {"t": int(time.time()), "w": []}
            continue
        dokumenty.append((klucz, (opis + "\n" + tr)[:3800], href))
        time.sleep(1)
elif len(tekst_strony) > 200:
    klucz = "tekst:" + hashlib.sha1(tekst_strony.encode()).hexdigest()[:12]
    klucze_aktualne.add(klucz)
    if klucz not in cache:
        dokumenty.append((klucz, tekst_strony[:12000], adres))
print("Nowych dokumentow do AI:", len(dokumenty))


# ---------- Gemini ----------
def modele():
    nazwy = []
    try:
        d = json.loads(pobierz("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=" + KLUCZ))
        nazwy = [m["name"].split("/")[-1] for m in d.get("models", [])
                 if "generateContent" in m.get("supportedGenerationMethods", [])]
    except Exception as e:
        print("Lista modeli niedostepna:", type(e).__name__)
    zle = ("image", "tts", "audio", "live", "embedding", "vision", "robotics", "computer", "customtools", "omni")
    flash = [n for n in nazwy if "flash" in n and not any(z in n for z in zle)]
    pref = [n for n in ("gemini-flash-lite-latest", "gemini-flash-latest") if n in flash]
    reszta = sorted([n for n in flash if n not in pref], reverse=True)
    reszta.sort(key=lambda n: ("preview" in n or "exp" in n))
    return (pref + reszta or ["gemini-flash-latest", "gemini-flash-lite-latest"])[:5]


MODELE = modele()


def ai(partia):
    lista = [{"i": i, "tresc": d[1]} for i, d in enumerate(partia)]
    prompt = (
        "Dzisiaj jest " + teraz.strftime("%Y-%m-%d %H:%M") + " UTC. Dostajesz treści ostrzeżeń nawigacyjnych dla polskich obszarów "
        "morskich (Bałtyk). Czasy w ostrzeżeniach (DTG, np. 051200 UTC DEC 26 = 5 grudnia 2026, 12:00) są w UTC. Dla każdego "
        "dokumentu wypisz WSZYSTKIE zawarte w nim ostrzeżenia dotyczące zamknięcia lub ograniczenia akwenu, ćwiczeń, strzelań, "
        "prac, przeszkód. Zwróć TYLKO tablicę JSON obiektów: {\"i\": numer dokumentu, \"typ\": jeden z " +
        json.dumps(TYPY) + ", \"tytul\": krótki tytuł po polsku (do 60 znaków), \"tekst\": opis po polsku w 1-2 zdaniach, "
        "\"od\": \"YYYY-MM-DDTHH:MMZ\" lub null, \"do\": \"YYYY-MM-DDTHH:MMZ\" lub null, \"punkty\": [[szerokość, długość], ...] "
        "w stopniach dziesiętnych (N i E dodatnie; zamień zapis 54-35.2N 018-47.1E na 54.5867, 18.7850) w kolejności wierzchołków "
        "obszaru albo jeden punkt, \"promien_nm\": liczba mil morskich, jeśli ostrzeżenie podaje punkt i promień, inaczej null}. "
        "Nie wymyślaj współrzędnych: jeśli ich nie ma w treści, daj pustą listę punktów. Dokumenty: " + json.dumps(lista, ensure_ascii=False))
    ciało = json.dumps({"contents": [{"parts": [{"text": prompt}]}],
                        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.1}}).encode()
    ostatni = None
    for idx, model in enumerate(MODELE):
        if idx:
            time.sleep(4)
        try:
            odp = json.loads(pobierz("https://generativelanguage.googleapis.com/v1beta/models/" + model +
                                     ":generateContent?key=" + KLUCZ, ciało, {"Content-Type": "application/json"}))
            dane = json.loads(odp["candidates"][0]["content"]["parts"][0]["text"])
            print("Uzyto modelu:", model)
            if isinstance(dane, dict):
                dane = next((v for v in dane.values() if isinstance(v, list)), [])
            return dane
        except urllib.error.HTTPError as e:
            print("Model", model, "- blad HTTP", e.code)
            ostatni = e
            if e.code in (401, 403):
                break
        except Exception as e:
            print("Model", model, "- blad:", type(e).__name__, str(e)[:80])
            ostatni = e
    raise ostatni or RuntimeError("Brak dzialajacego modelu")


def geometria(pkt, promien):
    p = []
    for q in pkt or []:
        try:
            la, lo = float(q[0]), float(q[1])
        except (TypeError, ValueError, IndexError):
            continue
        if 50 <= la <= 66.5 and 8 <= lo <= 32:           # tylko rejon Baltyku
            p.append([lo, la])
    if not p:
        return None
    if len(p) >= 3:
        return {"type": "Polygon", "coordinates": [p + [p[0]]]}
    try:
        r = float(promien) * 1.852
    except (TypeError, ValueError):
        r = 0
    if 0 < r < 300 and len(p) >= 1:
        lo0, la0 = p[0]
        kolo = [[lo0 + r / (111.32 * math.cos(math.radians(la0))) * math.cos(a * math.pi / 16),
                 la0 + r / 110.57 * math.sin(a * math.pi / 16)] for a in range(32)]
        return {"type": "Polygon", "coordinates": [kolo + [kolo[0]]]}
    if len(p) == 2:
        return {"type": "LineString", "coordinates": p}
    return {"type": "Point", "coordinates": p[0]}

def numer_on(href):
    m = re.search(r"ON_PL(\d+)_(\d{4})", href or "")
    return ("PL " + m.group(1) + "/" + m.group(2)) if m else ""
for i in range(0, len(dokumenty), WSAD):
    partia = dokumenty[i:i + WSAD]
    try:
        wynik = ai(partia)
    except Exception as e:
        print("Blad AI:", type(e).__name__, str(e)[:150])
        continue
    zebrane = {d[0]: [] for d in partia}
    for r in wynik:
        n = r.get("i")
        if not isinstance(n, int) or not (0 <= n < len(partia)):
            continue
        g = geometria(r.get("punkty"), r.get("promien_nm"))
        if not g:
            print("  bez wspolrzednych:", str(r.get("tytul"))[:60])
            continue
        klucz, _, href = partia[n]
        zebrane[klucz].append({"type": "Feature", "geometry": g, "properties": {
            "id": hashlib.sha1((klucz + str(r.get("tytul"))).encode()).hexdigest()[:10],
            "numer": numer_on(partia[n][2]),
            "typ": r.get("typ") if r.get("typ") in TYPY else "inne",
            "tytul": str(r.get("tytul") or "Ostrzeżenie nawigacyjne")[:80],
            "tekst": str(r.get("tekst") or "")[:300], "od": r.get("od"), "do": r.get("do"), "url": href}})
        print("  dodane:", numer_on(partia[n][2]), str(r.get("tytul"))[:50], "|", g["type"], "| punktow:",
              len(r.get("punkty") or []), "|", r.get("od"), "->", r.get("do"))
    for klucz, feats in zebrane.items():
        cache[klucz] = {"t": int(time.time()), "w": feats}
    time.sleep(4)


# ---------- Zapis ----------
def data(s):
    try:
        d = datetime.fromisoformat(str(s).replace("Z", "+00:00"))
        return d if d.tzinfo else d.replace(tzinfo=timezone.utc)
    except Exception:
        return None


def id_strefy(tytul):
    t = str(tytul or "")
    m = re.search(r"\bS[- ]?(\d{1,2}[A-Za-z]?)\b", t) or re.search(r"[Ss]tref\w*\s+(?:nr\.?\s*)?(\d{1,2}[A-Za-z]?)\b", t)
    return m.group(1).upper() if m else None


wszystkie = []
for klucz in klucze_aktualne:
    for f in (cache.get(klucz) or {}).get("w", []):
        wszystkie.append(json.loads(json.dumps(f)))          # kopia, cache zostaje bez zmian

GLOWNE = ("zamkniecie", "cwiczenia", "strzelania")
stale = {}
for f in wszystkie:
    p = f["properties"]
    if p.get("typ") in GLOWNE and not p.get("od") and not p.get("do") and f["geometry"]["type"] == "Polygon":
        p["typ"] = "strefa"                                  # stały opis strefy okresowo zamykanej
        zid = id_strefy(p.get("tytul"))
        if zid:
            stale[zid] = f["geometry"]

wyjscie, polaczone = [], 0
for f in wszystkie:
    p = f["properties"]
    od, do = data(p.get("od")), data(p.get("do"))
    if p.get("typ") == "strefa":
        p["stat"] = "stala"
        wyjscie.append(f)
        continue
    if do and do < teraz - timedelta(hours=6):
        continue
    if od and od > teraz + timedelta(days=7):
        continue
    p["stat"] = "planowane" if (od and od > teraz) else "aktywne"
    if p.get("typ") in GLOWNE and f["geometry"]["type"] != "Polygon":
        zid = id_strefy(p.get("tytul"))
        if zid and zid in stale:
            f["geometry"] = stale[zid]
            p["z_poligonu"] = 1
            polaczone += 1
    wyjscie.append(f)

cache = {k: v for k, v in cache.items() if k in klucze_aktualne}
with open(CACHE, "w", encoding="utf-8") as f:
    json.dump(cache, f, ensure_ascii=False, separators=(",", ":"))
with open(PLIK, "w", encoding="utf-8") as f:
    json.dump({"type": "FeatureCollection", "t": int(time.time()), "zrodlo": adres, "features": wyjscie},
              f, ensure_ascii=False, separators=(",", ":"))
print("Strefy stale:", len(stale), "| zamkniecia polaczone z obrysem strefy:", polaczone)
print("Na mapie:", len(wyjscie), "| stale:", sum(1 for x in wyjscie if x["properties"]["stat"] == "stala"),
      "| aktywne:", sum(1 for x in wyjscie if x["properties"]["stat"] == "aktywne"),
      "| planowane:", sum(1 for x in wyjscie if x["properties"]["stat"] == "planowane"))
