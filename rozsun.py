import json
import math

PLIK = "swiat.json"
KROK = {"kraj": 0.7, "region": 0.3, "miasto": 0.03}      # promien spirali w stopniach
SIATKA = 0.1                                              # wpisy bliżej niż ok. 0,1° uznajemy za jedno miejsce

with open(PLIK, encoding="utf-8") as f:
    baza = json.load(f)
zd = baza.get("zdarzenia", [])

grupy = {}
for z in zd:
    z.setdefault("lat0", z["lat"])
    z.setdefault("lon0", z["lon"])
    klucz = (round(z["lat0"] / SIATKA), round(z["lon0"] / SIATKA))
    grupy.setdefault(klucz, []).append(z)

rozsuniete = 0
for lista in grupy.values():
    lista.sort(key=lambda z: z["id"])
    n = len(lista)
    if n == 1:
        lista[0]["lat"], lista[0]["lon"] = lista[0]["lat0"], lista[0]["lon0"]
        continue
    # stare wpisy bez poziomu dokladnosci: duze skupiska to najpewniej srodek kraju
    for z in lista:
        z.setdefault("dok", "kraj" if n >= 5 else "region")
    rzad = {"kraj": 3, "region": 2, "miasto": 1}
    dok = max((z["dok"] for z in lista), key=lambda d: rzad.get(d, 2))
    krok = KROK.get(dok, 0.3)
    lat0 = sum(z["lat0"] for z in lista) / n
    lon0 = sum(z["lon0"] for z in lista) / n
    for i, z in enumerate(lista):
        if i == 0 and n > 1 and dok == "miasto":
            z["lat"], z["lon"] = round(lat0, 3), round(lon0, 3)
            continue
        kat = i * 2.399963                                # kat zlotego podzialu
        r = krok * math.sqrt(i + 1)
        dlat = r * math.sin(kat)
        dlon = r * math.cos(kat) / max(0.3, math.cos(math.radians(lat0)))
        z["lat"] = round(max(-85, min(85, lat0 + dlat)), 3)
        z["lon"] = round(((lon0 + dlon + 180) % 360) - 180, 3)
        rozsuniete += 1

with open(PLIK, "w", encoding="utf-8") as f:
    json.dump(baza, f, ensure_ascii=False, separators=(",", ":"))
print("Wpisow:", len(zd), "| grup nakladajacych sie:", sum(1 for l in grupy.values() if len(l) > 1),
      "| rozsunietych:", rozsuniete)
