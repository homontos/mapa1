import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request

import urllib.parse

import h3
from shapely.geometry import Point, Polygon, shape
from shapely.ops import unary_union
from shapely.prepared import prep

GALAZ = "dane_gps"
RES = 4                              # rozmiar sześciokatow H3 (jak w GPSJam)
OKNO_S = 24 * 3600
MIN_AC = 2                           # pokazuj tylko komorki z co najmniej tyloma samolotami
NACP_ZLE = 8                         # NACp ponizej tej wartosci = niska dokladnosc nawigacji
CZAS_PETLI_S = 27 * 60
CO_S = 300
PROMIEN_NM = 250
KOLA = [(54.5, 12.5), (55.5, 19.5), (57.8, 23.5), (59.5, 24.5), (58.5, 17.5), (61.5, 20.5)]
ZRODLA = [
    ("adsb.lol", "https://api.adsb.lol/v2/point/{lat}/{lon}/{r}"),
    ("adsb.fi", "https://opendata.adsb.fi/api/v2/lat/{lat}/lon/{lon}/dist/{r}"),
    ("airplanes.live", "https://api.airplanes.live/v2/point/{lat}/{lon}/{r}"),
]
UA = "mapa-gps/1.0 (prywatny projekt niekomercyjny)"
repo = os.environ["GITHUB_REPOSITORY"]
token = os.environ["GH_TOKEN"]
start = time.time()
AKT = [0]
RECZNY_PL = [(14.20, 53.90), (14.15, 54.45), (14.55, 54.95), (15.10, 55.05), (16.00, 55.20), (17.00, 55.50),
             (18.10, 55.55), (18.60, 55.45), (19.20, 55.10), (19.50, 54.80), (19.35, 54.45), (19.30, 54.20),
             (18.50, 54.00), (16.00, 53.85)]


def obszar_polski():
    try:
        url = ("https://geo.vliz.be/geoserver/MarineRegions/wfs?service=WFS&version=1.0.0&request=GetFeature"
               "&typeName=MarineRegions:eez&outputFormat=application/json&srsName=EPSG:4326&CQL_FILTER="
               + urllib.parse.quote("territory1='Poland'"))
        zad = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(zad, timeout=60) as r:
            d = json.load(r)
        geo = [shape(f["geometry"]).buffer(0) for f in d.get("features", []) if f.get("geometry")]
        if geo:
            print("Obszar PL: Marine Regions (EEZ), obiektow:", len(geo))
            return unary_union(geo)
    except Exception as e:
        print("Blad Marine Regions:", type(e).__name__, str(e)[:80])
    print("Obszar PL: recznie narysowany (przyblizony)")
    return Polygon(RECZNY_PL)


def maska_ladu():
    try:
        with open("wybrzeze_baltyk.geojson", encoding="utf-8") as f:
            d = json.load(f)
        geo = [shape(x["geometry"]).buffer(0) for x in d.get("features", []) if x.get("geometry")]
        if geo:
            print("Maska ladu: obiektow", len(geo))
            return prep(unary_union(geo))
    except Exception as e:
        print("Brak maski ladu:", type(e).__name__, str(e)[:60])
    return None


PL = prep(obszar_polski())
LAD = maska_ladu()


def srodek(c):
    if hasattr(h3, "cell_to_latlng"):
        return h3.cell_to_latlng(c)
    return h3.h3_to_geo(c)

def sh(args, cwd=None):
    r = subprocess.run(args, cwd=cwd, capture_output=True, text=True)
    return r.returncode, r.stdout, r.stderr


def maskuj(t):
    return (t or "").replace(token, "***").strip()[:300]


def komorka(lat, lon):
    if hasattr(h3, "latlng_to_cell"):
        return h3.latlng_to_cell(lat, lon, RES)
    return h3.geo_to_h3(lat, lon, RES)


def obrys(c):
    if hasattr(h3, "cell_to_boundary"):
        return list(h3.cell_to_boundary(c))
    return list(h3.h3_to_geo_boundary(c))


def pobierz(url):
    zad = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(zad, timeout=45) as r:
        return json.load(r)


def kolo(lat, lon):
    for i in range(len(ZRODLA)):
        j = (AKT[0] + i) % len(ZRODLA)
        nazwa, szablon = ZRODLA[j]
        try:
            d = pobierz(szablon.format(lat=lat, lon=lon, r=PROMIEN_NM))
            AKT[0] = j
            return d.get("ac") or d.get("aircraft") or []
        except Exception as e:
            print("  blad", nazwa, type(e).__name__, str(e)[:60])
    return None


def runda(stan):
    teraz = int(time.time())
    widziane, ok_kol = {}, 0
    for lat, lon in KOLA:
        ac = kolo(lat, lon)
        time.sleep(1.3)
        if ac is None:
            continue
        ok_kol += 1
        for a in ac:
            hx = str(a.get("hex", "")).lower()
            la, lo, np_ = a.get("lat"), a.get("lon"), a.get("nac_p")
            typ = str(a.get("type", ""))
            if not hx or not isinstance(la, (int, float)) or not isinstance(lo, (int, float)):
                continue
            if not isinstance(np_, int) or isinstance(np_, bool):
                continue
            if "adsb" not in typ and not typ.startswith("adsr"):
                continue
            if a.get("alt_baro") == "ground":
                continue
            sp = a.get("seen_pos")
            if isinstance(sp, (int, float)) and sp > 60:
                continue
            widziane[hx] = (la, lo, np_)
    if not ok_kol:
        return False
    zle = 0
    for hx, (la, lo, np_) in widziane.items():
        k = stan["k"].setdefault(komorka(la, lo), {"g": {}, "b": {}})
        if np_ < NACP_ZLE:
            k["b"][hx] = teraz
            zle += 1
        else:
            k["g"][hx] = teraz
    prog = teraz - OKNO_S
    for c in list(stan["k"]):
        k = stan["k"][c]
        k["g"] = {h: t for h, t in k["g"].items() if t >= prog}
        k["b"] = {h: t for h, t in k["b"].items() if t >= prog}
        if not k["g"] and not k["b"]:
            del stan["k"][c]
    stan["t"] = teraz
    print("Kol:", ok_kol, "/", len(KOLA), "| samolotow z NACp:", len(widziane), "| niska dokladnosc:", zle,
          "| komorek w oknie 24 h:", len(stan["k"]))
    return True


def geojson(stan):
    feat = []
    for c, k in stan["k"].items():
        bad = len(k["b"])
        good = len([h for h in k["g"] if h not in k["b"]])
        tot = bad + good
        if tot < MIN_AC:
            continue
        la, lo = srodek(c)
        pt = Point(lo, la)
        if not PL.contains(pt) or (LAD is not None and LAD.contains(pt)):
            continue                                          # tylko polskie wody, bez ladu
        pct = 100.0 * max(0, bad - 1) / tot
        ring = [[x, y] for y, x in obrys(c)]
        ring.append(ring[0])
        feat.append({"type": "Feature", "properties": {"pct": round(pct, 1), "bad": bad, "total": tot},
                     "geometry": {"type": "Polygon", "coordinates": [ring]}})
    return {"type": "FeatureCollection", "t": stan.get("t", 0), "features": feat}


def publikuj(stan):
    tmp = tempfile.mkdtemp()
    with open(os.path.join(tmp, "gps_hex.geojson"), "w", encoding="utf-8") as f:
        json.dump(geojson(stan), f, separators=(",", ":"))
    with open(os.path.join(tmp, "gps_stan.json"), "w", encoding="utf-8") as f:
        json.dump(stan, f, separators=(",", ":"))
    kroki = [
        ["git", "init", "-q"],
        ["git", "config", "user.name", "github-actions"],
        ["git", "config", "user.email", "actions@users.noreply.github.com"],
        ["git", "add", "."],
        ["git", "commit", "-q", "-m", "Zaklocenia GPS"],
        ["git", "push", "-q", "--force", "https://x-access-token:" + token + "@github.com/" + repo + ".git",
         "HEAD:refs/heads/" + GALAZ],
    ]
    for k in kroki:
        kod, out, err = sh(k, cwd=tmp)
        if kod != 0:
            print("Blad publikacji (" + k[1] + "):", maskuj(err or out))
            shutil.rmtree(tmp, ignore_errors=True)
            return False
    shutil.rmtree(tmp, ignore_errors=True)
    return True


def wczytaj_stan():
    for proba in range(1, 4):
        kod, _, err = sh(["git", "fetch", "--depth=1", "origin", GALAZ])
        if kod == 0:
            kod2, out2, _ = sh(["git", "show", "FETCH_HEAD:gps_stan.json"])
            if kod2 == 0 and out2.strip().startswith("{"):
                print("Pobrano poprzedni stan.")
                return json.loads(out2)
            return {"k": {}, "t": 0}
        if "couldn't find remote ref" in (err or "").lower():
            print("Galaz", GALAZ, "jeszcze nie istnieje - zaczynam od nowa.")
            return {"k": {}, "t": 0}
        print("Blad pobierania stanu (proba", proba, "):", maskuj(err))
        time.sleep(10)
    sys.exit("Nie mozna pobrac poprzedniego stanu - przerywam, aby go nie nadpisac.")


stan = wczytaj_stan()
stan.setdefault("k", {})
udane, proby = 0, 0
while True:
    t0 = time.time()
    proby += 1
    print("--- Runda", proby, "---", flush=True)
    if runda(stan) and publikuj(stan):
        udane += 1
                g = geojson(stan)["features"]
        print("Opublikowano runde", proby, "| pol na mapie (polskie wody):", len(g),
              "| w tym >=2%:", sum(1 for x in g if x["properties"]["pct"] >= 2), flush=True)
    if time.time() - start + CO_S > CZAS_PETLI_S:
        break
    time.sleep(max(1, CO_S - (time.time() - t0)))

print("Podsumowanie: opublikowano", udane, "z", proby, "rund.")
if udane == 0:
    sys.exit("Zadna runda nie zostala opublikowana. Sprawdz linie 'blad' powyzej.")
