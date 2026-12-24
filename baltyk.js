(function () {
  var ZOOM_OD = 6.3;                 // brzegi, tory wodne (Baltyk), farmy
  var SWIAT_OD = 5;                  // OpenSeaMap, caly swiat
  var BHMW_STRONA = "https://bhmw-wms.wp.mil.pl";
  var GEBCO_URL = "https://wms.gebco.net/mapserv?";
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
  var ZAM_GLOWNE = ["zamkniecie", "cwiczenia", "strzelania"];
  var wl = { granice: true, strefy: false, inne: false, farmy: false, swiat: false, gebco: false };
  GRUPY.forEach(function (g) { wl[g.id] = false; });
  var znal = null;
  var zamDane = { type: "FeatureCollection", features: [] };

  function przed() { return map.getLayer("statki-postoj") ? "statki-postoj" : undefined; }
  function wid(v) { return v ? "visible" : "none"; }
  function ustawWid(ids, v) {
    ids.forEach(function (id) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", wid(v)); });
  }
  function seamarkWid() {
    ustawWid(["baltyk-morskie"], wl.granice && !wl.swiat);
    ustawWid(["seamark-swiat"], wl.swiat);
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

  // ---------- Lista warstw z serwera EMODnet ----------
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
  function szukaj() {
    return warstwySerwera("emodnet").then(function (w) {
      znal = {};
      GRUPY.forEach(function (g) {
        znal[g.id] = !w ? null : w.filter(function (x) {
          var s = x.n + " " + x.t;
          return g.re.test(s) && !WYKLUCZ.test(s);
        }).slice(0, g.maks).map(function (x) { return x.n; });
      });
    });
  }

  // ---------- Strefy zamykane (BHMW) ----------
  function zamWybrane() {
    var wyp = [], pkt = [];
    (zamDane.features || []).forEach(function (f) {
      var t = f.properties.typ;
      var zamkn = ZAM_GLOWNE.indexOf(t) >= 0;                      // zamkniecia, cwiczenia, strzelania: zawsze widoczne
      var ok = zamkn ? true : (t === "strefa" ? wl.strefy : wl.inne);
      if (ok) (f.geometry.type === "Point" ? pkt : wyp).push(f);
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
           paint: { "circle-radius": ["case", ["in", ["get", "typ"], ["literal", ZAM_GLOWNE]], 4, 2],
        "circle-color": KOL, "circle-opacity": 0.6,
        "circle-stroke-width": ["case", ["in", ["get", "typ"], ["literal", ZAM_GLOWNE]], 2, 0],
        "circle-stroke-color": "#ffffff" } }, pr); 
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

  // ---------- Warstwy podstawowe, swiat i linie morskie ----------
  function dodaj() {
    if (map.getSource("baltyk-granice")) return;
    var pr = przed(), v = wid(wl.granice);
    // GEBCO (kolorowa mapa glebokosci, caly swiat) - na samym dole
    map.addSource("gebco", { type: "raster", tileSize: 256, minzoom: 0, maxzoom: 12, attribution: "© GEBCO",
      tiles: [GEBCO_URL + "SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&FORMAT=image%2Fpng&TRANSPARENT=true&LAYERS=GEBCO_LATEST" +
        "&STYLES=&CRS=EPSG%3A3857&WIDTH=256&HEIGHT=256&BBOX={bbox-epsg-3857}"] });
    map.addLayer({ id: "gebco", type: "raster", source: "gebco", layout: { visibility: wid(wl.gebco) },
      paint: { "raster-opacity": 0.6 } }, pr);
    map.addSource("baltyk-granice", { type: "geojson", data: "wybrzeze_baltyk.geojson" });
    map.addLayer({ id: "baltyk-granice", type: "line", source: "baltyk-granice", minzoom: ZOOM_OD, layout: { visibility: v },
      paint: { "line-color": "#8e9aaf", "line-width": 0, "line-opacity": 0 } }, pr);
    // OpenSeaMap: wersja dla Baltyku (z granicami) i wersja dla calego swiata (osobny przelacznik)
    map.addSource("baltyk-morskie", { type: "raster", tiles: ["https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"],
      tileSize: 256, minzoom: 5, maxzoom: 18, bounds: OBSZAR, attribution: "© OpenSeaMap contributors" });
    map.addLayer({ id: "baltyk-morskie", type: "raster", source: "baltyk-morskie", minzoom: ZOOM_OD,
      layout: { visibility: wid(wl.granice && !wl.swiat) }, paint: { "raster-opacity": 0.9 } }, pr);
    map.addSource("seamark-swiat", { type: "raster", tiles: ["https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"],
      tileSize: 256, minzoom: 5, maxzoom: 18, attribution: "© OpenSeaMap contributors" });
    map.addLayer({ id: "seamark-swiat", type: "raster", source: "seamark-swiat", minzoom: SWIAT_OD,
      layout: { visibility: wid(wl.swiat) }, paint: { "raster-opacity": 0.9 } }, pr);
    // czerwone przerywane linie: 12 Mm i WSE (granice_morskie.geojson)
    map.addSource("granice-morskie", { type: "geojson", data: "granice_morskie.geojson" });
    map.addLayer({ id: "eez-12nm", type: "line", source: "granice-morskie", minzoom: 5, filter: ["==", ["get", "typ"], "12nm"],
      layout: { visibility: v }, paint: { "line-color": "#b5606a", "line-width": 0.9, "line-dasharray": [4, 4], "line-opacity": 0.5 } }, pr);
    map.addLayer({ id: "eez-wse", type: "line", source: "granice-morskie", minzoom: 5, filter: ["==", ["get", "typ"], "eez"],
      layout: { visibility: v }, paint: { "line-color": "#b5606a", "line-width": 1.4, "line-dasharray": [6, 4], "line-opacity": 0.55 } }, pr);
    var font = fwCzcionka(), s = map.getStyle();
    if (font && s && s.glyphs) {
      [["eez-12nm-napis", "12nm", "12 Mm"], ["eez-wse-napis", "eez", "Granica WSE"]].forEach(function (a) {
        map.addLayer({ id: a[0], type: "symbol", source: "granice-morskie", minzoom: 7, filter: ["==", ["get", "typ"], a[1]],
          layout: { visibility: v, "symbol-placement": "line", "symbol-spacing": 420, "text-field": a[2], "text-font": font,
            "text-size": 11, "text-max-angle": 40 },
          paint: { "text-color": "#c98f95", "text-opacity": 0.65, "text-halo-color": "rgba(20,24,30,0.5)", "text-halo-width": 1 } }, pr);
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
    '<label style="display:block"><input type="checkbox" id="bl-granice" checked> Granice morskie (12 Mm, WSE), tory wodne</label>' +
    '<div class="leg"><span style="display:inline-block;width:22px;border-top:1px dashed #b5606a;margin-right:6px;vertical-align:middle"></span><span>12 Mm (cienka) i granica WSE (gruba)</span></div>' +
    '<div id="bl-status" style="font-size:11px;opacity:0.8"></div>' +
    '<div style="' + NAG + '">Strefy i obszary wojskowe</div>' +
    '<label style="display:block"><input type="checkbox" id="bl-strefy"> Stałe strefy i obszary wojskowe (obrysy)</label>' +
    '<div class="leg"><span class="kropka" style="background:#fa5252"></span><span>Zamknięta teraz (czerwony obszar, zawsze widoczny)</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#ffa94d"></span><span>Czasowo, planowane (żółto-pomarańczowy obszar, zawsze widoczny)</span></div>' +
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
    '<div style="' + NAG + '">Reszta świata (uzupełnienie)</div>' +
    '<label style="display:block"><input type="checkbox" id="bl-swiat"> Znaki nawigacyjne i tory wodne (OpenSeaMap, cały świat, od przybliżenia ' + SWIAT_OD + ')</label>' +
    '<label style="display:block"><input type="checkbox" id="bl-gebco"> Głębokości, kolorowa mapa (GEBCO, cały świat)</label>' +
    '<div id="bl-gebco-st" style="' + DROBNE + '">Rozdzielczość ok. 450 m, bez liczb głębokości.</div>' +
    '<a href="' + BHMW_STRONA + '" target="_blank" rel="noopener" style="display:block;margin-top:6px;font-size:12px">' +
    'Oficjalna mapa morska BHMW z liczbami głębokości (nowa karta, trzeba przepisać kod z obrazka) ↗</a>' +
    '<div style="font-size:10px;opacity:0.7;margin-top:8px">Źródła: OpenSeaMap (tory wodne, oznakowanie), Natural Earth (brzegi), Marine Regions/VLIZ (granice 12 Mm i WSE, ' +
    'własne wyliczenie, orientacyjne), EMODnet Human Activities (obszary wojskowe, kable, rurociągi, platformy, farmy wiatrowe), ' +
    'GEBCO (głębokości, świat), Biuro Hydrograficzne Marynarki Wojennej (ostrzeżenia nawigacyjne). Dane poglądowe i niekompletne, nie do nawigacji.</div>';
  blok.innerHTML = html;
  tresc.appendChild(blok);

  function el(id) { return document.getElementById(id); }
  el("bl-granice").addEventListener("change", function () {
    wl.granice = this.checked;
    ustawWid(["baltyk-granice", "eez-12nm", "eez-wse", "eez-12nm-napis", "eez-wse-napis"], wl.granice);
    seamarkWid();
  });
  el("bl-strefy").addEventListener("change", function () { wl.strefy = this.checked; zamOdswiez();
    ustawWid(["poligony-pl-klik", "poligony-pl-kontur", "poligony-pl-pkt"], wl.strefy);
  });
  el("bl-inne").addEventListener("change", function () { wl.inne = this.checked; zamOdswiez(); });
  el("bl-farmy").addEventListener("change", function () {
    wl.farmy = this.checked;
    ustawWid(["farmy-wyp", "farmy-kontur", "farmy-napis"], wl.farmy);
  });
  el("bl-swiat").addEventListener("change", function () { wl.swiat = this.checked; seamarkWid(); });
  el("bl-gebco").addEventListener("change", function () {
    wl.gebco = this.checked;
    ustawWid(["gebco"], wl.gebco);
    el("bl-gebco-st").textContent = "Rozdzielczość ok. 450 m, bez liczb głębokości.";
  });
  Array.prototype.forEach.call(blok.querySelectorAll(".bl-g"), function (c) {
    c.addEventListener("change", function () {
      var id = c.getAttribute("data-g");
      wl[id] = c.checked;
      ustawWid(["baltyk-" + id], c.checked);
    });
  });
  map.on("error", function (e) {
    if (!e || !e.sourceId) return;
    if (e.sourceId === "gebco") {
      el("bl-gebco-st").textContent = "GEBCO: błąd pobierania mapy (serwer mógł odrzucić zapytanie z przeglądarki).";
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

  map.on("style.load", dodaj);
  if (map.isStyleLoaded()) dodaj();

  szukaj().then(function () {
    GRUPY.forEach(function (g) {
      var e = el("bl-st-" + g.id), n = znal[g.id];
      if (e) e.textContent = n === null ? "serwer niedostępny" : (n.length ? "warstwy: " + n.join(", ") : "brak warstwy na serwerze");
    });
    if (map.isStyleLoaded()) dodajGrupy();
    else map.once("idle", dodajGrupy);
  });
    // ---------- Odczyt glebokosci po dotknieciu mapy (GEBCO GetFeatureInfo) ----------
  var glebWl = false, glebWarstwa = "GEBCO_LATEST", glebSzukano = false;
  var glebBlok = document.createElement("div");
  glebBlok.innerHTML =
    '<label style="display:block"><input type="checkbox" id="bl-gleb"> Odczyt głębokości po dotknięciu mapy (GEBCO)</label>' +
    '<div id="bl-gleb-st" style="' + DROBNE + '">Włącz i dotknij morze.</div>';
  var glebKotwica = el("bl-gebco-st");
  if (glebKotwica && glebKotwica.parentNode) glebKotwica.parentNode.insertBefore(glebBlok, glebKotwica.nextSibling);
  else tresc.appendChild(glebBlok);
  glebBlok.style.display = "none";

  function merc(lon, lat) {
    var R = 6378137;
    return [R * lon * Math.PI / 180, R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
  }
  function glebSzukaj() {
    if (glebSzukano) return Promise.resolve();
    glebSzukano = true;
    return fetch(GEBCO_URL + "SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        var x = new DOMParser().parseFromString(t, "text/xml"), L = x.getElementsByTagName("Layer"), kand = [];
        for (var i = 0; i < L.length; i++) {
          var n = "", k = L[i].children;
          for (var j = 0; j < k.length; j++) if (k[j].localName === "Name") n = k[j].textContent;
          if (n && L[i].getAttribute("queryable") === "1") kand.push(n);
        }
        var w = kand.filter(function (n) { return /latest/i.test(n) && !/sub|tid|ice|relief|shad/i.test(n); })[0] ||
          kand.filter(function (n) { return /gebco/i.test(n) && !/tid/i.test(n); })[0];
        if (w) glebWarstwa = w;
        el("bl-gleb-st").textContent = "Warstwa odczytu: " + glebWarstwa + (kand.length ? "" : " (serwer nie oznacza warstw jako odczytywalnych)");
      })
      .catch(function () { el("bl-gleb-st").textContent = "Nie pobrano listy warstw GEBCO (używam: " + glebWarstwa + ")."; });
  }
  function glebWartosc(t) {
    var m = /(?:value_0|value_list|values|value|elevation|depth)\s*[=:]\s*['"]?(-?\d+(?:[.,]\d+)?)/i.exec(t);
    if (!m) m = /(-?\d+(?:\.\d+)?)/.exec(t.replace(/GetFeatureInfo|Layer\s*'[^']*'|Feature\s*\d+/gi, ""));
    return m ? parseFloat(m[1].replace(",", ".")) : null;
  }
  function glebDymek(lngLat, tekst, szczegol) {
    var box = document.createElement("div");
    var a = document.createElement("div");
    a.style.cssText = "font-weight:bold;font-size:15px";
    a.textContent = tekst;
    box.appendChild(a);
    if (szczegol) {
      var s = document.createElement("div");
      s.style.cssText = "font-size:11px;opacity:0.8;margin-top:4px;max-width:240px;word-break:break-word";
      s.textContent = szczegol;
      box.appendChild(s);
    }
    var o = document.createElement("div");
    o.style.cssText = "font-size:10px;opacity:0.7;margin-top:6px";
    o.textContent = "Szacunek z modelu GEBCO (siatka ok. 450 m), nie sondaż. Nie do nawigacji.";
    box.appendChild(o);
    new maplibregl.Popup({ maxWidth: "260px" }).setLngLat(lngLat).setDOMContent(box).addTo(map);
  }
  el("bl-gleb").addEventListener("change", function () {
    glebWl = this.checked;
    map.getCanvas().style.cursor = glebWl ? "crosshair" : "";
    if (glebWl) glebSzukaj();
  });
  map.on("click", function (e) {
    if (!glebWl) return;
    var H = 50;
    var p1 = map.unproject([e.point.x - H, e.point.y + H]), p2 = map.unproject([e.point.x + H, e.point.y - H]);
    var a = merc(p1.lng, p1.lat), b = merc(p2.lng, p2.lat), w = encodeURIComponent(glebWarstwa);
    var u = GEBCO_URL + "SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=" + w + "&QUERY_LAYERS=" + w +
      "&STYLES=&CRS=EPSG%3A3857&BBOX=" + [a[0], a[1], b[0], b[1]].join(",") +
      "&WIDTH=101&HEIGHT=101&I=50&J=50&INFO_FORMAT=text%2Fplain&FEATURE_COUNT=1";
    el("bl-gleb-st").textContent = "Pytam serwer GEBCO…";
    fetch(u)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (t) {
        var v = glebWartosc(t);
        if (v === null) {
          el("bl-gleb-st").textContent = "Nie rozpoznano odpowiedzi serwera.";
          glebDymek(e.lngLat, "Brak odczytu", "Odpowiedź serwera: " + t.replace(/\s+/g, " ").slice(0, 160));
          return;
        }
        el("bl-gleb-st").textContent = "Warstwa odczytu: " + glebWarstwa;
        if (v < 0) glebDymek(e.lngLat, "Głębokość: " + Math.round(-v) + " m");
        else if (v > 0) glebDymek(e.lngLat, "Ląd: " + Math.round(v) + " m n.p.m.");
        else glebDymek(e.lngLat, "Linia brzegowa (0 m)");
      })
      .catch(function (err) {
        el("bl-gleb-st").textContent = "Błąd odczytu: " + err.message + " (serwer mógł odrzucić zapytanie z przeglądarki).";
        glebDymek(e.lngLat, "Brak odczytu", "Błąd: " + err.message);
      });
  });
   // ---------- Ikona ⚓: ostrzezenia nawigacyjne BHMW jako znaczniki 📖 ----------
  var NAWIG_WSZYSTKIE = false;           // true = takze drobne ostrzezenia portowe (przeszkody, plycizny)
  var nawigWl = false;
  var nawigStyl = document.createElement("style");
  nawigStyl.textContent = "#btn-flota-cieni{display:none!important}";          // stary przycisk "tylko flota cieni" ukryty
  document.head.appendChild(nawigStyl);

  function nawigIkona() {
    var c = document.createElement("canvas");
    c.width = 48; c.height = 48;
    var x = c.getContext("2d");
    x.font = "32px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText("📖", 24, 26);
    return x.getImageData(0, 0, 48, 48);
  }
  function nawigSrodek(g) {
    if (!g) return null;
    if (g.type === "Point") return g.coordinates;
    var p = g.type === "Polygon" ? g.coordinates[0] : (g.type === "LineString" ? g.coordinates : null);
    if (!p || !p.length) return null;
    var n = p.length, sx = 0, sy = 0;
    if (g.type === "Polygon" && n > 1) n--;                           // pomijamy powtorzony ostatni wierzcholek
    for (var i = 0; i < n; i++) { sx += p[i][0]; sy += p[i][1]; }
    return [sx / n, sy / n];
  }
  function nawigPunkty() {
    var out = [];
    (zamDane.features || []).forEach(function (f) {
      var p = f.properties || {};
      if (p.stat === "stala" || p.typ === "strefa") return;
      var glowny = ZAM_GLOWNE.indexOf(p.typ) >= 0 || p.poz_bhmw;
      if (!glowny && !NAWIG_WSZYSTKIE) return;
      var s = nawigSrodek(f.geometry);
      if (s) out.push({ type: "Feature", properties: p, geometry: { type: "Point", coordinates: s } });
    });
    return { type: "FeatureCollection", features: out };
  }
  function nawigDodaj() {
    if (!map.hasImage("nawig-ikona")) map.addImage("nawig-ikona", nawigIkona());
    if (map.getSource("nawig")) return;
    map.addSource("nawig", { type: "geojson", data: nawigPunkty() });
    map.addLayer({ id: "nawig-pkt", type: "symbol", source: "nawig", minzoom: 4,
      layout: { visibility: wid(nawigWl), "icon-image": "nawig-ikona", "icon-size": 0.8,
        "icon-allow-overlap": true, "icon-ignore-placement": true } });
  }
  function nawigOdswiez() {
    var s = map.getSource("nawig");
    if (s) s.setData(nawigPunkty());
  }
  function nawigDane(cb) {
    if ((zamDane.features || []).length) { cb(); return; }
    fetch("zamkniecia.geojson?t=" + Math.floor(Date.now() / 60000))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { zamDane = d; cb(); })
      .catch(function () { cb(); });
  }
  var nawigToast = null, nawigTimer = null;
  function nawigKomunikat(t) {
    if (!nawigToast) {
      nawigToast = document.createElement("div");
      nawigToast.style.cssText = "position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:50%;transform:translateX(-50%);" +
        "z-index:30;background:#111;color:#fff;padding:8px 14px;border-radius:10px;font:13px sans-serif;" +
        "box-shadow:0 2px 10px rgba(0,0,0,0.5);display:none;max-width:80vw;text-align:center";
      document.body.appendChild(nawigToast);
    }
    nawigToast.textContent = t;
    nawigToast.style.display = "block";
    clearTimeout(nawigTimer);
    nawigTimer = setTimeout(function () { nawigToast.style.display = "none"; }, 3500);
  }
  function nawigPokaz() {
    var f = nawigPunkty().features;
    if (!f.length) { nawigKomunikat("Brak aktualnych ostrzeżeń nawigacyjnych (BHMW) z położeniem na mapie."); return; }
    nawigKomunikat("Ostrzeżenia nawigacyjne BHMW: " + f.length + " (dotknij 📖, aby zobaczyć szczegóły).");
    var b = map.getBounds(), wWidoku = f.some(function (x) { return b.contains(x.geometry.coordinates); });
    if (wWidoku) return;
    var lo = f.map(function (x) { return x.geometry.coordinates[0]; }), la = f.map(function (x) { return x.geometry.coordinates[1]; });
    map.fitBounds([[Math.min.apply(null, lo), Math.min.apply(null, la)], [Math.max.apply(null, lo), Math.max.apply(null, la)]],
      { padding: { top: 120, bottom: 140, left: 70, right: 50 }, maxZoom: 9, duration: 800 });
  }
  map.on("style.load", nawigDodaj);
  if (map.isStyleLoaded()) nawigDodaj();
  map.on("click", "nawig-pkt", zamPopup);
  map.on("mouseenter", "nawig-pkt", function () { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", "nawig-pkt", function () { map.getCanvas().style.cursor = ""; });
  setInterval(function () { if (nawigWl) nawigOdswiez(); }, 60000);

  var nawigBtn = document.createElement("button");
  nawigBtn.id = "btn-nawig";
  nawigBtn.className = "ikona-menu";
  nawigBtn.textContent = "⚓";
  nawigBtn.title = "Ostrzeżenia nawigacyjne (BHMW)";
  nawigBtn.setAttribute("aria-label", "Ostrzeżenia nawigacyjne BHMW");
  nawigBtn.addEventListener("click", function () {
    nawigWl = !nawigWl;
    nawigBtn.classList.toggle("akt", nawigWl);
    ustawWid(["nawig-pkt"], nawigWl);
    if (nawigWl) nawigDane(function () { nawigOdswiez(); nawigPokaz(); });
  });
  var nawigLewa = document.getElementById("lewa");
  if (nawigLewa) setTimeout(function () { nawigLewa.appendChild(nawigBtn); }, 900); 
  // ---------- Mostek dla Narzędzi Sternika (Skipper Suite) ----------
  window.BALTYK_API = {
    setOpenSeaMap: function (on) {
      var cb = el("bl-swiat");
      if (cb && cb.checked !== on) { cb.checked = on; cb.dispatchEvent(new Event("change")); }
    },
    setStrefy: function (on) {
      var cb = el("bl-strefy");
      if (cb && cb.checked !== on) { cb.checked = on; cb.dispatchEvent(new Event("change")); }
      if (nawigWl !== on) nawigBtn.click();
    }
  };
})();
