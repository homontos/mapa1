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
    var W = 116, H = 52, R = H / 2;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");

    // Polprzezroczyste tlo pigulki (styl HUD)
    x.shadowColor = "rgba(0,0,0,0.3)";
    x.shadowBlur = 4;
    zaokraglonyProstokat(x, 4, 4, W - 8, H - 8, R - 4);
    x.fillStyle = "rgba(24, 27, 31, 0.50)";
    x.fill();
    x.shadowBlur = 0;

    // Subtelny obrys pigulki
    x.lineWidth = 1.2;
    x.strokeStyle = "rgba(255,255,255,0.20)";
    x.stroke();

    // Mniejszy i bardziej przezroczysty trojkat ostrzegawczy po lewej
    x.globalAlpha = 0.65;
    var tx = 30, ty = 15, th = 21, tw = 24;
    x.beginPath();
    x.moveTo(tx, ty);
    x.lineTo(tx + tw / 2, ty + th);
    x.lineTo(tx - tw / 2, ty + th);
    x.closePath();
    x.fillStyle = KOLORY[stopien];
    x.lineJoin = "round";
    x.lineWidth = 2.5;
    x.strokeStyle = KOLORY[stopien];
    x.stroke();
    x.fill();

    // Wykrzyknik wewnatrz mniejszego trojkata
    x.fillStyle = stopien === 3 ? "#ffffff" : "#111111";
    x.fillRect(tx - 1.3, ty + 6.5, 2.6, 8);
    x.beginPath();
    x.arc(tx, ty + 17.5, 1.4, 0, Math.PI * 2);
    x.fill();

    // Pionowy 3-segmentowy pasek stopnia po srodku
    var bx = 56, bw = 5, segH = 8, gap = 2.5, startY = 11.5;
    var segKolory = [KOLORY[1], KOLORY[2], KOLORY[3]];
    for (var i = 0; i < 3; i++) {
      var aktywny = (i + 1) <= stopien;
      x.globalAlpha = aktywny ? 0.85 : 0.18;
      x.fillStyle = segKolory[i];
      zaokraglonyProstokat(x, bx, startY + i * (segH + gap), bw, segH, 1.5);
      x.fill();
    }

    // Cyfra stopnia po prawej (1, 2 lub 3)
    x.globalAlpha = 0.90;
    x.fillStyle = "#ffffff";
    x.font = "bold 22px sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(String(stopien), 85, H / 2 + 1);
    x.globalAlpha = 1.0;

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
        ["interpolate", ["linear"], ["zoom"], 4, 0.32, 8, 0.48]);
    }
  }
  map.on("style.load", zamien);
  if (map.isStyleLoaded()) zamien();
})();
