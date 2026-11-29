(function () {
  var TYTUL = "Wskaźniki i trendy";
  var DANE = null, T = 0;

  function dane(cb) {
    if (DANE && Date.now() - T < 600000) { cb(DANE); return; }
    fetch("indeks_baltic.json?t=" + Math.floor(Date.now() / 60000))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { DANE = d; T = Date.now(); cb(d); })
      .catch(function () { cb(null); });
  }
  function kolor(v) { return v < 4 ? "#51cf66" : v < 6 ? "#fcc419" : v < 8 ? "#ff922b" : "#ff6b6b"; }
  function f(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }
  function e(tag, css, txt) {
    var x = document.createElement(tag);
    if (css) x.style.cssText = css;
    if (txt !== undefined) x.textContent = txt;
    return x;
  }

  function wykres(seria) {
    var s = seria.slice(-90), n = s.length;
    var W = 300, H = 90, L = 18, R = 296, top = 6, bot = 76;
    function X(i) { return L + (n > 1 ? i * (R - L) / (n - 1) : 0); }
    function Y(v) { return bot - Math.max(0, Math.min(10, v)) / 10 * (bot - top); }
    var g = '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" style="display:block">';
    [0, 5, 10].forEach(function (v) {
      g += '<line x1="' + L + '" y1="' + Y(v).toFixed(1) + '" x2="' + R + '" y2="' + Y(v).toFixed(1) +
        '" stroke="rgba(255,255,255,0.2)" stroke-width="0.7"/><text x="' + (L - 3) + '" y="' + (Y(v) + 3).toFixed(1) +
        '" font-size="8" fill="#9aa3ad" text-anchor="end">' + v + "</text>";
    });
    var p = s.map(function (x, i) { return X(i).toFixed(1) + "," + Y(x[1]).toFixed(1); }).join(" ");
    var ost = s[n - 1];
    g += '<polyline fill="none" stroke="' + kolor(ost[1]) + '" stroke-width="2" points="' + p + '"/>' +
      '<circle cx="' + X(n - 1).toFixed(1) + '" cy="' + Y(ost[1]).toFixed(1) + '" r="3" fill="' + kolor(ost[1]) + '"/>';
    [0, Math.floor((n - 1) / 2), n - 1].forEach(function (i) {
      if (!s[i]) return;
      g += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 2) + '" font-size="8" fill="#9aa3ad" text-anchor="' +
        (i === 0 ? "start" : i === n - 1 ? "end" : "middle") + '">' + s[i][0].slice(8, 10) + "." + s[i][0].slice(5, 7) + "</text>";
    });
    return g + "</svg>";
  }

  function wypelnij(sek, d) {
    sek.textContent = "";
    if (!d) { sek.appendChild(e("div", "font-size:12px;opacity:0.7", "Brak danych indeksu (sprawdź automat „Indeks Baltic”).")); return; }
    var gora = e("div", "display:flex;align-items:baseline;gap:8px");
    gora.appendChild(e("span", "font-size:30px;font-weight:bold;color:" + kolor(d.aktualny), f(d.aktualny) + " / 10"));
    var zmiana = d.zmiana;
    if (zmiana !== null && zmiana !== undefined) {
      gora.appendChild(e("span", "font-size:13px;color:" + (zmiana > 0 ? "#ff8787" : zmiana < 0 ? "#69db7c" : "#adb5bd"),
        (zmiana > 0 ? "↑ +" : zmiana < 0 ? "↓ " : "→ ") + f(zmiana) + " vs poprzednio"));
    }
    sek.appendChild(gora);
    if (d.poziom) sek.appendChild(e("div", "font-size:13px;margin:2px 0", "Poziom: " + d.poziom));
    if (d.seria && d.seria.length > 1) {
      var w = e("div");
      w.innerHTML = wykres(d.seria);
      sek.appendChild(w);
      var v = d.seria.map(function (x) { return x[1]; });
      sek.appendChild(e("div", "font-size:11px;color:#9aa3ad",
        "Ostatnie " + Math.min(90, v.length) + " dni · min " + f(Math.min.apply(null, v.slice(-90))) + " · max " +
        f(Math.max.apply(null, v.slice(-90))) + " · seria od " + d.seria[0][0]));
    }
    var u = e("div", "font-size:10px;color:#9aa3ad;margin-top:4px");
    u.appendChild(document.createTextNode("Ocena analityczna na podstawie otwartych źródeł (region: Estonia, Łotwa, Litwa, Polska, Kaliningrad), " +
      "nie prognoza. Zakres obserwacji mógł się zmieniać w czasie, więc starsze wartości nie zawsze są w pełni porównywalne. Źródło: "));
    var a = e("a", "color:#9ec5ff");
    a.href = d.zrodlo || "https://baltic-monitor.com/pl/";
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Baltic Monitor";
    u.appendChild(a);
    u.appendChild(document.createTextNode(". Nie zastępuje oficjalnych komunikatów ani Alertu RCB."));
    sek.appendChild(u);
  }

  var oryg = window.pokazSzczegoly;
  if (typeof oryg !== "function") return;
  window.pokazSzczegoly = function (tytul, wezel) {
    try {
      if (tytul === TYTUL && wezel && !wezel.querySelector(".indeks-sekcja")) {
        var sek = e("div", "margin-bottom:6px");
        sek.className = "indeks-sekcja";
        sek.appendChild(e("div", "font-weight:bold;font-size:14px;margin-bottom:2px", "Indeks eskalacji (Bałtyk)"));
        var tr = e("div");
        tr.textContent = "Ładowanie…";
        sek.appendChild(tr);
        var kres = e("div", "border-bottom:2px solid rgba(255,255,255,0.18);margin:8px 0 6px");
        sek.appendChild(kres);
        wezel.insertBefore(sek, wezel.firstChild);
        dane(function (d) { wypelnij(tr, d); });
      }
    } catch (err) {}
    return oryg.apply(this, arguments);
  };
})();
