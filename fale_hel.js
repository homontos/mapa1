(function () {
  var LAT = 54.85, LON = 18.70;
  // Szerokosci kolumn kafli na komputerze: pogoda, ropa, zloto, blisko granicy, indeks eskalacji, wiadomosci
  var KOL = "minmax(0,1.3fr) minmax(0,.95fr) minmax(0,.95fr) minmax(0,1fr) minmax(0,.8fr) 280px";
  var SKALA = [[0.5, "#51cf66"], [1.0, "#fcc419"], [1.5, "#ff922b"], [2.5, "#f03e3e"], [Infinity, "#862e9c"]];
  var KIER = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  var DANE = null, T = 0, CZEKA = [];
  var MQ = window.matchMedia ? window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)") : null;
  function DOCK() { return !!(MQ && MQ.matches); }

  var st = document.createElement("style");
  st.textContent =
    "@media (min-width:900px) and (hover:hover) and (pointer:fine){" +
    "html body #kafle.dock{grid-template-columns:" + KOL + "!important}" +
    "html body #kafle.dock .kafel .tr.pol>div:first-child{display:flex!important;flex-direction:column}" +
    "html body #kafle.dock .fale-hel-w{width:100%;max-width:160px}}" +
    "@media not all and (min-width:900px) and (hover:hover) and (pointer:fine){" +
    "html body .kafel .tr.pol>div:first-child{flex:0 0 33%!important;max-width:33%!important}" +
    "html body .kafel .tr.pol>div.fale-hel-w{flex:0 0 12%!important;max-width:12%!important;overflow:hidden}" +
    "html body .kafel .tr.pol>div:last-child{flex:0 0 55%!important;max-width:55%!important}}" +
    ".fale-hel-w{min-width:0}" +
    ".fale-hel-w svg{display:block}";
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

  // ---------- Dane ----------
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
    var pion = uklad === "pionowy";
    var vb = pion ? "0 0 54 112" : "0 0 132 66";
    var cx = pion ? 27 : 32, cy = pion ? 26 : 31, ax = pion ? 27 : 98, ay = pion ? 72 : 28, sy = pion ? 105 : 63, sk = pion ? 0.65 : 1;
    var r = pion ? 22 : 27;
    var fs = pion ? 16 : 20;
    var tk = jasne ? "#fff" : "#111";
    var s = '<svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid meet" width="100%">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + kol + '" stroke="rgba(255,255,255,0.6)" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="' + (cy + (pion ? 5 : 6)) + '" text-anchor="middle" font-weight="bold" ' +
      'style="font-size:' + fs + 'px!important;fill:' + tk + '!important">' + liczba + "</text>" +
      '<text x="' + cx + '" y="' + (cy + (pion ? 17 : 20)) + '" text-anchor="middle" ' +
      'style="font-size:9px!important;fill:' + tk + '!important">m</text>';
    if (ma) s += strzalka(ax, ay, rot, sk);
    s += '<text x="' + ax + '" y="' + sy + '" text-anchor="middle" font-weight="bold" ' +
      'style="font-size:' + (pion ? 15 : 12) + 'px!important;fill:#fff!important">' + predk + "</text></svg>";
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
      // w kaflu uzywamy <span>, zeby nie pasowal do reguly ukrywajacej pierwsza linie tekstu pogody
      var g = document.createElement(uklad === "panel" ? "div" : "span");
      g.style.cssText = "display:block;" + (uklad === "panel" ? "max-width:230px" : "");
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

  // ---------- Wstawianie w menu 🌡️ ----------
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

  // ---------- Wstawianie w kaflu pogody (💬) ----------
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
      if (DOCK()) {
        w.style.cssText = "margin-top:4px;flex:0 0 auto";
        tr.children[0].appendChild(w);
        wypelnij(w, "poziomy");
      } else {
        tr.insertBefore(w, tr.children[1]);
        wypelnij(w, "pionowy");
      }
    }
  }
  if (kont) {
    new MutationObserver(wKaflu).observe(kont, { childList: true, subtree: true });
    wKaflu();
  }

  // Odswiezanie co 15 minut
  setInterval(function () {
    DANE = null;
    var b = document.getElementById("fale-hel");
    if (b) wypelnij(b, "panel");
    document.querySelectorAll(".fale-hel-w").forEach(function (w) {
      wypelnij(w, DOCK() ? "poziomy" : "pionowy");
    });
  }, 900000);
})();
