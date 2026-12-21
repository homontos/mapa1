(function () {
  const ICONS = {
    hub: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.64 5.64l4.24 4.24M14.12 14.12l4.24 4.24M18.36 5.64l-4.24 4.24M9.88 14.12l-4.24 4.24"/></svg>',
    planer: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    paliwo: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M15 10h2a2 2 0 0 1 2 2v4a2 2 0 0 0 4 0V9l-3-3"/><path d="M6 9h6"/></svg>',
    pogoda: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',
    porty: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>',
    mayday: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>',
    colreg: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    dzwieki: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    kalk: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/></svg>'
  };

  window.SKIPPER_MODULES = [
    { id: 'planer-rejsu', svg: ICONS.planer, title: 'Planer Rejsu + Symulacja Pogody' },
    { id: 'okno-pogodowe', svg: ICONS.pogoda, title: 'Okno Pogodowe 48h + Hipotermia' },
    { id: 'porty-pl', svg: ICONS.porty, title: 'Porty i Schronienia Wybrzeża PL' },
    { id: 'mayday-ukf', svg: ICONS.mayday, title: 'Generator MAYDAY + Kanały UKF PL' },
    { id: 'colreg-lights', svg: ICONS.colreg, title: 'Ściąga COLREG (Światła w nocy)' },
    { id: 'signals-iala-bft', svg: ICONS.dzwieki, title: 'Sygnały Dźwiękowe, IALA, Beaufort' },
    { id: 'nav-calc', svg: ICONS.kalk, title: 'Kalkulator Nawigacyjny i Jednostki' }
  ];

  const st = document.createElement('style');
  st.textContent = `
    #sk-sub { position:fixed; z-index:1005; display:none; flex-direction:column; gap:4px; background:#151921; border:1px solid #2b3340; border-radius:10px; padding:4px; box-shadow:0 8px 28px rgba(0,0,0,0.75); }
    #sk-sub.open { display:flex; }
    .sk-b { width:34px; height:34px; border:1px solid transparent; border-radius:7px; background:#1c222d; color:#c9d1d9; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all .15s; }
    .sk-b:hover { background:#252d3b; border-color:#3b4659; color:#ffffff; }
    .sk-b.active { background:#2563eb; border-color:#3b82f6; color:#ffffff; }
    #sk-win { position:fixed; top:14px; left:96px; z-index:1010; width:340px; max-width:calc(100vw - 108px); max-height:calc(100vh - 75px); background:#151921; border:1px solid #2b3340; border-radius:12px; box-shadow:0 16px 48px rgba(0,0,0,0.85); color:#e6edf3; display:none; flex-direction:column; overflow:hidden; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }
    #sk-win.open { display:flex; }
    .sk-wh { display:flex; align-items:center; justify-content:space-between; padding:11px 14px; border-bottom:1px solid #2b3340; background:#151921; font-size:14px; font-weight:600; color:#f0f6fc; }
    .sk-wc { width:26px; height:26px; border:1px solid #303947; border-radius:6px; background:#1c222d; color:#9ca3af; font-size:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
    .sk-wc:hover { background:#28303e; color:#ffffff; }
    .sk-wb { padding:12px 14px; overflow-y:auto; font-size:12px; color:#c9d1d9; }
    .sk-lbl { font-size:11px; color:#8b949e; margin-bottom:4px; display:block; }
    .sk-inp, .sk-sel { width:100%; box-sizing:border-box; background:#1c222d; border:1px solid #364152; color:#f0f6fc; border-radius:8px; padding:8px 10px; font-size:13px; outline:none; }
    .sk-inp:focus, .sk-sel:focus { border-color:#3b82f6; }
    .sk-card { background:#1c222d; border:1px solid #2d3646; border-radius:8px; padding:9px 11px; margin-bottom:8px; }
    .sk-btn-pri { background:#2563eb; border:1px solid #3b82f6; color:#ffffff; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:600; cursor:pointer; }
    .sk-btn-pri:hover { background:#1d4ed8; }
    .sk-btn-sec { background:#262e3d; border:1px solid #384354; color:#e6edf3; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:500; cursor:pointer; }
    .sk-btn-sec:hover { background:#303a4d; }
    .sk-tab { background:#1c222d; border:1px solid #364152; color:#9ca3af; border-radius:7px; padding:6px 9px; font-size:11px; cursor:pointer; }
    .sk-tab.active { background:#2563eb; border-color:#3b82f6; color:#ffffff; font-weight:600; }
    @media (max-width:768px) { .sk-b { width:31px; height:31px; } #sk-win { left:86px; width:calc(100vw - 96px); } }
  `;
  document.head.appendChild(st);

  function boot() {
    if (document.getElementById('btn-skipper-hub')) return;
    const sar = Array.from(document.querySelectorAll('button')).find(b => ((b.id||'')+(b.title||'')).toLowerCase().match(/sar|dryf|znos/));
    if (!sar || !sar.parentElement) return setTimeout(boot, 300);

    const hub = document.createElement('button');
    hub.id = 'btn-skipper-hub';
    hub.type = 'button';
    hub.className = sar.className;
    hub.style.cssText = sar.style.cssText;
    hub.title = 'Narzędzia Sternika';
    hub.innerHTML = ICONS.hub;
    sar.insertAdjacentElement('afterend', hub);

    const sub = document.createElement('div');
    sub.id = 'sk-sub';
    document.body.appendChild(sub);

    const win = document.createElement('div');
    win.id = 'sk-win';
    win.innerHTML = '<div class="sk-wh"><span id="sk-wt"></span><button type="button" class="sk-wc" id="sk-wc">&times;</button></div><div class="sk-wb" id="sk-wb"></div>';
    document.body.appendChild(win);

    let active = null;
    const close = () => {
      if (active && active.onClose && typeof map !== 'undefined') active.onClose(map);
      active = null;
      win.classList.remove('open');
      sub.querySelectorAll('.sk-b').forEach(x => x.classList.remove('active'));
    };

    window.SKIPPER_MODULES.forEach(m => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sk-b';
      b.title = m.title;
      b.innerHTML = m.svg;
      b.onclick = () => {
        if (active === m) return close();
        close();
        active = m;
        b.classList.add('active');
        document.getElementById('sk-wt').textContent = m.title;
        const body = document.getElementById('sk-wb');
        body.innerHTML = '<div style="color:#8b949e;">Slot gotowy — czekam na kod modułu.</div>';
        win.classList.add('open');
        if (m.render) m.render(body, typeof map !== 'undefined' ? map : null);
      };
      sub.appendChild(b);
    });

    hub.onclick = () => {
      const r = sar.parentElement.getBoundingClientRect();
      sub.style.left = (r.right + 6) + 'px';
      sub.style.top = (r.top + r.height / 2) + 'px';
      sub.style.transform = 'translateY(-50%)';
      const open = sub.classList.toggle('open');
      hub.classList.toggle('active', open);
      if (!open) close();
    };
    document.getElementById('sk-wc').onclick = close;
  }
  setTimeout(boot, 450);
})();
// === MODUŁ 1: PLANER REJSU + PALIWO 1/3 + SYMULACJA POGODY ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'planer-rejsu');
  if (!mod) return;

  const toRad = d => (d * Math.PI) / 180;
  const toDeg = r => (r * 180) / Math.PI;

  function calcLeg(p1, p2) {
    const R = 3440.065;
    const dLat = toRad(p2[1] - p1[1]);
    const dLon = toRad(p2[0] - p1[0]);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.sin(dLon / 2) ** 2;
    const dist = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const y = Math.sin(dLon) * Math.cos(toRad(p2[1]));
    const x = Math.cos(toRad(p1[1])) * Math.sin(toRad(p2[1])) - Math.sin(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.cos(dLon);
    return { dist, brg: (toDeg(Math.atan2(y, x)) + 360) % 360 };
  }

  function waveColor(h) {
    if (h == null) return '#868e96';
    if (h < 0.5) return '#51cf66';
    if (h < 1.0) return '#fcc419';
    if (h < 1.5) return '#ff922b';
    if (h < 2.5) return '#f03e3e';
    return '#862e9c';
  }

  function windColor(kn) {
    if (kn == null || kn < 12) return '#f03e3e';
    if (kn < 18) return '#ff922b';
    if (kn < 24) return '#e03131';
    return '#862e9c';
  }

  let wps = [], clickHandler = null, simTimer = null, boatMarker = null, waveMarker = null, sunsetMarker = null, wpMarkers = [], forecast = null;

  function drawFuelCircle(mapa, center, safeNm, maxNm) {
    if (!mapa || !center) return;
    const ring = (nm) => {
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        const a = toRad((i / 64) * 360);
        pts.push([center[0] + (nm * Math.sin(a)) / (60 * Math.cos(toRad(center[1]))), center[1] + (nm * Math.cos(a)) / 60]);
      }
      return pts;
    };
    const fc = {
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', properties: { kind: 'safe' }, geometry: { type: 'LineString', coordinates: ring(safeNm) } },
        { type: 'Feature', properties: { kind: 'max' }, geometry: { type: 'LineString', coordinates: ring(maxNm) } }
      ]
    };
    if (mapa.getSource('sk-fuel-src')) mapa.getSource('sk-fuel-src').setData(fc);
    else {
      mapa.addSource('sk-fuel-src', { type: 'geojson', data: fc });
      mapa.addLayer({ id: 'sk-fuel-safe', type: 'line', source: 'sk-fuel-src', filter: ['==', 'kind', 'safe'], paint: { 'line-color': '#51cf66', 'line-width': 2, 'line-dasharray': [3, 2] } });
      mapa.addLayer({ id: 'sk-fuel-max', type: 'line', source: 'sk-fuel-src', filter: ['==', 'kind', 'max'], paint: { 'line-color': '#ff922b', 'line-width': 1.5, 'line-dasharray': [1, 2] } });
    }
  }

  function clearMap(mapa) {
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    [boatMarker, waveMarker, sunsetMarker].forEach(m => { if (m) m.remove(); });
    boatMarker = waveMarker = sunsetMarker = null;
    wpMarkers.forEach(m => m.remove());
    wpMarkers = [];
    if (!mapa) return;
    ['sk-route-line', 'sk-fuel-safe', 'sk-fuel-max'].forEach(l => { if (mapa.getLayer(l)) mapa.removeLayer(l); });
    ['sk-route-src', 'sk-fuel-src'].forEach(s => { if (mapa.getSource(s)) mapa.removeSource(s); });
  }

  function drawRoute(mapa) {
    if (!mapa) return;
    wpMarkers.forEach(m => m.remove());
    wpMarkers = wps.map((pt, i) => {
      const el = document.createElement('div');
      el.style.cssText = 'background:#f03e3e;color:#fff;border:1.5px solid #fff;border-radius:50%;width:20px;height:20px;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.6);';
      el.textContent = i + 1;
      return new maplibregl.Marker({ element: el }).setLngLat(pt).addTo(mapa);
    });
    const geo = { type: 'Feature', geometry: { type: 'LineString', coordinates: wps } };
    if (mapa.getSource('sk-route-src')) mapa.getSource('sk-route-src').setData(geo);
    else {
      mapa.addSource('sk-route-src', { type: 'geojson', data: geo });
      mapa.addLayer({ id: 'sk-route-line', type: 'line', source: 'sk-route-src', paint: { 'line-color': '#f03e3e', 'line-width': 3, 'line-dasharray': [2, 1] } });
    }
  }

  mod.onClose = (mapa) => {
    if (mapa && clickHandler) { mapa.off('click', clickHandler); clickHandler = null; }
    clearMap(mapa);
  };
  mod.render = (box, mapa) => {
    const now = new Date();
    const defTime = `${String(now.getHours()).padStart(2, '0')}:00`;
    box.innerHTML = `
      <div style="font-size:11px;color:#8b949e;margin-bottom:8px;">Klikaj punkty trasy na mapie (WP1, WP2...).</div>
      <div style="display:flex;gap:8px;margin-bottom:8px;">
        <div style="flex:1;min-width:0;">
          <span class="sk-lbl">Godzina wyjścia</span>
          <input id="rp-time" type="time" value="${defTime}" class="sk-inp" style="display:block;width:100%;height:34px;box-sizing:border-box;-webkit-appearance:none;appearance:none;padding:0 8px;">
        </div>
        <div style="flex:1;min-width:0;">
          <span class="sk-lbl">Prędkość (kt)</span>
          <input id="rp-spd" type="number" min="1" max="50" value="12" class="sk-inp" style="display:block;width:100%;height:34px;box-sizing:border-box;padding:0 8px;">
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:8px;">
        <div style="flex:1;min-width:0;">
          <span class="sk-lbl">Paliwo (L)</span>
          <input id="rp-fuel-lit" type="number" min="1" max="5000" value="60" class="sk-inp" style="display:block;width:100%;height:34px;box-sizing:border-box;padding:0 8px;">
        </div>
        <div style="flex:1;min-width:0;">
          <span class="sk-lbl">Spalanie (L/h)</span>
          <input id="rp-fuel-burn" type="number" min="0.5" max="500" step="0.5" value="12" class="sk-inp" style="display:block;width:100%;height:34px;box-sizing:border-box;padding:0 8px;">
        </div>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <button id="rp-calc" class="sk-btn-pri" style="flex:1;background:#e03131;border-color:#f03e3e;">Oblicz trasę, paliwo i pogodę</button>
        <button id="rp-clr" class="sk-btn-sec">Wyczyść</button>
      </div>
      <div id="rp-fuel-box"></div>
      <div id="rp-alerts"></div>
      <div id="rp-sim-box" style="display:none;" class="sk-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span id="rp-sim-clock" style="font-weight:700;color:#f0f6fc;font-size:13px;">Symulacja 00:00</span>
          <button id="rp-play" class="sk-btn-pri" style="padding:4px 10px;font-size:11px;background:#e03131;border-color:#f03e3e;">▶ Odtwórz</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;text-align:center;">
          <div style="background:#151921;border:1px solid #2b3340;border-radius:7px;padding:6px;">
            <div style="font-size:10px;color:#8b949e;">Wiatr / porywy</div>
            <div id="rp-stat-wind" style="font-weight:700;font-size:13px;color:#f03e3e;">–</div>
            <div id="rp-stat-wdir" style="font-size:10px;color:#8b949e;">–</div>
          </div>
          <div style="background:#151921;border:1px solid #2b3340;border-radius:7px;padding:6px;">
            <div style="font-size:10px;color:#8b949e;">Fala / okres</div>
            <div id="rp-stat-wave" style="font-weight:700;font-size:13px;color:#51cf66;">–</div>
            <div id="rp-stat-fdir" style="font-size:10px;color:#8b949e;">–</div>
          </div>
        </div>
        <div style="display:flex;gap:4px;margin-bottom:6px;align-items:center;font-size:10px;">
          <span id="rp-sun-rise" style="background:#151921;border:1px solid #2b3340;border-radius:5px;padding:3px 6px;color:#e6edf3;">Wschód --:--</span>
          <span id="rp-sun-set" style="background:#151921;border:1px solid #2b3340;border-radius:5px;padding:3px 6px;color:#e6edf3;">Zachód --:--</span>
          <span id="rp-day-badge" style="margin-left:auto;border-radius:5px;padding:3px 7px;font-weight:700;background:#262e3d;color:#e6edf3;">Dzień</span>
        </div>
        <div id="rp-seg-bar" style="display:flex;gap:2px;height:6px;margin-bottom:6px;border-radius:3px;overflow:hidden;"></div>
        <input id="rp-slider" type="range" min="0" max="100" value="0" style="width:100%;accent-color:#f03e3e;">
      </div>
      <div id="rp-legs"></div>
    `;

    const fuelBox = box.querySelector('#rp-fuel-box'), alertsEl = box.querySelector('#rp-alerts'),
          simBox = box.querySelector('#rp-sim-box'), slider = box.querySelector('#rp-slider'),
          playBtn = box.querySelector('#rp-play'), legsEl = box.querySelector('#rp-legs');

    if (mapa) {
      clickHandler = (e) => { wps.push([e.lngLat.lng, e.lngLat.lat]); drawRoute(mapa); renderLegs(); };
      mapa.on('click', clickHandler);
      if (wps.length) drawRoute(mapa);
    }

    function getRouteStats() {
      const spd = Math.max(1, parseFloat(box.querySelector('#rp-spd').value) || 12);
      const [hh, mm] = (box.querySelector('#rp-time').value || '12:00').split(':').map(Number);
      const start = new Date(); start.setHours(hh, mm, 0, 0);
      let totalDist = 0, legs = [];
      for (let i = 0; i < wps.length - 1; i++) {
        const { dist, brg } = calcLeg(wps[i], wps[i + 1]);
        totalDist += dist;
        legs.push({ from: i + 1, to: i + 2, dist, brg, eta: new Date(start.getTime() + (totalDist / spd) * 3600000) });
      }
      return { spd, start, end: new Date(start.getTime() + (totalDist / spd) * 3600000), totalDist, legs };
    }

    function updateFuel(totalDist, spd) {
      const lit = Math.max(0, parseFloat(box.querySelector('#rp-fuel-lit').value) || 0);
      const burn = Math.max(0.1, parseFloat(box.querySelector('#rp-fuel-burn').value) || 12);
      const safeNm = (lit / 3 / burn) * spd;
      const maxNm = ((lit * 2) / 3 / burn) * spd;
      const needed = (totalDist / spd) * burn;
      const left = lit - needed;
      if (wps.length > 0) drawFuelCircle(mapa, wps[0], safeNm, maxNm);
      if (wps.length < 2) { fuelBox.innerHTML = ''; return; }
      let col = '#51cf66', msg = 'Zapas bezpieczny (mieści się w regule 1/3)';
      if (left < 0) { col = '#f03e3e'; msg = 'ALARM: Braknie paliwa na trasę!'; }
      else if (left < lit / 3) { col = '#ff922b'; msg = 'UWAGA: Naruszasz żelazną rezerwę 1/3!'; }
      fuelBox.innerHTML = `<div class="sk-card" style="border-color:${col};">
        <div style="display:flex;justify-content:space-between;font-weight:700;color:${col};margin-bottom:3px;">
          <span>Zużycie: ${needed.toFixed(1)} L / ${lit} L</span><span>Zostanie: ${left.toFixed(1)} L</span>
        </div>
        <div style="font-size:11px;color:#c9d1d9;">${msg}</div>
        <div style="font-size:10px;color:#8b949e;margin-top:3px;">Zasięg bezpieczny (zielony): <b>${safeNm.toFixed(1)} NM</b> | Max z rezerwą: <b>${maxNm.toFixed(1)} NM</b></div>
      </div>`;
    }

    function renderLegs() {
      const { spd, totalDist, legs, end } = getRouteStats();
      updateFuel(totalDist, spd);
      if (wps.length < 2) {
        legsEl.innerHTML = `<div class="sk-card" style="color:#8b949e;">Wybrano punktów: ${wps.length}. Kliknij min. 2 punkty na mapie.</div>`;
        return;
      }
      const fmtT = d => d.toTimeString().slice(0, 5);
      legsEl.innerHTML = `<div class="sk-card">
        <div style="display:flex;justify-content:space-between;font-weight:600;color:#f03e3e;margin-bottom:5px;">
          <span>Dystans: ${totalDist.toFixed(1)} NM</span><span>Powrót (ETA): ${fmtT(end)}</span>
        </div>
        ${legs.map(l => `<div style="font-size:11px;border-top:1px solid #2b3340;padding:3px 0;display:flex;justify-content:space-between;">
          <span>WP${l.from} → WP${l.to} (${Math.round(l.brg)}°)</span><span>${l.dist.toFixed(1)} NM | ${fmtT(l.eta)}</span>
        </div>`).join('')}
      </div>`;
    }
    function posAtRatio(ratio, totalDist, legs) {
      const target = ratio * totalDist;
      let acc = 0;
      for (let i = 0; i < legs.length; i++) {
        const d = legs[i].dist;
        if (acc + d >= target || i === legs.length - 1) {
          const f = d > 0 ? Math.min(1, (target - acc) / d) : 0;
          return [wps[i][0] + (wps[i + 1][0] - wps[i][0]) * f, wps[i][1] + (wps[i + 1][1] - wps[i][1]) * f];
        }
        acc += d;
      }
      return wps[0];
    }

    function updateSim(pct) {
      if (!mapa || wps.length < 2) return;
      const { start, end, totalDist, legs } = getRouteStats();
      const pos = posAtRatio(pct / 100, totalDist, legs);
      const curTime = new Date(start.getTime() + (pct / 100) * (end - start));
      const hrIdx = Math.min(47, curTime.getHours() + (curTime.getDate() !== start.getDate() ? 24 : 0));

      let ws = 0, wg = 0, wdir = 0, wh = null, wp = null, fdir = 0;
      if (forecast?.w?.hourly) {
        ws = forecast.w.hourly.wind_speed_10m[hrIdx] || 0;
        wg = forecast.w.hourly.wind_gusts_10m[hrIdx] || 0;
        wdir = forecast.w.hourly.wind_direction_10m[hrIdx] || 0;
      }
      if (forecast?.m?.hourly) {
        wh = forecast.m.hourly.wave_height?.[hrIdx];
        wp = forecast.m.hourly.wave_period?.[hrIdx];
        fdir = forecast.m.hourly.wave_direction?.[hrIdx] || 0;
      }

      const wCol = windColor(ws), fCol = waveColor(wh);
      box.querySelector('#rp-sim-clock').textContent = `${curTime.toTimeString().slice(0, 5)} (${((pct / 100) * totalDist).toFixed(1)} NM)`;
      box.querySelector('#rp-stat-wind').style.color = wCol;
      box.querySelector('#rp-stat-wind').textContent = `${Math.round(ws)} / ${Math.round(wg)} kt`;
      box.querySelector('#rp-stat-wdir').textContent = `Wiatr z ${Math.round(wdir)}°`;
      box.querySelector('#rp-stat-wave').style.color = fCol;
      box.querySelector('#rp-stat-wave').textContent = wh != null ? `${wh.toFixed(1)} m · ${wp ? wp.toFixed(1) + 's' : ''}` : '–';
      box.querySelector('#rp-stat-fdir').textContent = wh != null ? `Fala z ${Math.round(fdir)}°` : 'Brak danych fali';

      const sunrise = forecast?.w?.daily?.sunrise?.[0] ? new Date(forecast.w.daily.sunrise[0]) : null;
      const sunset = forecast?.w?.daily?.sunset?.[0] ? new Date(forecast.w.daily.sunset[0]) : null;
      const badge = box.querySelector('#rp-day-badge');
      if (sunrise && sunset) {
        const isNight = curTime < sunrise || curTime >= sunset;
        badge.textContent = isNight ? 'Noc' : 'Dzień';
        badge.style.background = isNight ? '#3b1d24' : '#1e3a2f';
        badge.style.color = isNight ? '#fca5a5' : '#86efac';
      }

      if (!boatMarker) {
        const el = document.createElement('div');
        boatMarker = new maplibregl.Marker({ element: el }).setLngLat(pos).addTo(mapa);
      } else boatMarker.setLngLat(pos);
      const rotW = (wdir + 180) % 360;
      boatMarker.getElement().innerHTML = `<div style="width:34px;height:34px;border-radius:50%;background:rgba(21,25,33,0.92);border:2px solid ${wCol};display:flex;align-items:center;justify-content:center;box-shadow:0 0 12px rgba(0,0,0,0.8);">
        <svg viewBox="0 0 24 24" width="22" height="22" style="transform:rotate(${rotW}deg);display:block;"><path d="M12 2L20 20L12 15.5L4 20Z" fill="${wCol}" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/></svg>
      </div>`;

      if (wh != null) {
        if (!waveMarker) {
          const wel = document.createElement('div');
          waveMarker = new maplibregl.Marker({ element: wel, offset: [24, -22] }).setLngLat(pos).addTo(mapa);
        } else waveMarker.setLngLat(pos);
        const rotF = (fdir + 180) % 360;
        waveMarker.getElement().innerHTML = `<div style="background:#151921;border:1.5px solid ${fCol};border-radius:10px;padding:2px 6px;font-size:10px;font-weight:700;color:${fCol};display:flex;align-items:center;gap:3px;box-shadow:0 2px 6px rgba(0,0,0,0.7);">
          <span style="display:inline-block;transform:rotate(${rotF}deg);">↑</span>${wh.toFixed(1)}m
        </div>`;
      }
    }

    ['#rp-spd', '#rp-fuel-lit', '#rp-fuel-burn'].forEach(sel => box.querySelector(sel).addEventListener('input', renderLegs));

    box.querySelector('#rp-calc').onclick = async () => {
      if (wps.length < 2) return;
      renderLegs();
      const mid = wps[Math.floor(wps.length / 2)];
      alertsEl.innerHTML = `<div class="sk-card" style="color:#8b949e;">Pobieranie prognozy Open-Meteo...</div>`;
      try {
        const u1 = 'https://' + ['api', 'open-meteo', 'com'].join('.') + '/v1/forecast';
        const u2 = 'https://' + ['marine-api', 'open-meteo', 'com'].join('.') + '/v1/marine';
        const q = `?latitude=${mid[1].toFixed(4)}&longitude=${mid[0].toFixed(4)}&timezone=auto&forecast_days=2`;
        const [wRes, mRes] = await Promise.all([
          fetch(u1 + q + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&daily=sunrise,sunset&wind_speed_unit=kn').then(r => r.json()),
          fetch(u2 + q + '&hourly=wave_height,wave_direction,wave_period').then(r => r.json())
        ]);
        forecast = { w: wRes, m: mRes };
      } catch (err) {
        alertsEl.innerHTML = `<div class="sk-card" style="border-color:#ef4444;color:#fca5a5;">Błąd połączenia: ${err.message}</div>`;
        return;
      }

      const { start, end, totalDist, legs } = getRouteStats();
      const alerts = [];
      const sunrise = forecast?.w?.daily?.sunrise?.[0] ? new Date(forecast.w.daily.sunrise[0]) : null;
      const sunset = forecast?.w?.daily?.sunset?.[0] ? new Date(forecast.w.daily.sunset[0]) : null;
      if (sunrise) box.querySelector('#rp-sun-rise').textContent = `Wschód ${sunrise.toTimeString().slice(0, 5)}`;
      if (sunset) {
        const sTime = sunset.toTimeString().slice(0, 5);
        box.querySelector('#rp-sun-set').textContent = `Zachód ${sTime}`;
        if (sunsetMarker) { sunsetMarker.remove(); sunsetMarker = null; }
        if (end > sunset && start < sunset && mapa) {
          const sPos = posAtRatio((sunset - start) / (end - start), totalDist, legs);
          const sel = document.createElement('div');
          sel.style.cssText = 'background:#151921;border:1.5px solid #fcc419;color:#fcc419;border-radius:10px;padding:2px 6px;font-size:10px;font-weight:700;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.8);';
          sel.textContent = `☀ Zachód ${sTime}`;
          sunsetMarker = new maplibregl.Marker({ element: sel }).setLngLat(sPos).addTo(mapa);
        }
        alerts.push(end > sunset
          ? `<div class="sk-card" style="border-color:#f03e3e;background:rgba(240,62,62,.14);color:#fca5a5;">⚠️ <b>Zachód o ${sTime}:</b> Powrót (${end.toTimeString().slice(0, 5)}) po zmroku — zaznaczono punkt zachodu na trasie.</div>`
          : `<div class="sk-card" style="border-color:#51cf66;background:rgba(81,207,102,.1);color:#86efac;">☀️ Powrót przed zachodem słońca (zachód o ${sTime}).</div>`);
      }

      const segBar = box.querySelector('#rp-seg-bar');
      segBar.innerHTML = '';
      for (let s = 0; s <= 12; s++) {
        const t = new Date(start.getTime() + (s / 12) * (end - start));
        const hi = Math.min(47, t.getHours() + (t.getDate() !== start.getDate() ? 24 : 0));
        const seg = document.createElement('div');
        seg.style.cssText = `flex:1;background:${waveColor(forecast.m?.hourly?.wave_height?.[hi])};`;
        segBar.appendChild(seg);
      }

      alertsEl.innerHTML = alerts.join('');
      simBox.style.display = 'block'; slider.value = 0; updateSim(0);
    };

    slider.oninput = () => updateSim(parseInt(slider.value, 10));
    playBtn.onclick = () => {
      if (simTimer) { clearInterval(simTimer); simTimer = null; playBtn.textContent = '▶ Odtwórz'; return; }
      playBtn.textContent = '⏸ Pauza';
      simTimer = setInterval(() => {
        let v = parseInt(slider.value, 10) + 2;
        if (v > 100) { v = 0; clearInterval(simTimer); simTimer = null; playBtn.textContent = '▶ Odtwórz'; }
        slider.value = v; updateSim(v);
      }, 150);
    };
    box.querySelector('#rp-clr').onclick = () => { wps = []; forecast = null; fuelBox.innerHTML = ''; alertsEl.innerHTML = ''; simBox.style.display = 'none'; clearMap(mapa); renderLegs(); };
    renderLegs();
  };
})();
