(function () {
  var ZOOM_OD = 6.3;
  var OBSZAR = [9.0, 53.0, 31.0, 66.5];        // caly Baltyk: brzegi i tory wodne
  var POLSKA = [13.0, 53.4, 21.8, 56.6];       // polskie obszary morskie: granice i infrastruktura
  var WMS = {
    emodnet: { url: "https://ows.emodnet-humanactivities.eu/wms", attr: "© EMODnet Human Activities (UE)" },
    vliz: { url: "https://geo.vliz.be/geoserver/MarineRegions/wms", attr: "© Marine Regions (VLIZ)" }
  };
  var GRUPY = [
    { id: "granice", nazwa: "Granice wód terytorialnych i strefy wyłącznej", serwer: "vliz", re: /eez_boundaries|eez_12nm|12nm/i, maks: 2 },
    { id: "kable", nazwa: "Kable podmorskie", serwer: "emodnet", re: /cable/i, maks: 3 },
    { id: "rury", nazwa: "Rurociągi", serwer: "emodnet", re: /pipeline/i, maks: 3 },
    { id: "platformy", nazwa: "Platformy i instalacje wydobywcze", serwer: "emodnet", re: /hydrocarbon|installation|platform/i, maks: 3 },
  ];
  var widoczne = true;
  var wl = {};
  var znal = null;                               // id grupy -> lista nazw warstw na serwerze
  var WYKLUCZ = /density|vessel|traffic|\bais\b|heat|intensity|route/i;   // pomijamy mapy gestosci ruchu
  GRUPY.forEach(function (g) { wl[g.id] = false; });

  // ---------- Lista warstw z serwerow WMS ----------
  function warstwySerwera(klucz) {
    return fetch(WMS[klucz].url + "?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        var x = new DOMParser().parseFromString(t, "text/xml"), out = [];
        var L = x.getElementsByTagName("Layer");
        for (var i = 0; i < L.length; i++) {
          var n = "", ti = "", k = L[i].children;
          for (var j = 0; j < k.length; j++) {
            if (k[j].localName === "Name") n = k[j].textContent;
            if (k[j].localName === "Title") ti = k[j].textContent;
          }
          if (n) out.push({ n: n, t: ti });
        }
        return out;
      })
      .catch(function () { return null; });
  }
  function szukaj() {
    return Promise.all([warstwySerwera("emodnet"), warstwySerwera("vliz")]).then(function (w) {
      var wsz = { emodnet: w[0], vliz: w[1] };
      znal = {};
      GRUPY.forEach(function (g) {
        var lista = wsz[g.serwer];
        if (!lista) { znal[g.id] = null; return; }
        znal[g.id] = lista.filter(function (x) { return g.re.test(x.n + " " + x.t) && !WYKLUCZ.test(x.n + " " + x.t); })
          .slice(0, g.maks).map(function (x) { return x.n; });
      });
    });
  }
  function wmsUrl(klucz, warstwy) {
    return WMS[klucz].url + "?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&FORMAT=image%2Fpng&TRANSPARENT=true" +
      "&LAYERS=" + encodeURIComponent(warstwy.join(",")) + "&STYLES=&CRS=EPSG%3A3857&WIDTH=256&HEIGHT=256&BBOX={bbox-epsg-3857}";
  }

  // ---------- Warstwy na mapie ----------
  function dodaj() {
    if (map.getSource("baltyk-granice")) return;
    var przed = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    var wid = widoczne ? "visible" : "none";
    map.addSource("baltyk-granice", { type: "geojson", data: "wybrzeze_baltyk.geojson" });
    map.addLayer({
      id: "baltyk-granice", type: "line", source: "baltyk-granice", minzoom: ZOOM_OD,
      layout: { visibility: wid },
      paint: { "line-color": "#8e9aaf", "line-width": ["interpolate", ["linear"], ["zoom"], 6, 0.8, 10, 1.6], "line-opacity": 0.9 }
    }, przed);
    map.addSource("baltyk-morskie", {
      type: "raster", tiles: ["https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"],
      tileSize: 256, minzoom: 5, maxzoom: 18, bounds: OBSZAR, attribution: "© OpenSeaMap contributors"
    });
    map.addLayer({
      id: "baltyk-morskie", type: "raster", source: "baltyk-morskie", minzoom: ZOOM_OD,
      layout: { visibility: wid }, paint: { "raster-opacity": 0.9 }
    }, przed);
    dodajGrupy();
  }
  function dodajGrupy() {
    if (!znal) return;
    var przed = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    GRUPY.forEach(function (g) {
      var nazwy = znal[g.id], id = "baltyk-" + g.id;
      if (!nazwy || !nazwy.length || map.getSource(id)) return;
      map.addSource(id, { type: "raster", tiles: [wmsUrl(g.serwer, nazwy)], tileSize: 256, minzoom: 4, maxzoom: 18,
        bounds: POLSKA, attribution: WMS[g.serwer].attr });
      map.addLayer({ id: id, type: "raster", source: id, minzoom: ZOOM_OD,
        layout: { visibility: wl[g.id] ? "visible" : "none" }, paint: { "raster-opacity": 0.85 } }, przed);
    });
  }
  map.on("style.load", dodaj);
  if (map.isStyleLoaded()) dodaj();

  // ---------- Legenda ----------
  var tresc = document.querySelector("#legenda .p-tresc") || document.getElementById("legenda");
  var blok = document.createElement("div");
  blok.style.marginTop = "8px";
  var html =
    '<label><input type="checkbox" id="baltyk-przel" checked> Bałtyk: granice i tory wodne (od przybliżenia ' + ZOOM_OD + ')</label>' +
    '<div id="baltyk-status" style="font-size:11px;opacity:0.8"></div>' +
    '<div style="font-weight:bold;margin-top:6px">Polskie obszary morskie</div>';
  GRUPY.forEach(function (g) {
    html += '<label style="display:block"><input type="checkbox" class="baltyk-g" data-g="' + g.id + '"> ' + g.nazwa + '</label>' +
      '<div id="baltyk-st-' + g.id + '" style="font-size:10px;opacity:0.7;margin:0 0 2px 20px">szukam warstw…</div>';
  });
  html += '<div style="font-size:10px;opacity:0.7">Tory wodne i oznakowanie: © OpenSeaMap contributors. Granice i brzegi: Natural Earth. ' +
    'Granice morskie: Marine Regions (VLIZ). Obszary wojskowe, kable, rurociągi, platformy, farmy wiatrowe: EMODnet Human Activities (UE). ' +
    'Dane poglądowe, niekompletne, nie do nawigacji.</div>';
  blok.innerHTML = html;
  tresc.appendChild(blok);

  var status = document.getElementById("baltyk-status");
  function pokaz() {
    var z = map.getZoom();
    status.textContent = z >= ZOOM_OD ? "Widoczne (przybliżenie " + z.toFixed(1) + ")."
      : "Przybliż mapę (teraz " + z.toFixed(1) + ", od " + ZOOM_OD + ").";
  }
  map.on("zoom", pokaz);
  pokaz();
  document.getElementById("baltyk-przel").addEventListener("change", function () {
    widoczne = this.checked;
    ["baltyk-granice", "baltyk-morskie"].forEach(function (id) {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", widoczne ? "visible" : "none");
    });
  });
  Array.prototype.forEach.call(blok.querySelectorAll(".baltyk-g"), function (c) {
    c.addEventListener("change", function () {
      var id = c.getAttribute("data-g");
      wl[id] = c.checked;
      if (map.getLayer("baltyk-" + id)) map.setLayoutProperty("baltyk-" + id, "visibility", c.checked ? "visible" : "none");
    });
  });

  szukaj().then(function () {
    GRUPY.forEach(function (g) {
      var el = document.getElementById("baltyk-st-" + g.id), n = znal[g.id];
      if (el) el.textContent = n === null ? "serwer niedostępny" : (n.length ? "warstwy: " + n.join(", ") : "brak warstwy na serwerze");
    });
    if (map.isStyleLoaded()) dodajGrupy();
    else map.once("idle", dodajGrupy);
  });
  // ---------- Czasowe zamkniecia akwenow (BHMW) ----------
  var zamDane = { type: "FeatureCollection", features: [] };
  var zamGl = false, zamStale = false, zamInne = false;          // domyslnie wszystko wylaczone
  var ZAM_KOL = ["match", ["get", "stat"], "planowane", "#fcc419", "stala", "#74c0fc", "#e03131"];
  var ZAM_GLOWNE = ["zamkniecie", "cwiczenia", "strzelania"];

  function zamWybrane() {
    var wid = [], pkt = [];
    (zamDane.features || []).forEach(function (f) {
      var t = f.properties.typ;
      var ok = ZAM_GLOWNE.indexOf(t) >= 0 ? zamGl : (t === "strefa" ? zamStale : zamInne);
      if (ok) (f.geometry.type === "Point" ? pkt : wid).push(f);
    });
    return [{ type: "FeatureCollection", features: wid }, { type: "FeatureCollection", features: pkt }];
  }
  function zamOdswiez() {
    var s = zamWybrane(), a = map.getSource("zamkniecia"), b = map.getSource("zamkniecia-pkt");
    if (a) a.setData(s[0]);
    if (b) b.setData(s[1]);
  }
  function zamDodaj() {
    if (map.getSource("zamkniecia")) return;
    var przed = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    var s = zamWybrane();
    map.addSource("zamkniecia", { type: "geojson", data: s[0] });         // obszary i linie (bez kropek)
    map.addSource("zamkniecia-pkt", { type: "geojson", data: s[1] });     // tylko prawdziwe punkty
    map.addLayer({ id: "zamkniecia-wyp", type: "fill", source: "zamkniecia", minzoom: 4,
      paint: { "fill-color": ZAM_KOL, "fill-opacity": ["match", ["get", "stat"], "stala", 0.06, 0.28] } }, przed);
    map.addLayer({ id: "zamkniecia-kontur", type: "line", source: "zamkniecia", minzoom: 4,
      paint: { "line-color": ZAM_KOL, "line-width": 1.8, "line-dasharray": [2, 1.5] } }, przed);
    map.addLayer({ id: "zamkniecia-pkt", type: "circle", source: "zamkniecia-pkt", minzoom: 4,
      paint: { "circle-radius": ["case", ["in", ["get", "typ"], ["literal", ZAM_GLOWNE]], 8, 5],
        "circle-color": ZAM_KOL, "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, przed);
  }
  map.on("style.load", zamDodaj);
  if (map.isStyleLoaded()) zamDodaj();

  function zamData(s) {
    var t = Date.parse(s);
    return isNaN(t) ? null : new Date(t).toLocaleString("pl-PL", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  }
  function zamPopup(e) {
    var p = e.features[0].properties;
    var box = document.createElement("div");
    function w(t, css) {
      var d = document.createElement("div");
      d.style.cssText = "margin:3px 0;" + (css || "");
      d.textContent = t;
      box.appendChild(d);
    }
    var pref = p.stat === "planowane" ? "Planowane: " : (p.stat === "stala" ? "Strefa stała (zamykana okresowo): " : "Obowiązuje: ");
    w(pref + p.tytul, "font-weight:bold");
    if (p.numer) w("Ostrzeżenie nawigacyjne " + p.numer, "font-size:12px;opacity:0.85");
    if (p.tekst) w(p.tekst);
    if (p.stat === "stala") w("Strefa jest zamknięta tylko w ogłoszonych terminach. Sprawdź aktualne ostrzeżenia (czerwone).", "font-size:12px");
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
    new maplibregl.Popup({ maxWidth: "280px" }).setLngLat(e.lngLat).setDOMContent(box).addTo(map);
  }
  ["zamkniecia-wyp", "zamkniecia-pkt"].forEach(function (id) {
    map.on("click", id, zamPopup);
    map.on("mouseenter", id, function () { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", id, function () { map.getCanvas().style.cursor = ""; });
  });

  var zamBlok = document.createElement("div");
  zamBlok.style.marginTop = "8px";
  zamBlok.innerHTML =
    '<label style="display:block"><input type="checkbox" id="zam-gl"> Zamknięcia stref, ćwiczenia, strzelania (BHMW)</label>' +
    '<label style="display:block"><input type="checkbox" id="zam-stale"> Stałe strefy okresowo zamykane (obrysy)</label>' +
    '<label style="display:block"><input type="checkbox" id="zam-inne"> Przeszkody, prace i płycizny (porty, tory)</label>' +
    '<div class="leg"><span class="kropka" style="background:#e03131"></span><span>Obowiązuje teraz</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#fcc419"></span><span>Planowane (do 7 dni)</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#74c0fc"></span><span>Stała strefa (zamykana tylko okresowo)</span></div>' +
    '<div id="zam-status" style="font-size:11px;opacity:0.8">brak danych</div>' +
    '<div style="font-size:10px;opacity:0.7">Źródło: ostrzeżenia nawigacyjne BHMW (NAVTEX), współrzędne odczytane automatycznie, orientacyjne.</div>';
  tresc.appendChild(zamBlok);
  document.getElementById("zam-gl").addEventListener("change", function () { zamGl = this.checked; zamOdswiez(); });
  document.getElementById("zam-stale").addEventListener("change", function () { zamStale = this.checked; zamOdswiez(); });
  document.getElementById("zam-inne").addEventListener("change", function () { zamInne = this.checked; zamOdswiez(); });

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
        var st = f.filter(function (x) { return x.properties.typ === "strefa"; }).length;
        document.getElementById("zam-status").textContent = "Zamknięć i ćwiczeń: " + gl.length + " (teraz: " + akt +
          "), stałych stref: " + st + ", pozostałych ostrzeżeń: " + (f.length - gl.length - st);
      })
      .catch(function () { document.getElementById("zam-status").textContent = "brak danych (sprawdź automat „Zamkniecia akwenow”)"; });
  }
  zamWczytaj();
  setInterval(zamWczytaj, 10 * 60 * 1000);

  // ---------- Poligony i obszary wojskowe: TYLKO polskie (plik poligony_pl.geojson) ----------
  var polWl = false;
  function polDodaj() {
    if (map.getSource("poligony-pl")) return;
    var przed = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    var wid = polWl ? "visible" : "none";
    map.addSource("poligony-pl", { type: "geojson", data: "poligony_pl.geojson" });
    map.addLayer({ id: "poligony-pl-wyp", type: "fill", source: "poligony-pl", minzoom: 5,
      filter: ["==", ["geometry-type"], "Polygon"], layout: { visibility: wid },
      paint: { "fill-color": "#ff922b", "fill-opacity": 0.14 } }, przed);
    map.addLayer({ id: "poligony-pl-kontur", type: "line", source: "poligony-pl", minzoom: 5, layout: { visibility: wid },
      paint: { "line-color": "#ff922b", "line-width": 1.6, "line-dasharray": [3, 2] } }, przed);
    map.addLayer({ id: "poligony-pl-pkt", type: "circle", source: "poligony-pl", minzoom: 5,
      filter: ["==", ["geometry-type"], "Point"], layout: { visibility: wid },
      paint: { "circle-radius": 6, "circle-color": "#ff922b", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, przed);
  }
  map.on("style.load", polDodaj);
  if (map.isStyleLoaded()) polDodaj();

  function polPopup(e) {
    var p = e.features[0].properties;
    var box = document.createElement("div");
    function w(t, css) {
      var d = document.createElement("div");
      d.style.cssText = "margin:3px 0;" + (css || "");
      d.textContent = t;
      box.appendChild(d);
    }
    w("Obszar wojskowy (Polska)", "font-weight:bold");
        var RODZ = { "National Defence Area": "Obszar obrony narodowej", "Underwater Exercise": "Ćwiczenia podwodne" };
    if (p.rodzaj) w("Rodzaj: " + (RODZ[p.rodzaj] || p.rodzaj));
    if (p.status && p.status !== "Unknown") w("Status: " + p.status);
    if (p.km2) w("Powierzchnia: ok. " + Math.round(+p.km2) + " km²");
    w("Stały obszar morski (EMODnet Human Activities), tylko polskie wody. Dane poglądowe, nie do nawigacji. " +
      "Czasowe zamknięcia są osobno (BHMW).", "font-size:11px;opacity:0.75;margin-top:6px");
    new maplibregl.Popup({ maxWidth: "260px" }).setLngLat(e.lngLat).setDOMContent(box).addTo(map);
  }
  ["poligony-pl-wyp", "poligony-pl-pkt"].forEach(function (id) {
    map.on("click", id, polPopup);
    map.on("mouseenter", id, function () { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", id, function () { map.getCanvas().style.cursor = ""; });
  });

  var polBlok = document.createElement("div");
  polBlok.style.marginTop = "8px";
  polBlok.innerHTML =
    '<label style="display:block"><input type="checkbox" id="pol-przel"> Poligony i obszary wojskowe (tylko Polska)</label>' +
    '<div id="pol-status" style="font-size:10px;opacity:0.7;margin:0 0 2px 20px">…</div>';
  tresc.appendChild(polBlok);
  document.getElementById("pol-przel").addEventListener("change", function () {
    polWl = this.checked;
    ["poligony-pl-wyp", "poligony-pl-kontur", "poligony-pl-pkt"].forEach(function (id) {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", polWl ? "visible" : "none");
    });
  });
  fetch("poligony_pl.geojson?t=" + Math.floor(Date.now() / 600000))
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { document.getElementById("pol-status").textContent = "obszarów: " + (d.features || []).length; })
    .catch(function () { document.getElementById("pol-status").textContent = "brak pliku (uruchom automat „Poligony PL”)"; });
    // ---------- Farmy wiatrowe: wlasne obrysy (plik farmy_wiatrowe.geojson), bez znaczkow ----------
  var fwWl = false;
  var FW_KOL = "#a5d8ff";
  function fwCzcionka() {
    var st = map.getStyle(), font = null;
    ((st && st.layers) || []).forEach(function (l) {
      if (!font && l.type === "symbol" && l.layout && l.layout["text-font"]) font = l.layout["text-font"];
    });
    return font;
  }
  function fwDodaj() {
    if (map.getSource("farmy-wiatrowe")) return;
    var przed = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    var wid = fwWl ? "visible" : "none";
    map.addSource("farmy-wiatrowe", { type: "geojson", data: "farmy_wiatrowe.geojson" });
    map.addLayer({ id: "farmy-wyp", type: "fill", source: "farmy-wiatrowe", minzoom: ZOOM_OD, layout: { visibility: wid },
      paint: { "fill-color": FW_KOL, "fill-opacity": 0.22 } }, przed);
    map.addLayer({ id: "farmy-kontur", type: "line", source: "farmy-wiatrowe", minzoom: ZOOM_OD, layout: { visibility: wid },
      paint: { "line-color": FW_KOL, "line-width": 1.4 } }, przed);
    var font = fwCzcionka(), st = map.getStyle();
    if (font && st && st.glyphs) {
      map.addLayer({ id: "farmy-napis", type: "symbol", source: "farmy-wiatrowe", minzoom: 7.5,
        layout: { visibility: wid, "symbol-placement": "line", "symbol-spacing": 320, "text-field": "Farmy wiatrowe",
          "text-font": font, "text-size": 11, "text-letter-spacing": 0.05, "text-max-angle": 40 },
        paint: { "text-color": "#d0ebff", "text-halo-color": "rgba(20,24,30,0.9)", "text-halo-width": 1.5 } }, przed);
    }
  }
  map.on("style.load", fwDodaj);
  if (map.isStyleLoaded()) fwDodaj();

  map.on("click", "farmy-wyp", function (e) {
    var p = e.features[0].properties;
    var box = document.createElement("div");
    function w(t, css) {
      var d = document.createElement("div");
      d.style.cssText = "margin:3px 0;" + (css || "");
      d.textContent = t;
      box.appendChild(d);
    }
    w(p.nazwa && p.nazwa !== "null" ? p.nazwa : "Morska farma wiatrowa", "font-weight:bold");
    if (p.kraj && p.kraj !== "null") w("Kraj: " + p.kraj);
    if (p.status && p.status !== "null" && p.status !== "Unknown") w("Status: " + p.status);
    if (p.moc && p.moc !== "null") w("Moc: " + p.moc + " MW", "font-size:12px");
    if (p.turbiny && p.turbiny !== "null") w("Turbiny: " + p.turbiny, "font-size:12px");
    w("Obrys wg EMODnet Human Activities. Dane poglądowe, nie do nawigacji.", "font-size:11px;opacity:0.75;margin-top:6px");
    new maplibregl.Popup({ maxWidth: "260px" }).setLngLat(e.lngLat).setDOMContent(box).addTo(map);
  });

  var fwBlok = document.createElement("div");
  fwBlok.style.marginTop = "8px";
  fwBlok.innerHTML =
    '<label style="display:block"><input type="checkbox" id="fw-przel"> Farmy wiatrowe (morskie)</label>' +
    '<div id="fw-status" style="font-size:10px;opacity:0.7;margin:0 0 2px 20px">…</div>';
  tresc.appendChild(fwBlok);
  document.getElementById("fw-przel").addEventListener("change", function () {
    fwWl = this.checked;
    ["farmy-wyp", "farmy-kontur", "farmy-napis"].forEach(function (id) {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", fwWl ? "visible" : "none");
    });
  });
  fetch("farmy_wiatrowe.geojson?t=" + Math.floor(Date.now() / 600000))
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { document.getElementById("fw-status").textContent = "obszarów: " + (d.features || []).length; })
    .catch(function () { document.getElementById("fw-status").textContent = "brak pliku (uruchom automat „Poligony PL”)"; });
  })();
