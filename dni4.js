(function () {
  var DNI = 3;
  if (!window.fetch) return;
  var f0 = window.fetch.bind(window);
  var PALIWA = null, PT = 0, OB = null;

  function iso(d) { return d.toISOString().slice(0, 10); }

  // Zapasowe pobranie cen paliw w przegladarce (gdy automat dostaje odmowe 403)
  function paliwaZPrzegladarki() {
    if (PALIWA && Date.now() - PT < 3 * 3600 * 1000) return Promise.resolve(PALIWA);
    if (OB) return OB;
    OB = f0("https://www.fuel-prices.eu/lang/api/country-history.php?cc=PL")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var koniec = new Date(), start = new Date(Date.now() - 360 * 86400000);
        return f0("https://api.nbp.pl/api/exchangerates/rates/a/eur/" + iso(start) + "/" + iso(koniec) + "/?format=json")
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (n) {
            var kursy = n.rates.map(function (x) { return [x.effectiveDate, x.mid]; });
            function kurs(dt) {
              var k = null;
              for (var i = 0; i < kursy.length; i++) { if (kursy[i][0] <= dt) k = kursy[i][1]; else break; }
              return k;
            }
            var et = d.labels || [], seria = { pb95: [], on: [] };
            et.forEach(function (dt, i) {
              var k = kurs(dt);
              if (k === null) return;
              if (d.e95 && d.e95[i]) seria.pb95.push([dt, Math.round(d.e95[i] * k * 1000) / 1000]);
              if (d.diesel && d.diesel[i]) seria.on.push([dt, Math.round(d.diesel[i] * k * 1000) / 1000]);
            });
            var out = { data: et[et.length - 1], kurs_eur: kursy[kursy.length - 1][1], zrodlo: "przeglądarka" };
            ["pb95", "on"].forEach(function (nz) {
              var h = seria[nz].slice(-26);
              if (h.length) out[nz] = { cena: h[h.length - 1][1], data: h[h.length - 1][0], hist: h };
            });
            if (!out.pb95 && !out.on) throw new Error("brak danych");
            PALIWA = out;
            PT = Date.now();
            return out;
          });
      })
      .catch(function () { return null; })
      .then(function (w) { OB = null; return w; });
    return OB;
  }

  window.fetch = function (u, o) {
    var url = typeof u === "string" ? u : ((u && u.url) || "");

    // wiadomosci: tylko ostatnie DNI dni
    if (/(^|\/)swiat\.json(\?|$)/.test(url)) {
      return f0(u, o).then(function (r) {
        if (!r.ok) return r;
        return r.clone().json().then(function (d) {
          var od = Date.now() / 1000 - DNI * 86400;
          d.zdarzenia = (d.zdarzenia || []).filter(function (z) { return z.t >= od; });
          return new Response(JSON.stringify(d), { status: 200, headers: { "Content-Type": "application/json" } });
        }).catch(function () { return r; });
      });
    }

    // zloto / WIG20 / paliwa: gdy w pliku brakuje cen paliw, uzupelnij je w przegladarce
    if (/(^|\/)rynek_plus\.json(\?|$)/.test(url)) {
      return f0(u, o).then(function (r) {
        if (!r.ok) return r;
        return r.clone().json().then(function (d) {
          var p = d.paliwa;
          if (p && p.on && p.pb95) return r;
          return paliwaZPrzegladarki().then(function (pb) {
            if (pb) d.paliwa = pb;
            return new Response(JSON.stringify(d), { status: 200, headers: { "Content-Type": "application/json" } });
          });
        }).catch(function () { return r; });
      });
    }

    return f0(u, o);
  };
})();
