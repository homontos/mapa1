(function () {
  var KOLORY = { 1: "#f2c200", 2: "#f08c00", 3: "#e03131" };

  function zaokraglonyProstokat(x, px, py, w, h, r) {
    x.beginPath();
    if (x.roundRect) {
      x.roundRect(px, py, w, h, r);
    } else {
      x.moveTo(px + r, py);
      x.arcTo(px + w, py, px + w, py + h, r);
      x.arcTo(px + w, py + h, px, py + h, r);
      x.arcTo(px, py + h, px, py, r);
      x.arcTo(px, py, px + w, py, r);
      x.closePath();
    }
  }

  function plakietka(stopien) {
    var W = 124, H = 56, R = H / 2;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");

    // Tlo pigulki (ciemny grafit z cieniem)
    x.shadowColor = "rgba(0,0,0,0.55)";
    x.shadowBlur = 5;
    zaokraglonyProstokat(x, 4, 4, W - 8, H - 8, R - 4);
    x.fillStyle = "#1f2226";
    x.fill();
    x.shadowBlur = 0;

    // Subtelny gradient koloru ostrzezenia po lewej stronie i cienka ramka
    var grad = x.createLinearGradient(4, 0, W * 0.55, 0);
    grad.addColorStop(0, stopien === 3 ? "rgba(224,49,49,0.28)" : stopien === 2 ? "rgba(240,140,0,0.26)" : "rgba(242,194,0,0.24)");
    grad.addColorStop(1, "rgba(31,34,38,0)");
    x.fillStyle = grad;
    x.fill();
    x.lineWidth = 1.5;
    x.strokeStyle = "rgba(255,255,255,0.16)";
    x.stroke();

    // Trojkat ostrzegawczy po lewej (kolor stopnia)
    var tx = 31, ty = 13, th = 29, tw = 33;
    x.beginPath();
    x.moveTo(tx, ty);
    x.lineTo(tx + tw / 2, ty + th);
    x.lineTo(tx - tw / 2, ty + th);
    x.closePath();
    x.fillStyle = KOLORY[stopien];
    x.lineJoin = "round";
    x.lineWidth = 3;
    x.strokeStyle = KOLORY[stopien];
    x.stroke();
    x.fill();

    // Wykrzyknik w trojkacie
    x.fillStyle = stopien === 3 ? "#ffffff" : "#111111";
    x.fillRect(tx - 1.6, ty + 9, 3.2, 11);
    x.beginPath();
    x.arc(tx, ty + 24, 1.8, 0, Math.PI * 2);
    x.fill();

    // Pionowy 3-segmentowy pasek stopnia po srodku
    var bx = 61, bw = 6, segH = 9, gap = 2.5, startY = 12;
    var segKolory = [KOLORY[1], KOLORY[2], KOLORY[3]];
    for (var i = 0; i < 3; i++) {
      var aktywny = (i + 1) <= stopien;
      x.globalAlpha = aktywny ? 1.0 : 0.22;
      x.fillStyle = segKolory[i];
      zaokraglonyProstokat(x, bx, startY + i * (segH + gap), bw, segH, 1.5);
      x.fill();
    }
    x.globalAlpha = 1.0;

    // Cyfra stopnia po prawej (1, 2 lub 3)
    x.fillStyle = "#ffffff";
    x.font = "bold 24px sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(String(stopien), 92, H / 2 + 1);

    return x.getImageData(0, 0, W, H);
  }

  function zamien() {
    [1, 2, 3].forEach(function (s) {
      var n = "ost-" + s;
      if (map.hasImage(n)) map.removeImage(n);
      map.addImage(n, plakietka(s));
    });
    if (map.getLayer("ostrzezenia")) {
      map.setLayoutProperty("ostrzezenia", "icon-size",
        ["interpolate", ["linear"], ["zoom"], 4, 0.34, 8, 0.5]);
    }
  }
  map.on("style.load", zamien);
  if (map.isStyleLoaded()) zamien();
})();
