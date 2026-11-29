(function () {
  var kont = document.getElementById("kafle");
  if (!kont) return;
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

  function rysuj(tr) {
    tr._ind = true;
    tr.className = "tr bez";
    tr.textContent = "";
    dane(function (d) {
      tr._ind = false;
      if (!tr.isConnected) return;
      if (!d || !d.seria || d.seria.length < 2) { tr.className = "tr"; tr.textContent = "Brak danych."; return; }
      var W = Math.max(110, tr.clientWidth), H = Math.max(60, tr.clientHeight);
      var s = d.seria.slice(-90), n = s.length;
      var v = d.aktualny !== undefined ? d.aktualny : s[n - 1][1], c = kolor(v);
      var fs = Math.max(16, Math.min(34, H * 0.5, W * 0.34 / 1.9));
      var L = Math.round(W * 0.37), R = W - 5, top = 5, bot = H - 5;
      function X(i) { return L + i * (R - L) / (n - 1); }
      function Y(x) { return bot - Math.max(0, Math.min(10, x)) / 10 * (bot - top); }
      var g = '<svg class="ind" viewBox="0 0 ' + W + " " + H + '" width="100%" height="100%">';
      [0, 5, 10].forEach(function (x) {
        g += '<line x1="' + L + '" y1="' + Y(x).toFixed(1) + '" x2="' + R + '" y2="' + Y(x).toFixed(1) +
          '" stroke="rgba(255,255,255,0.15)" stroke-width="0.7"/>';
      });
      g += '<polyline fill="none" stroke="' + c + '" stroke-width="2" points="' +
        s.map(function (p, i) { return X(i).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ") + '"/>' +
        '<circle cx="' + X(n - 1).toFixed(1) + '" cy="' + Y(s[n - 1][1]).toFixed(1) + '" r="2.8" fill="' + c + '"/>' +
        '<text x="' + Math.round(L / 2) + '" y="' + Math.round(H / 2 + fs * 0.35) + '" text-anchor="middle" ' +
        'font-size="' + fs.toFixed(0) + '" font-weight="bold" style="fill:' + c + '!important">' + f(v) + "</text></svg>";
      var box = document.createElement("div");
      box.style.cssText = "width:100%;height:100%";
      box.innerHTML = g;
      tr.textContent = "";
      tr.appendChild(box);
    });
  }

  function pracuj() {
    var k = kont.querySelectorAll(".kafel");
    for (var i = 0; i < k.length; i++) {
      var h = k[i].querySelector("h4");
      if (!h || !/IMGW|Indeks eskalacji/.test(h.textContent)) continue;
      if (h.textContent !== "Indeks eskalacji") h.textContent = "Indeks eskalacji";
      var tr = k[i].querySelector(".tr");
      if (!tr || tr._ind || tr.querySelector("svg.ind")) continue;
      rysuj(tr);
    }
  }
  new MutationObserver(pracuj).observe(kont, { childList: true, subtree: true, characterData: true });
})();
