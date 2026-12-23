(function () {
  var lewa = document.getElementById("lewa");
  if (!lewa || typeof map === "undefined") return;

  var ZAWSZE_WIDOCZNY = false;                 // true = modul dziala przez caly rok (domyslnie 20-27 grudnia)
  var POSTOJ_H = 0.1;                          // postoj w kazdym miescie (godz.) = 6 min
  var CALLSIGNY = ["SANTA1", "R3DN053", "HOHO"];
  var ADSB = ["https://api.adsb.lol/v2/callsign/", "https://api.airplanes.live/v2/callsign/",
              "https://opendata.adsb.fi/api/v2/callsign/"];
  var czesci = location.pathname.split("/").filter(Boolean);
  var BAZA = "https://raw.githubusercontent.com/" + location.hostname.split(".")[0] + "/" + (czesci[0] || "") + "/dane/";
  var TYTUL = "Mikołaj SANTA1";

  var teraz0 = new Date();
  var ROK = teraz0.getUTCMonth() === 0 ? teraz0.getUTCFullYear() - 1 : teraz0.getUTCFullYear();
  var T0 = Date.UTC(ROK, 11, 24, 0, 0, 0);     // 24 grudnia 00:00 UTC
  var DEMO = location.hash.indexOf("mikolaj") >= 0;
  if (!ZAWSZE_WIDOCZNY && !DEMO && (teraz0.getTime() < Date.UTC(ROK, 11, 20) || teraz0.getTime() > Date.UTC(ROK, 11, 27))) return;

  // [miasto, kraj, szerokosc, dlugosc, godzina UTC liczona od 24.12 00:00] - przylot ok. 20:00 czasu lokalnego
  var PKT = [
    ["Laponia (warsztat Mikołaja)", "Finlandia", 66.54, 25.85, 2.0],
    ["Kiritimati", "Kiribati", 1.87, -157.40, 5.0],
    ["Auckland", "Nowa Zelandia", -36.85, 174.76, 7.0],
    ["Sydney", "Australia", -33.87, 151.21, 9.0],
    ["Tokio", "Japonia", 35.68, 139.69, 11.0],
    ["Pekin", "Chiny", 39.90, 116.40, 12.0],
    ["Bangkok", "Tajlandia", 13.76, 100.50, 13.0],
    ["Delhi", "Indie", 28.61, 77.21, 14.5],
    ["Dubaj", "Zjednoczone Emiraty Arabskie", 25.20, 55.27, 16.0],
    ["Moskwa", "Rosja", 55.75, 37.62, 17.0],
    ["Helsinki", "Finlandia", 60.17, 24.94, 18.0],
    ["Zatoka Gdańska", "Polska", 54.55, 18.70, 19.0],
    ["Londyn", "Wielka Brytania", 51.51, -0.13, 20.0],
    ["Reykjavik", "Islandia", 64.15, -21.94, 21.0],
    ["Rio de Janeiro", "Brazylia", -22.91, -43.17, 23.0],
    ["Nowy Jork", "USA", 40.71, -74.01, 25.0],
    ["Denver", "USA", 39.74, -104.99, 27.0],
    ["Los Angeles", "USA", 34.05, -118.24, 28.0],
    ["Anchorage", "USA (Alaska)", 61.22, -149.90, 29.0],
    ["Honolulu", "USA (Hawaje)", 21.31, -157.86, 30.0],
    ["Laponia (warsztat Mikołaja)", "Finlandia", 66.54, 25.85, 36.0]
  ].map(function (p) { return { n: p[0], k: p[1], la: p[2], lo: p[3], t: p[4] }; });
  var IG = 0;
  PKT.forEach(function (p, i) { if (/Gdańska/.test(p.n)) IG = i; });
  var KONIEC_H = 38;                            // koniec zakresu symulacji (godz. od T0)
  var KIER = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

  // ---------- Matematyka ----------
  function rad(x) { return x * Math.PI / 180; }
  function deg(x) { return x * 180 / Math.PI; }
  function norm(lo) { return ((lo + 540) % 360) - 180; }
  function dkm(a, b) {
    var f1 = rad(a[0]), f2 = rad(b[0]), df = f2 - f1, dl = rad(b[1] - a[1]);
    var h = Math.sin(df / 2) * Math.sin(df / 2) + Math.cos(f1) * Math.cos(f2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function gc(a, b, f) {
    var p1 = rad(a[0]), l1 = rad(a[1]), p2 = rad(b[0]), l2 = rad(b[1]);
    var d = dkm(a, b) / 6371;
    if (d < 1e-9) return [a[0], a[1]];
    var A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    var x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    var y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    var z = A * Math.sin(p1) + B * Math.sin(p2);
    return [deg(Math.atan2(z, Math.sqrt(x * x + y * y))), deg(Math.atan2(y, x))];
  }
  function kurs(a, b) {
    var f1 = rad(a[0]), f2 = rad(b[0]), dl = rad(b[1] - a[1]);
    var y = Math.sin(dl) * Math.cos(f2), x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
    return (deg(Math.atan2(y, x)) + 360) % 360;
  }
  function nazwaKier(d) { return KIER[Math.round(d / 45) % 8]; }
  function f1(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }
  function liczbaPl(x) { return Math.round(x).toLocaleString("pl-PL"); }
  function fmtLat(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "N" : "S"); }
  function fmtLon(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "E" : "W"); }
  function hm(ms) {
    var m = Math.round(Math.abs(ms) / 60000), d = Math.floor(m / 1440), g = Math.floor((m % 1440) / 60), mm = m % 60;
    return (d ? d + " d " : "") + g + " h " + mm + " min";
  }
  function czasPl(ms) {
    return new Date(ms).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Warsaw" });
  }
  function czasUtc(ms) {
    return new Date(ms).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
  }

  // ---------- Silnik trasy ----------
  function pozycja(ms) {
    var h = (ms - T0) / 3600000, n = PKT.length, i;
    if (h < PKT[0].t) return { stan: "przed", la: PKT[0].la, lo: PKT[0].lo, i1: 1, kurs: null };
    for (i = 0; i < n - 1; i++) {
      var dep = i === 0 ? PKT[0].t : PKT[i].t + POSTOJ_H, arr = PKT[i + 1].t;
      if (h >= dep && h < arr) {
        var f = (h - dep) / (arr - dep), a = [PKT[i].la, PKT[i].lo], b = [PKT[i + 1].la, PKT[i + 1].lo];
        var p = gc(a, b, f);
        return { stan: "lot", la: p[0], lo: p[1], i0: i, i1: i + 1, kurs: kurs(p, b), kmh: dkm(a, b) / (arr - dep) };
      }
      if (i + 1 < n - 1 && h >= arr && h < arr + POSTOJ_H) {
        return { stan: "postoj", la: PKT[i + 1].la, lo: PKT[i + 1].lo, i1: i + 1, kurs: null };
      }
    }
    return { stan: "po", la: PKT[n - 1].la, lo: PKT[n - 1].lo, i1: n - 1, kurs: null };
  }
  function rozetnij(pts) {
    var segs = [], cur = [], prev = null;
    pts.forEach(function (p) {
      if (prev && Math.abs(p[0] - prev[0]) > 180) {
        var edge = prev[0] > 0 ? 180 : -180;
        var span = (p[0] + (prev[0] > 0 ? 360 : -360)) - prev[0];
        var lat = prev[1] + ((edge - prev[0]) / span) * (p[1] - prev[1]);
        cur.push([edge, lat]);
        segs.push(cur);
        cur = [[-edge, lat]];
      }
      cur.push(p);
      prev = p;
    });
    segs.push(cur);
    return segs;
  }
  function sladPunkty(ms) {
    var dep0 = T0 + PKT[0].t * 3600000, out = [], t, p;
    if (ms <= dep0) return out;
    for (t = dep0; t < ms; t += 360000) { p = pozycja(t); out.push([norm(p.lo), p.la]); }
    p = pozycja(ms);
    out.push([norm(p.lo), p.la]);
    return out;
  }
  function planPunkty() {
    var out = [], t, p, a = T0 + PKT[0].t * 3600000, b = T0 + PKT[PKT.length - 1].t * 3600000;
    for (t = a; t <= b; t += 600000) { p = pozycja(t); out.push([norm(p.lo), p.la]); }
    return out;
  }

  // ---------- Stan symulacji, prawdziwy transponder ----------
  var sym = { on: false, t: Date.now(), play: false };
  var realna = null, realSlad = [];
  var sledz = false;
  function czas() { return sym.on ? sym.t : Date.now(); }
  function realnyAktywny() { return (!sym.on && realna && Date.now() - realna.ts < 5 * 60000) ? realna : null; }

  function przyjmij(lista) {
    lista.forEach(function (a) {
      if (typeof a.lat !== "number" || typeof a.lon !== "number") return;
      if (typeof a.seen_pos === "number" && a.seen_pos > 180) return;
      realna = { la: a.lat, lo: a.lon, alt: a.alt_baro === "ground" ? 0 : (+a.alt_baro || 0), gs: +a.gs || 0,
        trk: +a.track || 0, flight: String(a.flight || "").trim() || "SANTA1", hex: a.hex || "", ts: Date.now() };
      realSlad.push([norm(a.lon), a.lat]);
    });
  }
  function probuj(c, i) {
    if (i >= ADSB.length) return Promise.resolve();
    return fetch(ADSB[i] + c).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { przyjmij(d.ac || d.aircraft || []); })
      .catch(function () { return probuj(c, i + 1); });
  }
  function szukajRealnego() {
    var t = Date.now();
    if (sym.on || t < T0 - 24 * 3600000 || t > T0 + 48 * 3600000) return;
    fetch(BAZA + "mil_teraz.json?t=" + Math.floor(t / 60000)).then(function (r) { return r.json(); }).then(function (d) {
      przyjmij((d.a || []).filter(function (a) {
        var cs = String(a[5] || "").toUpperCase();
        return CALLSIGNY.some(function (c) { return cs.indexOf(c) === 0; });
      }).map(function (a) { return { lat: a[1], lon: a[2], alt_baro: a[4], gs: a[7], track: a[3], flight: a[5], hex: a[0] }; }));
    }).catch(function () {});
    CALLSIGNY.forEach(function (c) { probuj(c, 0); });
  }

  // ---------- Opis stanu (dymek i panel) ----------
  function opis(ms) {
    var p = pozycja(ms), r = realnyAktywny();
    var o = { callsign: "SANTA1", typ: "SLEI (Sleigh)", zrodlo: "symulacja trasy (styl NORAD)", la: p.la, lo: p.lo, kurs: p.kurs, p: p };
    var cel = PKT[Math.min(p.i1, PKT.length - 1)];
    if (p.stan === "lot") {
      o.status = "W locie → " + cel.n + " (" + cel.k + ")";
      o.cel = cel.n + " (" + cel.k + "), przylot " + czasUtc(T0 + cel.t * 3600000) + " UTC (" + czasPl(T0 + cel.t * 3600000) + " czasu polskiego)";
      o.wys = 60000; o.kt = p.kmh / 1.852; o.mach = p.kmh / 1062;
    } else if (p.stan === "postoj") {
      o.status = "Dostarcza prezenty: " + cel.n + " (" + cel.k + ")";
      o.cel = cel.n + " (" + cel.k + "), dostarcza prezenty";
      o.wys = 500; o.kt = 0; o.mach = 0;
    } else if (p.stan === "przed") {
      var dep = T0 + PKT[0].t * 3600000;
      o.status = "Przygotowania w Laponii. Start lotu za " + hm(dep - ms);
      o.cel = "Start: " + czasUtc(dep) + " UTC (" + czasPl(dep) + " czasu polskiego), pierwszy cel: Kiritimati (Kiribati)";
      o.wys = 0; o.kt = 0; o.mach = 0;
    } else {
      o.status = "Wrócił do Laponii. Do zobaczenia za rok!";
      o.cel = "Laponia (Finlandia), odpoczynek";
      o.wys = 0; o.kt = 0; o.mach = 0;
    }
    if (r) {
      o.callsign = r.flight; o.zrodlo = "ADS-B: prawdziwy transponder (hex " + r.hex + ")";
      o.la = r.la; o.lo = r.lo; o.kurs = r.trk; o.wys = r.alt; o.kt = r.gs; o.mach = r.gs * 1.852 / 1062;
      o.status = "ADS-B: prawdziwy transponder " + r.flight; o.cel = "wg transpondera";
    }
    var tg = T0 + PKT[IG].t * 3600000, dg = tg - ms;
    var godz = czasUtc(tg) + " UTC (" + czasPl(tg) + " czasu polskiego)";
    if (dg > POSTOJ_H * 3600000) o.gdansk = "Nad Zatoką Gdańską za: " + hm(dg) + "\nPrzelot: " + godz;
    else if (dg >= 0 || -dg < POSTOJ_H * 3600000) o.gdansk = "Mikołaj jest teraz nad Zatoką Gdańską!\nPrzelot: " + godz;
    else o.gdansk = "Nad Zatoką Gdańską był " + hm(-dg) + " temu\nPrzelot: " + godz;
    return o;
  }
  function wysTxt(o) { return o.wys > 0 ? liczbaPl(o.wys) + " ft (" + liczbaPl(o.wys * 0.3048) + " m)" : "na ziemi"; }
  function predTxt(o) { return liczbaPl(o.kt) + " kt (Mach " + f1(o.mach) + ")"; }
  function kursTxt(o) { return o.kurs == null ? "–" : Math.round(o.kurs) + "° (" + nazwaKier(o.kurs) + ")"; }
  function tabela(o) {
    return "Callsign:  " + o.callsign + "\nTyp:       " + o.typ + "\nWysokość:  " + wysTxt(o) + "\nPrędkość:  " + predTxt(o) +
      "\nKurs:      " + kursTxt(o) + "\nPozycja:   φ " + fmtLat(o.la) + ", λ " + fmtLon(o.lo) + "\nCel/kraj:  " + o.cel +
      "\nŹródło:    " + o.zrodlo;
  }

  // ---------- Warstwy trasy ----------
  var planGeo = { type: "Feature", properties: {}, geometry: { type: "MultiLineString",
    coordinates: rozetnij(planPunkty()).filter(function (s) { return s.length > 1; }) } };
  var sladGeo = { type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: [] } };
  function dodaj() {
    if (map.getSource("mikolaj-plan")) return;
    var pr = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    map.addSource("mikolaj-plan", { type: "geojson", data: planGeo });
    map.addLayer({ id: "mikolaj-plan", type: "line", source: "mikolaj-plan",
      paint: { "line-color": "#ff8787", "line-width": 1.2, "line-opacity": 0.3, "line-dasharray": [1, 3] } }, pr);
    map.addSource("mikolaj-slad", { type: "geojson", data: sladGeo });
    map.addLayer({ id: "mikolaj-slad", type: "line", source: "mikolaj-slad", layout: { "line-cap": "round" },
      paint: { "line-color": "#fa5252", "line-width": 2.5, "line-dasharray": [3, 2] } }, pr);
  }
  map.on("style.load", dodaj);
  if (map.isStyleLoaded()) dodaj();
  function ustawSlad(ms) {
    var pts = realnyAktywny() ? realSlad.slice(-500) : sladPunkty(ms);
    sladGeo = { type: "Feature", properties: {}, geometry: { type: "MultiLineString",
      coordinates: rozetnij(pts).filter(function (s) { return s.length > 1; }) } };
    var z = map.getSource("mikolaj-slad");
    if (z) z.setData(sladGeo);
  }

  // ---------- Znacznik (sanie z Mikolajem) ----------
  var SANIE =
    '<svg viewBox="0 0 124 50" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' +
    '<g><ellipse cx="28" cy="31" rx="13" ry="6.5" fill="#8d5524"/>' +
    '<path d="M19 36v9M25 37v8M33 37v8M39 36v9" stroke="#6b3f1b" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M17 28l-6-9" stroke="#8d5524" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="9" cy="17" r="5" fill="#8d5524"/><circle cx="4.6" cy="18.4" r="2" fill="#e03131"/>' +
    '<path d="M8 12l-3-8m3 8l4-7m-4 7l8-3" stroke="#5c3a21" stroke-width="1.8" stroke-linecap="round" fill="none"/></g>' +
    '<path d="M40 30L58 31" stroke="#ffd43b" stroke-width="1.8"/>' +
    '<path d="M52 41H108Q118 41 116 32" stroke="#ffd43b" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M62 41V34M100 41V34" stroke="#ffd43b" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M56 21H110Q113 33 102 35H64Q54 33 56 21Z" fill="#e03131" stroke="#8a1c1c" stroke-width="1.2"/>' +
    '<rect x="58" y="19" width="52" height="3" rx="1.5" fill="#ffd43b"/>' +
    '<path d="M92 20Q94 5 106 9Q112 16 108 21Z" fill="#8d5524"/><path d="M99 8l2-4" stroke="#ffd43b" stroke-width="2"/>' +
    '<circle cx="76" cy="13" r="6" fill="#ffe0c8"/><path d="M69 12Q76 -3 84 12Z" fill="#e03131"/>' +
    '<circle cx="85" cy="9" r="2.6" fill="#fff"/><rect x="68" y="11" width="16" height="3" fill="#fff"/>' +
    '<path d="M71 15Q76 26 82 15Z" fill="#fff"/></svg>';
  var st = document.createElement("style");
  st.textContent =
    ".santa-mk{position:relative;width:74px;height:46px;cursor:pointer}" +
    ".santa-mk .fl{width:64px;height:31px;margin:0 auto}" +
    ".santa-mk .ik{width:100%;height:100%;filter:drop-shadow(0 0 7px rgba(255,70,70,.95)) drop-shadow(0 1px 2px #000);" +
    "animation:santa-skok 1.6s ease-in-out infinite}" +
    ".santa-mk .nz{position:absolute;left:50%;bottom:0;transform:translateX(-50%);font:bold 10px/1 ui-monospace,Menlo,monospace;" +
    "color:#ffb3b3;text-shadow:0 0 3px #000,0 0 3px #000;white-space:nowrap;letter-spacing:.5px}" +
    "@keyframes santa-skok{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}" +
    ".santa-pop .maplibregl-popup-content{font:12px/1.5 ui-monospace,Menlo,monospace}";
  document.head.appendChild(st);

  var mk = document.createElement("div");
  mk.className = "santa-mk";
  mk.innerHTML = '<div class="fl"><div class="ik">' + SANIE + '</div></div><div class="nz">SANTA1</div>';
  var flip = mk.querySelector(".fl"), nazwaEl = mk.querySelector(".nz");
  var marker = new maplibregl.Marker({ element: mk, anchor: "center" }).setLngLat([PKT[0].lo, PKT[0].la]).addTo(map);

  var popup = null;
  function dymekTxt(o) {
    return "SANTA1 · SLEI (Sleigh)".replace("SANTA1", o.callsign) + "\n" + "─────────────────────\n" + tabela(o) + "\n─────────────────────\n" + o.gdansk;
  }
  mk.addEventListener("click", function (e) {
    e.stopPropagation();
    if (popup) { popup.remove(); popup = null; }
    var o = opis(czas());
    var box = document.createElement("div");
    box.style.cssText = "white-space:pre-wrap;user-select:text;-webkit-user-select:text";
    box.textContent = dymekTxt(o);
    popup = new maplibregl.Popup({ maxWidth: "310px", offset: [0, -24], className: "santa-pop" })
      .setLngLat([norm(o.lo), o.la]).setDOMContent(box).addTo(map);
    popup._box = box;
    popup.on("close", function () { popup = null; });
  });

  // ---------- Odswiezanie pozycji ----------
  var licz = 0, ui = {};
  function tick() {
    var ms = czas(), o = opis(ms), lng = norm(o.lo);
    marker.setLngLat([lng, o.la]);
    nazwaEl.textContent = o.callsign;
    flip.style.transform = (o.kurs != null && Math.sin(rad(o.kurs)) > 0) ? "scaleX(-1)" : "";
    if (licz++ % 10 === 0) ustawSlad(ms);
    if (popup && popup._box) { popup._box.textContent = dymekTxt(o); popup.setLngLat([lng, o.la]); }
    if (sledz) map.panTo([lng, o.la], { duration: 900 });
    odswiezPanel(o);
  }
  map.on("dragstart", function () { if (sledz) { sledz = false; if (ui.sledz) ui.sledz.textContent = "👁 Śledź: wyłączone"; } });

  // ---------- Panel ----------
  function el(tag, css, txt) {
    var x = document.createElement(tag);
    if (css) x.style.cssText = css;
    if (txt !== undefined) x.textContent = txt;
    return x;
  }
  function przycisk(txt, kolor) {
    var b = el("button", "border:0;border-radius:8px;padding:8px 10px;font-weight:bold;font-size:13px;cursor:pointer;color:#fff", txt);
    b.style.setProperty("background", kolor, "important");
    return b;
  }
  function centruj() {
    var o = opis(czas());
    map.flyTo({ center: [norm(o.lo), o.la], zoom: Math.max(map.getZoom(), 4), duration: 1500 });
  }
  function odswiezPanel(o) {
    if (!ui.stat || !ui.stat.isConnected) return;
    ui.stat.textContent = o.status;
    ui.tab.textContent = tabela(o);
    ui.gd.textContent = o.gdansk;
    if (sym.on) {
      var min = Math.round((sym.t - T0) / 60000);
      ui.suwak.value = Math.max(0, Math.min(KONIEC_H * 60, min));
      ui.czasSym.textContent = "Czas symulacji: " + czasUtc(sym.t) + " UTC, " + new Date(sym.t).getUTCDate() + "." +
        (new Date(sym.t).getUTCMonth() + 1) + " (" + czasPl(sym.t) + " czasu polskiego)";
    }
  }
  function otworz() {
    var box = el("div");
    ui = {};
    ui.stat = el("div", "font-size:15px;font-weight:bold;margin-bottom:6px");
    ui.tab = el("div", "font:12px/1.55 ui-monospace,Menlo,monospace;white-space:pre-wrap;user-select:text;-webkit-user-select:text");
    ui.gd = el("div", "margin:8px 0;padding:6px 8px;border:1px solid rgba(255,255,255,0.25);border-radius:8px;font-size:13px;white-space:pre-line");
    box.appendChild(ui.stat); box.appendChild(ui.tab); box.appendChild(ui.gd);

    var w1 = el("div", "display:flex;gap:6px;flex-wrap:wrap");
    var bc = przycisk("🎯 Centruj na Mikołaju", "#c92a2a");
    bc.addEventListener("click", centruj);
    ui.sledz = przycisk(sledz ? "👁 Śledź: włączone" : "👁 Śledź: wyłączone", "#495057");
    ui.sledz.addEventListener("click", function () {
      sledz = !sledz;
      ui.sledz.textContent = sledz ? "👁 Śledź: włączone" : "👁 Śledź: wyłączone";
      if (sledz) centruj();
    });
    var bw = przycisk("🌍 Cała trasa", "#495057");
    bw.addEventListener("click", function () { sledz = false; map.flyTo({ center: [10, 25], zoom: 1.2, duration: 1500 }); });
    w1.appendChild(bc); w1.appendChild(ui.sledz); w1.appendChild(bw);
    box.appendChild(w1);

    var tm = el("div", "margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.18)");
    var lab = el("label", "display:block;font-size:13px");
    var cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = sym.on;
    lab.appendChild(cb);
    lab.appendChild(document.createTextNode(" Tryb testowy (symulowany czas)"));
    tm.appendChild(lab);
    ui.czasSym = el("div", "font-size:12px;margin:4px 0;opacity:0.85");
    ui.suwak = document.createElement("input");
    ui.suwak.type = "range"; ui.suwak.min = 0; ui.suwak.max = KONIEC_H * 60; ui.suwak.step = 1; ui.suwak.style.width = "100%";
    ui.suwak.value = Math.max(0, Math.min(KONIEC_H * 60, Math.round((czas() - T0) / 60000)));
    var w2 = el("div", "display:flex;gap:6px;flex-wrap:wrap;margin-top:4px");
    var play = przycisk(sym.play ? "⏸ Stop" : "▶ Odtwarzaj ×600", "#1c7ed6");
    var s1 = przycisk("Start lotu", "#343a40"), s2 = przycisk("Nad Zatoką Gdańską", "#343a40"), s3 = przycisk("Powrót", "#343a40");
    w2.appendChild(play); w2.appendChild(s1); w2.appendChild(s2); w2.appendChild(s3);
    var testBlok = el("div", sym.on ? "" : "display:none");
    testBlok.appendChild(ui.czasSym); testBlok.appendChild(ui.suwak); testBlok.appendChild(w2);
    tm.appendChild(testBlok);
    box.appendChild(tm);
    function ustawSym(ms) { sym.t = ms; tick(); ustawSlad(ms); }
    cb.addEventListener("change", function () {
      sym.on = cb.checked;
      sym.t = Date.now();
      if (!sym.on) sym.play = false;
      testBlok.style.display = sym.on ? "" : "none";
      play.textContent = "▶ Odtwarzaj ×600";
      tick(); ustawSlad(czas());
    });
    ui.suwak.addEventListener("input", function () { ustawSym(T0 + (+ui.suwak.value) * 60000); });
    play.addEventListener("click", function () {
      sym.play = !sym.play;
      play.textContent = sym.play ? "⏸ Stop" : "▶ Odtwarzaj ×600";
    });
    s1.addEventListener("click", function () { ustawSym(T0 + (PKT[0].t - 0.1) * 3600000); });
    s2.addEventListener("click", function () { ustawSym(T0 + (PKT[IG].t - 0.25) * 3600000); });
    s3.addEventListener("click", function () { ustawSym(T0 + (PKT[PKT.length - 1].t - 1) * 3600000); });

    box.appendChild(el("div", "font-size:10px;opacity:0.7;margin-top:8px",
      "Świąteczna zabawa: trasa jest wyliczana (przylot ok. 20:00 czasu lokalnego w każdym mieście), nie jest to prawdziwy transponder. " +
      "Jeśli w danych ADS-B pojawi się znak SANTA1, R3DN053 lub HOHO, moduł pokaże jego prawdziwą pozycję."));
    if (window.pokazSzczegoly) window.pokazSzczegoly(TYTUL, box);
    tick();
  }

  // ---------- Ikona 🎅 ----------
  var btn = document.createElement("button");
  btn.className = "ikona-menu";
  btn.textContent = "🎅";
  btn.title = "Mikołaj (SANTA1)";
  btn.setAttribute("aria-label", "Mikołaj SANTA1");
  btn.addEventListener("click", function () {
    var gp = document.getElementById("gora-panel"), sp = document.querySelector("#szczegoly-gora .p-nag span");
    if (gp && gp.style.display === "block" && sp && sp.textContent === TYTUL) {
      var x = document.getElementById("gora-x");
      if (x) x.click();
      return;
    }
    otworz();
  });
  setTimeout(function () { lewa.appendChild(btn); }, 900);

  tick();
  ustawSlad(czas());
  setInterval(tick, 1000);
  setInterval(function () {
    if (sym.on && sym.play) {
      sym.t += 600 * 1000;                                   // 1 s = 10 min
      if (sym.t > T0 + KONIEC_H * 3600000) { sym.t = T0 + KONIEC_H * 3600000; sym.play = false; }
    }
  }, 1000);
  setTimeout(szukajRealnego, 5000);
  setInterval(szukajRealnego, 120000);
})();
