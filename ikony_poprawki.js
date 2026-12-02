(function () {
  var FALA = 22;        // srednica tla ikon wysokosci fali w px

  // Ikony wysokosci fali: mniejsze tlo dopasowane do liczby, bez bialej ramki
  var st = document.createElement("style");
  st.textContent = '.znacznik[style*="50%"]{width:' + FALA + 'px!important;height:' + FALA +
    'px!important;font-size:11px!important;border:0!important;box-shadow:none!important}';
  document.head.appendChild(st);
})();
