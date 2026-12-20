(function () {
  var lewa = document.getElementById("lewa");
  if (!lewa) return;
  var TYTUL = "Kalkulator znosu (SAR)";
  var PRAD_KIERUNEK_DOKAD = true;     // true: kierunek pradu = dokad plynie (standard); false: skad (zmien, jesli strzalki wygladaja odwrotnie)
  var R_NM = 3440.065;
  var PROFILE = [
    { n: "Duży statek / tankowiec (znos 1,5% wiatru)", k: 0.015, a: 15 },
    { n: "Mała łódź / jacht (znos 3% wiatru)", k: 0.03, a: 20 },
    { n: "Ponton / tratwa (znos 4,5% wiatru)", k: 0.045, a: 25 }
  ];
  var KIER = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  var S = { lat: null, lon: null, p: 1, h: 6, wybor: false };
  var LAD = null, ladProba = false, podgladTok = 0;
  var dane = { type: "FeatureCollection", features: [] };

  // ---------- Matematyka ----------
  function rad(x) { return x * Math.PI / 180; }
  function deg(x) { return x * 180 / Math.PI; }
  function dest(lat, lon, az, nm) {
    var d = nm / R_NM, b = rad(az), f1 = rad(lat), l1 = rad(lon);
    var f2 = Math.asin(Math.sin(f1) * Math.cos(d) + Math.cos(f1) * Math.sin(d) * Math.cos(b));
    var l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(f1), Math.cos(d) - Math.sin(f1) * Math.sin(f2));
    return [((deg(l2) + 540) % 360) - 180, deg(f2)];
  }
  function odl(la1, lo1, la2, lo2) {
    var f1 = rad(la1), f2 = rad(la2), df = f2 - f1, dl = rad(lo2 - lo1);
    var a = Math.sin(df / 2) * Math.sin(df / 2) + Math.cos(f1) * Math.cos(f2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * R_NM * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function azym(la1, lo1, la2, lo2) {
    var f1 = rad(la1), f2 = rad(la2), dl = rad(lo2 - lo1);
    var y = Math.sin(dl) * Math.cos(f2), x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
    return (deg(Math.atan2(y, x)) + 360) % 360;
  }
  function nazwaKier(d) { return KIER[Math.round(d / 45) % 8]; }
  function f1(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }
  function liczba(s) { return parseFloat(String(s).replace(",", ".")); }
  function fmtLat(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "N" : "S"); }
  function fmtLon(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "E" : "W"); }
  function wspTxt(lon, lat) { return "φ " + fmtLat(lat) + ", λ " + fmtLon(lon); }

  // ---------- Dane z Open-Meteo ----------
  function pobierz(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function klucz(t) { return Math.floor(t / 3600000); }
  function najblizszy(rek, kl) {
    for (var d = 1; d <= 3; d++) { if (rek[kl - d]) return rek[kl - d]; if (rek[kl + d]) return rek[kl + d]; }
    return null;
  }
  function seria(lat, lon, godz) {
    var dni = Math.min(92, Math.ceil(godz / 24) + 1);
    var poz = "latitude=" + lat.toFixed(4) + "&longitude=" + lon.toFixed(4) + "&past_days=" + dni + "&forecast_days=1&timezone=UTC";
    var wiatr = pobierz("https://api.open-meteo.com/v1/forecast?" + poz +
      "&hourly=wind_speed_10m,wind_direction_10m&wind_speed_unit=kn");
    var morze = pobierz("https://marine-api.open-meteo.com/v1/marine?" + poz +
      "&hourly=wave_height,ocean_current_velocity,ocean_current_direction").catch(function () { return null; });
    return Promise.all([wiatr, morze]).then(function (w) {
      var rek = {}, h = w[0].hourly, i, prad = false;
      for (i = 0; i < h.time.length; i++) {
        var s = h.wind_speed_10m[i], d = h.wind_direction_10m[i];
        if (s == null || d == null) continue;
        var tow = rad(d + 180);
        rek[klucz(Date.parse(h.time[i] + "Z"))] = { u: s * Math.sin(tow), v: s * Math.cos(tow), cu: 0, cv: 0, fala: null };
      }
      if (w[1] && w[1].hourly && w[1].hourly.time) {
        var m = w[1].hourly, jed = (w[1].hourly_units || {}).ocean_current_velocity || "km/h";
        var fk = /m\/s/.test(jed) ? 1.94384 : (/mph/.test(jed) ? 0.868976 : (/^(kn|kt)/.test(jed) ? 1 : 1 / 1.852));
        for (i = 0; i < m.time.length; i++) {
          var r = rek[klucz(Date.parse(m.time[i] + "Z"))];
          if (!r) continue;
          if (m.wave_height && m.wave_height[i] != null) r.fala = m.wave_height[i];
          var c = m.ocean_current_velocity ? m.ocean_current_velocity[i] : null;
          var cd = m.ocean_current_direction ? m.ocean_current_direction[i] : null;
          if (c != null && cd != null) {
            var kier = rad(PRAD_KIERUNEK_DOKAD ? cd : cd + 180), ck = c * fk;
            r.cu = ck * Math.sin(kier);
            r.cv = ck * Math.cos(kier);
            prad = true;
          }
        }
      }
      return { rek: rek, prad: prad };
    });
  }

  // ---------- Symulacja godzina po godzinie (metoda Eulera) ----------
  function symuluj(lat0, lon0, godz, k, serie) {
    var start = Date.now() - godz * 3600000, lat = lat0, lon = lon0, sc = [[lon, lat]];
    var sw = 0, sp = 0, sf = 0, nf = 0, n = 0;
    for (var i = 0; i < godz; i++) {
      var kl = klucz(start + i * 3600000), u = 0, v = 0, cu = 0, cv = 0, m = 0;
      for (var j = 0; j < serie.length; j++) {
        var r = serie[j].rek[kl] || najblizszy(serie[j].rek, kl);
        if (!r) continue;
        u += r.u; v += r.v; cu += r.cu; cv += r.cv; m++;
        if (r.fala != null) { sf += r.fala; nf++; }
      }
      if (!m) continue;
      u /= m; v /= m; cu /= m; cv /= m;
      var vu = k * u + cu, vv = k * v + cv;                       // wezly = mile morskie na godzine
      lat += vv / 60;
      lon += vu / (60 * Math.cos(rad(lat)));
      sc.push([lon, lat]);
      sw += Math.sqrt(u * u + v * v);
      sp += Math.sqrt(cu * cu + cv * cv);
      n++;
    }
    return { sc: sc, wiatr: n ? sw / n : null, prad: n ? sp / n : null, fala: nf ? sf / nf : null, kroki: n };
  }

  // ---------- Czy koniec dryfu jest na ladzie (Baltyk, plik wybrzeze_baltyk.geojson) ----------
  function wPierscieniu(lon, lat, p) {
    var w = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
      var xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
      if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) w = !w;
    }
    return w;
  }
  function wWielokacie(lon, lat, g) {
    if (!g.length || !wPierscieniu(lon, lat, g[0])) return false;
    for (var k = 1; k < g.length; k++) if (wPierscieniu(lon, lat, g[k])) return false;
    return true;
  }
  function naLadzie(lat, lon) {
    if (!LAD) return false;
    for (var i = 0; i < LAD.length; i++) {
      var g = LAD[i].geometry;
      if (!g) continue;
      if (g.type === "Polygon" && wWielokacie(lon, lat, g.coordinates)) return true;
      if (g.type === "MultiPolygon") for (var j = 0; j < g.coordinates.length; j++) if (wWielokacie(lon, lat, g.coordinates[j])) return true;
    }
    return false;
  }
  function wczytajLad() {
    if (ladProba) return;
    ladProba = true;
    fetch("wybrzeze_baltyk.geojson").then(function (r) { return r.json(); })
      .then(function (d) { LAD = d.features || []; }).catch(function () {});
  }

  // ---------- Warstwy na mapie ----------
  function czcionka() {
    var s = map.getStyle(), font = null;
    ((s && s.layers) || []).forEach(function (l) {
      if (!font && l.type === "symbol" && l.layout && l.layout["text-font"]) font = l.layout["text-font"];
    });
    return font;
  }
  function dodaj() {
    if (map.getSource("sar")) return;
    var pr = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    map.addSource("sar", { type: "geojson", data: dane });
    map.addLayer({ id: "sar-wyp", type: "fill", source: "sar", filter: ["==", ["get", "k"], "obszar"],
      paint: { "fill-color": "#ff922b", "fill-opacity": 0.25 } }, pr);
    map.addLayer({ id: "sar-kontur", type: "line", source: "sar", filter: ["==", ["get", "k"], "obszar"],
      paint: { "line-color": "#ff922b", "line-width": 1.5, "line-dasharray": [3, 2] } }, pr);
    map.addLayer({ id: "sar-sciezka", type: "line", source: "sar", filter: ["==", ["get", "k"], "sciezka"],
      paint: { "line-color": "#fa5252", "line-width": 2.5, "line-dasharray": [4, 3] } }, pr);
    map.addLayer({ id: "sar-godz", type: "circle", source: "sar", filter: ["==", ["get", "k"], "godz"],
      paint: { "circle-radius": 3, "circle-color": "#ffffff", "circle-stroke-width": 1.5, "circle-stroke-color": "#fa5252" } }, pr);
    map.addLayer({ id: "sar-rog", type: "circle", source: "sar", filter: ["==", ["get", "k"], "rog"],
      paint: { "circle-radius": 5, "circle-color": "#ffd43b", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
    map.addLayer({ id: "sar-koniec", type: "circle", source: "sar", filter: ["==", ["get", "k"], "koniec"],
      paint: { "circle-radius": 6, "circle-color": "#ff922b", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
    map.addLayer({ id: "sar-lkp", type: "circle", source: "sar", filter: ["==", ["get", "k"], "lkp"],
      paint: { "circle-radius": 7, "circle-color": "#fa5252", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
    var font = czcionka(), st = map.getStyle();
    if (font && st && st.glyphs) {
      map.addLayer({ id: "sar-napis", type: "symbol", source: "sar",
        filter: ["in", ["get", "k"], ["literal", ["lkp", "koniec", "rog"]]],
        layout: { "text-field": ["get", "t"], "text-font": font, "text-size": 11, "text-anchor": "top", "text-offset": [0, 0.9],
          "text-max-width": 16, "text-allow-overlap": true },
        paint: { "text-color": "#ffffff", "text-halo-color": "rgba(20,24,30,0.9)", "text-halo-width": 1.6 } }, pr);
    }
  }
  map.on("style.load", dodaj);
  if (map.isStyleLoaded()) dodaj();
  function ustawDane(d) {
    dane = d;
    var z = map.getSource("sar");
    if (z) z.setData(d);
  }

  // dotkniecie punktu: dymek ze wspolrzednymi, kursem i odlegloscia
  ["sar-lkp", "sar-koniec", "sar-rog"].forEach(function (id) {
    map.on("click", id, function (e) {
      if (S.wybor) return;
      var f = e.features[0], p = f.properties;
      var box = el("div", "white-space:pre-line;font-size:13px;line-height:1.45", p.pop || p.t);
      new maplibregl.Popup({ maxWidth: "270px" }).setLngLat(f.geometry.coordinates).setDOMContent(box).addTo(map);
    });
    map.on("mouseenter", id, function () { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", id, function () { if (!S.wybor) map.getCanvas().style.cursor = ""; });
  });

  // ---------- Wynik na mapie ----------
  function rysuj(w, p, h, ui) {
    var sc = w.sc, lat0 = S.lat, lon0 = S.lon, e = sc[sc.length - 1];
    var D = odl(lat0, lon0, e[1], e[0]), B = D > 0.05 ? azym(lat0, lon0, e[1], e[0]) : 0;
    var kier = nazwaKier(B), pts = [[lon0, lat0]], R, a, rogi = [];
    if (D < 0.5) {
      R = 1;
      for (a = 0; a <= 360; a += 15) pts.push(dest(lat0, lon0, a, R));
    } else {
      R = Math.max(D * 1.3, D + 1);
      for (a = B - p.a; a <= B + p.a + 0.01; a += 5) pts.push(dest(lat0, lon0, a, R));
      [["P1", B - p.a], ["P2", B], ["P3", B + p.a]].forEach(function (x) {
        rogi.push({ n: x[0], az: (x[1] + 360) % 360, q: dest(lat0, lon0, x[1], R) });
      });
    }
    pts.push([lon0, lat0]);

    var cechy = [
      { type: "Feature", properties: { k: "obszar" }, geometry: { type: "Polygon", coordinates: [pts] } },
      { type: "Feature", properties: { k: "sciezka" }, geometry: { type: "LineString", coordinates: sc } }
    ];
    sc.forEach(function (q, i) {
      if (i > 0 && i < sc.length - 1) cechy.push({ type: "Feature", properties: { k: "godz" }, geometry: { type: "Point", coordinates: q } });
    });
    rogi.forEach(function (r) {
      cechy.push({ type: "Feature", properties: { k: "rog",
        t: r.n + "\nφ " + fmtLat(r.q[1]) + "\nλ " + fmtLon(r.q[0]),
        pop: "Skrajny punkt obszaru poszukiwań " + r.n + "\n" + wspTxt(r.q[0], r.q[1]) +
          "\nKurs od LKP: " + Math.round(r.az) + "° (" + nazwaKier(r.az) + ")\nOdległość od LKP: " + f1(R) + " NM" },
        geometry: { type: "Point", coordinates: r.q } });
    });
    cechy.push({ type: "Feature", properties: { k: "koniec",
      t: "Kurs " + Math.round(B) + "° (" + kier + ")\n" + f1(D) + " NM od LKP",
      pop: "Najbardziej prawdopodobny koniec dryfu (po " + h + " godz.)\n" + wspTxt(e[0], e[1]) +
        "\nKurs od LKP: " + Math.round(B) + "° (" + kier + ")\nOdległość od LKP: " + f1(D) + " NM" },
      geometry: { type: "Point", coordinates: e } });
    cechy.push({ type: "Feature", properties: { k: "lkp", t: "LKP (ostatnia pozycja)",
      pop: "LKP (ostatnia znana pozycja)\n" + wspTxt(lon0, lat0) }, geometry: { type: "Point", coordinates: [lon0, lat0] } });
    ustawDane({ type: "FeatureCollection", features: cechy });

    var lo = [], la = [];
    pts.concat(sc).forEach(function (q) { lo.push(q[0]); la.push(q[1]); });
    map.fitBounds([[Math.min.apply(null, lo), Math.min.apply(null, la)], [Math.max.apply(null, lo), Math.max.apply(null, la)]],
      { padding: { top: 330, bottom: 130, left: 50, right: 40 }, maxZoom: 11, duration: 800 });

    var t = "Dryf: ok. " + f1(D) + " NM, kurs " + Math.round(B) + "° (" + kier + "), w ciągu " + h + " godz.\n" +
      "LKP: " + wspTxt(lon0, lat0) + "\n" +
      "Koniec dryfu: kurs " + Math.round(B) + "° (" + kier + "), " + f1(D) + " NM od LKP, " + wspTxt(e[0], e[1]) + "\n";
    if (rogi.length) {
      t += "Obszar poszukiwań: sektor ±" + p.a + "°, promień ok. " + f1(R) + " NM. Skrajne punkty:\n";
      rogi.forEach(function (r) {
        t += r.n + " (kurs " + Math.round(r.az) + "°): " + wspTxt(r.q[0], r.q[1]) + "\n";
      });
    } else {
      t += "Obszar poszukiwań: koło o promieniu 1 NM wokół LKP (dryf mniejszy niż 0,5 NM).\n";
    }
    t += "Średnio: wiatr " + (w.wiatr != null ? f1(w.wiatr) + " kt" : "brak") + ", fala " + (w.fala != null ? f1(w.fala) + " m" : "brak") +
      ", prąd " + (w.zPradem ? f1(w.prad) + " kt" : "brak danych") + ".";
    if (!w.zPradem) t += "\nBrak danych o prądzie z Open-Meteo dla tego punktu: dryf liczony tylko z wiatru.";
    if (naLadzie(e[1], e[0])) t += "\nUwaga: wyliczony koniec dryfu wypada na lądzie (wg uproszczonej mapy). Obiekt mógł osiąść na brzegu wcześniej.";
    if (h > 48) t += "\nDla czasu powyżej 48 godz. dokładność jest niska.";
    if (w.zrodla === 2) t += "\nWiatr uśredniony z dwóch punktów trasy dryfu.";
    ui.wynik.textContent = t;
  }
  function oblicz(ui) {
    var la = liczba(ui.lat.value), lo = liczba(ui.lon.value);
    if (isNaN(la) || isNaN(lo) || Math.abs(la) > 85 || Math.abs(lo) > 180) { ui.wynik.textContent = "Podaj poprawne współrzędne (np. 54.5189 i 18.5305)."; return; }
    S.lat = la; S.lon = lo;
    var p = PROFILE[S.p], h = S.h;
    wczytajLad();
    ui.wynik.textContent = "Pobieram dane pogodowe z Open-Meteo…";
    seria(la, lo, h).then(function (A) {
      var w = symuluj(la, lo, h, p.k, [A]);
      var e = w.sc[w.sc.length - 1];
      var wynik = { w: w, A: A, zrodla: 1 };
      if (odl(la, lo, e[1], e[0]) > 15 && w.sc.length > 2) {
        var mid = w.sc[Math.floor(w.sc.length / 2)];
        return seria(mid[1], mid[0], h).then(function (M) {
          return { w: symuluj(la, lo, h, p.k, [A, M]), A: A, zrodla: 2 };
        }).catch(function () { return wynik; });
      }
      return wynik;
    }).then(function (x) {
      if (x.w.kroki === 0) { ui.wynik.textContent = "Brak danych pogodowych z tych godzin dla wybranego punktu."; return; }
      x.w.zPradem = x.A.prad;
      x.w.zrodla = x.zrodla;
      rysuj(x.w, p, h, ui);
    }).catch(function (err) {
      ui.wynik.textContent = "Nie udało się pobrać danych pogodowych (" + err.message + ").";
    });
  }

  // ---------- Panel ----------
  function el(tag, css, txt) {
    var x = document.createElement(tag);
    if (css) x.style.cssText = css;
    if (txt !== undefined) x.textContent = txt;
    return x;
  }
  var WEJ = "width:100%;box-sizing:border-box;background:#2a2f38;color:#e9edf2;border:1px solid #555;border-radius:6px;padding:7px;font-size:16px";
  function przycisk(txt, kolor) {
    var b = el("button", "border:0;border-radius:8px;padding:9px 10px;font-weight:bold;font-size:14px;cursor:pointer;color:#fff", txt);
    b.style.setProperty("background", kolor, "important");
    return b;
  }
  function podglad(ui) {
    if (S.lat == null || S.lon == null || isNaN(S.lat) || isNaN(S.lon)) return;
    var tok = ++podgladTok;
    ui.meteo.textContent = "Dane meteo (Open-Meteo): pobieram…";
    seria(S.lat, S.lon, 1).then(function (A) {
      if (tok !== podgladTok) return;
      var kl = klucz(Date.now()), r = A.rek[kl] || najblizszy(A.rek, kl);
      if (!r) throw new Error("brak danych");
      var ws = Math.sqrt(r.u * r.u + r.v * r.v), wd = (deg(Math.atan2(r.u, r.v)) + 180 + 360) % 360;
      var pr = Math.sqrt(r.cu * r.cu + r.cv * r.cv);
      ui.meteo.textContent = "Dane meteo (Open-Meteo): wiatr " + Math.round(ws) + " kt (" + nazwaKier(wd) + " " + Math.round(wd) + "°) | fala " +
        (r.fala != null ? f1(r.fala) + " m" : "brak") + " | prąd " + (A.prad ? f1(pr) + " kt" : "brak danych");
    }).catch(function () { if (tok === podgladTok) ui.meteo.textContent = "Dane meteo (Open-Meteo): niedostępne."; });
  }
  var hint = null;
  function pokazHint(tak) {
    if (!hint) {
      hint = el("div", "position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:50%;transform:translateX(-50%);z-index:30;" +
        "background:#111;color:#fff;padding:9px 14px;border-radius:10px;font:14px sans-serif;box-shadow:0 2px 10px rgba(0,0,0,0.5);display:none");
      hint.textContent = "Dotknij punkt na mapie (ostatnia znana pozycja). Dotknij 🛟, aby anulować.";
      document.body.appendChild(hint);
    }
    hint.style.display = tak ? "block" : "none";
  }
  function anulujWybor() {
    S.wybor = false;
    map.getCanvas().style.cursor = "";
    pokazHint(false);
  }
  function zamknijPanel() { var x = document.getElementById("gora-x"); if (x) x.click(); }

  function otworz() {
    if (S.lat == null) { var c = map.getCenter(); S.lat = Math.round(c.lat * 10000) / 10000; S.lon = Math.round(c.lng * 10000) / 10000; }
    wczytajLad();
    var box = el("div");
    var ui = {};
    var pole = function (etyk, w) { var d = el("div", "margin:8px 0 2px"); d.appendChild(el("div", "font-size:12px;opacity:0.8;margin-bottom:3px", etyk)); d.appendChild(w); box.appendChild(d); };

    var wiersz = el("div", "display:flex;gap:6px;align-items:center");
    var WEJ2 = WEJ + ";flex:1 1 0;min-width:0;width:auto;padding:7px 5px;font-size:15px";
    ui.lat = el("input", WEJ2); ui.lat.type = "text"; ui.lat.inputMode = "decimal"; ui.lat.value = S.lat; ui.lat.setAttribute("aria-label", "Szerokość");
    ui.lon = el("input", WEJ2); ui.lon.type = "text"; ui.lon.inputMode = "decimal"; ui.lon.value = S.lon; ui.lon.setAttribute("aria-label", "Długość");
    var wskaz = el("button", "flex:0 0 40px;height:40px;border:0;border-radius:8px;font-size:20px;cursor:pointer;color:#fff;padding:0", "📌");
    wskaz.style.setProperty("background", "#495057", "important");
    wskaz.title = "Wskaż punkt na mapie";
    wskaz.setAttribute("aria-label", "Wskaż punkt na mapie");
    wskaz.addEventListener("click", function () {
      S.wybor = true;
      map.getCanvas().style.cursor = "crosshair";
      pokazHint(true);
      zamknijPanel();
    });
    wiersz.appendChild(ui.lat); wiersz.appendChild(ui.lon); wiersz.appendChild(wskaz);
    pole("Punkt startowy (LKP): szerokość φ N, długość λ E", wiersz);
    var sel = el("select", WEJ);
    PROFILE.forEach(function (p, i) { var o = document.createElement("option"); o.value = i; o.textContent = p.n; sel.appendChild(o); });
    sel.value = S.p;
    sel.addEventListener("change", function () { S.p = +sel.value; });
    pole("Typ obiektu", sel);

    var etH = el("div", "font-size:14px;font-weight:bold;margin:8px 0 2px");
    var zakres = el("input", "width:100%"); zakres.type = "range"; zakres.min = 1; zakres.max = 72; zakres.step = 1; zakres.value = S.h;
    function ustawH(v) { S.h = v; zakres.value = v; etH.textContent = "Czas od ostatniej pozycji: " + v + " godz."; }
    zakres.addEventListener("input", function () { ustawH(+zakres.value); });
    box.appendChild(etH); box.appendChild(zakres);
    ustawH(S.h);

    ui.meteo = el("div", "font-size:12px;opacity:0.85;margin:8px 0;padding:6px 8px;border:1px solid rgba(255,255,255,0.2);border-radius:8px", "Dane meteo (Open-Meteo): …");
    box.appendChild(ui.meteo);
    var przyciski = el("div", "display:flex;gap:8px");
    var licz = przycisk("🔍 Oblicz dryf", "#1c7ed6"), czysc = przycisk("🗑️ Wyczyść", "#495057");
    licz.style.flex = "1"; czysc.style.flex = "1";
    licz.addEventListener("click", function () { oblicz(ui); });
    czysc.addEventListener("click", function () { ustawDane({ type: "FeatureCollection", features: [] }); ui.wynik.textContent = ""; });
    przyciski.appendChild(licz); przyciski.appendChild(czysc);
    box.appendChild(przyciski);
    ui.wynik = el("div", "font-size:13px;margin-top:8px;white-space:pre-line;line-height:1.4;user-select:text;-webkit-user-select:text");
    box.appendChild(ui.wynik);
    box.appendChild(el("div", "font-size:10px;opacity:0.7;margin-top:8px",
      "Szacunek orientacyjny z modelu pogodowego i uproszczonych współczynników znosu, nie narzędzie ratownicze. " +
      "W razie zagrożenia życia dzwoń pod 112 lub 985 (SAR morski). Dane pogodowe: Open-Meteo."));

    var odt = null;
    function zmiana() {
      var la = liczba(ui.lat.value), lo = liczba(ui.lon.value);
      if (!isNaN(la) && !isNaN(lo)) { S.lat = la; S.lon = lo; }
      clearTimeout(odt);
      odt = setTimeout(function () { podglad(ui); }, 700);
    }
    ui.lat.addEventListener("input", zmiana);
    ui.lon.addEventListener("input", zmiana);

    if (window.pokazSzczegoly) window.pokazSzczegoly(TYTUL, box);
    podglad(ui);
  }

  // ---------- Wskazanie punktu na mapie ----------
  map.on("click", function (e) {
    if (!S.wybor) return;
    anulujWybor();
    S.lat = Math.round(e.lngLat.lat * 10000) / 10000;
    S.lon = Math.round(e.lngLat.lng * 10000) / 10000;
    setTimeout(function () {
      var p = document.querySelectorAll(".maplibregl-popup");
      for (var i = 0; i < p.length; i++) p[i].remove();        // zamknij dymki otwarte tym samym dotknieciem
      otworz();
    }, 40);
  });

  // ---------- Ikona 🛟 ----------
  var btn = document.createElement("button");
  btn.className = "ikona-menu";
  btn.textContent = "🛟";
  btn.title = "Kalkulator znosu (SAR)";
  btn.setAttribute("aria-label", "Kalkulator znosu (SAR)");
  btn.addEventListener("click", function () {
    if (S.wybor) { anulujWybor(); return; }
    var gp = document.getElementById("gora-panel"), sp = document.querySelector("#szczegoly-gora .p-nag span");
    if (gp && gp.style.display === "block" && sp && sp.textContent === TYTUL) { zamknijPanel(); return; }
    otworz();
  });
  setTimeout(function () { lewa.appendChild(btn); }, 800);
})();
