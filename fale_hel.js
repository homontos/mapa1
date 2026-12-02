(function () {
  var LAT = 54.85, LON = 18.70;
  // Szerokosci kolumn kafli na komputerze: pogoda, ropa, zloto, blisko granicy, indeks eskalacji, wiadomosci
  var KOL = "minmax(0,1.69fr) minmax(0,.855fr) minmax(0,.855fr) minmax(0,.88fr) minmax(0,.72fr) 280px";
  var SKALA = [[0.5, "#51cf66"], [1.0, "#fcc419"], [1.5, "#ff922b"], [2.5, "#f03e3e"], [Infinity, "#862e9c"]];
  var KIER = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  var DANE = null, T = 0, CZEKA = [];

  var st = document.createElement("style");
  st.textContent =
    ".fale-hel-w{min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden}" +
    ".fale-hel-w span{display:block;width:100%;height:100%}" +
    ".fale-hel-w svg{display:block;width:100%;height:100%}" +
    // komputer: tekst 40% | obrazek fali 14% | wykres reszta
    "@media (min-width:900px) and (hover:hover) and (pointer:fine){" +
    "html body #kafle.dock{grid-template-columns:" + KOL + "!important}" +
    "html body #kafle.dock .kafel .tr.pol>div:first-child{flex:0 0 44.2%!important;max-width:44.2%!important}" +
    "html body #kafle.dock .kafel .tr.pol>div.fale-hel-w{flex:0 0 12.8%!important;max-width:12.8%!important}" +
    "html body #kafle.dock .kafel .tr.pol>div:last-child{flex:1 1 0!important;max-width:none!important}}" +
    // telefon: tekst 33% | obrazek 12% | wykres 55%
    "@media not all and (min-width:900px) and (hover:hover) and (pointer:fine){" +
    "html body .kafel .tr.pol>div:first-child{flex:0 0 35%!important;max-width:35%!important}" +
    "html body .kafel .tr.pol>div.fale-hel-w{flex:0 0 10%!important;max-width:10%!important}" +
    "html body .kafel .tr.pol>div:last-child{flex:0 0 55%!important;max-width:55%!important}}";
  document.head.appendChild(st);

  function f1(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }
  function kolor(h) {
    if (h === null || h === undefined || isNaN(h)) return "#868e96";
    for (var i = 0; i < SKALA.length; i++) if (h < SKALA[i][0]) return SKALA[i][1];
    return "#862e9c";
  }
  function nazwaKier(d) {
    return (d === null || d === undefined || isNaN(d)) ? null : KIER[Math.round(d / 45) % 8] + " (" + Math.round(d) + "°)";
  }

  // ---------- Dane fal i wiatru ----------
  function dane(cb) {
    if (DANE && Date.now() - T < 900000) { cb(DANE); return; }
    CZEKA.push(cb);
    if (CZEKA.length > 1) return;
    function pobierz(u) { return fetch(u).then(function (r) { return r.json(); }).catch(function () { return null; }); }
    Promise.all([
      pobierz("https://marine-api.open-meteo.com/v1/marine?latitude=" + LAT + "&longitude=" + LON +
        "&current=wave_height,wave_direction,wave_period"),
      pobierz("https://api.open-meteo.com/v1/forecast?latitude=" + LAT + "&longitude=" + LON +
        "&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kn")
    ]).then(function (w) {
      var m = (w[0] && w[0].current) || {}, v = (w[1] && w[1].current) || {};
      DANE = { h: m.wave_height, okres: m.wave_period, kier: m.wave_direction,
        wiatr: v.wind_speed_10m, wk: v.wind_direction_10m, porywy: v.wind_gusts_10m };
      T = Date.now();
      var c = CZEKA;
      CZEKA = [];
      c.forEach(function (fn) { fn(DANE); });
    });
  }

  // ---------- Rysunek ----------
  function strzalka(cx, cy, rot, sk) {
    return '<g transform="translate(' + cx + " " + cy + ") rotate(" + rot + ") scale(" + sk + ')">' +
      '<path d="M0,-22 L9,-6 L3,-6 L3,16 L-3,16 L-3,-6 L-9,-6 Z" fill="#ffffff" stroke="rgba(0,0,0,0.55)" stroke-width="1"/></g>';
  }
  function svg(d, uklad) {
    var h = d.h, kol = kolor(h), jasne = (h === null || h === undefined || isNaN(h)) ? false : h >= 1.5;
    var liczba = (h === null || h === undefined || isNaN(h)) ? "–" : f1(h);
    var predk = (d.wiatr === null || d.wiatr === undefined || isNaN(d.wiatr)) ? "–" : Math.round(d.wiatr) + " kn";
    var ma = !(d.wk === null || d.wk === undefined || isNaN(d.wk));
    var rot = ma ? (d.wk + 180) % 360 : 0;
    var tk = jasne ? "#fff" : "#111";
    var s;
    if (uklad === "pionowy") {
      // powiekszone kolo, strzalka i tekst wypelniajace caly obszar
      s = '<svg viewBox="0 0 54 92" preserveAspectRatio="xMidYMid meet">' +
        '<circle cx="27" cy="24" r="23" fill="' + kol + '" stroke="rgba(255,255,255,0.6)" stroke-width="1.5"/>' +
        '<text x="27" y="28" text-anchor="middle" font-weight="bold" style="font-size:18px!important;fill:' + tk + '!important">' + liczba + "</text>" +
        '<text x="27" y="40" text-anchor="middle" style="font-size:9px!important;fill:' + tk + '!important">m</text>';
      if (ma) s += strzalka(27, 62, rot, 0.72);
      s += '<text x="27" y="90" text-anchor="middle" font-weight="bold" style="font-size:17px!important;fill:#fff!important">' + predk + "</text></svg>";
      return s;
    }
    s = '<svg viewBox="0 0 132 66" preserveAspectRatio="xMidYMid meet" width="100%">' +
      '<circle cx="32" cy="31" r="27" fill="' + kol + '" stroke="rgba(255,255,255,0.6)" stroke-width="1.5"/>' +
      '<text x="32" y="37" text-anchor="middle" font-weight="bold" style="font-size:20px!important;fill:' + tk + '!important">' + liczba + "</text>" +
      '<text x="32" y="51" text-anchor="middle" style="font-size:9px!important;fill:' + tk + '!important">m</text>';
    if (ma) s += strzalka(98, 28, rot, 1);
    s += '<text x="98" y="63" text-anchor="middle" font-weight="bold" style="font-size:12px!important;fill:#fff!important">' + predk + "</text></svg>";
    return s;
  }

  function wypelnij(box, uklad) {
    dane(function (d) {
      if (!box.isConnected) return;
      box.textContent = "";
      if (uklad === "panel") {
        var t = document.createElement("div");
        t.style.cssText = "font-weight:bold;margin-bottom:2px";
        t.textContent = "Na północ od Półwyspu Helskiego";
        box.appendChild(t);
      }
      var g = document.createElement(uklad === "panel" ? "div" : "span");
      if (uklad === "panel") g.style.cssText = "display:block;max-width:230px";
      g.innerHTML = svg(d, uklad === "pionowy" ? "pionowy" : "poziomy");
      box.appendChild(g);
      if (uklad === "panel") {
        var l1 = [];
        if (d.okres !== null && d.okres !== undefined) l1.push("okres fali " + f1(d.okres) + " s");
        var kf = nazwaKier(d.kier);
        if (kf) l1.push("fale z " + kf);
        var kw = nazwaKier(d.wk);
        var l2 = [];
        if (kw) l2.push("wiatr z " + kw);
        if (d.porywy !== null && d.porywy !== undefined) l2.push("porywy " + Math.round(d.porywy) + " kn");
        var s = document.createElement("div");
        s.style.cssText = "font-size:11px;opacity:0.85;line-height:1.4";
        s.textContent = [l1.join(", "), l2.join(", ")].filter(function (x) { return x; }).join(" · ");
        box.appendChild(s);
        var u = document.createElement("div");
        u.style.cssText = "font-size:10px;opacity:0.65;margin-top:2px";
        u.textContent = "Model (Open-Meteo, ICON Wave), nie pomiar z boi. Strzałka pokazuje, dokąd wieje wiatr.";
        box.appendChild(u);
      }
    });
  }

  // ---------- Menu 🌡️ ----------
  function wPanelu() {
    var p = document.getElementById("fale-panel");
    var tr = p && p.querySelector(".p-tresc");
    if (!tr) return false;
    if (tr.querySelector("#fale-hel")) return true;
    var wz = document.getElementById("gdynia-wykres") || document.getElementById("gdynia-pogoda");
    if (!wz || wz.parentNode !== tr) return false;
    var box = document.createElement("div");
    box.id = "fale-hel";
    box.style.cssText = "border-top:1px solid rgba(255,255,255,0.15);margin-top:6px;padding-top:6px";
    tr.insertBefore(box, wz.nextSibling);
    wypelnij(box, "panel");
    return true;
  }
  var proby = 0, zegar = setInterval(function () {
    proby++;
    if (wPanelu() || proby > 40) clearInterval(zegar);
  }, 1000);

  // ---------- Kafel pogody (💬): miedzy tekstem a wykresem ----------
  var kont = document.getElementById("kafle");
  function wKaflu() {
    if (!kont) return;
    var k = kont.querySelectorAll(".kafel");
    for (var i = 0; i < k.length; i++) {
      var h4 = k[i].querySelector("h4");
      if (!h4 || !/Pogoda/.test(h4.textContent)) continue;
      var tr = k[i].querySelector(".tr.pol");
      if (!tr || tr.querySelector(".fale-hel-w") || tr.children.length < 2) continue;
      var w = document.createElement("div");
      w.className = "fale-hel-w";
      tr.insertBefore(w, tr.children[1]);
      wypelnij(w, "pionowy");
    }
  }

  // ---------- Kafel "Blisko granicy": tytul nad czerwona kreska, wykres pod nia ----------
  var TYTUL_GR = "Obiekty ≤100 km od granicy";
  function granica() {
    if (!kont) return;
    var k = kont.querySelectorAll('.kafel[data-typ="granica"]');
    for (var i = 0; i < k.length; i++) {
      var h = k[i].querySelector("h4");
      if (h) {
        if (h.style.display === "none") h.style.display = "";
        h.style.whiteSpace = "nowrap";
        h.style.overflow = "hidden";
        h.style.textOverflow = "ellipsis";
        h.title = "Obiekty w promieniu 100 km od granicy Polski, ostatnie 24 godziny";
        if (h.textContent !== TYTUL_GR) h.textContent = TYTUL_GR;
      }
      var svg = k[i].querySelector(".tr svg");
      if (svg && !svg.getAttribute("data-p")) {
        svg.setAttribute("data-p", "1");
        Array.prototype.slice.call(svg.querySelectorAll("text")).forEach(function (t) {
          if (/^obiekty/i.test(t.textContent)) t.remove();          // tytul jest juz nad kreska
        });
        var vb = (svg.getAttribute("viewBox") || "").split(/\s+/).map(Number);
        if (vb.length === 4 && vb[3] > 40) {                          // wykres wypelnia miejsce po usunietym tytule
          svg.setAttribute("viewBox", "0 9 " + vb[2] + " " + (vb[3] - 9));
          svg.setAttribute("preserveAspectRatio", "none");
        }
      }
    }
  }

  if (kont) {
    new MutationObserver(function () { wKaflu(); granica(); }).observe(kont, { childList: true, subtree: true });
    wKaflu();
    granica();
  }

  setInterval(function () {
    DANE = null;
    var b = document.getElementById("fale-hel");
    if (b) wypelnij(b, "panel");
    document.querySelectorAll(".fale-hel-w").forEach(function (w) { wypelnij(w, "pionowy"); });
  }, 900000);
})();
