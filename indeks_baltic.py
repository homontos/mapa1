import html
import json
import re
import urllib.request
from datetime import datetime, timezone

URL = "https://baltic-monitor.com/pl/"
PLIK = "indeks_baltic.json"
POZIOMY = ["bardzo wysoki", "podwyższony", "podwyzszony", "umiarkowany", "wysoki", "niski", "krytyczny",
           "ostrzegawczy", "napięty", "napiety"]


def pobierz(url):
    zad = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (compatible; mapa-indeks/1.0; prywatny projekt niekomercyjny)"})
    with urllib.request.urlopen(zad, timeout=60) as r:
        return r.read().decode("utf-8", errors="replace")


def liczba(s):
    return float(str(s).replace(",", ".").replace("−", "-").replace("–", "-").replace(" ", ""))


try:
    with open(PLIK, encoding="utf-8") as f:
        stare = json.load(f)
except Exception:
    stare = {}

surowe = pobierz(URL)
bez = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", surowe)
tekst = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", bez)))

# ---------- bieżaca wartosc ----------
m = re.search(r"(\d{1,2}[,.]\d)\s*/\s*10", tekst) or re.search(r"(\d{1,2}[,.]\d)\s*/\s*10", surowe)
aktualny = liczba(m.group(1)) if m else None
poczatek = m.end() if m else 0

# ---------- poziom slowny ----------
poziom = ""
fragment = tekst[max(0, poczatek - 200): poczatek + 400].lower()
for p in POZIOMY:
    if p in fragment:
        poziom = p
        break

# ---------- zmiana ----------
zmiana = None
mz = re.search(r"([↑↓→▲▼])\s*([+\-−–]?\s?\d[,.]\d)", tekst[max(0, poczatek - 100): poczatek + 300])
if mz:
    try:
        zmiana = abs(liczba(mz.group(2)))
        if mz.group(1) in "↓▼" or mz.group(2).strip()[0] in "-−–":
            zmiana = -zmiana
    except ValueError:
        zmiana = None

# ---------- seria dzienna ----------
seria = {}
for zr in (surowe, tekst):
    for d, v in re.findall(r"(\d{4}-\d{2}-\d{2})\s*[:=]\s*(\d{1,2}[,.]\d)", zr):
        seria[d] = liczba(v)
    for d, v in re.findall(r'"(?:date|d|data)"\s*:\s*"(\d{4}-\d{2}-\d{2})"\s*,\s*"(?:value|v|index|wartosc)"\s*:\s*(\d+(?:\.\d+)?)', zr):
        seria[d] = float(v)
for d, v in (stare.get("seria") or []):
    seria.setdefault(d, v)

if aktualny is None and seria:
    aktualny = seria[sorted(seria)[-1]]
if aktualny is None:
    print("Nie znaleziono wartosci indeksu. Poczatek tekstu strony:", tekst[:300])
    raise SystemExit("Brak indeksu na stronie")
dzis = datetime.now(timezone.utc).strftime("%Y-%m-%d")
if not seria:
    seria[dzis] = aktualny

lista = [[d, seria[d]] for d in sorted(seria)][-400:]
if zmiana is None and len(lista) >= 2:
    zmiana = round(lista[-1][1] - lista[-2][1], 1)

wynik = {"czas": datetime.now(timezone.utc).isoformat(timespec="seconds"), "aktualny": aktualny,
         "poziom": poziom or stare.get("poziom", ""), "zmiana": zmiana, "seria": lista, "zrodlo": URL}
with open(PLIK, "w", encoding="utf-8") as f:
    json.dump(wynik, f, ensure_ascii=False, separators=(",", ":"))
print("Indeks:", aktualny, "| poziom:", poziom or "(nie znaleziono)", "| zmiana:", zmiana,
      "| punktow serii:", len(lista), "(", lista[0][0], "->", lista[-1][0], ")")
