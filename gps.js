(function () {
  var czesci = location.pathname.split("/").filter(Boolean);
  var BAZA = "https://raw.githubusercontent.com/" + location.hostname.split(".")[0] + "/" +
    (czesci[0] || "") + "/dane_gps/";
  var widoczne = true;
  var dane = { type: "FeatureCollection", features: [] };
  var KOL = ["step", ["get", "pct"], "#2f9e44", 2, "#fcc419", 10, "#e03131"];

  function dodaj() {
    if (map.getSource("gps")) return;
    var przed = map.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    var wid = widoczne ? "visible" : "none";
    map.addSource("gps", { type: "geojson", data: dane });
    map.addLayer({ id: "gps-wypelnienie", type: "fill", source: "gps", minzoom: 3, layout: { visibility: wid },
      paint: { "fill-color": KOL, "fill-opacity": ["step", ["get", "pct"], 0.12, 2, 0.4, 10, 0.55] } }, przed);
    map.addLayer({ id: "gps-kontur", type: "line", source: "gps", minzoom: 3, layout: { visibility: wid },
      paint: { "line-color": KOL, "line-width": 0.6, "line-opacity": 0.6 } }, przed);
  }
  map.on("style.load", dodaj);
  if (map.isStyleLoaded()) dodaj();

    map.on("click", "gps-wypelnienie", function (e) {
    return;                                  // dotkniecie pola nic nie otwiera 
    var p = e.features[0].properties;
    var box = document.createElement("div");
    var t = document.createElement("div");
    t.style.fontWeight = "bold";
    t.textContent = "Zakłócenia GPS (ADS-B, 24 h)";
    var a = document.createElement("div");
    a.textContent = "Niska dokładność nawigacji: " + p.pct + "% samolotów (" + p.bad + " z " + p.total + ").";
    var o = document.createElement("div");
    o.style.cssText = "font-size:11px;opacity:0.75;margin-top:4px";
    o.textContent = "Wskaźnik pośredni z danych samolotów, nie pomiar zagłuszania.";
    box.appendChild(t); box.appendChild(a); box.appendChild(o);
    new maplibregl.Popup({ maxWidth: "240px" }).setLngLat(e.lngLat).setDOMContent(box).addTo(map);
  });
  map.on("mouseenter", "gps-wypelnienie", function () { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", "gps-wypelnienie", function () { map.getCanvas().style.cursor = ""; });

  // ---------- Legenda ----------
  var tresc = document.querySelector("#legenda .p-tresc") || document.getElementById("legenda");
  var blok = document.createElement("div");
  blok.style.marginTop = "8px";
  blok.innerHTML =
    '<label><input type="checkbox" id="gps-przel" checked> Zakłócenia GPS Bałtyk i wybrzeże (24 h)</label>' +
    '<div class="leg"><span class="kropka" style="background:#2f9e44"></span><span>Poniżej 2% samolotów z niską dokładnością</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#fcc419"></span><span>2–10%</span></div>' +
    '<div class="leg"><span class="kropka" style="background:#e03131"></span><span>Powyżej 10% (prawdopodobne zakłócenia)</span></div>' +
    '<div id="gps-status" style="font-size:11px;opacity:0.8">brak danych</div>' +
    '<div style="font-size:10px;opacity:0.7">Szacunek z danych ADS-B (dokładność nawigacji samolotów, metoda jak GPSJam). ' +
    'Nie jest to pomiar zagłuszania; brak pola oznacza brak ruchu lotniczego.</div>';
  tresc.appendChild(blok);
  var status = document.getElementById("gps-status");
  document.getElementById("gps-przel").addEventListener("change", function () {
    widoczne = this.checked;
    ["gps-wypelnienie", "gps-kontur"].forEach(function (id) {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", widoczne ? "visible" : "none");
    });
  });

  function wczytaj() {
    if (document.hidden) return;
    fetch(BAZA + "gps_hex.geojson?t=" + Math.floor(Date.now() / 60000))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        dane = d;
        var z = map.getSource("gps");
        if (z) z.setData(d);
        var n = (d.features || []).length;
        var czas = d.t ? new Date(d.t * 1000).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }) : "?";
        status.textContent = "Pól na mapie: " + n + " (stan z " + czas + ")";
      })
      .catch(function () { status.textContent = "brak danych (sprawdź automat „Zaklocenia GPS”)"; });
  }
  wczytaj();
  setInterval(wczytaj, 10 * 60 * 1000);
})();
