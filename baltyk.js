(function () {
  var ZOOM_OD = 6.3;                 // brzegi, tory wodne, farmy
  var BHMW_OD = 9;                   // mapa morska BHMW (glebokosci); zmniejsz, aby pokazac szerzej
  var BHMW_ADRESY = ["https://bhmw-wms.wp.mil.pl/wms", "https://bhmw-wms.wp.mil.pl/",
                     "https://bhmw-wms.wp.mil.pl/ows", "https://bhmw-wms.wp.mil.pl/geoserver/wms"];
  var OBSZAR = [9.0, 53.0, 31.0, 66.5];
  var POLSKA = [13.0, 53.4, 21.8, 56.6];
  var WMS = {
    emodnet: { url: "https://ows.emodnet-humanactivities.eu/wms", attr: "© EMODnet Human Activities (UE)" }
  };
  var GRUPY = [
    { id: "kable", nazwa: "Kable podmorskie", re: /cable/i, maks: 3 },
    { id: "rury", nazwa: "Rurociągi", re: /pipeline/i, maks: 3 },
    { id: "platformy", nazwa: "Platformy i instalacje wydobywcze", re: /hydrocarbon|installation|platform/i, maks: 3 }
  ];
  var WYKLUCZ = /density|vessel|traffic|\bais\b|heat|intensity|route/i;
  var GLEBOKOSC = /sound|depth|głęb|gleb|sdg|spot|sonda|bathy|batym/i;
  var ZAM_GLOWNE = ["zamkniecie", "cwiczenia", "strzelania"];
  var wl = { granice: true, strefy: false, inne: false, farmy: false, bhmw: false };
  GRUPY.forEach(function (g) { wl[g.id] = false; });
  var znal = null;
  var BHMW = { url: null, crs: "EPSG:3857", warstwy: [], wybrane: [], op: 0.85 };
  var zamDane = { type: "FeatureCollection", features: [] };

  function przed() { return map.getLayer("statki-postoj") ? "statki-postoj" : undefined; }
  function wid(v) { return v ? "visible" : "none"; }
  function ustawWid(ids, v) {
    ids.forEach(function (id) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", wid(v)); });
  }
  function fwCzcionka() {
    var s = map.getStyle(), font = null;
    ((s && s.layers) || []).forEach(function (l) {
      if (!font && l.type === "symbol" && l.layout && l.layout["text-font"]) font = l.layout["text-font"];
    });
    return font;
  }
  function wmsUrl(klucz, warstwy) {
    return WMS[klucz].url + "?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&FORMAT=image%2Fpng&TRANSPARENT=true" +
      "&LAYERS=" + encodeURIComponent(warstwy.join(",")) + "&STYLES=&CRS=EPSG%3A3857&WIDTH=256&HEIGHT=256&BBOX={bbox-epsg-3857}";
  }

  // ---------- Lista warstw z serwerow WMS ----------
  function parsujWarstwy(t) {
    var x = new DOMParser().parseFromString(t, "text/xml"), out = [], L = x.getElementsByTagName("Layer");
    for (var i = 0; i < L.length; i++) {
      var n = "", ti = "", k = L[i].children;
      for (var j = 0; j < k.length; j++) {
        if (k[j].localName === "Name") n = k[j].textContent;
        if (k[j].localName === "Title") ti = k[j].textContent;
      }
      if (n) out.push({ n: n, t: ti });
    }
    return out;
  }
  function warstwySerwera(klucz) {
    return fetch(WMS[klucz].url + "?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(parsujWarstwy)
      .catch(function () { return null; });
  }
  function bhmwSzukaj() {
    var i = 0;
    function proba() {
      if (i >= BHMW_ADRESY.length) return Promise.resolve(null);
      var a = BHMW_ADRESY[i++];
      var u = a + (a.indexOf("?") < 0 ? "?" : "&") + "SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities";
      return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (t) {
          if (!/Capabilities/.test(t)) throw new Error("nie WMS");
          var crs = /EPSG:3857/.test(t) ? "EPSG:3857" : (/EPSG:900913/.test(t) ? "EPSG:900913" : "EPSG:3857");
          return { url: a, crs: crs, warstwy: parsujWarstwy(t) };
        })
        .catch(function () { return proba(); });
    }
    return proba();
  }
  function szukaj() {
    return Promise.all([warstwySerwera("emodnet"), bhmwSzukaj()]).then(function (w) {
      znal = {};
      GRUPY.forEach(function (g) {
        znal[g.id] = !w[0] ? null : w[0].filter(function (x) {
          var s = x.n + " " + x.t;
          return g.re.test(s) && !WYKLUCZ.test(s);
        }).slice(0, g.maks).map(function (x) { return x.n; });
      });
      if (w[1]) {
        BHMW.url = w[1].url;
        BHMW.crs = w[1].crs;
        BHMW.warstwy = w[1].warstwy;
      }
      var wyb = [];
      try { wyb = JSON.parse(localStorage.getItem("bl-bhmw") || "[]"); } catch (e) {}
      var istn = BHMW.warstwy.map(function (x) { return x.n; });
      wyb = wyb.filter(function (n) { return istn.indexOf(n) >= 0; });
      if (!wyb.length) {
        wyb = BHMW.warstwy.filter(function (x) { return GLEBOKOSC.test(x.n + " " + x.t); }).slice(0, 2).map(function (x) { return x.n; });
      }
      BHMW.wybrane = wyb;
    });
  }

  // ---------- Mapa morska BHMW ----------
  function bhmwUsun() {
    if (map.getLayer("bhmw")) map.removeLayer("bhmw");
    if (map.getSource("bhmw")) map.removeSource("bhmw");
  }
  function bhmwDodaj() {
    if (!BHMW.url || !BHMW.wybrane.length || map.getSource("bhmw")) return;
    var u = BHMW.url + (BHMW.url.indexOf("?") < 0 ? "?" : "&") +
      "SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&FORMAT=image%2Fpng&TRANSPARENT=true&LAYERS=" +
      encodeURIComponent(BHMW.wybrane.join(",")) + "&STYLES=&CRS=" + encodeURIComponent(BHMW.crs) +
      "&WIDTH=512&HEIGHT=512&BBOX={bbox-epsg-3857}";
    map.addSource("bhmw", { type: "raster", tiles: [u], tileSize: 512, minzoom: 4, maxzoom: 18, bounds: OBSZAR,
      attribution: "© BHMW" });
    map.addLayer({ id: "bhmw", type: "raster", source: "bhmw", minzoom: BHMW_OD, layout: { visibility: wid(wl.bhmw) },
      paint: { "raster-opacity": BHMW.op } }, map.getLayer("baltyk-granice") ? "baltyk-granice" : przed());
  }
  function bhmwOdswiez() { bhmwUsun(); bhmwDodaj(); }

  // ---------- Strefy zamykane (BHMW) ----------
  function zamWybrane() {
    var wyp = [], pkt = [];
    (zamDane.features || []).forEach(function (f) {
      var t = f.properties.typ;
      var glowny = ZAM_GLOWNE.indexOf(t) >= 0 || t === "strefa";
      if (glowny ? wl.strefy : wl.inne) (f.geometry.type === "Point" ? pkt : wyp).push(f);
    });
    return [{ type: "FeatureCollection", features: wyp }, { type: "FeatureCollection", features: pkt }];
  }
  function zamOdswiez() {
    var s = zamWybrane(), a = map.getSource("strefy"), b = map.getSource("strefy-pkt");
    if (a) a.setData(s[0]);
    if (b) b.setData(s[1]);
  }
  function dodajStrefy(pr) {
    var s = zamWybrane();
    var KOL = ["match", ["get", "stat"], "planowane", "#ffa94d", "stala", "#74c0fc", "#fa5252"];
    map.addSource("strefy", { type: "geojson", data: s[0] });
    map.addSource("strefy-pkt", { type: "geojson", data: s[1] });
    map.addLayer({ id: "strefy-wyp", type: "fill", source: "strefy", minzoom: 4,
      filter: ["all", ["==", ["geometry-type"], "Polygon"], ["!=", ["get", "stat"], "stala"]],
      paint: { "fill-color": KOL, "fill-opacity": 0.28 } }, pr);
    map.addLayer({ id: "strefy-klik", type: "fill", source: "strefy", minzoom: 4,
      filter: ["==", ["geometry-type"], "Polygon"], paint: { "fill-color": "#000000", "fill-opacity": 0.01 } }, pr);
    map.addLayer({ id: "strefy-stala", type: "line", source: "strefy", minzoom: 4, filter: ["==", ["get", "stat"], "stala"],
      paint: { "line-color": "#74c0fc", "line-width": 1.2, "line-dasharray": [3, 2], "line-opacity": 0.9 } }, pr);
    map.addLayer({ id: "strefy-kontur", type: "line", source: "strefy", minzoom: 4, filter: ["!=", ["get", "stat"], "stala"],
      paint: { "line-color": KOL, "line-width": 2 } }, pr);
    map.addLayer({ id: "strefy-pkt", type: "circle", source: "strefy-pkt", minzoom: 4,
      paint: { "circle-radius": ["case", ["in", ["get", "typ"], ["literal", ZAM_GLOWNE]], 8, 5],
        "circle-color": KOL, "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
  }
  function dodajPoligony(pr) {
    var v = wid(wl.strefy);
    map.addSource("poligony-pl", { type: "geojson", data: "poligony_pl.geojson" });
    map.addLayer({ id: "poligony-pl-klik", type: "fill", source: "poligony-pl", minzoom: 5, layout: { visibility: v },
      filter: ["==", ["geometry-type"], "Polygon"], paint: { "fill-color": "#000000", "fill-opacity": 0.01 } }, pr);
    map.addLayer({ id: "poligony-pl-kontur", type: "line", source: "poligony-pl", minzoom: 5, layout: { visibility: v },
      paint: { "line-color": "#e599f7", "line-width": 1.6, "line-dasharray": [3, 2] } }, pr);
    map.addLayer({ id: "poligony-pl-pkt", type: "circle", source: "poligony-pl", minzoom: 5, layout: { visibility: v },
      filter: ["==", ["geometry-type"], "Point"],
      paint: { "circle-radius": 5, "circle-color": "#e599f7", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
  }
  function dodajFarmy(pr) {
    var v = wid(wl.farmy), FW = "#a5d8ff";
    map.addSource("farmy-wiatrowe", { type: "geojson", data: "farmy_wiatrowe.geojson" });
    map.addLayer({ id: "farmy-wyp", type: "fill", source: "farmy-wiatrowe", minzoom: ZOOM_OD, layout: { visibility: v },
      paint: { "fill-color": FW, "fill-opacity": 0.22 } }, pr);
    map.addLayer({ id: "farmy-kontur", type: "line", source: "farmy-wiatrowe", minzoom: ZOOM_OD, layout: { visibility: v },
      paint: { "line-color": FW, "line-width": 1.4 } }, pr);
    var font = fwCzcionka(), s = map.getStyle();
    if (font && s && s.glyphs) {
      map.addLayer({ id: "farmy-napis", type: "symbol", source: "farmy-wiatrowe", minzoom: 7.5,
        layout: { visibility: v, "symbol-placement": "line", "symbol-spacing": 320, "text-field": "Farmy wiatrowe",
          "text-font": font, "text-size": 11, "text-letter-spacing": 0.05, "text-max-angle": 40 },
        paint: { "text-color": "#d0ebff", "text-halo-color": "rgba(20,24,30,0.9)", "text-halo-width": 1.5 } }, pr);
    }
  }

  // ---------- Warstwy podstawowe i linie morskie ----------
  function dodaj() {
    if (map.getSource("baltyk-granice")) return;
    var pr = przed(), v = wid(wl.granice);
    map.addSource("baltyk-granice", { type: "geojson", data: "wybrzeze_baltyk.geojson" });
    map.addLayer({ id: "baltyk-granice", type: "line", source: "baltyk-granice", minzoom: ZOOM_OD, layout: { visibility: v },
      paint: { "line-color": "#8e9aaf", "line-width": ["interpolate", ["linear"], ["zoom"], 6, 0.8, 10, 1.6], "line-opacity": 0.9 } }, pr);
    map.addSource("baltyk-morskie", { type: "raster", tiles: ["https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"],
      tileSize: 256, minzoom: 5, maxzoom: 18, bounds: OBSZAR, attribution: "© OpenSeaMap contributors" });
    map.addLayer({ id: "baltyk-morskie", type: "raster", source: "baltyk-morskie", minzoom: ZOOM_OD,
      layout: { visibility: v }, paint: { "raster-opacity": 0.9 } }, pr);
    map.addSource("granice-morskie", { type: "geojson", data: "granice_morskie.geojson" });
    map.addLayer({ id: "eez-12nm", type: "line", source: "granice-morskie", minzoom: 5, filter: ["==", ["get", "typ"], "12nm"],
      layout: { visibility: v }, paint: { "line-color": "#ff6b6b", "line-width": 1.3, "line-dasharray": [4, 3], "line-opacity": 0.95 } }, pr);
    map.addLayer({ id: "eez-wse", type: "line", source: "granice-morskie", minzoom: 5, filter: ["==", ["get", "typ"], "eez"],
      layout: { visibility: v }, paint: { "line-color": "#ff6b6b", "line-width": 2.2, "line-dasharray": [7, 3], "line-opacity": 0.95 } }, pr);
    var font = fwCzcionka(), s = map.getStyle();
    if (font && s && s.glyphs) {
      [["eez-12nm-napis", "12nm", "12 Mm"], ["eez-wse-napis", "eez", "Granica WSE"]].forEach(function (a) {
        map.addLayer({ id: a[0], type: "symbol", source: "granice-morskie", minzoom: 7, filter: ["==", ["get", "typ"], a[1]],
          layout: { visibility: v, "symbol-placement": "line", "symbol-spacing": 420, "text-field": a[2], "text-font": font,
            "text-size": 11, "text-max-angle": 40 },
          paint: { "text-color": "#ffa8a8", "text-halo-color": "rgba(20,24,30,0.9)", "text-halo-width": 1.5 } }, pr);
      });
    }
    dodajPoligony(pr);
    dodajStrefy(pr);
    dodajFarmy(pr);
    dodajGrupy();
  }
  function dodajGrupy() {
    if (!znal) return;
    var pr = przed();
    bhmwDodaj();
    GRUPY.forEach(function (g) {
      var nazwy = znal[g.id], id = "baltyk-" + g.id;
      if (!nazwy || !nazwy.length || map.getSource(id)) return;
      map.addSource(id, { type: "raster", tiles: [wmsUrl("emodnet", nazwy)], tileSize: 256, minzoom: 4, maxzoom: 18,
        bounds: POLSKA, attribution: WMS.emodnet.attr });
      map.addLayer({ id: id, type: "raster", source: id, minzoom: ZOOM_OD,
        layout: { visibility: wid(wl[g.id]) }, paint: { "raster-opacity": 0.85 } }, pr);
    });
  }

  // ---------- Dymki ----------
  function dymek(e, wypelnij, szer) {
    var box = document.createElement("div");
    function w(t, css) {
      var d = document.createElement("div");
      d.style.cssText = "margin:3px 0;" + (css || "");
      d.textContent = t;
      box.appendChild(d);
    }
    wypelnij(e.features[0].properties, w, box);
    new maplibregl.Popup({ maxWidth: szer || "280px" }).setLngLat(e.lngLat).setDOMContent(box).addTo(map);
  }
  function zamData(s) {
    var t = Date.parse(s);
    return isNaN(t) ? null : new Date(t).toLocaleString("pl-PL", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  }
  function zamPopup(e) {
    dymek(e, function (p, w, box) {
      var pref = p.stat === "planowane" ? "Planowane: " : (p.stat === "stala" ? "Strefa stała (zamykana okresowo): " : "Obowiązuje: ");
      w(pref + p.tytul, "font-weight:bold");
      if (p.numer) w("Ostrzeżenie nawigacyjne " + p.numer, "font-size:12px;opacity:0.85");
      if (p.tekst) w(p.tekst);
      if (p.stat === "stala") w("Strefa jest zamknięta tylko w ogłoszonych terminach. Sprawdź aktualne ostrzeżenia (kolorowe obszary).", "font-size:12px");
      if (p.z_poligonu) w("Obszar strefy wg stałego opisu strefy.", "font-size:11px;opacity:0.8");
      if (p.poz_bhmw) w("Pozycja wg mapy poglądowej BHMW (orientacyjna).", "font-size:11px;opacity:0.8");
      var od = zamData(p.od), dop = zamData(p["do"]);
      if (p.stat !== "stala" && (od || dop)) w("Termin (UTC): " + (od || "?") + " – " + (dop || "do odwołania"), "font-size:12px");
      if (/^https:\/\//.test(p.url || "")) {
        var a = document.createElement("a");
        a.href = p.url; a.target = "_blank"; a.rel = "noopener";
        a.textContent = "Pełna treść ostrzeżenia (BHMW) ↗";
        a.style.fontSize = "12px";
        box.appendChild(a);
      }
      w("Strefa odczytana automatycznie z ostrzeżenia nawigacyjnego, orientacyjna. Nie służy do nawigacji; wiążące jest ostrzeżenie BHMW.",
        "font-size:10px;opacity:0.7;margin-top:6px");
    });
  }
  function polPopup(e) {
    dymek(e, function (p, w) {
      var RODZ = { "National Defence Area": "Obszar obrony narodowej", "Underwater Exercise": "Ćwiczenia podwodne" };
      w("Obszar wojskowy (Polska)", "font-weight:bold");
      if (p.rodzaj) w("Rodzaj: " + (RODZ[p.rodzaj] || p.rodzaj));
      if (p.status && p.status !== "Unknown") w("Status: " + p.status);
      if (p.km2) w("Powierzchnia: ok. " + Math.round(+p.km2) + " km²");
      w("Stały obszar morski (EMODnet Human Activities). Dane poglądowe, nie do nawigacji. Czasowe zamknięcia są osobno (BHMW).",
        "font-size:11px;opacity:0.75;margin-top:6px");
    }, "260px");
  }
  function fwPopup(e) {
    dymek(e, function (p, w) {
      w(p.nazwa && p.nazwa !== "null" ? p.nazwa : "Morska farma wiatrowa", "font-weight:bold");
      if (p.kraj && p.kraj !== "null") w("Kraj: " + p.kraj);
      if (p.status && p.status !== "null" && p.status !== "Unknown") w("Status: " + p.status);
      if (p.moc && p.moc !== "null") w("Moc: " + p.moc + " MW", "font-size:12px");
      if (p.turbiny && p.turbiny !== "null") w("Turbiny: " + p.turbiny, "font-size:12px");
      w("Obrys wg EMODnet Human Activities. Dane poglądowe, nie do nawigacji.", "font-size:11px;opacity:0.75;margin-top:6px");
    }, "260px");
  }
  [["strefy-klik", zamPopup], ["strefy-pkt", zamPopup], ["poligony-pl-klik", polPopup], ["poligony-pl-pkt", polPopup],
   ["farmy-wyp", fwPopup]].forEach(function (a) {
    map.on("click", a[0], a[1]);
    map.on("mouseenter", a[0], function () { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", a[0], function () { map.getCanvas().style.cursor = ""; });
  });

  // ---------- Legenda ----------
  var tresc = document.querySelector("#legenda .p-tresc") || document.getElementById("legenda");
  var blok = document.createElement("div");
  blok.style.marginTop = "8px";
  var NAG = "font-weight:bold;margin-top:10px;border-top:1px solid rgba(255,255,255,0.18);padding-top:6px";
  var DROBNE = "font-size:10px;opacity:0.7;margin:0 0 2px 20px";
  var html =
    '<div style="font-weight:bold">Bałtyk</div>' +
    '<div style="' + NAG + '">Granice i żegluga</div>' +
    '<label style="display:block"><input type="checkbox" id="bl-granice" checked> Granice morskie (12 Mm, WSE), tory wodne, brzegi</label>' +
    '<div class="leg"><span style="display:inline-block;width:22px;border-top:2px dashed #ff6b6b;margin-right:6px;vertical-align:middle"></span><span>12 Mm (cienka) i granica WSE (gruba)</span></div>' +
    '<div id="bl-status" style="font-size:11px;opacity:0.8"></div>' +
    '<div style="' + NAG + '">Strefy i obszary wojskowe</div>' +
    '<label style="display:block"><input type="checkbox" id="bl-strefy"> Strefy zamykane i obszary wojskowe (BHMW, poligony)</label>' +
    '<div class="leg"><span class="kropka" style="background:#fa5252"></span><span>Zamknięta teraz (czerwony obszar)</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#ffa94d"></span><span>Czasowo, planowane (żółto-pomarańczowy obszar)</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#74c0fc"></span><span>Strefa stała, nie zamknięta (sam obrys)</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#e599f7"></span><span>Stały obszar wojskowy (obrys)</span></div>' +
    '<div id="bl-strefy-st" style="font-size:11px;opacity:0.8">brak danych</div>' +
    '<label style="display:block"><input type="checkbox" id="bl-inne"> Przeszkody, prace i płycizny (porty, tory)</label>' +
    '<div style="' + NAG + '">Infrastruktura</div>';
  GRUPY.forEach(function (g) {
    html += '<label style="display:block"><input type="checkbox" class="bl-g" data-g="' + g.id + '"> ' + g.nazwa + '</label>' +
      '<div id="bl-st-' + g.id + '" style="' + DROBNE + '">szukam warstw…</div>';
  });
  html += '<label style="display:block"><input type="checkbox" id="bl-farmy"> Farmy wiatrowe (morskie)</label>' +
    '<div id="bl-fw-st" style="' + DROBNE + '">…</div>' +
    '<div style="' + NAG + '">Głębokości (mapa morska BHMW)</div>' +
    '<label style="display:block"><input type="checkbox" id="bl-bhmw"> Głębokości i mapa morska BHMW (od przybliżenia ' + BHMW_OD + ')</label>' +
    '<div id="bl-bhmw-st" style="' + DROBNE + '">szukam usługi…</div>' +
    '<details style="margin:2px 0 2px 20px;font-size:11px"><summary>Wybór warstw BHMW</summary>' +
    '<div style="margin:4px 0">Przezroczystość: <input type="range" id="bl-bhmw-op" min="20" max="100" value="85" style="vertical-align:middle"></div>' +
    '<div id="bl-bhmw-lista" style="max-height:180px;overflow-y:auto"></div></details>' +
    '<div style="font-size:10px;opacity:0.7;margin-top:8px">Źródła: OpenSeaMap (tory wodne, oznakowanie), Natural Earth (brzegi), Marine Regions/VLIZ (granice 12 Mm i WSE, ' +
    'własne wyliczenie, orientacyjne), EMODnet Human Activities (obszary wojskowe, kable, rurociągi, platformy, farmy wiatrowe), ' +
    'Biuro Hydrograficzne Marynarki Wojennej (mapa morska, ostrzeżenia nawigacyjne). Dane poglądowe i niekompletne, nie do nawigacji.</div>';
  blok.innerHTML = html;
  tresc.appendChild(blok);

  function el(id) { return document.getElementById(id); }
  el("bl-granice").addEventListener("change", function () {
    wl.granice = this.checked;
    ustawWid(["baltyk-granice", "baltyk-morskie", "eez-12nm", "eez-wse", "eez-12nm-napis", "eez-wse-napis"], wl.granice);
  });
  el("bl-strefy").addEventListener("change", function () {
    wl.strefy = this.checked;
    zamOdswiez();
    ustawWid(["poligony-pl-klik", "poligony-pl-kontur", "poligony-pl-pkt"], wl.strefy);
  });
  el("bl-inne").addEventListener("change", function () { wl.inne = this.checked; zamOdswiez(); });
  el("bl-farmy").addEventListener("change", function () {
    wl.farmy = this.checked;
    ustawWid(["farmy-wyp", "farmy-kontur", "farmy-napis"], wl.farmy);
  });
  el("bl-bhmw").addEventListener("change", function () { wl.bhmw = this.checked; ustawWid(["bhmw"], wl.bhmw); });
  el("bl-bhmw-op").addEventListener("input", function () {
    BHMW.op = this.value / 100;
    if (map.getLayer("bhmw")) map.setPaintProperty("bhmw", "raster-opacity", BHMW.op);
  });
  Array.prototype.forEach.call(blok.querySelectorAll(".bl-g"), function (c) {
    c.addEventListener("change", function () {
      var id = c.getAttribute("data-g");
      wl[id] = c.checked;
      ustawWid(["baltyk-" + id], c.checked);
    });
  });
  map.on("error", function (e) {
    if (e && e.sourceId === "bhmw") {
      el("bl-bhmw-st").textContent = "BHMW: błąd pobierania mapy (serwer mógł odrzucić zapytanie z przeglądarki).";
    }
  });

  function pokaz() {
    var z = map.getZoom();
    el("bl-status").textContent = z >= ZOOM_OD ? "Widoczne (przybliżenie " + z.toFixed(1) + ")."
      : "Przybliż mapę (teraz " + z.toFixed(1) + ", od " + ZOOM_OD + ").";
  }
  map.on("zoom", pokaz);
  pokaz();

  function zamWczytaj() {
    if (document.hidden) return;
    fetch("zamkniecia.geojson?t=" + Math.floor(Date.now() / 60000))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        zamDane = d;
        zamOdswiez();
        var f = d.features || [];
        var gl = f.filter(function (x) { return ZAM_GLOWNE.indexOf(x.properties.typ) >= 0; });
        var akt = gl.filter(function (x) { return x.properties.stat === "aktywne"; }).length;
        var pl = gl.filter(function (x) { return x.properties.stat === "planowane"; }).length;
        var st = f.filter(function (x) { return x.properties.typ === "strefa"; }).length;
        el("bl-strefy-st").textContent = "Zamknięte teraz: " + akt + ", planowane: " + pl + ", stałych stref: " + st +
          ", pozostałych ostrzeżeń: " + (f.length - gl.length - st);
      })
      .catch(function () { el("bl-strefy-st").textContent = "brak danych (sprawdź automat „Zamkniecia akwenow”)"; });
  }
  zamWczytaj();
  setInterval(zamWczytaj, 10 * 60 * 1000);

  fetch("farmy_wiatrowe.geojson?t=" + Math.floor(Date.now() / 600000))
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { el("bl-fw-st").textContent = "obszarów: " + (d.features || []).length; })
    .catch(function () { el("bl-fw-st").textContent = "brak pliku (uruchom automat „Poligony PL”)"; });

  function bhmwLista() {
    var l = el("bl-bhmw-lista");
    l.textContent = "";
    BHMW.warstwy.slice(0, 120).forEach(function (x) {
      var lab = document.createElement("label");
      lab.style.display = "block";
      var c = document.createElement("input");
      c.type = "checkbox";
      c.checked = BHMW.wybrane.indexOf(x.n) >= 0;
      c.addEventListener("change", function () {
        var i = BHMW.wybrane.indexOf(x.n);
        if (c.checked && i < 0) BHMW.wybrane.push(x.n);
        if (!c.checked && i >= 0) BHMW.wybrane.splice(i, 1);
        try { localStorage.setItem("bl-bhmw", JSON.stringify(BHMW.wybrane)); } catch (e) {}
        bhmwOdswiez();
        el("bl-bhmw-st").textContent = "Wybrane warstwy: " + (BHMW.wybrane.join(", ") || "brak");
      });
      lab.appendChild(c);
      lab.appendChild(document.createTextNode(" " + (x.t && x.t !== x.n ? x.t + " (" + x.n + ")" : x.n)));
      l.appendChild(lab);
    });
  }

  map.on("style.load", dodaj);
  if (map.isStyleLoaded()) dodaj();

  szukaj().then(function () {
    GRUPY.forEach(function (g) {
      var e = el("bl-st-" + g.id), n = znal[g.id];
      if (e) e.textContent = n === null ? "serwer niedostępny" : (n.length ? "warstwy: " + n.join(", ") : "brak warstwy na serwerze");
    });
    if (BHMW.url) {
      el("bl-bhmw-st").textContent = "Usługa: " + BHMW.url + " | warstw: " + BHMW.warstwy.length +
        " | wybrane: " + (BHMW.wybrane.join(", ") || "brak (wybierz poniżej)");
      bhmwLista();
    } else {
      el("bl-bhmw-st").textContent = "Nie znaleziono usługi BHMW pod znanymi adresami (adres albo brak zgody serwera).";
    }
    if (map.isStyleLoaded()) dodajGrupy();
    else map.once("idle", dodajGrupy);
  });
})();
