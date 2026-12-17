(function () {
  var st = document.createElement("style");
  st.textContent =
    // 1. sekcja "Pozostale regiony" wylaczona (nie pokazujemy innych regionow)
    ".news-extra{display:none!important}" +
    // 2. dymek wiadomosci: lista bez wlasnego limitu 240 px, wysokosc dopasowana do liczby wiadomosci
    "body #gora-panel #sw-lista{max-height:none!important;overflow:visible!important}" +
    // 3. telefon: dymek rosnie do dolnych paskow, potem przewijanie w srodku (bez bocznego paska)
    "@media not all and (min-width:900px) and (hover:hover) and (pointer:fine){" +
    "body #gora-panel.gp-wiad{max-height:calc(100dvh - env(safe-area-inset-top,0px) - 130px)!important;" +
    "overflow-y:auto!important;scrollbar-width:none}" +
    "body #gora-panel.gp-wiad::-webkit-scrollbar{display:none}}" +
    "@media not all and (min-width:900px) and (hover:hover) and (pointer:fine){" +
    "body #gora-panel:has(#sw-lista){max-height:calc(100dvh - env(safe-area-inset-top,0px) - 130px)!important;" +
    "overflow-y:auto!important;scrollbar-width:none}" +
    "body #gora-panel:has(#sw-lista)::-webkit-scrollbar{display:none}}" +
    // 4. telefon, kafle 💬: kafel wiadomosci o polowe nizszy, siatka krotsza od dolu (widac mape)
    "@media not all and (min-width:900px) and (hover:hover) and (pointer:fine){" +
    "html body #kafle{bottom:auto!important;" +
    "height:calc((100dvh - env(safe-area-inset-top,0px) - 8px - 62px) * 0.75)!important;" +
    "grid-template-rows:repeat(9,minmax(0,1fr))!important}" +
    "html body #kafle .kafel{grid-row:span 2}" +
    "html body #kafle .kafel.wys3{grid-row:span 3}}";
  document.head.appendChild(st);

  // usuwa sekcje "Pozostale regiony" dodana przez wczesniejsza wersje tego pliku (gdyby zostala w pamieci strony)
  function sprzatnij() {
    var l = document.querySelectorAll(".news-extra");
    for (var i = 0; i < l.length; i++) l[i].remove();
  }
  sprzatnij();
  new MutationObserver(sprzatnij).observe(document.body, { childList: true, subtree: true });
})();
