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
    { id: "wojsko", nazwa: "Poligony i obszary wojskowe", serwer: "emodnet", re: /militar/i, maks: 3 },
    { id: "kable", nazwa: "Kable podmorskie", serwer: "emodnet", re: /cable/i, maks: 3 },
    { id: "rury", nazwa: "Rurociągi", serwer: "emodnet", re: /pipeline/i, maks: 3 },
    { id: "platformy", nazwa: "Platformy i instalacje wydobywcze", serwer: "emodnet", re: /hydrocarbon|installation|platform/i, maks: 3 },
    { id: "wiatr", nazwa: "Morskie farmy wiatrowe", serwer: "emodnet", re: /wind/i, maks: 3 }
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
    'Dane poglądowe, niekompletne, nie do nawigacji. Czasowych zamknięć akwenów tu nie ma.</div>';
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
})();
