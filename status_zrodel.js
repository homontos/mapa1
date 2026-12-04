(function () {
  var TYTUL = "Wskaźniki i trendy";
  var czesci = location.pathname.split("/").filter(Boolean);
  var WL = location.hostname.split(".")[0], REPO = czesci[0] || "";
  var RAW = "https://raw.githubusercontent.com/" + WL + "/" + REPO + "/dane/";

  function json(url) {
    return fetch(url + "?t=" + Date.now()).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function iso(s) { var t = Date.parse(s); if (isNaN(t)) throw new Error("czas"); return t; }
  function commit(plik) {
    var k = "status-gh-" + plik;
    try {
      var c = JSON.parse(localStorage.getItem(k) || "null");
      if (c && Date.now() - c.o < 15 * 60000) return Promise.resolve(c.t);
    } catch (e) {}
    return fetch("https://api.github.com/repos/" + WL + "/" + REPO + "/commits?per_page=1&path=" + encodeURIComponent(plik))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var t = Date.parse(d[0].commit.committer.date);
        try { localStorage.setItem(k, JSON.stringify({ o: Date.now(), t: t })); } catch (e) {}
        return t;
      });
  }

  // max = po ilu minutach uznajemy dane za spoznione (czerwone)
  var ZRODLA = [
    { n: "Wiadomości militarne (RSS, Telegram)", max: 120, czas: function () { return json("swiat.json").then(function (d) { return d.czas * 1000; }); } },
    { n: "Samoloty i obiekty NEPTUN (historia ruchu)", max: 30, czas: function () { return json(RAW + "mil_teraz.json").then(function (d) { return d.t * 1000; }); } },
    { n: "Statystyki obwodów", max: 60, czas: function () { return json("statystyki.json").then(function (d) { return iso(d.czas); }); } },
    { n: "Złoto, WIG20, paliwa", max: 480, czas: function () { return json("rynek_plus.json").then(function (d) { return iso(d.zaktualizowano); }); } },
    { n: "Indeks eskalacji (Baltic Monitor)", max: 720, czas: function () { return json("indeks_baltic.json").then(function (d) { return iso(d.czas); }); } },
    { n: "Statki – Zatoka Gdańska", max: 180, czas: function () { return commit("statki.geojson"); } },
    { n: "Statki – Ormuz", max: 180, czas: function () { return commit("statki_ormuz.geojson"); } },
    { n: "Statki – Bab el-Mandeb", max: 180, czas: function () { return commit("statki_bab.geojson"); } },
    { n: "Linia frontu", max: 2160, czas: function () { return commit("front.geojson"); } }
  ];

  function el(tag, css, txt) {
    var x = document.createElement(tag);
    if (css) x.style.cssText = css;
    if (txt !== undefined) x.textContent = txt;
    return x;
  }
  function wiek(ms) {
    var m = Math.round((Date.now() - ms) / 60000);
    if (m < 1) return "przed chwilą";
    if (m < 90) return m + " min temu";
    var h = m / 60;
    return h < 48 ? Math.round(h) + " godz. temu" : Math.round(h / 24) + " dni temu";
  }
  function godz(ms) {
    return new Date(ms).toLocaleString("pl-PL", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  }

  function sprawdz(kont, podsum) {
    kont.textContent = "";
    var ok = 0, razem = ZRODLA.length, zrobione = 0;
    function podsumuj() {
      if (++zrobione < razem) return;
      podsum.textContent = ok + " z " + razem + " źródeł aktualnych";
      podsum.style.color = ok === razem ? "#69db7c" : "#ff8787";
    }
    ZRODLA.forEach(function (z) {
      var w = el("div", "display:flex;gap:6px;margin:4px 0;font-size:12px;align-items:baseline");
      var k = el("span", "color:#868e96", "●");
      var t = el("span", "flex:1;min-width:0", z.n);
      var s = el("span", "text-align:right;color:#9aa3ad", "…");
      w.appendChild(k); w.appendChild(t); w.appendChild(s);
      kont.appendChild(w);
      z.czas().then(function (ms) {
        var stary = (Date.now() - ms) / 60000 > z.max;
        k.style.color = stary ? "#ff6b6b" : "#51cf66";
        s.style.color = stary ? "#ff8787" : "#9aa3ad";
        s.textContent = wiek(ms) + " (" + godz(ms) + ")" + (stary ? " ⚠" : "");
        if (!stary) ok++;
      }).catch(function () {
        s.textContent = "brak danych";
      }).then(podsumuj);
    });
  }

  var oryg = window.pokazSzczegoly;
  if (typeof oryg !== "function") return;
  window.pokazSzczegoly = function (tytul, wezel) {
    try {
      if (tytul === TYTUL && wezel && !wezel.querySelector(".status-zrodel")) {
        var sek = el("div", "margin-top:14px;border-top:2px solid rgba(255,255,255,0.18);padding-top:8px");
        sek.className = "status-zrodel";
        sek.appendChild(el("div", "font-weight:bold;font-size:14px", "Status źródeł"));
        var podsum = el("div", "font-size:12px;margin:2px 0 4px", "Sprawdzam…");
        var lista = el("div");
        sek.appendChild(podsum);
        sek.appendChild(lista);
        sek.appendChild(el("div", "font-size:10px;color:#9aa3ad;margin-top:4px",
          "Czerwone: dane starsze niż limit dla danego źródła (automat mógł się zatrzymać lub źródło nie odpowiada)."));
        wezel.appendChild(sek);
        sprawdz(lista, podsum);
      }
    } catch (e) {}
    return oryg.apply(this, arguments);
  };
})();
