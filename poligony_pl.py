import json
import re
import urllib.parse
import urllib.request

from shapely.geometry import Polygon, mapping, shape
from shapely.ops import unary_union

WFS = "https://ows.emodnet-humanactivities.eu/wfs"
BBOX = "13.0,53.4,21.8,56.6"
UA = "mapa-poligony/1.0 (prywatny projekt niekomercyjny)"
FARMY_TYLKO_POLSKA = False          # True = farmy wiatrowe tylko w polskiej strefie; False = caly rejon, jak dotad
RECZNY_PL = [(14.20, 53.90), (14.15, 54.45), (14.55, 54.95), (15.10, 55.05), (16.00, 55.20), (17.00, 55.50),
             (18.10, 55.55), (18.60, 55.45), (19.20, 55.10), (19.50, 54.80), (19.35, 54.45), (19.30, 54.20),
             (18.50, 54.00), (16.00, 53.85)]


def pobierz(url):
    zad = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(zad, timeout=120) as r:
        return r.read()


def obszar_polski():
    try:
        url = ("https://geo.vliz.be/geoserver/MarineRegions/wfs?service=WFS&version=1.0.0&request=GetFeature"
               "&typeName=MarineRegions:eez&outputFormat=application/json&srsName=EPSG:4326&CQL_FILTER="
               + urllib.parse.quote("territory1='Poland'"))
        d = json.loads(pobierz(url))
        geo = [shape(f["geometry"]).buffer(0) for f in d.get("features", []) if f.get("geometry")]
        if geo:
            print("Obszar PL: Marine Regions (EEZ), obiektow:", len(geo))
            return unary_union(geo)
    except Exception as e:
        print("Blad Marine Regions:", type(e).__name__, str(e)[:80])
    print("Obszar PL: recznie narysowany (przyblizony) - wyniki moga zawierac skrawki sasiadow")
    return Polygon(RECZNY_PL)


def ksztalt(g):
    s = shape(g)
    if s.geom_type in ("Polygon", "MultiPolygon"):
        s = s.buffer(0)                                  # naprawa wielokatow; punkty i linie zostaja bez zmian
    return s


def wlasciwosci(f):
    return {k: v for k, v in (f.get("properties") or {}).items() if isinstance(v, (str, int, float)) and v != ""}


def pobierz_warstwe(nazwa):
    url = (WFS + "?service=WFS&version=1.0.0&request=GetFeature&typeName=" + urllib.parse.quote(nazwa) +
           "&outputFormat=application/json&srsName=EPSG:4326&bbox=" + BBOX + ",EPSG:4326")
    return json.loads(pobierz(url))


pl = obszar_polski()

cap = pobierz(WFS + "?SERVICE=WFS&VERSION=1.0.0&REQUEST=GetCapabilities").decode("utf-8", errors="replace")
nazwy = re.findall(r"<FeatureType[^>]*>\s*<Name>([^<]+)</Name>", cap)
print("Typow obiektow w WFS:", len(nazwy))

# ---------- Obszary wojskowe (tylko Polska) ----------
wojskowe = [n for n in nazwy if re.search(r"militar", n, re.I)][:4]
print("Warstwy wojskowe:", wojskowe)
wynik = []
for nazwa in wojskowe:
    try:
        d = pobierz_warstwe(nazwa)
    except Exception as e:
        print("Blad warstwy", nazwa, type(e).__name__, str(e)[:80])
        continue
    ile, typy = 0, {}
    for f in d.get("features", []):
        if not f.get("geometry"):
            continue
        pr = wlasciwosci(f)
        if pr.get("country") and pr.get("country") != "Poland":
            continue                                       # tylko obszary polskie
        try:
            czesc = ksztalt(f["geometry"]).intersection(pl)
        except Exception:
            continue
        if czesc.is_empty:
            continue
        if czesc.geom_type in ("Polygon", "MultiPolygon"):
            if czesc.area < 1e-5:
                continue
            czesc = czesc.simplify(0.0005)
        typy[czesc.geom_type] = typy.get(czesc.geom_type, 0) + 1
        wynik.append({"type": "Feature", "geometry": mapping(czesc),
                      "properties": {"rodzaj": pr.get("type_1"), "status": pr.get("status"),
                                     "kraj": pr.get("country"), "km2": pr.get("areakm"), "warstwa": nazwa}})
        ile += 1
    print("Warstwa", nazwa, "- obiektow w polskich wodach:", ile, "z", len(d.get("features", [])), typy)
with open("poligony_pl.geojson", "w", encoding="utf-8") as f:
    json.dump({"type": "FeatureCollection", "features": wynik}, f, ensure_ascii=False, separators=(",", ":"))
print("Zapisano obszarow wojskowych:", len(wynik))

# ---------- Farmy wiatrowe (obrysy) ----------
farmy = []
for nazwa in [n for n in nazwy if re.search(r"windfarmspoly", n, re.I)][:1]:
    try:
        d = pobierz_warstwe(nazwa)
    except Exception as e:
        print("Blad warstwy", nazwa, type(e).__name__, str(e)[:80])
        continue
    for i, f in enumerate(d.get("features", [])):
        if not f.get("geometry"):
            continue
        pr = wlasciwosci(f)
        if i == 0:
            print("  wlasciwosci farmy:", list(pr)[:15])
        try:
            g = ksztalt(f["geometry"])
            if FARMY_TYLKO_POLSKA:
                g = g.intersection(pl)
        except Exception:
            continue
        if g.is_empty or g.geom_type not in ("Polygon", "MultiPolygon"):
            continue
        g = g.simplify(0.0003)
        nazwa_f = next((str(pr[k]) for k in pr if re.search(r"name|nazwa", k, re.I)), None)
        moc = next((pr[k] for k in pr if re.search(r"power|mw", k, re.I)), None)
        turb = next((pr[k] for k in pr if re.search(r"turb", k, re.I)), None)
        farmy.append({"type": "Feature", "geometry": mapping(g),
                      "properties": {"nazwa": nazwa_f, "moc": moc, "turbiny": turb,
                                     "status": pr.get("status"), "kraj": pr.get("country")}})
    print("Warstwa", nazwa, "- farm z obrysem:", len(farmy), "z", len(d.get("features", [])))
with open("farmy_wiatrowe.geojson", "w", encoding="utf-8") as f:
    json.dump({"type": "FeatureCollection", "features": farmy}, f, ensure_ascii=False, separators=(",", ":"))
print("Zapisano farm wiatrowych:", len(farmy))
print("Przyklady:", [(x["properties"]["nazwa"], x["properties"]["kraj"], x["properties"]["status"]) for x in farmy[:6]])
