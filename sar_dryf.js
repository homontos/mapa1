(function () {
  var lewa = document.getElementById("lewa");
  if (!lewa) return;
  var TYTUL = "Kalkulator znosu (SAR)";
  var PRAD_KIERUNEK_DOKAD = true;     // true: kierunek pradu = dokad plynie (standard); false: skad (zmien, jesli strzalki wygladaja odwrotnie)
  var DATUM_WZORU = "koniec";             // srodek wzorow SS i VS: "P2" (srodek zewnetrznego luku stozka) albo "koniec" (koniec dryfu = Datum wg IAMSAR)
  var PS_START = 0.5;                 // tory rownolegle zaczynaja sie od tej czesci dystansu LKP->P2 (0 = od LKP)
  var R_NM = 3440.065;
  var PROFILE = [
    { n: "Duży statek / tankowiec (znos 1,5% wiatru)", k: 0.015, a: 15 },
    { n: "Mała łódź / jacht (znos 3% wiatru)", k: 0.03, a: 20 },
    { n: "Ponton / tratwa (znos 4,5% wiatru)", k: 0.045, a: 25 }
  ];
  var WZORY = [
    ["brak", "Brak (tylko obszar znosu P1–P3)"],
    ["SS", "Kwadrat rozszerzający (Expanding Square – SS)"],
    ["VS", "Sektorowy (Sector Search – VS)"],
    ["PS", "Tory równoległe (Parallel Sweep – PS)"],
    ["TS", "Wzdłuż trasy (Track Line – TS)"]
  ];
  var KIER = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  var S = { lat: null, lon: null, p: 1, h: 6, wybor: false, wz: "brak", s: 0.5, v: 10,
    ost: null, baza: [], wzor: [], wzorInfo: null };
  var LAD = null, ladProba = false, podgladTok = 0;
  var dane = { type: "FeatureCollection", features: [] };

  // ---------- Matematyka ----------
  function rad(x) { return x * Math.PI / 180; }
  function deg(x) { return x * 180 / Math.PI; }
  function norm(k) { return ((k % 360) + 360) % 360; }
  function dest(lat, lon, az, nm) {
    var d = nm / R_NM, b = rad(az), f1_ = rad(lat), l1 = rad(lon);
    var f2 = Math.asin(Math.sin(f1_) * Math.cos(d) + Math.cos(f1_) * Math.sin(d) * Math.cos(b));
    var l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(f1_), Math.cos(d) - Math.sin(f1_) * Math.sin(f2));
    return [((deg(l2) + 540) % 360) - 180, deg(f2)];
  }
  function odl(la1, lo1, la2, lo2) {
    var f1_ = rad(la1), f2 = rad(la2), df = f2 - f1_, dl = rad(lo2 - lo1);
    var a = Math.sin(df / 2) * Math.sin(df / 2) + Math.cos(f1_) * Math.cos(f2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * R_NM * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function azym(la1, lo1, la2, lo2) {
    var f1_ = rad(la1), f2 = rad(la2), dl = rad(lo2 - lo1);
    var y = Math.sin(dl) * Math.cos(f2), x = Math.cos(f1_) * Math.sin(f2) - Math.sin(f1_) * Math.cos(f2) * Math.cos(dl);
    return (deg(Math.atan2(y, x)) + 360) % 360;
  }
  // przesuniecie o d mil morskich pod kursem psi (wzory plaskie dla malych dystansow); zwraca [lat, lon]
  function przes(la, lo, psi, d) {
    return [la + d * Math.cos(rad(psi)) / 60, lo + d * Math.sin(rad(psi)) / (60 * Math.cos(rad(la)))];
  }
  // punkt o wspolrzednych (s wzdluz kursu th, x w prawo od niego) wzgledem punktu o
  function poz(o, th, s, x) {
    var p = przes(o[0], o[1], th, s);
    return przes(p[0], p[1], norm(th + 90), x);
  }
  function nazwaKier(d) { return KIER[Math.round(d / 45) % 8]; }
  function f1(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }
  function liczba(s) { return parseFloat(String(s).replace(",", ".")); }
  function fmtLat(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "N" : "S"); }
  function fmtLon(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "E" : "W"); }
  function wspTxt(lon, lat) { return "φ " + fmtLat(lat) + ", λ " + fmtLon(lon); }
  function czasHM(h) { var m = Math.round(h * 60); return Math.floor(m / 60) + " h " + (m % 60) + " min"; }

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
    var poz_ = "latitude=" + lat.toFixed(4) + "&longitude=" + lon.toFixed(4) + "&past_days=" + dni + "&forecast_days=1&timezone=UTC";
    var wiatr = pobierz("https://api.open-meteo.com/v1/forecast?" + poz_ +
      "&hourly=wind_speed_10m,wind_direction_10m&wind_speed_unit=kn");
    var morze = pobierz("https://marine-api.open-meteo.com/v1/marine?" + poz_ +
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

  // ---------- Wzory poszukiwan (IAMSAR). Punkty jako [lat, lon] ----------
  function wzorSS(d, th, s) {
    var p = d, track = [d];
    for (var i = 0; i < 10; i++) {
      p = przes(p[0], p[1], norm(th + 90 * i), (Math.floor(i / 2) + 1) * s);
      track.push(p);
    }
    return { track: track, wp: track };
  }
  function wzorVS(d, th, s) {
    var R = 3 * s;
    var w1 = przes(d[0], d[1], norm(th + 180), R);
    var w2 = przes(w1[0], w1[1], norm(th), 2 * R);
    var w3 = przes(w2[0], w2[1], norm(th + 120), R);
    var w4 = przes(w3[0], w3[1], norm(th + 240), 2 * R);
    var w5 = przes(w4[0], w4[1], norm(th), R);
    var w6 = przes(w5[0], w5[1], norm(th + 120), 2 * R);
    return { track: [w1, w2, w3, w4, w5, w6, w1], wp: [w1, w2, w3, w4, w5, w6] };
  }
  function wzorPS(lkp, th, s, s0, s1, W) {
    var n = Math.max(1, Math.ceil(W / s - 1e-9));
    if (n * 2 > 400) return { za: n * 2 };
    var track = [];
    for (var k = 0; k < n; k++) {
      var x = -W / 2 + 0.5 * s + k * s;
      var a = (k % 2 === 0) ? s0 : s1, b = (k % 2 === 0) ? s1 : s0;
      track.push(poz(lkp, th, a, x));
      track.push(poz(lkp, th, b, x));
    }
    return { track: track, wp: track };
  }
  function wzorTS(lkp, th, s, Dt) {
    var A = poz(lkp, th, 0, -0.5 * s);                              // w lewo od LKP o 0,5 S
    var B = przes(A[0], A[1], norm(th), Dt);
    var C = przes(B[0], B[1], norm(th + 90), s);
    var Dd = przes(C[0], C[1], norm(th + 180), Dt);
    return { track: [A, B, C, Dd], wp: [A, B, C, Dd] };
  }
  function generuj(o, typ, s) {
    var lkp = [o.lat, o.lon], th = o.B;
    var datum = (DATUM_WZORU === "koniec" || !o.P2) ? [o.e[1], o.e[0]] : [o.P2[1], o.P2[0]];
    var g, nazwa, uwaga = "";
    if (typ === "SS") {
      g = wzorSS(datum, th, s); nazwa = "Kwadrat rozszerzający (SS)";
      uwaga = "Wzór pokrywa okolice Datum (promień ok. " + f1(5 * s) + " NM).";
    } else if (typ === "VS") {
      g = wzorVS(datum, th, s); nazwa = "Sektorowy (VS)";
      uwaga = "Wzór pokrywa koło o promieniu " + f1(3 * s) + " NM wokół Datum.";
    } else if (typ === "PS") {
      var al = o.stozek ? o.alfa : 90;
      var W = 2 * o.R * Math.sin(rad(al)) + s, s0, s1;
      if (o.stozek) { s0 = Math.max(0, PS_START * o.R - 0.5 * s); s1 = o.R + 0.5 * s; }
      else { s0 = -(o.R + 0.5 * s); s1 = o.R + 0.5 * s; }
      g = wzorPS(lkp, th, s, s0, s1, W); nazwa = "Tory równoległe (PS)";
      if (g.za) return { za: g.za, nazwa: nazwa };
      uwaga = "Prostokąt " + f1(W) + " × " + f1(s1 - s0) + " NM, tory wzdłuż kursu " + Math.round(th) + "°.";
    } else {
      g = wzorTS(lkp, th, s, 1.25 * o.R); nazwa = "Wzdłuż trasy (TS)";
      uwaga = "Korytarz wzdłuż osi dryfu, długość osi " + f1(1.25 * o.R) + " NM.";
    }
    g.nazwa = nazwa; g.uwaga = uwaga; g.datum = datum;
    return g;
  }

  // ---------- Warstwy na mapie ----------
  function czcionka() {
    var s = map.getStyle(), font = null;
    ((s && s.layers) || []).forEach(function (l) {
      if (!font && l.type === "symbol" && l.layout && l.layout["text-font"]) font = l.layout["text-font"];
    });
    return font;
  }
  function strzalkaObraz() {
    var c = document.createElement("canvas");
    c.width = 24; c.height = 24;
    var x = c.getContext("2d");
    x.fillStyle = "#ffffff";
    x.beginPath(); x.moveTo(4, 4); x.lineTo(21, 12); x.lineTo(4, 20); x.closePath(); x.fill();
    return x.getImageData(0, 0, 24, 24);
  }
  function dodaj() {
    if (map.getSource("sar")) return;
    var pr = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    if (!map.hasImage("sar-strz")) map.addImage("sar-strz", strzalkaObraz(), { sdf: true });
    map.addSource("sar", { type: "geojson", data: dane });
    map.addLayer({ id: "sar-wyp", type: "fill", source: "sar", filter: ["==", ["get", "k"], "obszar"],
      paint: { "fill-color": "#ff922b", "fill-opacity": 0.25 } }, pr);
    map.addLayer({ id: "sar-kontur", type: "line", source: "sar", filter: ["==", ["get", "k"], "obszar"],
      paint: { "line-color": "#ff922b", "line-width": 1.5, "line-dasharray": [3, 2] } }, pr);
    map.addLayer({ id: "sar-sciezka", type: "line", source: "sar", filter: ["==", ["get", "k"], "sciezka"],
      paint: { "line-color": "#fa5252", "line-width": 2.5, "line-dasharray": [4, 3] } }, pr);
    map.addLayer({ id: "sar-godz", type: "circle", source: "sar", filter: ["==", ["get", "k"], "godz"],
      paint: { "circle-radius": 3, "circle-color": "#ffffff", "circle-stroke-width": 1.5, "circle-stroke-color": "#fa5252" } }, pr);
    map.addLayer({ id: "sar-wzor", type: "line", source: "sar", filter: ["==", ["get", "k"], "wzor"],
      layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": "#00E5FF", "line-width": 2.5 } }, pr);
    map.addLayer({ id: "sar-wzor-strz", type: "symbol", source: "sar", filter: ["==", ["get", "k"], "wzor"],
      layout: { "symbol-placement": "line", "symbol-spacing": 70, "icon-image": "sar-strz", "icon-size": 0.55,
        "icon-rotation-alignment": "map", "icon-allow-overlap": true, "icon-ignore-placement": true },
      paint: { "icon-color": "#00E5FF", "icon-halo-color": "rgba(10,14,20,0.8)", "icon-halo-width": 1 } }, pr);
    map.addLayer({ id: "sar-wp", type: "circle", source: "sar", filter: ["==", ["get", "k"], "wp"],
      paint: { "circle-radius": ["case", ["==", ["get", "st"], 1], 6, 3.5],
        "circle-color": ["case", ["==", ["get", "st"], 1], "#39FF14", "#00E5FF"],
        "circle-stroke-width": 1.5, "circle-stroke-color": "#0b0f19" } }, pr);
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
      map.addLayer({ id: "sar-wp-napis", type: "symbol", source: "sar", filter: ["==", ["get", "k"], "wp"],
        layout: { "text-field": ["get", "t"], "text-font": font, "text-size": 10, "text-anchor": "bottom-left", "text-offset": [0.4, -0.4] },
        paint: { "text-color": "#b2f5ff", "text-halo-color": "rgba(10,14,20,0.95)", "text-halo-width": 1.6 } }, pr);
    }
  }
  map.on("style.load", dodaj);
  if (map.isStyleLoaded()) dodaj();
  function zloz() { return { type: "FeatureCollection", features: S.baza.concat(S.wzor) }; }
  function odswiezMape() {
    dane = zloz();
    var z = map.getSource("sar");
    if (z) z.setData(dane);
  }

  // dotkniecie punktu: dymek ze wspolrzednymi, kursem i odlegloscia
  ["sar-lkp", "sar-koniec", "sar-rog", "sar-wp"].forEach(function (id) {
    map.on("click", id, function (e) {
      if (S.wybor) return;
      var f = e.features[0], p = f.properties;
      var box = el("div", "white-space:pre-line;font-size:13px;line-height:1.45", p.pop || p.t);
      new maplibregl.Popup({ maxWidth: "270px" }).setLngLat(f.geometry.coordinates).setDOMContent(box).addTo(map);
    });
    map.on("mouseenter", id, function () { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", id, function () { if (!S.wybor) map.getCanvas().style.cursor = ""; });
  });

  // ---------- Wzor poszukiwan: obliczenia, rysowanie, statystyki ----------
  function granice(punkty) {
    var lo = punkty.map(function (q) { return q[0]; }), la = punkty.map(function (q) { return q[1]; });
    return [[Math.min.apply(null, lo), Math.min.apply(null, la)], [Math.max.apply(null, lo), Math.max.apply(null, la)]];
  }
  function wzorRysuj(ui, dopasuj) {
    S.wzor = []; S.wzorInfo = null;
    var o = S.ost, typ = S.wz;
    if (!o || typ === "brak") { odswiezMape(); pokazStat(ui); return; }
    var s = S.s, v = S.v;
    if (!(s >= 0.1) || !(v >= 1)) { odswiezMape(); pokazStat(ui, "Podaj rozstaw S (min. 0,1 NM) i prędkość V (min. 1 kt)."); return; }
    var g = generuj(o, typ, s);
    if (g.za) { odswiezMape(); pokazStat(ui, "Wzór ma zbyt wiele punktów (" + g.za + "). Zwiększ rozstaw torów S."); return; }
    var dl = 0, i;
    for (i = 1; i < g.track.length; i++) dl += odl(g.track[i - 1][0], g.track[i - 1][1], g.track[i][0], g.track[i][1]);
    var ete = dl / v;
    var ll = g.track.map(function (q) { return [q[1], q[0]]; });
    var cechy = [{ type: "Feature", properties: { k: "wzor" }, geometry: { type: "LineString", coordinates: ll } }];
    g.wp.forEach(function (q, idx) {
      var pop = "WP" + (idx + 1) + " (" + g.nazwa + ")\n" + wspTxt(q[1], q[0]);
      if (idx > 0) {
        var pq = g.wp[idx - 1], kk = azym(pq[0], pq[1], q[0], q[1]);
        pop += "\nKurs z poprzedniego WP: " + Math.round(kk) + "° (" + nazwaKier(kk) + ")\nOdcinek: " + f1(odl(pq[0], pq[1], q[0], q[1])) + " NM";
      } else pop += "\nPunkt startowy wzoru";
      cechy.push({ type: "Feature", properties: { k: "wp", t: "WP" + (idx + 1), st: idx === 0 ? 1 : 0, pop: pop },
        geometry: { type: "Point", coordinates: [q[1], q[0]] } });
    });
    S.wzor = cechy;
    S.wzorInfo = { typ: typ, nazwa: g.nazwa, uwaga: g.uwaga, track: g.track, wp: g.wp, dl: dl, ete: ete, s: s, v: v,
      datum: g.datum, lkp: [o.lat, o.lon] };
    odswiezMape();
    pokazStat(ui);
    if (dopasuj) {
      var b = granice(S.ost.pts.concat(ll));
      map.fitBounds(b, { padding: { top: 330, bottom: 130, left: 50, right: 40 }, maxZoom: 12, duration: 800 });
    }
  }
  function pokazStat(ui, komunikat) {
    if (!ui || !ui.wzorStat) return;
    var w = S.wzorInfo;
    if (!w) {
      ui.wzorStat.textContent = komunikat || (S.wz !== "brak" && !S.ost ? "Wzór pojawi się po obliczeniu dryfu." : "");
      ui.gpx.disabled = true; ui.gpx.style.opacity = "0.4";
      return;
    }
    ui.wzorStat.textContent = "Wzór: " + w.nazwa + "\nDługość trasy: " + f1(w.dl) + " NM\nSzacowany czas przeszukania (ETE): " +
      czasHM(w.ete) + " przy " + f1(w.v) + " kt\nLiczba waypointów: " + w.wp.length + "\n" + w.uwaga;
    ui.gpx.disabled = false; ui.gpx.style.opacity = "1";
  }
  function gpxPobierz() {
    var w = S.wzorInfo;
    if (!w) return;
    function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    function pt(tag, q, nazwa) {
      return "<" + tag + ' lat="' + q[0].toFixed(6) + '" lon="' + q[1].toFixed(6) + '"><name>' + esc(nazwa) + "</name></" + tag + ">\n";
    }
    var x = '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Mapa - kalkulator znosu SAR" xmlns="http://www.topografix.com/GPX/1/1">\n' +
      "<metadata><name>" + esc("SAR " + w.nazwa) + "</name><time>" + new Date().toISOString() + "</time></metadata>\n";
    x += pt("wpt", w.lkp, "LKP") + pt("wpt", w.datum, "DATUM");
    w.wp.forEach(function (q, i) { x += pt("wpt", q, "WP" + (i + 1)); });
    x += "<trk><name>" + esc("SAR " + w.nazwa + " S=" + f1(w.s) + " NM") + "</name><trkseg>\n";
    w.track.forEach(function (q) { x += '<trkpt lat="' + q[0].toFixed(6) + '" lon="' + q[1].toFixed(6) + '"/>\n'; });
    x += "</trkseg></trk>\n</gpx>\n";
    var blob = new Blob([x], { type: "application/gpx+xml" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sar_" + w.typ.toLowerCase() + "_" + new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "") + ".gpx";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }

  // ---------- Wynik dryfu na mapie ----------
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
    S.baza = cechy;
    S.ost = { lat: lat0, lon: lon0, B: B, D: D, R: R, alfa: p.a, stozek: rogi.length > 0, e: e,
      P2: rogi.length ? rogi[1].q : null, pts: pts.concat(sc) };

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

    if (S.wz !== "brak") {
      wzorRysuj(ui, true);
    } else {
      S.wzor = []; S.wzorInfo = null;
      odswiezMape();
      pokazStat(ui);
      map.fitBounds(granice(S.ost.pts), { padding: { top: 330, bottom: 130, left: 50, right: 40 }, maxZoom: 11, duration: 800 });
    }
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

    // ----- Wzor poszukiwan (Search Pattern) -----
    var sekcja = el("div", "margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.15)");
    sekcja.appendChild(el("div", "font-weight:bold;font-size:13px;margin-bottom:4px", "Wzór poszukiwań (Search Pattern)"));
    var wzSel = el("select", WEJ);
    WZORY.forEach(function (w) { var o = document.createElement("option"); o.value = w[0]; o.textContent = w[1]; wzSel.appendChild(o); });
    wzSel.value = S.wz;
    sekcja.appendChild(wzSel);
    var wiersz2 = el("div", "display:none;gap:8px;margin-top:6px");
    var WEJ3 = WEJ + ";font-size:15px;padding:6px";
    ui.inS = el("input", WEJ3); ui.inS.type = "text"; ui.inS.inputMode = "decimal"; ui.inS.value = String(S.s).replace(".", ",");
    ui.inV = el("input", WEJ3); ui.inV.type = "text"; ui.inV.inputMode = "decimal"; ui.inV.value = String(S.v).replace(".", ",");
    function mini(etyk, inp) {
      var d = el("div", "flex:1;min-width:0");
      d.appendChild(el("div", "font-size:11px;opacity:0.8;margin-bottom:2px", etyk));
      d.appendChild(inp);
      return d;
    }
    wiersz2.appendChild(mini("Rozstaw torów S (NM)", ui.inS));
    wiersz2.appendChild(mini("Prędkość ratownika V (kt)", ui.inV));
    sekcja.appendChild(wiersz2);
    box.appendChild(sekcja);
    function pokazPola() { wiersz2.style.display = S.wz === "brak" ? "none" : "flex"; }
    pokazPola();
    var odtW = null;
    function wzorZmiana() {
      var s = liczba(ui.inS.value), v = liczba(ui.inV.value);
      if (!isNaN(s)) S.s = Math.round(s * 10) / 10;
      if (!isNaN(v)) S.v = v;
      clearTimeout(odtW);
      odtW = setTimeout(function () { wzorRysuj(ui, false); }, 200);
    }
    wzSel.addEventListener("change", function () { S.wz = wzSel.value; pokazPola(); wzorZmiana(); });
    ui.inS.addEventListener("input", wzorZmiana);
    ui.inV.addEventListener("input", wzorZmiana);

    ui.meteo = el("div", "font-size:12px;opacity:0.85;margin:8px 0;padding:6px 8px;border:1px solid rgba(255,255,255,0.2);border-radius:8px", "Dane meteo (Open-Meteo): …");
    box.appendChild(ui.meteo);
    var przyciski = el("div", "display:flex;gap:8px");
    var licz = przycisk("🔍 Oblicz dryf", "#1c7ed6"), czysc = przycisk("🗑️ Wyczyść", "#495057");
    licz.style.flex = "1"; czysc.style.flex = "1";
    licz.addEventListener("click", function () { oblicz(ui); });
    czysc.addEventListener("click", function () {
      S.baza = []; S.wzor = []; S.wzorInfo = null; S.ost = null;
      odswiezMape();
      ui.wynik.textContent = "";
      pokazStat(ui);
    });
    przyciski.appendChild(licz); przyciski.appendChild(czysc);
    box.appendChild(przyciski);
    ui.wzorStat = el("div", "font-size:12px;margin-top:8px;white-space:pre-line;line-height:1.4;color:#b2f5ff;user-select:text;-webkit-user-select:text");
    box.appendChild(ui.wzorStat);
    ui.gpx = el("button", "margin-top:6px;border:0;border-radius:6px;padding:5px 10px;font-size:12px;font-weight:bold;cursor:pointer;color:#fff;opacity:0.4", "Eksportuj GPX");
    ui.gpx.style.setProperty("background", "#0b7285", "important");
    ui.gpx.disabled = true;
    ui.gpx.addEventListener("click", gpxPobierz);
    box.appendChild(ui.gpx);
    ui.wynik = el("div", "font-size:13px;margin-top:8px;white-space:pre-line;line-height:1.4;user-select:text;-webkit-user-select:text");
    box.appendChild(ui.wynik);
    box.appendChild(el("div", "font-size:10px;opacity:0.7;margin-top:8px",
      "Szacunek orientacyjny z modelu pogodowego i uproszczonych współczynników znosu oraz uproszczonych wzorów poszukiwań, nie narzędzie ratownicze. " +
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
    pokazStat(ui);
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
