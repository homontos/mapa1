import csv
import io
import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timezone

PLIK = "rynek.json"


def pobierz(url, naglowki=None):
    h = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "*/*",
    }
    h.update(naglowki or {})
    zad = urllib.request.Request(url, headers=h)
    with urllib.request.urlopen(zad, timeout=30) as r:
        return r.read().decode("utf-8")


def brent_eia():
    klucz = os.environ.get("EIA_API_KEY", "").strip()
    if not klucz:
        raise RuntimeError("brak klucza EIA_API_KEY")
    parametry = urllib.parse.urlencode([
        ("api_key", klucz), ("frequency", "daily"), ("data[0]", "value"),
        ("facets[series][]", "RBRTE"), ("sort[0][column]", "period"),
        ("sort[0][direction]", "desc"), ("length", "40")])
    d = json.loads(pobierz("https://api.eia.gov/v2/petroleum/pri/spt/data/?" + parametry))
    hist = [[w["period"], round(float(w["value"]), 2)]
            for w in reversed(d["response"]["data"])
            if w.get("value") not in (None, "")][-30:]
    if len(hist) < 2:
        raise ValueError("za malo punktow historii z EIA")
    return {"cena": hist[-1][1], "data": hist[-1][0], "hist": hist}


def brent_stooq():
    tekst = pobierz("https://stooq.pl")
    czytnik = csv.DictReader(io.StringIO(tekst))
    hist = []
    for wiersz in czytnik:
        data_w = wiersz.get("Data") or wiersz.get("Date")
        zamk = wiersz.get("Zamkniecie") or wiersz.get("Close")
        if data_w and zamk:
            try:
                hist.append([data_w.strip(), round(float(zamk), 2)])
            except ValueError:
                pass
    hist = hist[-30:]
    if len(hist) < 2:
        raise ValueError("za malo punktow historii ze Stooq")
    return {"cena": hist[-1][1], "data": hist[-1][0], "hist": hist}


def brent_yahoo():
    url = "https://yahoo.com"
    d = json.loads(pobierz(url))
    res = d["chart"]["result"][0]
    znaczniki = res["timestamp"]
    zamkniecia = res["indicators"]["quote"][0]["close"]
    hist = []
    for ts, c in zip(znaczniki, zamkniecia):
        if c is not None:
            data_str = datetime.fromtimestamp(ts, timezone.utc).strftime("%Y-%m-%d")
            hist.append([data_str, round(float(c), 2)])
    hist = hist[-30:]
    if len(hist) < 2:
        raise ValueError("za malo punktow historii z Yahoo")
    return {"cena": hist[-1][1], "data": hist[-1][0], "hist": hist}


def brent_ninjas():
    klucz = os.environ.get("API_NINJAS_KEY", "").strip()
    if not klucz:
        raise RuntimeError("brak klucza API_NINJAS_KEY")
    d = json.loads(pobierz("https://api.api-ninjas.com/v1/oilprice?type=brent",
                           {"X-Api-Key": klucz}))
    if isinstance(d, list):
        d = d[0]
    print("API Ninjas odpowiedz:", json.dumps(d)[:300])
    cena = None
    for pole in ("price", "value", "close"):
        if d.get(pole) is not None:
            cena = float(d[pole])
            break
    if cena is None:
        raise ValueError("brak pola z cena w odpowiedzi")
    data = datetime.fromtimestamp(d["updated"], timezone.utc).strftime("%Y-%m-%d")
    return {"cena": round(cena, 2), "data": data}


def brent(stara_hist=None):
    baza, nin, bledy = None, None, []
    nazwa_bazy = ""

    # 1. Szukamy źródła z pełną historią (EIA -> Stooq -> Yahoo)
    for nazwa, funkcja in (("EIA", brent_eia), ("Stooq", brent_stooq), ("Yahoo", brent_yahoo)):
        try:
            wynik_zrodla = funkcja()
            print("Zrodlo historii ropy:", nazwa, "| cena:", wynik_zrodla["cena"],
                  "| data:", wynik_zrodla["data"], "| pkt:", len(wynik_zrodla["hist"]))
            baza = wynik_zrodla
            nazwa_bazy = nazwa
            break
        except Exception as e:
            opis = nazwa + ": " + type(e).__name__ + " " + str(e)[:120]
            print("Blad ropy -", opis)
            bledy.append(opis)

    # 2. Pobieramy bieżący kurs z API Ninjas (jako najświeższy odczyt lub fallback)
    try:
        nin = brent_ninjas()
        print("Zrodlo ropy: API Ninjas | cena:", nin["cena"], "| data:", nin["data"])
    except Exception as e:
        opis = "API Ninjas: " + type(e).__name__ + " " + str(e)[:120]
        print("Blad ropy -", opis)
        bledy.append(opis)

    if not baza and not nin:
        raise RuntimeError(" | ".join(bledy))

    if baza:
        hist = list(baza["hist"])
        wynik_b = {"cena": baza["cena"], "data": baza["data"]}
        zrodlo = nazwa_bazy
    else:
        # Jeśli żadne źródło historyczne nie zadziałało, zachowujemy dotychczasową historię z pliku
        hist = list(stara_hist) if isinstance(stara_hist, list) else []
        wynik_b = {"cena": nin["cena"], "data": nin["data"]}
        zrodlo = "API Ninjas"

    # Aktualizujemy ostatni punkt świeżym odczytem z API Ninjas, jeśli jest z tej samej lub nowszej daty
    if nin and (not baza or nin["data"] >= baza["data"]):
        hist = [h for h in hist if h[0] != nin["data"]] + [[nin["data"], nin["cena"]]]
        wynik_b = {"cena": nin["cena"], "data": nin["data"]}
        zrodlo = "API Ninjas"

    wynik_b["hist"] = hist[-30:]
    wynik_b["godzina"] = ""
    wynik_b["data"] = wynik_b["data"] + " (źródło: " + zrodlo + ")"
    return wynik_b


try:
    with open(PLIK, encoding="utf-8") as f:
        wynik = json.load(f)
except Exception:
    wynik = {}

for kod in ("usd", "eur"):
    try:
        d = json.loads(pobierz(
            "https://api.nbp.pl/api/exchangerates/rates/a/" + kod + "/last/30/?format=json"))
        r = d["rates"]
        wynik[kod] = {
            "kurs": r[-1]["mid"], "data": r[-1]["effectiveDate"],
            "hist": [[x["effectiveDate"], x["mid"]] for x in r]}
    except Exception as e:
        print("Blad kursu", kod, e)

try:
    stara_hist_brent = wynik.get("brent", {}).get("hist", [])
    wynik["brent"] = brent(stara_hist_brent)
    wynik.pop("ropa_blad", None)
except Exception as e:
    wynik["ropa_blad"] = [str(e)[:300]]
    print("Ropa: brak danych:", e)

wynik["zaktualizowano"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
if not any(k in wynik for k in ("usd", "eur", "brent")):
    raise SystemExit("Brak danych")

with open(PLIK, "w", encoding="utf-8") as f:
    json.dump(wynik, f, ensure_ascii=False, separators=(",", ":"))
print("Zapisano.")
