import json
import math

PLIK = "swiat.json"
BALT = "baltic-monitor.com"
KROK = {"kraj": 0.7, "region": 0.3, "miasto": 0.03}      # promien spirali w stopniach
SIATKA = 0.1                                              # wpisy blizej niz ok. 0,1 st. = jedno miejsce
MIN_ODL = 0.45                                            # Baltic Monitor: minimalna odleglosc znacznikow (stopnie)


def odl(a, b):
    return math.hypot(a[0] - b[0], (a[1] - b[1]) * math.cos(math.radians((a[0] + b[0]) / 2)))


with open(PLIK, encoding="utf-8") as f:
    baza = json.load(f)
zd = baza.get("zdarzenia", [])
for z in zd:
    z.setdefault("lat0", z["lat"])
    z.setdefault("lon0", z["lon"])

# ---------- Baltic Monitor: znaczniki oddalone od siebie ----------
baltic = [z for z in zd if z.get("z") == BALT]
zajete = [(z["lat"], z["lon"]) for z in baltic if z.get("poz")]
rozstawione = 0
for z in sorted([x for x in baltic if not x.get("poz")], key=lambda x: (x["t"], x["id"])):
    lat0, lon0 = z["lat0"], z["lon0"]
    k = 0
    while True:
        if k == 0:
            lat, lon = lat0, lon0
        else:
            kat = k * 2.399963
            r = 0.12 * math.sqrt(k)
            lat = lat0 + r * math.sin(kat)
            lon = lon0 + r * math.cos(kat) / max(0.3, math.cos(math.radians(lat0)))
        if all(odl((lat, lon), p) >= MIN_ODL for p in zajete) or k > 600:
            break
        k += 1
    z["lat"], z["lon"], z["poz"] = round(lat, 3), round(lon, 3), True
    zajete.append((z["lat"], z["lon"]))
    rozstawione += 1

# ---------- Pozostale wiadomosci ----------
reszta = [z for z in zd if z.get("z") != BALT]
grupy = {}
for z in reszta:
    klucz = (round(z["lat0"] / SIATKA), round(z["lon0"] / SIATKA))
    grupy.setdefault(klucz, []).append(z)

rozsuniete = 0
for lista in grupy.values():
    n = len(lista)
    if n == 1:
        z = lista[0]
        z["lat"], z["lon"] = z["lat0"], z["lon0"]
        z.pop("slot", None)
        continue
    for z in lista:
        z.setdefault("dok", "kraj" if n >= 5 else "region")
    rzad = {"kraj": 3, "region": 2, "miasto": 1}
    dok = max((z["dok"] for z in lista), key=lambda d: rzad.get(d, 2))
    krok = KROK.get(dok, 0.3)
    lat0 = lista[0]["lat0"]
    lon0 = lista[0]["lon0"]
    zaj = {z["slot"] for z in lista if isinstance(z.get("slot"), int)}
    wolny = 0
    for z in sorted(lista, key=lambda x: (x["t"], x["id"])):
        if isinstance(z.get("slot"), int) and z["slot"] >= 0:
            continue
        while wolny in zaj:
            wolny += 1
        z["slot"] = wolny
        zaj.add(wolny)
    for z in lista:
        i = z["slot"]
        if i == 0 and dok == "miasto":
            z["lat"], z["lon"] = lat0, lon0
            continue
        kat = i * 2.399963
        r = krok * math.sqrt(i + 1)
        dlat = r * math.sin(kat)
        dlon = r * math.cos(kat) / max(0.3, math.cos(math.radians(lat0)))
        z["lat"] = round(max(-85, min(85, lat0 + dlat)), 3)
        z["lon"] = round(((lon0 + dlon + 180) % 360) - 180, 3)
        rozsuniete += 1

with open(PLIK, "w", encoding="utf-8") as f:
    json.dump(baza, f, ensure_ascii=False, separators=(",", ":"))
print("Wpisow:", len(zd), "| Baltic Monitor: nowo rozstawionych", rozstawione, "z", len(baltic),
      "| pozostale: grup nakladajacych sie", sum(1 for l in grupy.values() if len(l) > 1),
      "| rozsunietych", rozsuniete)
