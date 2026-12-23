(function () {
  const ICONS = {
    hub: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.64 5.64l4.24 4.24M14.12 14.12l4.24 4.24M18.36 5.64l-4.24 4.24M9.88 14.12l-4.24 4.24"/></svg>',
    sar: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>',
    planer: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    paliwo: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M15 10h2a2 2 0 0 1 2 2v4a2 2 0 0 0 4 0V9l-3-3"/><path d="M6 9h6"/></svg>',
    pogoda: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',
    porty: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 22V10l3-6 3 6v12"/><path d="M7 22h10"/><path d="M9 10h6"/><path d="M4 7l3 1"/><path d="M20 7l-3 1"/><path d="M12 2v2"/></svg>',
    mayday: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>',
    colreg: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    dzwieki: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    kalk: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/></svg>',
    kotwica: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>'
  };

  window.SKIPPER_MODULES = [
    { id: 'sar-drift', svg: ICONS.sar, title: 'Kalkulator znosu (SAR)' },
    { id: 'planer-rejsu', svg: ICONS.planer, title: 'Planer Rejsu + Paliwo + Pogoda' },
    { id: 'okno-pogodowe', svg: ICONS.pogoda, title: 'Okno Pogodowe 48h + Hipotermia' },
    { id: 'porty-pl', svg: ICONS.porty, title: 'Porty i Schronienia Wybrzeża PL' },
    { id: 'colreg-lights', svg: ICONS.colreg, title: 'Ściąga COLREG (Światła w nocy)' },
    { id: 'nav-calc', svg: ICONS.kalk, title: 'Kalkulator Nawigacyjny i Jednostki' },
    { id: 'anchor-watch', svg: ICONS.kotwica, title: 'Alarm Kotwiczny (Anchor Watch)' }
  ];

  const st = document.createElement('style');
  st.textContent = `
    #sk-sub { position:fixed; z-index:1005; display:none; flex-direction:column; gap:3px; background:#14171f; border:1px solid #2b3340; border-radius:8px; padding:3px; box-shadow:0 6px 24px rgba(0,0,0,0.8); }
    #sk-sub.open { display:flex; }
    .sk-b { width:32px; height:32px; border:1px solid transparent; border-radius:6px; background:#1b202b; color:#ffffff; cursor:pointer; display:flex; align-items:center; justify-content:center; }
    .sk-b.active { background:#e03131; border-color:#f03e3e; color:#ffffff; }
    #sk-win { position:fixed; top:10px; left:86px; z-index:1010; width:310px; max-width:calc(100vw - 94px); max-height:calc(100vh - 64px); background:#14171f; border:1px solid #2b3340; border-radius:10px; box-shadow:0 12px 36px rgba(0,0,0,0.9); color:#ffffff; display:none; flex-direction:column; overflow:hidden; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }
    #sk-win.open { display:flex; }
    #sk-win.minimized #sk-wb { display:none; }
    .sk-wh { display:flex; align-items:center; justify-content:space-between; padding:7px 10px; border-bottom:1.5px solid #e03131; background:#14171f; font-size:13px; font-weight:700; color:#ffffff; gap:6px; }
    .sk-wbtns { display:flex; gap:4px; }
    .sk-wc { width:22px; height:22px; border:1px solid #303947; border-radius:5px; background:#1c222d; color:#ffffff; font-size:14px; cursor:pointer; display:flex; align-items:center; justify-content:center; line-height:1; }
    .sk-wb { padding:8px 10px; overflow-y:auto; font-size:11px; color:#ffffff; }
    .sk-lbl { font-size:10px; color:#b0b8c4; margin-bottom:2px; display:block; }
    .sk-inp, .sk-sel { width:100%; box-sizing:border-box; background:#1b202b; border:1px solid #364152; color:#ffffff; border-radius:6px; padding:0 7px; height:28px; font-size:12px; outline:none; }
    .sk-card { background:#1b202b; border:1px solid #2b3340; border-radius:7px; padding:6px 8px; margin-bottom:6px; }
    .sk-card-hdr { font-size:11px; font-weight:700; color:#ffffff; padding-bottom:4px; margin-bottom:5px; border-bottom:1.5px solid #e03131; display:flex; justify-content:space-between; align-items:center; }
    .sk-btn-pri { background:#e03131; border:1px solid #f03e3e; color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:700; cursor:pointer; }
    .sk-btn-sec { background:#232936; border:1px solid #384354; color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:600; cursor:pointer; }
    .sk-tab { background:#1b202b; border:1px solid #364152; color:#ffffff; border-radius:6px; padding:4px 8px; font-size:11px; cursor:pointer; }
    .sk-tab.active { background:#e03131; border-color:#f03e3e; font-weight:700; }
  `;
  document.head.appendChild(st);
  function boot() {
    if (document.getElementById('btn-skipper-hub')) return;
    const lewa = document.getElementById('lewa');
    const refBtn = lewa ? (Array.from(lewa.querySelectorAll('button')).find(b => (b.textContent || '').includes('⚓') || ((b.id || '') + (b.title || '')).toLowerCase().match(/statk|ais|morsk/)) || lewa.lastElementChild) : null;
    if (!refBtn || !refBtn.parentElement) return setTimeout(boot, 300);

    const hub = document.createElement('button');
    hub.id = 'btn-skipper-hub';
    hub.type = 'button';
    hub.className = refBtn.className;
    hub.style.cssText = refBtn.style.cssText;
    hub.title = 'Narzędzia Sternika';
    hub.innerHTML = ICONS.hub;
    refBtn.insertAdjacentElement('afterend', hub);

    const sub = document.createElement('div');
    sub.id = 'sk-sub';
    document.body.appendChild(sub);

    const win = document.createElement('div');
    win.id = 'sk-win';
    win.innerHTML = '<div class="sk-wh"><span id="sk-wt" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span><div class="sk-wbtns"><button type="button" class="sk-wc" id="sk-wmin" title="Zwiń/Rozwiń">▾</button><button type="button" class="sk-wc" id="sk-wc" title="Zamknij">&times;</button></div></div><div class="sk-wb" id="sk-wb"></div>';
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
        document.getElementById('sk-wmin').onclick = () => {
          const min = win.classList.toggle('minimized');
          document.getElementById('sk-wmin').textContent = min ? '▸' : '▾';
        };
        const body = document.getElementById('sk-wb');
        body.innerHTML = '<div style="color:#8b949e;">Slot gotowy — czekam na kod modułu.</div>';
        win.classList.add('open');
        if (m.render) m.render(body, typeof map !== 'undefined' ? map : null);
      };
      sub.appendChild(b);
    });

    hub.onclick = () => {
      const r = refBtn.parentElement.getBoundingClientRect();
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


// === MODUŁ 1: PLANER REJSU + PALIWO 1/3 + SYMULACJA ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'planer-rejsu');
  if (!mod) return;

  const toRad = d => (d * Math.PI) / 180;
  const toDeg = r => (r * 180) / Math.PI;

  function calcLeg(p1, p2) {
    const R = 3440.065;
    const dLat = toRad(p2[1] - p1[1]), dLon = toRad(p2[0] - p1[0]);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.sin(dLon / 2) ** 2;
    const y = Math.sin(dLon) * Math.cos(toRad(p2[1]));
    const x = Math.cos(toRad(p1[1])) * Math.sin(toRad(p2[1])) - Math.sin(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.cos(dLon);
    return { dist: 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)), brg: (toDeg(Math.atan2(y, x)) + 360) % 360 };
  }

  // Kolory fali i wiatru zgodne z legendą strony (zielony = bezpiecznie/nisko)
  function waveColor(h) {
    if (h == null) return '#868e96';
    if (h < 0.5) return '#51cf66';
    if (h < 1.0) return '#fcc419';
    if (h < 1.5) return '#ff922b';
    if (h < 2.5) return '#f03e3e';
    return '#862e9c';
  }
  function windColor(kn) {
    if (kn == null || kn < 11) return '#51cf66';
    if (kn < 17) return '#fcc419';
    if (kn < 22) return '#ff922b';
    return '#f03e3e';
  }

  let wps = [], clickHandler = null, simTimer = null, boatMarker = null, waveMarker = null, wpMarkers = [], forecast = null;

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
    const fc = { type: 'FeatureCollection', features: [
      { type: 'Feature', properties: { k: 's' }, geometry: { type: 'LineString', coordinates: ring(safeNm) } },
      { type: 'Feature', properties: { k: 'm' }, geometry: { type: 'LineString', coordinates: ring(maxNm) } }
    ]};
    if (mapa.getSource('sk-fuel-src')) mapa.getSource('sk-fuel-src').setData(fc);
    else {
      mapa.addSource('sk-fuel-src', { type: 'geojson', data: fc });
      mapa.addLayer({ id: 'sk-fuel-safe', type: 'line', source: 'sk-fuel-src', filter: ['==', 'k', 's'], paint: { 'line-color': '#51cf66', 'line-width': 1.8, 'line-dasharray': [3, 2] } });
      mapa.addLayer({ id: 'sk-fuel-max', type: 'line', source: 'sk-fuel-src', filter: ['==', 'k', 'm'], paint: { 'line-color': '#ff922b', 'line-width': 1.2, 'line-dasharray': [1, 2] } });
    }
  }

  function clearMap(mapa) {
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    [boatMarker, waveMarker].forEach(m => { if (m) m.remove(); });
    boatMarker = waveMarker = null;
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
      el.style.cssText = 'background:#e03131;color:#fff;border:1px solid #fff;border-radius:50%;width:18px;height:18px;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;';
      el.textContent = i + 1;
      return new maplibregl.Marker({ element: el }).setLngLat(pt).addTo(mapa);
    });
    const geo = { type: 'Feature', geometry: { type: 'LineString', coordinates: wps } };
    if (mapa.getSource('sk-route-src')) mapa.getSource('sk-route-src').setData(geo);
    else {
      mapa.addSource('sk-route-src', { type: 'geojson', data: geo });
      mapa.addLayer({ id: 'sk-route-line', type: 'line', source: 'sk-route-src', paint: { 'line-color': '#e03131', 'line-width': 2.5, 'line-dasharray': [2, 1] } });
    }
  }

  mod.onClose = (mapa) => { if (mapa && clickHandler) { mapa.off('click', clickHandler); clickHandler = null; } clearMap(mapa); };
  mod.render = (box, mapa) => {
    const now = new Date();
    const defTime = `${String(now.getHours()).padStart(2, '0')}:00`;
    box.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:4px;margin-bottom:6px;">
        <div style="min-width:0;"><span class="sk-lbl">Start</span><input id="rp-time" type="time" value="${defTime}" class="sk-inp" style="padding:0 4px;font-size:11px;"></div>
        <div style="min-width:0;"><span class="sk-lbl">Prędk.(kt)</span><input id="rp-spd" type="number" min="1" max="50" value="12" class="sk-inp" style="padding:0 5px;"></div>
        <div style="min-width:0;"><span class="sk-lbl">Paliwo(L)</span><input id="rp-fuel-lit" type="number" min="1" max="5000" value="60" class="sk-inp" style="padding:0 5px;"></div>
        <div style="min-width:0;"><span class="sk-lbl">Spal.(L/h)</span><input id="rp-fuel-burn" type="number" min="0.5" max="500" step="0.5" value="12" class="sk-inp" style="padding:0 5px;"></div>
      </div>
      <div style="display:flex;gap:5px;margin-bottom:6px;">
        <button id="rp-calc" class="sk-btn-pri" style="flex:1;">Oblicz trasę i pogodę</button>
        <button id="rp-clr" class="sk-btn-sec">Wyczyść</button>
      </div>
      <div id="rp-fuel-box"></div>
      <div id="rp-alerts"></div>
      <div id="rp-sim-box" style="display:none;" class="sk-card">
        <div class="sk-card-hdr">
          <span id="rp-sim-clock">Symulacja 00:00</span>
          <button id="rp-play" class="sk-btn-pri" style="padding:2px 8px;font-size:10px;">▶ Odtwórz</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px;">
          <div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px 6px;">
            <div style="font-size:9px;color:#b0b8c4;">Wiatr / porywy</div>
            <div id="rp-stat-wind" style="font-weight:700;font-size:12px;">–</div>
            <div id="rp-stat-wdir" style="font-size:9px;color:#b0b8c4;">–</div>
          </div>
          <div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px 6px;">
            <div style="font-size:9px;color:#b0b8c4;">Fala / okres</div>
            <div id="rp-stat-wave" style="font-weight:700;font-size:12px;">–</div>
            <div id="rp-stat-fdir" style="font-size:9px;color:#b0b8c4;">–</div>
          </div>
        </div>
        <input id="rp-slider" type="range" min="0" max="100" value="0" style="width:100%;accent-color:#e03131;margin:0;">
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
      const safeNm = (lit / 3 / burn) * spd, maxNm = ((lit * 2) / 3 / burn) * spd;
      const needed = (totalDist / spd) * burn, left = lit - needed;
      if (wps.length > 0) drawFuelCircle(mapa, wps[0], safeNm, maxNm);
      if (wps.length < 2) { fuelBox.innerHTML = ''; return; }
      let col = '#51cf66', msg = 'Paliwo OK (reguła 1/3 zachowana)';
      if (left < 0) { col = '#f03e3e'; msg = 'ALARM: Braknie paliwa na trasę!'; }
      else if (left < lit / 3) { col = '#ff922b'; msg = 'UWAGA: Naruszasz rezerwę 1/3!'; }
      fuelBox.innerHTML = `<div class="sk-card" style="padding:5px 8px;">
        <div style="display:flex;justify-content:space-between;font-weight:700;color:${col};">
          <span>Zużycie: ${needed.toFixed(1)}/${lit} L</span><span>Zostaje: ${left.toFixed(1)} L</span>
        </div>
        <div style="font-size:10px;color:#ffffff;">${msg} (zasięg 1/3: ${safeNm.toFixed(1)} NM)</div>
      </div>`;
    }

    function renderLegs() {
      const { spd, totalDist, legs, end } = getRouteStats();
      updateFuel(totalDist, spd);
      if (wps.length < 2) {
        legsEl.innerHTML = `<div class="sk-card" style="color:#b0b8c4;">Klikaj punkty trasy na mapie (wybrano: ${wps.length}).</div>`;
        return;
      }
      const fmtT = d => d.toTimeString().slice(0, 5);
      legsEl.innerHTML = `<div class="sk-card">
        <div class="sk-card-hdr"><span>Trasa: ${totalDist.toFixed(1)} NM</span><span>ETA: ${fmtT(end)}</span></div>
        ${legs.map(l => `<div style="font-size:10px;padding:2px 0;display:flex;justify-content:space-between;border-bottom:1px solid #242b38;">
          <span>WP${l.from}→WP${l.to} (${Math.round(l.brg)}°)</span><span>${l.dist.toFixed(1)} NM · ${fmtT(l.eta)}</span>
        </div>`).join('')}
      </div>`;
    }
    function posAndCourseAt(ratio, totalDist, legs) {
      const target = ratio * totalDist;
      let acc = 0;
      for (let i = 0; i < legs.length; i++) {
        const d = legs[i].dist;
        if (acc + d >= target || i === legs.length - 1) {
          const f = d > 0 ? Math.min(1, (target - acc) / d) : 0;
          return {
            pos: [wps[i][0] + (wps[i + 1][0] - wps[i][0]) * f, wps[i][1] + (wps[i + 1][1] - wps[i][1]) * f],
            course: legs[i].brg
          };
        }
        acc += d;
      }
      return { pos: wps[0], course: 0 };
    }

    function updateSim(pct) {
      if (!mapa || wps.length < 2) return;
      const { start, end, totalDist, legs } = getRouteStats();
      const { pos, course } = posAndCourseAt(pct / 100, totalDist, legs);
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
      box.querySelector('#rp-sim-clock').textContent = `${curTime.toTimeString().slice(0, 5)} · ${((pct / 100) * totalDist).toFixed(1)} NM`;
      box.querySelector('#rp-stat-wind').style.color = wCol;
      box.querySelector('#rp-stat-wind').textContent = `${Math.round(ws)} / ${Math.round(wg)} kt`;
      box.querySelector('#rp-stat-wdir').textContent = `Wiatr z ${Math.round(wdir)}°`;
      box.querySelector('#rp-stat-wave').style.color = fCol;
      box.querySelector('#rp-stat-wave').textContent = wh != null ? `${wh.toFixed(1)} m · ${wp ? wp.toFixed(1) + 's' : ''}` : '–';
      box.querySelector('#rp-stat-fdir').textContent = wh != null ? `Fala z ${Math.round(fdir)}°` : 'Brak danych fali';

      // Czerwona ostra strzałka kursu płynięcia (bez otoczki)
      if (!boatMarker) {
        const el = document.createElement('div');
        boatMarker = new maplibregl.Marker({ element: el }).setLngLat(pos).addTo(mapa);
      } else boatMarker.setLngLat(pos);
      boatMarker.getElement().innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" style="transform:rotate(${course}deg);display:block;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.85));"><path d="M12 2L20 21L12 16.5L4 21Z" fill="#e03131" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/></svg>`;

      // Osobny znacznik wiatru i fali (kolory wg siły wiatru i legendy fal)
      if (!waveMarker) {
        const wel = document.createElement('div');
        waveMarker = new maplibregl.Marker({ element: wel, offset: [28, -18] }).setLngLat(pos).addTo(mapa);
      } else waveMarker.setLngLat(pos);
      const rotW = (wdir + 180) % 360;
      const rotF = (fdir + 180) % 360;
      waveMarker.getElement().innerHTML = `<div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:2px 5px;font-size:10px;font-weight:700;line-height:1.25;box-shadow:0 2px 6px rgba(0,0,0,0.8);">
        <div style="color:${wCol};"><span style="display:inline-block;transform:rotate(${rotW}deg);">↑</span> ${Math.round(ws)}kt</div>
        ${wh != null ? `<div style="color:${fCol};"><span style="display:inline-block;transform:rotate(${rotF}deg);">↑</span> ${wh.toFixed(1)}m</div>` : ''}
      </div>`;
    }

    ['#rp-spd', '#rp-fuel-lit', '#rp-fuel-burn'].forEach(sel => box.querySelector(sel).addEventListener('input', renderLegs));

    box.querySelector('#rp-calc').onclick = async () => {
      if (wps.length < 2) return;
      renderLegs();
      const mid = wps[Math.floor(wps.length / 2)];
      alertsEl.innerHTML = `<div class="sk-card" style="color:#b0b8c4;">Pobieranie prognozy...</div>`;
      try {
        const u1 = 'https://' + ['api', 'open-meteo', 'com'].join('.') + '/v1/forecast';
        const u2 = 'https://' + ['marine-api', 'open-meteo', 'com'].join('.') + '/v1/marine';
        const q = `?latitude=${mid[1].toFixed(4)}&longitude=${mid[0].toFixed(4)}&timezone=auto&forecast_days=2`;
        const [wRes, mRes] = await Promise.all([
          fetch(u1 + q + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&daily=sunset&wind_speed_unit=kn').then(r => r.json()),
          fetch(u2 + q + '&hourly=wave_height,wave_direction,wave_period').then(r => r.json())
        ]);
        forecast = { w: wRes, m: mRes };
      } catch (err) {
        alertsEl.innerHTML = `<div class="sk-card" style="color:#f03e3e;">Błąd: ${err.message}</div>`;
        return;
      }

      const { end } = getRouteStats();
      const sunset = forecast?.w?.daily?.sunset?.[0] ? new Date(forecast.w.daily.sunset[0]) : null;
      if (sunset) {
        const sTime = sunset.toTimeString().slice(0, 5);
        alertsEl.innerHTML = end > sunset
          ? `<div class="sk-card" style="padding:5px 8px;color:#fca5a5;border-color:#e03131;">⚠️ Zachód o <b>${sTime}</b> — powrót (${end.toTimeString().slice(0, 5)}) po zmroku!</div>`
          : `<div class="sk-card" style="padding:5px 8px;color:#86efac;border-color:#51cf66;">☀️ Powrót przed zachodem słońca (${sTime}).</div>`;
      } else alertsEl.innerHTML = '';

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
// === MODUŁ 2: OKNO POGODOWE 48H + HIPOTERMIA + SŁOŃCE ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'okno-pogodowe');
  if (!mod) return;

  function waveColor(h) {
    if (h == null) return '#868e96';
    if (h < 0.5) return '#51cf66';
    if (h < 1.0) return '#fcc419';
    if (h < 1.5) return '#ff922b';
    if (h < 2.5) return '#f03e3e';
    return '#862e9c';
  }

  function windColor(kn) {
    if (kn == null || kn < 11) return '#51cf66';
    if (kn < 17) return '#fcc419';
    if (kn < 22) return '#ff922b';
    return '#f03e3e';
  }

  function hypothermiaInfo(tempC) {
    if (tempC == null) return { col: '#868e96', unc: '–', surv: '–', desc: 'Brak danych temp. wody' };
    if (tempC <= 2) return { col: '#f03e3e', unc: '< 15 min', surv: '15–45 min', desc: 'Ekstremalne wychłodzenie — szok termiczny' };
    if (tempC <= 5) return { col: '#f03e3e', unc: '15–30 min', surv: '30–90 min', desc: 'Bardzo zimna woda — wymagany suchy skafander' };
    if (tempC <= 10) return { col: '#ff922b', unc: '30–60 min', surv: '1–3 godz.', desc: 'Szybka utrata sprawności dłoni w 10 min' };
    if (tempC <= 15) return { col: '#fcc419', unc: '1–2 godz.', surv: '1–6 godz.', desc: 'Umiarkowane ryzyko hipotermii' };
    if (tempC <= 20) return { col: '#51cf66', unc: '2–7 godz.', surv: '3–40 godz.', desc: 'Komfortowo, ale długi pobyt wychładza' };
    return { col: '#51cf66', unc: '> 7 godz.', surv: 'Bezpośrednio bezpiecznie', desc: 'Ciepła woda' };
  }

  let ptMarker = null, clickHandler = null;

  mod.onClose = (mapa) => {
    if (mapa && clickHandler) { mapa.off('click', clickHandler); clickHandler = null; }
    if (ptMarker) { ptMarker.remove(); ptMarker = null; }
  };
  mod.render = (box, mapa) => {
    const c = mapa ? mapa.getCenter() : { lat: 54.55, lng: 18.65 };
    let target = [c.lng, c.lat];
    let data = null;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span id="ow-coords" style="font-size:10px;color:#b0b8c4;font-family:monospace;">Punkt: ${target[1].toFixed(3)}°N, ${target[0].toFixed(3)}°E</span>
        <button id="ow-ref" class="sk-btn-pri" style="padding:3px 8px;font-size:10px;">Odśwież 48h</button>
      </div>
      <div id="ow-body"><div class="sk-card" style="color:#b0b8c4;">Pobieranie prognozy morskiej 48h...</div></div>
    `;

    const bodyEl = box.querySelector('#ow-body');
    const coordsEl = box.querySelector('#ow-coords');

    function setPoint(lngLat) {
      target = [lngLat.lng, lngLat.lat];
      coordsEl.textContent = `Punkt: ${target[1].toFixed(3)}°N, ${target[0].toFixed(3)}°E`;
      if (mapa) {
        if (!ptMarker) {
          const el = document.createElement('div');
          el.style.cssText = 'width:14px;height:14px;border-radius:50%;background:#e03131;border:2px solid #fff;box-shadow:0 0 8px rgba(0,0,0,.8);';
          ptMarker = new maplibregl.Marker({ element: el }).setLngLat(target).addTo(mapa);
        } else ptMarker.setLngLat(target);
      }
      loadData();
    }

    if (mapa) {
      clickHandler = (e) => setPoint(e.lngLat);
      mapa.on('click', clickHandler);
      setPoint({ lng: target[0], lat: target[1] });
    } else loadData();

    async function loadData() {
      bodyEl.innerHTML = `<div class="sk-card" style="color:#b0b8c4;">Pobieranie Open-Meteo 48h...</div>`;
      try {
        const u1 = 'https://' + ['api', 'open-meteo', 'com'].join('.') + '/v1/forecast';
        const u2 = 'https://' + ['marine-api', 'open-meteo', 'com'].join('.') + '/v1/marine';
        const q = `?latitude=${target[1].toFixed(4)}&longitude=${target[0].toFixed(4)}&timezone=auto&forecast_days=2`;
        const [wRes, mRes] = await Promise.all([
          fetch(u1 + q + '&hourly=temperature_2m,wind_speed_10m,wind_gusts_10m,wind_direction_10m&daily=sunrise,sunset&wind_speed_unit=kn').then(r => r.json()),
          fetch(u2 + q + '&hourly=wave_height,wave_direction,wave_period,sea_surface_temperature').then(r => r.json())
        ]);
        data = { w: wRes, m: mRes };
        renderForecast();
      } catch (err) {
        bodyEl.innerHTML = `<div class="sk-card" style="color:#f03e3e;">Błąd: ${err.message}</div>`;
      }
    }

    function renderForecast() {
      const nowH = new Date().getHours();
      const sr = data?.w?.daily?.sunrise?.[0] ? new Date(data.w.daily.sunrise[0]).toTimeString().slice(0, 5) : '--:--';
      const ss = data?.w?.daily?.sunset?.[0] ? new Date(data.w.daily.sunset[0]).toTimeString().slice(0, 5) : '--:--';

      bodyEl.innerHTML = `
        <div class="sk-card">
          <div class="sk-card-hdr">
            <span id="ow-h-lbl">Teraz</span>
            <span style="font-size:10px;color:#b0b8c4;">☀ ${sr} · ☾ ${ss}</span>
          </div>
          <div id="ow-bar" style="display:flex;gap:1px;height:8px;border-radius:4px;overflow:hidden;margin-bottom:5px;"></div>
          <input id="ow-sl" type="range" min="${nowH}" max="47" value="${nowH}" style="width:100%;accent-color:#e03131;margin:0 0 6px 0;">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;text-align:center;">
            <div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px;">
              <div style="font-size:9px;color:#b0b8c4;">Wiatr / porywy</div>
              <div id="ow-w" style="font-weight:700;font-size:11px;">–</div>
            </div>
            <div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px;">
              <div style="font-size:9px;color:#b0b8c4;">Fala / okres</div>
              <div id="ow-f" style="font-weight:700;font-size:11px;">–</div>
            </div>
            <div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px;">
              <div style="font-size:9px;color:#b0b8c4;">Pow. / Woda</div>
              <div id="ow-t" style="font-weight:700;font-size:11px;color:#ffffff;">–</div>
            </div>
          </div>
        </div>
        <div class="sk-card" id="ow-hypo"></div>
      `;

      const bar = bodyEl.querySelector('#ow-bar');
      for (let h = nowH; h <= 47; h++) {
        const seg = document.createElement('div');
        const wh = data.m?.hourly?.wave_height?.[h];
        const ws = data.w?.hourly?.wind_speed_10m?.[h];
        seg.style.cssText = `flex:1;background:${wh != null ? waveColor(wh) : windColor(ws)};`;
        bar.appendChild(seg);
      }

      const sl = bodyEl.querySelector('#ow-sl');
      function updateHour(idx) {
        const tStr = data.w?.hourly?.time?.[idx] || '';
        const dayTag = idx >= 24 ? 'Jutro' : 'Dziś';
        bodyEl.querySelector('#ow-h-lbl').textContent = `${dayTag} ${tStr.slice(11, 16)}`;

        const ws = data.w?.hourly?.wind_speed_10m?.[idx] ?? 0;
        const wg = data.w?.hourly?.wind_gusts_10m?.[idx] ?? 0;
        const wd = data.w?.hourly?.wind_direction_10m?.[idx] ?? 0;
        const wh = data.m?.hourly?.wave_height?.[idx];
        const wp = data.m?.hourly?.wave_period?.[idx];
        const ta = data.w?.hourly?.temperature_2m?.[idx];
        const tw = data.m?.hourly?.sea_surface_temperature?.[idx];

        const wEl = bodyEl.querySelector('#ow-w');
        wEl.style.color = windColor(ws);
        wEl.textContent = `${Math.round(ws)}/${Math.round(wg)}kt (${Math.round(wd)}°)`;

        const fEl = bodyEl.querySelector('#ow-f');
        fEl.style.color = waveColor(wh);
        fEl.textContent = wh != null ? `${wh.toFixed(1)}m · ${wp ? wp.toFixed(1) + 's' : ''}` : '–';

        bodyEl.querySelector('#ow-t').textContent = `${ta != null ? ta.toFixed(0) + '°' : '–'} / ${tw != null ? tw.toFixed(1) + '°' : '–'}`;

        const hp = hypothermiaInfo(tw);
        bodyEl.querySelector('#ow-hypo').innerHTML = `
          <div class="sk-card-hdr"><span>Hipotermia (woda ${tw != null ? tw.toFixed(1) + '°C' : '–'})</span><span style="color:${hp.col};font-size:10px;">${hp.unc}</span></div>
          <div style="font-size:10px;color:#ffffff;">Przytomność: <b style="color:${hp.col};">${hp.unc}</b> · Przeżycie: <b>${hp.surv}</b></div>
          <div style="font-size:10px;color:#b0b8c4;margin-top:2px;">${hp.desc}</div>
        `;
      }

      sl.oninput = () => updateHour(parseInt(sl.value, 10));
      updateHour(nowH);
    }

    box.querySelector('#ow-ref').onclick = loadData;
  };
})();
// === MODUŁ 3: PORTY WYBRZEŻA PL (OD WSCHODU DO ZACHODU + POGODA +12H) ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'porty-pl');
  if (!mod) return;

  // Ułożone ściśle geograficznie od wschodu (19.52°E) do zachodu (14.26°E)
  const PORTS = [
    { n: 'Tolkmicko / Frombork (Zalew Wiślany)', lat: 54.3245, lon: 19.5245, d: '1,8 – 2,4 m', vhf: 'Kanał 71 (Bosmanat)', tel: '+48 55 231 61 52', fuel: false, slip: true, warn: 'Małe głębokości w podejściu (uwaga na stan wody przy cofce/odpływie wiatrowym).' },
    { n: 'Krynica Morska (Port Jachtowy)', lat: 54.3745, lon: 19.4465, d: '2,0 – 2,5 m', vhf: 'Kanał 71 (Bosmanat)', tel: '+48 55 247 60 88', fuel: false, slip: true, warn: 'Zalew Wiślany: płycizny i sieci rybackie poza torami! Przy silnym SW krótka, wysoka fala.' },
    { n: 'Hel (Port Rybacki i Marina)', lat: 54.6025, lon: 18.7985, d: '3,5 – 5,0 m', vhf: 'Kanał 10 (Bosmanat)', tel: '+48 58 675 06 16', fuel: true, slip: true, warn: 'Silne prądy wzdłuż cypla przy wiatrach W/E. Wejście od SW — uważać na płyciznę przy falochronie.' },
    { n: 'Gdańsk (Marina Szafarnia / Górki Zach.)', lat: 54.3685, lon: 18.7765, d: '3,0 – 4,5 m', vhf: 'Kanał 14 (Kapitanat)', tel: '+48 58 343 05 10', fuel: true, slip: true, warn: 'Górki Zachodnie: świetne schronienie sztormowe. W Martwej Wiśle uwaga na ruch statków i mosty.' },
    { n: 'Jastarnia (Port / Marina)', lat: 54.6952, lon: 18.6788, d: '2,5 – 3,5 m', vhf: 'Kanał 10 (Bosmanat)', tel: '+48 58 675 20 97', fuel: false, slip: true, warn: 'Wąski tor podejściowy przez mielizny Zatoki Puckiej (trzymać się pław!). Przy S > 6 Bft fala w wejściu.' },
    { n: 'Sopot (Marina przy Molo)', lat: 54.4442, lon: 18.5748, d: '2,5 – 3,5 m', vhf: 'Kanał 71 (Bosmanat)', tel: '+48 58 551 00 41', fuel: false, slip: false, warn: 'Uwaga przy silnym wietrze E–NE > 6 Bft — odbita fala przy ostrodze mola.' },
    { n: 'Gdynia (Marina / Basen Prezydenta)', lat: 54.5178, lon: 18.5495, d: '3,5 – 4,5 m', vhf: 'Kanał 12 (VTS Zatoka)', tel: '+48 58 620 50 01', fuel: true, slip: true, warn: 'Bezpieczne wejście przy każdej pogodzie. Zgłoszenie do VTS przy przecinaniu toru do Portu Gdynia.' },
    { n: 'Władysławowo (Port)', lat: 54.7965, lon: 18.4215, d: '4,0 – 5,5 m', vhf: 'Kanał 10 (Kapitanat)', tel: '+48 58 674 05 26', fuel: true, slip: true, warn: 'KRYTYCZNE: Przy wiatrach N–NE > 6 Bft silne zapiaszczenie i łamiąca się fala w główkach!' },
    { n: 'Puck (Marina / Port Rybacki)', lat: 54.7218, lon: 18.4142, d: '2,0 – 2,8 m', vhf: 'Kanał 10 (Bosmanat)', tel: '+48 58 673 20 82', fuel: false, slip: true, warn: 'Płytki tor podejściowy (Rybitwia Mielizna!). Wchodzić wyłącznie w dzień lub przy dobrej widoczności.' },
    { n: 'Łeba (Marina / Port Jachtowy)', lat: 54.7668, lon: 17.5528, d: '2,5 – 3,5 m', vhf: 'Kanał 12 (Bosmanat)', tel: '+48 59 866 15 24', fuel: true, slip: true, warn: 'KRYTYCZNE: Przy wiatrach W–NW–N > 5–6 Bft niebezpieczny przybój na rewie oraz silny prąd rzeki Łeby.' },
    { n: 'Ustka (Port / Marina)', lat: 54.5882, lon: 16.8545, d: '3,5 – 4,5 m', vhf: 'Kanał 12 (Kapitanat)', tel: '+48 59 814 44 30', fuel: true, slip: true, warn: 'Przy NW–N > 6 Bft wysoka fala w awanporcie i silny prąd wyjściowy Słupi. Obok poligon wojskowy!' },
    { n: 'Darłowo (Darłówko)', lat: 54.4415, lon: 16.3775, d: '3,5 – 4,5 m', vhf: 'Kanał 12 (Kapitanat)', tel: '+48 94 314 26 83', fuel: true, slip: true, warn: 'Przy silnym NW–N > 6 Bft przybój na podejściu. Most rozsuwany otwierany o pełnych godzinach.' },
    { n: 'Kołobrzeg (Marina Solna)', lat: 54.1865, lon: 15.5515, d: '3,5 – 4,5 m', vhf: 'Kanał 12 (Kapitanat)', tel: '+48 94 352 27 03', fuel: true, slip: true, warn: 'Najlepszy port schronienia na wybrzeżu środkowym, ale przy N–NW > 7 Bft silny przybój przed główkami.' },
    { n: 'Dziwnów (Marina)', lat: 54.0275, lon: 14.7315, d: '3,0 – 4,0 m', vhf: 'Kanał 10 (Kapitanat)', tel: '+48 91 381 32 30', fuel: true, slip: true, warn: 'UWAGA: Bardzo silny prąd w cieśninie Dziwny (do 3–4 kt!). Przy N > 5 Bft łamiąca się fala przed główkami.' },
    { n: 'Szczecin (North East Marina / Gocław)', lat: 53.4255, lon: 14.5685, d: '3,0 – 4,5 m', vhf: 'Kanał 69 (VTS Szczecin)', tel: '+48 91 440 35 23', fuel: true, slip: true, warn: 'Obowiązkowe zasady ruchu na torze wodnym Szczecin–Świnoujście (nie utrudniać drogi statkom).' },
    { n: 'Trzebież (Marina / Port)', lat: 53.6605, lon: 14.5135, d: '2,5 – 3,5 m', vhf: 'Kanał 10 (Kapitanat)', tel: '+48 91 312 81 84', fuel: true, slip: true, warn: 'Zalew Szczeciński: krótka, stroma fala przy silnym wietrze. Trzymać się pław toru podejściowego.' },
    { n: 'Świnoujście (Basen Północny)', lat: 53.9185, lon: 14.2655, d: '3,5 – 4,5 m', vhf: 'Kanał 12 (VTS Świnoujście)', tel: '+48 91 321 49 17', fuel: true, slip: true, warn: 'Duży ruch promów i statków morskich — obowiązkowy nasłuch VTS na kanale 12! Silne prądy w Świnie.' }
  ];

  function waveColor(h) {
    if (h == null) return '#868e96';
    if (h < 0.5) return '#51cf66';
    if (h < 1.0) return '#fcc419';
    if (h < 1.5) return '#ff922b';
    if (h < 2.5) return '#f03e3e';
    return '#862e9c';
  }

  function wmoDesc(c) {
    if (c == null) return '–';
    if (c === 0) return '☀️ Bezchmurnie';
    if (c <= 3) return '⛅ Zachmurzenie';
    if (c === 45 || c === 48) return '🌫️ Mgła';
    if (c >= 51 && c <= 67) return '🌧️ Deszcz';
    if (c >= 71 && c <= 77) return '❄️ Śnieg';
    if (c >= 80 && c <= 82) return '🌦️ Przelotny deszcz';
    if (c >= 95) return '⛈️ Burza';
    return '☁️ Pochmurno';
  }

  let portMarker = null;
  mod.onClose = () => { if (portMarker) { portMarker.remove(); portMarker = null; } };
  mod.render = (box, mapa) => {
    const defIdx = PORTS.findIndex(p => p.n.startsWith('Gdynia'));
    box.innerHTML = `
      <div style="margin-bottom:6px;">
        <span class="sk-lbl">Wybierz port (od wschodu E → do zachodu W)</span>
        <select id="pt-sel" class="sk-sel">
          ${PORTS.map((p, i) => `<option value="${i}" ${i === defIdx ? 'selected' : ''}>${p.n}</option>`).join('')}
        </select>
      </div>
      <div id="pt-card"></div>
    `;

    const sel = box.querySelector('#pt-sel');
    const cardEl = box.querySelector('#pt-card');

    async function showPort(idx, fly = true) {
      const p = PORTS[idx];
      if (!p) return;

      if (mapa && fly) {
        mapa.flyTo({ center: [p.lon, p.lat], zoom: 13 });
        if (portMarker) portMarker.remove();
        const el = document.createElement('div');
        el.style.cssText = 'background:#14171f;border:2px solid #e03131;color:#fff;border-radius:8px;padding:3px 7px;font-size:10px;font-weight:700;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.85);';
        el.textContent = '⚓ ' + p.n.split(' (')[0];
        portMarker = new maplibregl.Marker({ element: el }).setLngLat([p.lon, p.lat]).addTo(mapa);
      }

      cardEl.innerHTML = `
        <div class="sk-card">
          <div class="sk-card-hdr">
            <span>${p.n}</span>
            <span style="font-size:10px;color:#51cf66;white-space:nowrap;">Głęb. ${p.d}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:#ffffff;margin-bottom:4px;">
            <span>📻 <b>${p.vhf}</b></span>
            <span>📞 <a href="tel:${p.tel.replace(/\s+/g, '')}" style="color:#ffffff;text-decoration:underline;">${p.tel}</a></span>
          </div>
          <div style="font-size:10px;color:#fca5a5;line-height:1.35;margin-bottom:5px;">⚠️ ${p.warn}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:10px;color:#b0b8c4;">${p.fuel ? '⛽ Paliwo' : '🚫 Brak paliwa'} · ${p.slip ? '🚤 Slip' : 'Brak slipu'}</span>
            <button id="pt-center" class="sk-btn-pri" style="padding:3px 8px;font-size:10px;">Centruj mapę</button>
          </div>
        </div>
        <div class="sk-card" id="pt-wx"><div style="color:#b0b8c4;font-size:10px;">Pobieranie pogody dla portu...</div></div>
      `;

      cardEl.querySelector('#pt-center').onclick = () => showPort(idx, true);

      try {
        const u1 = 'https://' + ['api', 'open-meteo', 'com'].join('.') + '/v1/forecast';
        const u2 = 'https://' + ['marine-api', 'open-meteo', 'com'].join('.') + '/v1/marine';
        const q = `?latitude=${p.lat}&longitude=${p.lon}&timezone=auto&forecast_days=2`;
        const [wRes, mRes] = await Promise.all([
          fetch(u1 + q + '&hourly=temperature_2m,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn').then(r => r.json()),
          fetch(u2 + q + '&hourly=wave_height,wave_period').then(r => r.json())
        ]);

        const h0 = new Date().getHours();
        const h12 = Math.min(47, h0 + 12);
        const t12 = (wRes.hourly?.time?.[h12] || '').slice(11, 16);

        const slot = (h, label) => {
          const temp = wRes.hourly?.temperature_2m?.[h];
          const prec = wRes.hourly?.precipitation?.[h] ?? 0;
          const code = wRes.hourly?.weather_code?.[h];
          const ws = wRes.hourly?.wind_speed_10m?.[h] ?? 0;
          const wg = wRes.hourly?.wind_gusts_10m?.[h] ?? 0;
          const wd = wRes.hourly?.wind_direction_10m?.[h] ?? 0;
          const wh = mRes.hourly?.wave_height?.[h];
          const wp = mRes.hourly?.wave_period?.[h];
          const fCol = waveColor(wh);
          return `
            <div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:5px 6px;">
              <div style="font-size:10px;font-weight:700;color:#ffffff;margin-bottom:3px;border-bottom:1px solid #2b3340;padding-bottom:2px;">${label}</div>
              <div style="font-size:10px;color:#ffffff;">${wmoDesc(code)}</div>
              <div style="font-size:10px;color:#b0b8c4;margin:2px 0;">Temp: <b style="color:#fff;">${temp != null ? temp.toFixed(0) + '°C' : '–'}</b> · Opad: <b style="color:#fff;">${prec.toFixed(1)}mm</b></div>
              <div style="font-size:10px;color:#b0b8c4;">Wiatr: <b style="color:#fff;">${Math.round(ws)}/${Math.round(wg)}kt</b> (${Math.round(wd)}°)</div>
              <div style="font-size:10px;color:#b0b8c4;">Fala: <b style="color:${fCol};">${wh != null ? wh.toFixed(1) + 'm' : 'brak'}</b> ${wp ? '(' + wp.toFixed(1) + 's)' : ''}</div>
            </div>
          `;
        };

        cardEl.querySelector('#pt-wx').innerHTML = `
          <div class="sk-card-hdr"><span>Pogoda w porcie</span><span style="font-size:9px;color:#b0b8c4;">Teraz vs +12h</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
            ${slot(h0, 'Teraz')}
            ${slot(h12, `Za 12h (${t12})`)}
          </div>
        `;
      } catch (err) {
        cardEl.querySelector('#pt-wx').innerHTML = `<div style="color:#f03e3e;font-size:10px;">Brak danych pogodowych: ${err.message}</div>`;
      }
    }

    sel.onchange = () => showPort(parseInt(sel.value, 10), true);
    showPort(defIdx >= 0 ? defIdx : 0, false);
  };
})();
// === MODUŁ 4: SZYBKIE ŚCIĄGI (ŚWIATŁA COLREG + DŹWIĘKI + IALA + BEAUFORT) ===
// === MODUŁ 4: SZYBKIE ŚCIĄGI WIZUALNE (COLREG + IALA SVG + DŹWIĘKI + BEAUFORT) ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'colreg-lights');
  if (!mod) return;

  const C = { w: '#ffffff', r: '#ef4444', g: '#22c55e', y: '#eab308', b: '#3b82f6' };

  const LIGHTS = [
    { cols: ['w', 'r', 'g'], n: 'Statek mechaniczny < 50 m (dziób)', badge: 'Manewr obustronny', bcol: '#ff922b', d: 'Jedno białe masztowe + czerwone i zielone burtowe. Idzie wprost — obie jednostki w prawo.', pts: [[50, 24, 'w'], [28, 70, 'r'], [72, 70, 'g']] },
    { cols: ['w', 'r', 'g'], n: 'Statek mechaniczny ≥ 50 m (dziób)', badge: 'Manewr obustronny', bcol: '#ff922b', d: 'Dwa białe masztowe (przednie niżej, tylne wyżej) + czerwone i zielone burtowe.', pts: [[50, 18, 'w'], [50, 38, 'w'], [26, 74, 'r'], [74, 74, 'g']] },
    { cols: ['r', 'g'], n: 'Jacht żaglowy (dziób / burta)', badge: 'Ma pierwszeństwo', bcol: '#51cf66', d: 'Tylko światła burtowe (bez masztowego). Statek mechaniczny ustępuje żaglowcowi!', pts: [[30, 55, 'r'], [70, 55, 'g']] },
    { cols: ['r', 'g'], n: 'Żaglowiec (światła na topie masztu)', badge: 'Ma pierwszeństwo', bcol: '#51cf66', d: 'Czerwone nad zielonym na szczycie masztu (dodatkowe światła żaglowca).', pts: [[50, 30, 'r'], [50, 70, 'g']] },
    { cols: ['g', 'g', 'g'], n: 'Trałowiec (oczyszczanie z min!)', badge: 'NIE ZBLIŻAĆ SIĘ < 1000 m', bcol: '#f03e3e', d: 'Trzy zielone światła w układzie trójkąta (lub 3 czarne kule w dzień). Niebezpieczeństwo wybuchu!', pts: [[50, 22, 'g'], [26, 68, 'g'], [74, 68, 'g']] },
    { cols: ['g', 'w'], n: 'Statek rybacki trałujący (włok)', badge: 'Ma pierwszeństwo', bcol: '#51cf66', d: 'Zielone nad białym dookoła widnokręgu (+ burtowe gdy idzie przez wodę). Ustąp z drogi!', pts: [[50, 30, 'g'], [50, 70, 'w']] },
    { cols: ['r', 'w'], n: 'Statek rybacki (sieci / wędy)', badge: 'Ma pierwszeństwo', bcol: '#51cf66', d: 'Czerwone nad białym. Dodatkowe białe wskazuje kierunek wystawionych sieci > 150 m.', pts: [[42, 30, 'r'], [42, 70, 'w'], [74, 50, 'w']] },
    { cols: ['r', 'r'], n: 'Bez możliwości manewrowania (NUC)', badge: 'Absolutne pierwszeństwo', bcol: '#f03e3e', d: 'Dwa czerwone w pionie (awaria steru/silnika). Omijać szerokim łukiem!', pts: [[50, 30, 'r'], [50, 70, 'r']] },
    { cols: ['r', 'w', 'r'], n: 'Ograniczony zdolnością manewrową (RAM)', badge: 'Ma pierwszeństwo', bcol: '#f03e3e', d: 'Czerwone–Białe–Czerwone w pionie (prace podwodne, stawiacz pław, kablowiec).', pts: [[50, 20, 'r'], [50, 50, 'w'], [50, 80, 'r']] },
    { cols: ['r', 'w', 'r', 'g'], n: 'Pogłębiarka / prace podwodne z przejściem', badge: 'Przechodź po ZIELONEJ', bcol: '#51cf66', d: 'Czerwone-Białe-Czerwone + 2 czerwone (strona zablokowana) i 2 zielone (strona bezpieczna).', pts: [[50, 20, 'r'], [50, 50, 'w'], [50, 80, 'r'], [22, 35, 'r'], [22, 65, 'r'], [78, 35, 'g'], [78, 65, 'g']] },
    { cols: ['r', 'r', 'r'], n: 'Ograniczony zanurzeniem (CBD)', badge: 'Nie utrudniać przejścia', bcol: '#f03e3e', d: 'Trzy czerwone w pionie (duży zbiornikowiec/kontenerowiec w torze wodnym).', pts: [[50, 20, 'r'], [50, 50, 'r'], [50, 80, 'r']] },
    { cols: ['w', 'r'], n: 'Statek pilotowy w służbie', badge: 'Uwaga: pilot', bcol: '#fcc419', d: 'Białe nad czerwonym na szczycie masztu („Biała czapka, czerwony nos”).', pts: [[50, 30, 'w'], [50, 70, 'r']] },
    { cols: ['y', 'w'], n: 'Holownik (zestaw holowniczy)', badge: 'Uważaj na linę holu!', bcol: '#ff922b', d: 'Żółte nad białym na rufie + 2 białe masztowe (lub 3 białe gdy długość holu > 200 m).', pts: [[34, 24, 'w'], [34, 48, 'w'], [66, 36, 'y'], [66, 72, 'w']] },
    { cols: ['y', 'r', 'g'], n: 'Poduszkowiec w stanie bezwypornościowym', badge: 'Duża prędkość!', bcol: '#fcc419', d: 'Żółte światło błyskowe dookoła widnokręgu + światła burtowe i masztowe.', pts: [[50, 18, 'y'], [50, 40, 'w'], [28, 72, 'r'], [72, 72, 'g']] },
    { cols: ['b'], n: 'Jednostka służb (Policja / SAR / SG)', badge: 'Ustąp z drogi', bcol: '#3b82f6', d: 'Niebieskie światło błyskowe dookoła widnokręgu.', pts: [[50, 50, 'b']] },
    { cols: ['w'], n: 'Statek na kotwicy / mała łódź (< 7 m)', badge: 'Obserwuj', bcol: '#8b949e', d: 'Pojedyncze białe światło dookoła widnokręgu (statki ≥ 50 m mają dwa białe: dziób wyżej).', pts: [[50, 50, 'w']] }
  ];

  // Rysunek SVG pławy IALA z pasami kolorów, znakiem szczytowym i migającym światłem
  function ialaSvg(type) {
    const map = {
      N: { top: '▲', bot: '▲', bands: ['#111111', '#eab308'], lcol: '#ffffff', anim: '0.35s' },
      E: { top: '▲', bot: '▼', bands: ['#111111', '#eab308', '#111111'], lcol: '#ffffff', anim: '1.1s' },
      S: { top: '▼', bot: '▼', bands: ['#eab308', '#111111'], lcol: '#ffffff', anim: '1.8s' },
      W: { top: '▼', bot: '▲', bands: ['#eab308', '#111111', '#eab308'], lcol: '#ffffff', anim: '0.7s' },
      DANGER: { top: '●', bot: '●', bands: ['#111111', '#ef4444', '#111111'], lcol: '#ffffff', anim: '0.9s' },
      PORT: { top: '■', bot: '', bands: ['#ef4444'], lcol: '#ef4444', anim: '1.3s' },
      STBD: { top: '▲', bot: '', bands: ['#22c55e'], lcol: '#22c55e', anim: '1.3s' },
      SPEC: { top: '✖', bot: '', bands: ['#eab308'], lcol: '#eab308', anim: '1.5s' }
    }[type];
    const h = 28 / map.bands.length;
    const rects = map.bands.map((col, i) => `<rect x="15" y="${24 + i * h}" width="14" height="${h}" fill="${col}"/>`).join('');
    return `<svg viewBox="0 0 44 56" width="44" height="56" style="background:#0d1017;border:1px solid #2b3340;border-radius:7px;flex-shrink:0;">
      <circle cx="22" cy="7" r="4" fill="${map.lcol}">
        <animate attributeName="opacity" values="1;0.1;1" dur="${map.anim}" repeatCount="indefinite"/>
      </circle>
      <text x="22" y="16" text-anchor="middle" fill="#e6edf3" font-size="8" font-weight="bold">${map.top}</text>
      <text x="22" y="23" text-anchor="middle" fill="#e6edf3" font-size="8" font-weight="bold">${map.bot}</text>
      ${rects}
      <rect x="14" y="24" width="16" height="28" fill="none" stroke="#94a3b8" stroke-width="0.8"/>
      <path d="M8 52 Q22 49 36 52" stroke="#38bdf8" stroke-width="1.5" fill="none"/>
    </svg>`;
  }

  let actx = null;
  function playTone(pat) {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    let t = actx.currentTime + 0.05;
    pat.forEach(p => {
      const d = p === 'L' ? 1.15 : 0.35;
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sawtooth'; o.frequency.value = 145;
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + d + 0.02);
      t += d + 0.32;
    });
  }
  mod.render = (box) => {
    let mode = 'lights';
    let selCols = [];

    box.innerHTML = `
      <div class="sk-card-hdr" style="margin-bottom:6px;">
        <span>Wybierz rodzaj ściągi:</span>
        <span style="font-size:10px;color:#e03131;">COLREG / IALA-A</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;">
        <button class="sk-tab active" data-m="lights">💡 Światła COLREG</button>
        <button class="sk-tab" data-m="iala">🛟 Znaki IALA A</button>
        <button class="sk-tab" data-m="sound">🔊 Dźwięki (Mgła)</button>
        <button class="sk-tab" data-m="bft">🌬️ Skala Beauforta</button>
      </div>
      <div id="cg-view"></div>
    `;

    const viewEl = box.querySelector('#cg-view');

    function drawLights() {
      const btns = [
        ['w', 'Białe', '#ffffff'],
        ['r', 'Czerwone', '#ef4444'],
        ['g', 'Zielone', '#22c55e'],
        ['y', 'Żółte', '#eab308'],
        ['b', 'Niebieskie', '#3b82f6']
      ];

      const list = selCols.length === 0
        ? []
        : LIGHTS.filter(item => selCols.every(c => item.cols.includes(c)));

      viewEl.innerHTML = `
        <div style="font-size:10px;color:#b0b8c4;margin-bottom:5px;">Kliknij kolory świateł, które widzisz na horyzoncie:</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:7px;">
          ${btns.map(([k, lbl, hex]) => {
            const on = selCols.includes(k);
            return `<button class="cg-cbtn" data-c="${k}" style="display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:14px;border:1px solid ${on ? '#e03131' : '#364152'};background:${on ? 'rgba(224,49,49,0.25)' : '#1b202b'};color:#ffffff;font-size:11px;cursor:pointer;">
              <span style="width:8px;height:8px;border-radius:50%;background:${hex};box-shadow:0 0 5px ${hex};"></span>${lbl}
            </button>`;
          }).join('')}
          ${selCols.length ? `<button id="cg-rst" style="padding:4px 8px;border-radius:14px;border:1px solid #364152;background:#232936;color:#ffffff;font-size:10px;cursor:pointer;">Wyczyść</button>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${selCols.length === 0
            ? `<div class="sk-card" style="color:#8b949e;text-align:center;padding:12px;">Wybierz powyżej kolor lub kombinację kolorów świateł, aby zobaczyć pasujące jednostki.</div>`
            : list.length
              ? list.map(it => `
                <div class="sk-card" style="display:flex;gap:9px;align-items:center;margin-bottom:0;padding:6px 8px;">
                  <div style="position:relative;width:44px;height:44px;border-radius:7px;background:#0d1017;border:1px solid #2b3340;flex-shrink:0;">
                    ${it.pts.map(([x, y, col]) => `<span style="position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);width:7px;height:7px;border-radius:50%;background:${C[col]};box-shadow:0 0 6px ${C[col]};"></span>`).join('')}
                  </div>
                  <div style="min-width:0;flex:1;">
                    <div style="font-weight:700;font-size:11px;color:#ffffff;margin-bottom:2px;">${it.n}</div>
                    <span style="display:inline-block;font-size:9px;font-weight:700;padding:1px 6px;border-radius:8px;background:rgba(255,255,255,0.06);border:1px solid ${it.bcol};color:${it.bcol};margin-bottom:2px;">${it.badge}</span>
                    <div style="font-size:10px;color:#b0b8c4;line-height:1.3;">${it.d}</div>
                  </div>
                </div>
              `).join('')
              : `<div class="sk-card" style="color:#ff922b;">Brak układu świateł łączącego wybrane kolory w COLREG.</div>`}
        </div>
      `;

      viewEl.querySelectorAll('.cg-cbtn').forEach(b => {
        b.onclick = () => {
          const k = b.dataset.c;
          selCols = selCols.includes(k) ? selCols.filter(x => x !== k) : [...selCols, k];
          drawLights();
        };
      });
      const rst = viewEl.querySelector('#cg-rst');
      if (rst) rst.onclick = () => { selCols = []; drawLights(); };
    }

    function drawIala() {
      const marks = [
        { t: 'N', n: 'NORTH (N) — Północny', p: 'Przechodź po PÓŁNOCNEJ stronie', d: 'Pasy: Czarny u góry, Żółty na dole (▲▲) · Światło: Białe ciągłe szybkie (VQ / Q).' },
        { t: 'E', n: 'EAST (E) — Wschodni', p: 'Przechodź po WSCHODNIEJ stronie', d: 'Pasy: Czarny–Żółty–Czarny (▲▼) · Światło: Białe 3 błyski co 5s/10s (jak godz. 3).' },
        { t: 'S', n: 'SOUTH (S) — Południowy', p: 'Przechodź po POŁUDNIOWEJ stronie', d: 'Pasy: Żółty u góry, Czarny na dole (▼▼) · Światło: Białe 6 błysków + 1 długi (godz. 6).' },
        { t: 'W', n: 'WEST (W) — Zachodni', p: 'Przechodź po ZACHODNIEJ stronie', d: 'Pasy: Żółty–Czarny–Żółty (▼▲) · Światło: Białe 9 błysków co 10s/15s (jak godz. 9).' },
        { t: 'DANGER', n: 'Odosobnione niebezpieczeństwo', p: 'Omijaj szerokim łukiem!', d: 'Pasy: Czarny w czerwone pasy (●● dwie kule) · Światło: Białe 2 błyski Fl(2)W.' },
        { t: 'PORT', n: 'Lewa strona toru (IALA A)', p: 'Zostaw po LEWEJ (wchodząc z morza)', d: 'Kolor: Czerwony (walec) · Światło: Czerwone błyskowe/izofazowe.' },
        { t: 'STBD', n: 'Prawa strona toru (IALA A)', p: 'Zostaw po PRAWEJ (wchodząc z morza)', d: 'Kolor: Zielony (stożek) · Światło: Zielone błyskowe/izofazowe.' },
        { t: 'SPEC', n: 'Znak specjalny (strefa / rurociąg)', p: 'Sprawdź mapę / zakaz kotwiczenia', d: 'Kolor: Żółty (znak szczytowy ✖) · Światło: Żółte błyskowe Fl.Y.' }
      ];
      viewEl.innerHTML = `<div style="display:flex;flex-direction:column;gap:5px;">
        ${marks.map(m => `
          <div class="sk-card" style="display:flex;gap:9px;align-items:center;margin-bottom:0;padding:6px 8px;">
            ${ialaSvg(m.t)}
            <div style="min-width:0;flex:1;">
              <div style="font-weight:700;font-size:11px;color:#ffffff;">${m.n}</div>
              <div style="font-size:10px;font-weight:700;color:#51cf66;margin:2px 0;">➡ ${m.p}</div>
              <div style="font-size:10px;color:#b0b8c4;line-height:1.3;">${m.d}</div>
            </div>
          </div>
        `).join('')}
      </div>`;
    }

    function drawSound() {
      const snds = [
        { c: '—', p: ['L'], t: '1 długi (co 2 min)', d: 'Mgła: statek mechaniczny posuwający się po wodzie.' },
        { c: '— —', p: ['L', 'L'], t: '2 długie (co 2 min)', d: 'Mgła: statek mechaniczny zatrzymany.' },
        { c: '— • •', p: ['L', 'S', 'S'], t: '1 długi + 2 krótkie', d: 'Mgła: żaglowiec, rybacki, NUC, RAM, CBD, holownik.' },
        { c: '•', p: ['S'], t: '1 krótki (manewr)', d: 'Zmieniam kurs w PRAWO.' },
        { c: '• •', p: ['S', 'S'], t: '2 krótkie (manewr)', d: 'Zmieniam kurs w LEWO.' },
        { c: '• • •', p: ['S', 'S', 'S'], t: '3 krótkie (manewr)', d: 'Maszyny pracują WSTECZ.' },
        { c: '• • • • •', p: ['S', 'S', 'S', 'S', 'S'], t: '5 krótkich (uwaga!)', d: 'Wątpliwość co do zamiarów / zagrożenie kolizją!' }
      ];
      viewEl.innerHTML = snds.map((s, i) => `
        <div class="sk-card" style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;">
          <div><b style="color:#ffffff;">${s.c} · ${s.t}</b><div style="font-size:10px;color:#b0b8c4;">${s.d}</div></div>
          <button class="sk-btn-pri cg-play" data-i="${i}" style="padding:4px 8px;font-size:10px;">🔊</button>
        </div>
      `).join('');
      viewEl.querySelectorAll('.cg-play').forEach(b => b.onclick = () => playTone(snds[b.dataset.i].p));
    }

    function drawBft() {
      const bft = [
        { b: '0–3 Bft (0–10 kt)', w: 'Fala 0–0,6 m', k: '#51cf66', d: 'Komfortowe warunki na otwarte morze.' },
        { b: '4 Bft (11–16 kt)', w: 'Fala ~1,0 m', k: '#fcc419', d: 'Umiarkowany wiatr, białe grzywacze. Dobre warunki.' },
        { b: '5 Bft (17–21 kt)', w: 'Fala ~2,0 m', k: '#ff922b', d: 'Stroma bałtycka fala — małe łodzie mokre.' },
        { b: '6 Bft (22–27 kt)', w: 'Fala ~3,0 m', k: '#f03e3e', d: 'Ostrzeżenie dla małych jednostek! Trudne wejścia do portów.' },
        { b: '7+ Bft (≥ 28 kt)', w: 'Fala ≥ 4,0 m', k: '#862e9c', d: 'Sztorm — zakaz wychodzenia z portu!' }
      ];
      viewEl.innerHTML = bft.map(x => `<div class="sk-card" style="border-left:3px solid ${x.k};padding:6px 8px;"><div style="display:flex;justify-content:space-between;"><b style="color:${x.k};">${x.b}</b><span style="color:#fff;">${x.w}</span></div><div style="font-size:10px;color:#b0b8c4;">${x.d}</div></div>`).join('');
    }

    box.querySelectorAll('.sk-tab').forEach(b => {
      b.onclick = () => {
        box.querySelectorAll('.sk-tab').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        mode = b.dataset.m;
        if (mode === 'lights') drawLights();
        else if (mode === 'iala') drawIala();
        else if (mode === 'sound') drawSound();
        else drawBft();
      };
    });

    drawLights();
  };
})();

// === MODUŁ 5: KALKULATOR NAWIGACYJNY + KONWERTER MGRS (GRID) ↔ φ/λ ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'nav-calc');
  if (!mod) return;

  // --- Matematyka WGS84 <-> UTM <-> MGRS ---
  const A = 6378137.0, F = 1 / 298.257223563, E2 = F * (2 - F), EP2 = E2 / (1 - E2), K0 = 0.9996;
  const BANDS = 'CDEFGHJKLMNPQRSTUVWX';
  const E100K = ['ABCDEFGH', 'JKLMNPQR', 'STUVWXYZ'];
  const N100K = ['ABCDEFGHJKLMNPQRSTUV', 'FGHJKLMNPQRSTUVABCDE'];

  function latLonToMgrs(lat, lon) {
    if (lat < -80 || lat > 84) return 'Poza zakresem MGRS';
    const zone = Math.floor((lon + 180) / 6) + 1;
    const lon0 = ((zone - 1) * 6 - 180 + 3) * Math.PI / 180;
    const phi = lat * Math.PI / 180, lam = lon * Math.PI / 180;
    const N = A / Math.sqrt(1 - E2 * Math.sin(phi) ** 2);
    const T = Math.tan(phi) ** 2, C = EP2 * Math.cos(phi) ** 2, Al = Math.cos(phi) * (lam - lon0);
    const M = A * ((1 - E2 / 4 - 3 * E2 ** 2 / 64 - 5 * E2 ** 3 / 256) * phi
      - (3 * E2 / 8 + 3 * E2 ** 2 / 32 + 45 * E2 ** 3 / 1024) * Math.sin(2 * phi)
      + (15 * E2 ** 2 / 256 + 45 * E2 ** 3 / 1024) * Math.sin(4 * phi)
      - (35 * E2 ** 3 / 3072) * Math.sin(6 * phi));
    let east = K0 * N * (Al + (1 - T + C) * Al ** 3 / 6 + (5 - 18 * T + T ** 2 + 72 * C - 58 * EP2) * Al ** 5 / 120) + 500000;
    let north = K0 * (M + N * Math.tan(phi) * (Al ** 2 / 2 + (5 - T + 9 * C + 4 * C ** 2) * Al ** 4 / 24 + (61 - 58 * T + T ** 2 + 600 * C - 330 * EP2) * Al ** 6 / 720));
    if (lat < 0) north += 10000000;

    const band = BANDS[Math.min(19, Math.floor((lat + 80) / 8))];
    const eIdx = Math.floor(east / 100000) - 1;
    const nIdx = Math.floor(north / 100000) % 20;
    const colL = E100K[(zone - 1) % 3][eIdx];
    const rowL = N100K[(zone - 1) % 2][nIdx];
    const eStr = String(Math.floor(east % 100000)).padStart(5, '0');
    const nStr = String(Math.floor(north % 100000)).padStart(5, '0');
    return `${zone}${band} ${colL}${rowL} ${eStr} ${nStr}`;
  }

  function mgrsToLatLon(raw) {
    const s = raw.toUpperCase().replace(/\s+/g, '');
    const m = s.match(/^(\d{1,2})([C-HJ-NP-X])([A-HJ-NP-Z]{2})(\d+)$/);
    if (!m || m[4].length % 2 !== 0 || m[4].length > 10) return null;
    const zone = parseInt(m[1], 10), band = m[2], sq = m[3], nums = m[4];
    const half = nums.length / 2, scale = Math.pow(10, 5 - half);
    const ePart = (parseInt(nums.slice(0, half) || '0', 10) + 0.5) * scale;
    const nPart = (parseInt(nums.slice(half) || '0', 10) + 0.5) * scale;

    const colIdx = E100K[(zone - 1) % 3].indexOf(sq[0]);
    const rowIdx = N100K[(zone - 1) % 2].indexOf(sq[1]);
    if (colIdx < 0 || rowIdx < 0) return null;

    const east = (colIdx + 1) * 100000 + ePart;
    const bandIdx = BANDS.indexOf(band);
    const approxN = (bandIdx - 10) * 8 * 111320 + (bandIdx < 10 ? 10000000 : 0);
    let north = rowIdx * 100000 + nPart;
    while (north + 1000000 < approxN) north += 2000000;

    const x = east - 500000, y = bandIdx < 10 ? north - 10000000 : north;
    const lon0 = ((zone - 1) * 6 - 180 + 3) * Math.PI / 180;
    const M = y / K0;
    const mu = M / (A * (1 - E2 / 4 - 3 * E2 ** 2 / 64 - 5 * E2 ** 3 / 256));
    const e1 = (1 - Math.sqrt(1 - E2)) / (1 + Math.sqrt(1 - E2));
    const phi1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 ** 2 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu) + (151 * e1 ** 3 / 96) * Math.sin(6 * mu);
    const C1 = EP2 * Math.cos(phi1) ** 2, T1 = Math.tan(phi1) ** 2;
    const N1 = A / Math.sqrt(1 - E2 * Math.sin(phi1) ** 2);
    const R1 = A * (1 - E2) / Math.pow(1 - E2 * Math.sin(phi1) ** 2, 1.5);
    const D = x / (N1 * K0);

    const lat = (phi1 - (N1 * Math.tan(phi1) / R1) * (D ** 2 / 2 - (5 + 3 * T1 + 10 * C1 - 4 * C1 ** 2 - 9 * EP2) * D ** 4 / 24 + (61 + 90 * T1 + 298 * C1 + 45 * T1 ** 2 - 252 * EP2 - 3 * C1 ** 2) * D ** 6 / 720)) * 180 / Math.PI;
    const lon = (lon0 + (D - (1 + 2 * T1 + C1) * D ** 3 / 6 + (5 - 2 * C1 + 28 * T1 - 3 * C1 ** 2 + 8 * EP2 + 24 * T1 ** 2) * D ** 5 / 120) / Math.cos(phi1)) * 180 / Math.PI;
    return { lat, lon };
  }
  function fmtDDMM(lat, lon) {
    const f = (v, p, n) => {
      const a = Math.abs(v), d = Math.floor(a), m = ((a - d) * 60).toFixed(3).padStart(6, '0');
      return `${String(d).padStart(p === 'E' ? 3 : 2, '0')}° ${m}' ${v >= 0 ? p : n}`;
    };
    return `${f(lat, 'N', 'S')} · ${f(lon, 'E', 'W')}`;
  }

  let clickHandler = null, gridMarker = null;
  mod.onClose = (mapa) => {
    if (mapa && clickHandler) { mapa.off('click', clickHandler); clickHandler = null; }
    if (gridMarker) { gridMarker.remove(); gridMarker = null; }
  };

  mod.render = (box, mapa) => {
    const c = mapa ? mapa.getCenter() : { lat: 54.5189, lng: 18.5305 };
    box.innerHTML = `
      <div class="sk-card">
        <div class="sk-card-hdr"><span>Konwerter MGRS (Grid) ↔ φ / λ</span><span style="font-size:9px;color:#e03131;">WGS84</span></div>
        <div style="display:flex;gap:5px;margin-bottom:5px;">
          <input id="nc-mgrs-in" class="sk-inp" type="text" placeholder="np. 34U CF 40450 42650" style="font-family:monospace;text-transform:uppercase;">
          <button id="nc-mgrs-go" class="sk-btn-pri" style="white-space:nowrap;">Na mapę</button>
        </div>
        <div id="nc-pos" style="font-family:monospace;font-size:10px;line-height:1.5;color:#ffffff;"></div>
      </div>

      <div class="sk-card">
        <div class="sk-card-hdr"><span>Przelicznik prędkości</span><span id="nc-bft" style="color:#51cf66;">4 Bft</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
          <div><span class="sk-lbl">Węzły (kt)</span><input id="nc-kt" class="sk-inp" type="number" step="0.5" value="12"></div>
          <div><span class="sk-lbl">km/h</span><input id="nc-km" class="sk-inp" type="number" step="0.5" value="22.2"></div>
          <div><span class="sk-lbl">m/s</span><input id="nc-ms" class="sk-inp" type="number" step="0.1" value="6.2"></div>
        </div>
      </div>

      <div class="sk-card" style="margin-bottom:0;">
        <div class="sk-card-hdr"><span>Poprawka kompasowa</span><span id="nc-kk" style="color:#51cf66;">KK: 038.5°</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
          <div><span class="sk-lbl">KDd (°)</span><input id="nc-kr" class="sk-inp" type="number" value="45"></div>
          <div><span class="sk-lbl">Dekl. (°E)</span><input id="nc-dk" class="sk-inp" type="number" step="0.5" value="6.5"></div>
          <div><span class="sk-lbl">Dew. (°)</span><input id="nc-dw" class="sk-inp" type="number" step="0.5" value="0"></div>
        </div>
      </div>
    `;

    const posEl = box.querySelector('#nc-pos');
    const mgrsIn = box.querySelector('#nc-mgrs-in');

    function showPos(lat, lon, fly = false) {
      const mgrs = latLonToMgrs(lat, lon);
      mgrsIn.value = mgrs;
      posEl.innerHTML = `
        <div><span style="color:#b0b8c4;">MGRS (Grid):</span> <b style="color:#51cf66;">${mgrs}</b></div>
        <div><span style="color:#b0b8c4;">φ / λ (DD°):</span> ${lat.toFixed(5)}° N, ${lon.toFixed(5)}° E</div>
        <div><span style="color:#b0b8c4;">φ / λ (DM'):</span> ${fmtDDMM(lat, lon)}</div>
      `;
      if (mapa) {
        if (fly) mapa.flyTo({ center: [lon, lat], zoom: 13 });
        if (!gridMarker) {
          const el = document.createElement('div');
          el.style.cssText = 'background:#14171f;border:1.5px solid #e03131;color:#fff;border-radius:6px;padding:2px 6px;font-size:10px;font-family:monospace;font-weight:700;white-space:nowrap;';
          gridMarker = new maplibregl.Marker({ element: el }).setLngLat([lon, lat]).addTo(mapa);
        } else gridMarker.setLngLat([lon, lat]);
        gridMarker.getElement().textContent = mgrs;
      }
    }

    box.querySelector('#nc-mgrs-go').onclick = () => {
      const res = mgrsToLatLon(mgrsIn.value);
      if (!res) {
        posEl.innerHTML = `<span style="color:#f03e3e;">Nieprawidłowy format MGRS (np. 34U CF 40450 42650).</span>`;
        return;
      }
      showPos(res.lat, res.lon, true);
    };

    showPos(c.lat, c.lng, false);
    if (mapa) {
      clickHandler = (e) => showPos(e.lngLat.lat, e.lngLat.lng, false);
      mapa.on('click', clickHandler);
    }

    const kt = box.querySelector('#nc-kt'), km = box.querySelector('#nc-km'), ms = box.querySelector('#nc-ms'), bf = box.querySelector('#nc-bft');
    const lim = [0.9, 3.4, 6.4, 10.4, 16.4, 21.4, 27.4, 33.4, 40.4, 47.4, 55.4, 63.4];
    function updBft(v) {
      const i = lim.findIndex(l => v <= l);
      const b = i === -1 ? 12 : i;
      bf.textContent = `${b} Bft`;
      bf.style.color = b <= 3 ? '#51cf66' : b === 4 ? '#fcc419' : b === 5 ? '#ff922b' : '#f03e3e';
    }
    kt.oninput = () => { const v = +kt.value || 0; km.value = (v * 1.852).toFixed(1); ms.value = (v * 0.5144).toFixed(1); updBft(v); };
    km.oninput = () => { const v = (+km.value || 0) / 1.852; kt.value = v.toFixed(1); ms.value = (v * 0.5144).toFixed(1); updBft(v); };
    ms.oninput = () => { const v = (+ms.value || 0) / 0.5144; kt.value = v.toFixed(1); km.value = (v * 1.852).toFixed(1); updBft(v); };

    const kr = box.querySelector('#nc-kr'), dk = box.querySelector('#nc-dk'), dw = box.querySelector('#nc-dw'), kk = box.querySelector('#nc-kk');
    const updK = () => {
      const res = ((+kr.value || 0) - ((+dk.value || 0) + (+dw.value || 0)) + 360) % 360;
      kk.textContent = `KK: ${res.toFixed(1).padStart(5, '0')}°`;
    };
    [kr, dk, dw].forEach(e => e.oninput = updK);
  };
})();
// === MODUŁ 0 (PIERWSZY W MENU): KALKULATOR ZNOSU (SAR) ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'sar-drift');
  if (!mod) return;

  var PRAD_KIERUNEK_DOKAD = true;
  var DATUM_WZORU = "koniec";
  var PS_START = 0.5;
  var R_NM = 3440.065;
  var PROFILE = [
    { n: "Duży statek / tankowiec (znos 1,5% wiatru)", k: 0.015, a: 15 },
    { n: "Mała łódź / jacht (znos 3% wiatru)", k: 0.03, a: 20 },
    { n: "Ponton / tratwa (znos 4,5% wiatru)", k: 0.045, a: 25 }
  ];
  var WZORY = [
    ["brak", "Brak (tylko obszar znosu P1–P3)"],
    ["SS", "Kwadrat rozszerzający (Expanding Square – SS)"],
    ["VS", "Sektorowy (Sector Search – VS)"],
    ["PS", "Tory równoległe (Parallel Sweep – PS)"],
    ["TS", "Wzdłuż trasy (Track Line – TS)"]
  ];
  var KIER = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  var S = { lat: null, lon: null, p: 1, h: 6, wybor: false, wz: "brak", s: 0.5, v: 10,
    ost: null, baza: [], wzor: [], wzorInfo: null };
  var LAD = null, ladProba = false, podgladTok = 0, popups = [], aktywneUi = null;
  var dane = { type: "FeatureCollection", features: [] };

  function rad(x) { return x * Math.PI / 180; }
  function deg(x) { return x * 180 / Math.PI; }
  function norm(k) { return ((k % 360) + 360) % 360; }
  function dest(lat, lon, az, nm) {
    var d = nm / R_NM, b = rad(az), f1_ = rad(lat), l1 = rad(lon);
    var f2 = Math.asin(Math.sin(f1_) * Math.cos(d) + Math.cos(f1_) * Math.sin(d) * Math.cos(b));
    var l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(f1_), Math.cos(d) - Math.sin(f1_) * Math.sin(f2));
    return [((deg(l2) + 540) % 360) - 180, deg(f2)];
  }
  function odl(la1, lo1, la2, lo2) {
    var f1_ = rad(la1), f2 = rad(la2), df = f2 - f1_, dl = rad(lo2 - lo1);
    var a = Math.sin(df / 2) * Math.sin(df / 2) + Math.cos(f1_) * Math.cos(f2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * R_NM * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function azym(la1, lo1, la2, lo2) {
    var f1_ = rad(la1), f2 = rad(la2), dl = rad(lo2 - lo1);
    var y = Math.sin(dl) * Math.cos(f2), x = Math.cos(f1_) * Math.sin(f2) - Math.sin(f1_) * Math.cos(f2) * Math.cos(dl);
    return (deg(Math.atan2(y, x)) + 360) % 360;
  }
  function przes(la, lo, psi, d) {
    return [la + d * Math.cos(rad(psi)) / 60, lo + d * Math.sin(rad(psi)) / (60 * Math.cos(rad(la)))];
  }
  function poz(o, th, s, x) {
    var p = przes(o[0], o[1], th, s);
    return przes(p[0], p[1], norm(th + 90), x);
  }
  function nazwaKier(d) { return KIER[Math.round(d / 45) % 8]; }
  function f1(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }
  function liczba(s) { return parseFloat(String(s).replace(",", ".")); }
  function fmtLat(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "N" : "S"); }
  function fmtLon(x) { return Math.abs(x).toFixed(4) + "° " + (x >= 0 ? "E" : "W"); }
  function wspTxt(lon, lat) { return "φ " + fmtLat(lat) + ", λ " + fmtLon(lon); }
  function czasHM(h) { var m = Math.round(h * 60); return Math.floor(m / 60) + " h " + (m % 60) + " min"; }

  function pobierz(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function klucz(t) { return Math.floor(t / 3600000); }
  function najblizszy(rek, kl) {
    for (var d = 1; d <= 3; d++) { if (rek[kl - d]) return rek[kl - d]; if (rek[kl + d]) return rek[kl + d]; }
    return null;
  }
  function seria(lat, lon, godz) {
    var dni = Math.min(92, Math.ceil(godz / 24) + 1);
    var poz_ = "latitude=" + lat.toFixed(4) + "&longitude=" + lon.toFixed(4) + "&past_days=" + dni + "&forecast_days=1&timezone=UTC";
    var wiatr = pobierz("https://open-meteo.com?" + poz_ +
      "&hourly=wind_speed_10m,wind_direction_10m&wind_speed_unit=kn");
    var morze = pobierz("https://open-meteo.com?" + poz_ +
      "&hourly=wave_height,ocean_current_velocity,ocean_current_direction").catch(function () { return null; });
    return Promise.all([wiatr, morze]).then(function (w) {
      var rek = {}, h = w[0].hourly, i, prad = false;
      for (i = 0; i < h.time.length; i++) {
        var s = h.wind_speed_10m[i], d = h.wind_direction_10m[i];
        if (s == null || d == null) continue;
        var tow = rad(d + 180);
        rek[klucz(Date.parse(h.time[i] + "Z"))] = { u: s * Math.sin(tow), v: s * Math.cos(tow), cu: 0, cv: 0, fala: null };
      }
      if (w[1] && w[1].hourly && w[1].hourly.time) {
        var m = w[1].hourly, jed = (w[1].hourly_units || {}).ocean_current_velocity || "km/h";
        var fk = /m\/s/.test(jed) ? 1.94384 : (/mph/.test(jed) ? 0.868976 : (/^(kn|kt)/.test(jed) ? 1 : 1 / 1.852));
        for (i = 0; i < m.time.length; i++) {
          var r = rek[klucz(Date.parse(m.time[i] + "Z"))];
          if (!r) continue;
          if (m.wave_height && m.wave_height[i] != null) r.fala = m.wave_height[i];
          var c = m.ocean_current_velocity ? m.ocean_current_velocity[i] : null;
          var cd = m.ocean_current_direction ? m.ocean_current_direction[i] : null;
          if (c != null && cd != null) {
            var kier = rad(PRAD_KIERUNEK_DOKAD ? cd : cd + 180), ck = c * fk;
            r.cu = ck * Math.sin(kier);
            r.cv = ck * Math.cos(kier);
            prad = true;
          }
        }
      }
      return { rek: rek, prad: prad };
    });
  }

  function symuluj(lat0, lon0, godz, k, serie) {
    var start = Date.now() - godz * 3600000, lat = lat0, lon = lon0, sc = [[lon, lat]];
    var sw = 0, sp = 0, sf = 0, nf = 0, n = 0;
    for (var i = 0; i < godz; i++) {
      var kl = klucz(start + i * 3600000), u = 0, v = 0, cu = 0, cv = 0, m = 0;
      for (var j = 0; j < serie.length; j++) {
        var r = serie[j].rek[kl] || najblizszy(serie[j].rek, kl);
        if (!r) continue;
        u += r.u; v += r.v; cu += r.cu; cv += r.cv; m++;
        if (r.fala != null) { sf += r.fala; nf++; }
      }
      if (!m) continue;
      u /= m; v /= m; cu /= m; cv /= m;
      var vu = k * u + cu, vv = k * v + cv;
      lat += vv / 60;
      lon += vu / (60 * Math.cos(rad(lat)));
      sc.push([lon, lat]);
      sw += Math.sqrt(u * u + v * v);
      sp += Math.sqrt(cu * cu + cv * cv);
      n++;
    }
    return { sc: sc, wiatr: n ? sw / n : null, prad: n ? sp / n : null, fala: nf ? sf / nf : null, kroki: n };
  }
  function wPierscieniu(lon, lat, p) {
    var w = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
      var xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
      if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) w = !w;
    }
    return w;
  }
  function wWielokacie(lon, lat, g) {
    if (!g.length || !wPierscieniu(lon, lat, g[0])) return false;
    for (var k = 1; k < g.length; k++) if (wPierscieniu(lon, lat, g[k])) return false;
    return true;
  }
  function naLadzie(lat, lon) {
    if (!LAD) return false;
    for (var i = 0; i < LAD.length; i++) {
      var g = LAD[i].geometry;
      if (!g) continue;
      if (g.type === "Polygon" && wWielokacie(lon, lat, g.coordinates)) return true;
      if (g.type === "MultiPolygon") for (var j = 0; j < g.coordinates.length; j++) if (wWielokacie(lon, lat, g.coordinates[j])) return true;
    }
    return false;
  }
  function wczytajLad() {
    if (ladProba) return;
    ladProba = true;
    fetch("wybrzeze_baltyk.geojson").then(function (r) { return r.json(); })
      .then(function (d) { LAD = d.features || []; }).catch(function () {});
  }

  function wzorSS(d, th, s) {
    var p = d, track = [d];
    for (var i = 0; i < 10; i++) {
      p = przes(p[0], p[1], norm(th + 90 * i), (Math.floor(i / 2) + 1) * s);
      track.push(p);
    }
    return { track: track, wp: track };
  }
  function wzorVS(d, th, s) {
    var R = 3 * s;
    var w1 = przes(d[0], d[1], norm(th + 180), R);
    var w2 = przes(w1[0], w1[1], norm(th), 2 * R);
    var w3 = przes(w2[0], w2[1], norm(th + 120), R);
    var w4 = przes(w3[0], w3[1], norm(th + 240), 2 * R);
    var w5 = przes(w4[0], w4[1], norm(th), R);
    var w6 = przes(w5[0], w5[1], norm(th + 120), 2 * R);
    return { track: [w1, w2, w3, w4, w5, w6, w1], wp: [w1, w2, w3, w4, w5, w6] };
  }
  function wzorPS(lkp, th, s, s0, s1, W) {
    var n = Math.max(1, Math.ceil(W / s - 1e-9));
    if (n * 2 > 400) return { za: n * 2 };
    var track = [];
    for (var k = 0; k < n; k++) {
      var x = -W / 2 + 0.5 * s + k * s;
      var a = (k % 2 === 0) ? s0 : s1, b = (k % 2 === 0) ? s1 : s0;
      track.push(poz(lkp, th, a, x));
      track.push(poz(lkp, th, b, x));
    }
    return { track: track, wp: track };
  }
  function wzorTS(lkp, th, s, Dt) {
    var A = poz(lkp, th, 0, -0.5 * s);
    var B = przes(A[0], A[1], norm(th), Dt);
    var C = przes(B[0], B[1], norm(th + 90), s);
    var Dd = przes(C[0], C[1], norm(th + 180), Dt);
    return { track: [A, B, C, Dd], wp: [A, B, C, Dd] };
  }
  function generuj(o, typ, s) {
    var lkp = [o.lat, o.lon], th = o.B;
    var datum = (DATUM_WZORU === "koniec" || !o.P2) ? [o.e[1], o.e[0]] : [o.P2[1], o.P2[0]];
    var g, nazwa, uwaga = "";
    if (typ === "SS") {
      g = wzorSS(datum, th, s); nazwa = "Kwadrat rozszerzający (SS)";
      uwaga = "Wzór pokrywa okolice Datum (promień ok. " + f1(5 * s) + " NM).";
    } else if (typ === "VS") {
      g = wzorVS(datum, th, s); nazwa = "Sektorowy (VS)";
      uwaga = "Wzór pokrywa koło o promieniu " + f1(3 * s) + " NM wokół Datum.";
    } else if (typ === "PS") {
      var al = o.stozek ? o.alfa : 90;
      var W = 2 * o.R * Math.sin(rad(al)) + s, s0, s1;
      if (o.stozek) { s0 = Math.max(0, PS_START * o.R - 0.5 * s); s1 = o.R + 0.5 * s; }
      else { s0 = -(o.R + 0.5 * s); s1 = o.R + 0.5 * s; }
      g = wzorPS(lkp, th, s, s0, s1, W); nazwa = "Tory równoległe (PS)";
      if (g.za) return { za: g.za, nazwa: nazwa };
      uwaga = "Prostokąt " + f1(W) + " × " + f1(s1 - s0) + " NM, tory wzdłuż kursu " + Math.round(th) + "°.";
    } else {
      g = wzorTS(lkp, th, s, 1.25 * o.R); nazwa = "Wzdłuż trasy (TS)";
      uwaga = "Korytarz wzdłuż osi dryfu, długość osi " + f1(1.25 * o.R) + " NM.";
    }
    g.nazwa = nazwa; g.uwaga = uwaga; g.datum = datum;
    return g;
  }

  function czcionka(mapa) {
    var s = mapa.getStyle(), font = null;
    ((s && s.layers) || []).forEach(function (l) {
      if (!font && l.type === "symbol" && l.layout && l.layout["text-font"]) font = l.layout["text-font"];
    });
    return font;
  }
  function strzalkaObraz() {
    var c = document.createElement("canvas");
    c.width = 24; c.height = 24;
    var x = c.getContext("2d");
    x.fillStyle = "#ffffff";
    x.beginPath(); x.moveTo(4, 4); x.lineTo(21, 12); x.lineTo(4, 20); x.closePath(); x.fill();
    return x.getImageData(0, 0, 24, 24);
  }
  function dodaj(mapa) {
    if (!mapa || mapa.getSource("sar")) return;
    var pr = mapa.getLayer("statki-postoj") ? "statki-postoj" : undefined;
    if (!mapa.hasImage("sar-strz")) mapa.addImage("sar-strz", strzalkaObraz(), { sdf: true });
    mapa.addSource("sar", { type: "geojson", data: dane });
    mapa.addLayer({ id: "sar-wyp", type: "fill", source: "sar", filter: ["==", ["get", "k"], "obszar"],
      paint: { "fill-color": "#ff922b", "fill-opacity": 0.25 } }, pr);
    mapa.addLayer({ id: "sar-kontur", type: "line", source: "sar", filter: ["==", ["get", "k"], "obszar"],
      paint: { "line-color": "#ff922b", "line-width": 1.5, "line-dasharray": [3, 2] } }, pr);
    mapa.addLayer({ id: "sar-sciezka", type: "line", source: "sar", filter: ["==", ["get", "k"], "sciezka"],
      paint: { "line-color": "#fa5252", "line-width": 2.5, "line-dasharray": [4, 3] } }, pr);
    mapa.addLayer({ id: "sar-godz", type: "circle", source: "sar", filter: ["==", ["get", "k"], "godz"],
      paint: { "circle-radius": 3, "circle-color": "#ffffff", "circle-stroke-width": 1.5, "circle-stroke-color": "#fa5252" } }, pr);
    mapa.addLayer({ id: "sar-wzor", type: "line", source: "sar", filter: ["==", ["get", "k"], "wzor"],
      layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": "#00E5FF", "line-width": 2.5 } }, pr);
    mapa.addLayer({ id: "sar-wzor-strz", type: "symbol", source: "sar", filter: ["==", ["get", "k"], "wzor"],
      layout: { "symbol-placement": "line", "symbol-spacing": 70, "icon-image": "sar-strz", "icon-size": 0.55,
        "icon-rotation-alignment": "map", "icon-allow-overlap": true, "icon-ignore-placement": true },
      paint: { "icon-color": "#00E5FF", "icon-halo-color": "rgba(10,14,20,0.8)", "icon-halo-width": 1 } }, pr);
    mapa.addLayer({ id: "sar-wp", type: "circle", source: "sar", filter: ["==", ["get", "k"], "wp"],
      paint: { "circle-radius": ["case", ["==", ["get", "st"], 1], 6, 3.5],
        "circle-color": ["case", ["==", ["get", "st"], 1], "#39FF14", "#00E5FF"],
        "circle-stroke-width": 1.5, "circle-stroke-color": "#0b0f19" } }, pr);
    mapa.addLayer({ id: "sar-rog", type: "circle", source: "sar", filter: ["==", ["get", "k"], "rog"],
      paint: { "circle-radius": 5, "circle-color": "#ffd43b", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
    mapa.addLayer({ id: "sar-koniec", type: "circle", source: "sar", filter: ["==", ["get", "k"], "koniec"],
      paint: { "circle-radius": 6, "circle-color": "#ff922b", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
    mapa.addLayer({ id: "sar-lkp", type: "circle", source: "sar", filter: ["==", ["get", "k"], "lkp"],
      paint: { "circle-radius": 7, "circle-color": "#fa5252", "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } }, pr);
    var font = czcionka(mapa), st = mapa.getStyle();
    if (font && st && st.glyphs) {
      mapa.addLayer({ id: "sar-napis", type: "symbol", source: "sar",
        filter: ["in", ["get", "k"], ["literal", ["lkp", "koniec", "rog"]]],
        layout: { "text-field": ["get", "t"], "text-font": font, "text-size": 11, "text-anchor": "top", "text-offset": [0, 0.9],
          "text-max-width": 16, "text-allow-overlap": true },
        paint: { "text-color": "#ffffff", "text-halo-color": "rgba(20,24,30,0.9)", "text-halo-width": 1.6 } }, pr);
      mapa.addLayer({ id: "sar-wp-napis", type: "symbol", source: "sar", filter: ["==", ["get", "k"], "wp"],
        layout: { "text-field": ["get", "t"], "text-font": font, "text-size": 10, "text-anchor": "bottom-left", "text-offset": [0.4, -0.4] },
        paint: { "text-color": "#b2f5ff", "text-halo-color": "rgba(10,14,20,0.95)", "text-halo-width": 1.6 } }, pr);
    }
  }
  function oblicz(ui, mapa) {
    var la = liczba(ui.lat.value), lo = liczba(ui.lon.value);
    if (isNaN(la) || isNaN(lo) || Math.abs(la) > 85 || Math.abs(lo) > 180) {
      ui.wynik.textContent = "Podaj poprawne współrzędne (np. 54.5189 i 18.5305).";
      return;
    }
    S.lat = la; S.lon = lo;
    var p = PROFILE[S.p], h = S.h;
    wczytajLad();
    ui.wynik.textContent = "Pobieram dane pogodowe z Open-Meteo…";
    seria(la, lo, h).then(function (A) {
      var w = symuluj(la, lo, h, p.k, [A]);
      var e = w.sc[w.sc.length - 1];
      var wynik = { w: w, A: A, zrodla: 1 };
      if (odl(la, lo, e[1], e[0]) > 15 && w.sc.length > 2) {
        var mid = w.sc[Math.floor(w.sc.length / 2)];
        return seria(mid[1], mid[0], h).then(function (M) {
          return { w: symuluj(la, lo, h, p.k, [A, M]), A: A, zrodla: 2 };
        }).catch(function () { return wynik; });
      }
      return wynik;
    }).then(function (x) {
      if (x.w.kroki === 0) { ui.wynik.textContent = "Brak danych pogodowych z tych godzin dla wybranego punktu."; return; }
      x.w.zPradem = x.A.prad;
      x.w.zrodla = x.zrodla;
      rysuj(x.w, p, h, ui, mapa);
    }).catch(function (err) {
      ui.wynik.textContent = "Nie udało się pobrać danych pogodowych (" + err.message + ").";
    });
  }

  function el(tag, css, txt) {
    var x = document.createElement(tag);
    if (css) x.style.cssText = css;
    if (txt !== undefined) x.textContent = txt;
    return x;
  }

  function podglad(ui) {
    if (S.lat == null || S.lon == null || isNaN(S.lat) || isNaN(S.lon)) return;
    var tok = ++podgladTok;
    ui.meteo.textContent = "Dane meteo (Open-Meteo): pobieram…";
    seria(S.lat, S.lon, 1).then(function (A) {
      if (tok !== podgladTok) return;
      var kl = klucz(Date.now()), r = A.rek[kl] || najblizszy(A.rek, kl);
      if (!r) throw new Error("brak danych");
      var ws = Math.sqrt(r.u * r.u + r.v * r.v), wd = (deg(Math.atan2(r.u, r.v)) + 180 + 360) % 360;
      var pr = Math.sqrt(r.cu * r.cu + r.cv * r.cv);
      ui.meteo.textContent = "Dane meteo (Open-Meteo): wiatr " + Math.round(ws) + " kt (" + nazwaKier(wd) + " " + Math.round(wd) + "°) | fala " +
        (r.fala != null ? f1(r.fala) + " m" : "brak") + " | prąd " + (A.prad ? f1(pr) + " kt" : "brak danych");
    }).catch(function () { if (tok === podgladTok) ui.meteo.textContent = "Dane meteo (Open-Meteo): niedostępne."; });
  }

  var hint = null, mapEventsBound = false, mapClickPick = null;
  function pokazHint(tak) {
    if (!hint) {
      hint = el("div", "position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:50%;transform:translateX(-50%);z-index:1030;" +
        "background:#14171f;border:1px solid #e03131;color:#fff;padding:8px 12px;border-radius:8px;font:12px sans-serif;box-shadow:0 4px 16px rgba(0,0,0,0.75);display:none");
      hint.textContent = "Dotknij punkt na mapie (ostatnia znana pozycja LKP).";
      document.body.appendChild(hint);
    }
    hint.style.display = tak ? "block" : "none";
  }

  mod.onClose = function (mapa) {
    S.wybor = false;
    pokazHint(false);
    var winEl = document.getElementById("sk-win");
    if (winEl) winEl.style.display = "";
    if (mapa) {
      mapa.getCanvas().style.cursor = "";
      if (mapClickPick) { mapa.off("click", mapClickPick); mapClickPick = null; }
    }
    popups.forEach(function (p) { p.remove(); });
    popups = [];
  };
  mod.render = function (box, mapa) {
    if (mapa) {
      dodaj(mapa);
      if (!mapEventsBound) {
        mapEventsBound = true;
        mapa.on("style.load", function () { dodaj(mapa); odswiezMape(mapa); });
        ["sar-lkp", "sar-koniec", "sar-rog", "sar-wp"].forEach(function (id) {
          mapa.on("click", id, function (e) {
            if (S.wybor) return;
            var f = e.features[0], p = f.properties;
            var pbox = el("div", "white-space:pre-line;font-size:12px;line-height:1.4;color:#111", p.pop || p.t);
            var pop = new maplibregl.Popup({ maxWidth: "260px" }).setLngLat(f.geometry.coordinates).setDOMContent(pbox).addTo(mapa);
            popups.push(pop);
          });
          mapa.on("mouseenter", id, function () { mapa.getCanvas().style.cursor = "pointer"; });
          mapa.on("mouseleave", id, function () { if (!S.wybor) mapa.getCanvas().style.cursor = ""; });
        });
      }
      if (mapClickPick) mapa.off("click", mapClickPick);
      mapClickPick = function (e) {
        if (!S.wybor) return;
        S.wybor = false;
        mapa.getCanvas().style.cursor = "";
        pokazHint(false);
        S.lat = Math.round(e.lngLat.lat * 10000) / 10000;
        S.lon = Math.round(e.lngLat.lng * 10000) / 10000;
        var winEl = document.getElementById("sk-win");
        if (winEl) winEl.style.display = "";
        if (aktywneUi) {
          aktywneUi.lat.value = S.lat;
          aktywneUi.lon.value = S.lon;
          podglad(aktywneUi);
        }
      };
      mapa.on("click", mapClickPick);
    }

    if (S.lat == null && mapa) { var c = mapa.getCenter(); S.lat = Math.round(c.lat * 10000) / 10000; S.lon = Math.round(c.lng * 10000) / 10000; }
    wczytajLad();
    box.innerHTML = "";
    var ui = {};
    aktywneUi = ui;

    var card1 = el("div", "background:#1b202b;border:1px solid #2b3340;border-radius:7px;padding:6px 8px;margin-bottom:6px");
    card1.appendChild(el("div", "font-size:10px;color:#b0b8c4;margin-bottom:3px", "Punkt startowy (LKP): szerokość φ N, długość λ E"));
    var wiersz = el("div", "display:flex;gap:5px;align-items:center;margin-bottom:6px");
    ui.lat = el("input"); ui.lat.className = "sk-inp"; ui.lat.type = "text"; ui.lat.inputMode = "decimal"; ui.lat.value = S.lat ?? "";
    ui.lon = el("input"); ui.lon.className = "sk-inp"; ui.lon.type = "text"; ui.lon.inputMode = "decimal"; ui.lon.value = S.lon ?? "";
    var wskaz = el("button", "height:28px;padding:0 9px;border:1px solid #384354;border-radius:6px;background:#232936;color:#fff;cursor:pointer;font-size:13px;flex-shrink:0", "📌");
    wskaz.type = "button";
    wskaz.title = "Wskaż punkt na mapie";
    wskaz.addEventListener("click", function () {
      S.wybor = true;
      if (mapa) mapa.getCanvas().style.cursor = "crosshair";
      pokazHint(true);
      var winEl = document.getElementById("sk-win");
      if (winEl) winEl.style.display = "none";
    });
    wiersz.appendChild(ui.lat); wiersz.appendChild(ui.lon); wiersz.appendChild(wskaz);
    card1.appendChild(wiersz);

    card1.appendChild(el("div", "font-size:10px;color:#b0b8c4;margin-bottom:2px", "Typ obiektu"));
    var sel = el("select"); sel.className = "sk-sel";
    PROFILE.forEach(function (p, i) { var o = document.createElement("option"); o.value = i; o.textContent = p.n; sel.appendChild(o); });
    sel.value = S.p;
    sel.addEventListener("change", function () { S.p = +sel.value; });
    card1.appendChild(sel);

    var etH = el("div", "font-size:11px;font-weight:700;color:#fff;margin:6px 0 2px");
    var zakres = el("input", "width:100%;accent-color:#e03131;margin:0"); zakres.type = "range"; zakres.min = 1; zakres.max = 72; zakres.step = 1; zakres.value = S.h;
    function ustawH(v) { S.h = v; zakres.value = v; etH.textContent = "Czas od ostatniej pozycji: " + v + " godz."; }
    zakres.addEventListener("input", function () { ustawH(+zakres.value); });
    card1.appendChild(etH); card1.appendChild(zakres);
    ustawH(S.h);
    box.appendChild(card1);
    var sekcja = el("div", "background:#1b202b;border:1px solid #2b3340;border-radius:7px;padding:6px 8px;margin-bottom:6px");
    sekcja.appendChild(el("div", "font-size:11px;font-weight:700;color:#fff;padding-bottom:4px;margin-bottom:5px;border-bottom:1.5px solid #e03131", "Wzór poszukiwań (Search Pattern)"));
    var wzSel = el("select"); wzSel.className = "sk-sel";
    WZORY.forEach(function (w) { var o = document.createElement("option"); o.value = w[0]; o.textContent = w[1]; wzSel.appendChild(o); });
    wzSel.value = S.wz;
    sekcja.appendChild(wzSel);
    var wiersz2 = el("div", "display:none;gap:6px;margin-top:6px");
    ui.inS = el("input"); ui.inS.className = "sk-inp"; ui.inS.type = "text"; ui.inS.inputMode = "decimal"; ui.inS.value = String(S.s).replace(".", ",");
    ui.inV = el("input"); ui.inV.className = "sk-inp"; ui.inV.type = "text"; ui.inV.inputMode = "decimal"; ui.inV.value = String(S.v).replace(".", ",");
    function mini(etyk, inp) {
      var d = el("div", "flex:1;min-width:0");
      d.appendChild(el("div", "font-size:10px;color:#b0b8c4;margin-bottom:2px", etyk));
      d.appendChild(inp);
      return d;
    }
    wiersz2.appendChild(mini("Rozstaw torów S (NM)", ui.inS));
    wiersz2.appendChild(mini("Prędkość ratownika V (kt)", ui.inV));
    sekcja.appendChild(wiersz2);
    box.appendChild(sekcja);
    function pokazPola() { wiersz2.style.display = S.wz === "brak" ? "none" : "flex"; }
    pokazPola();
    var odtW = null;
    function wzorZmiana() {
      var s = liczba(ui.inS.value), v = liczba(ui.inV.value);
      if (!isNaN(s)) S.s = Math.round(s * 10) / 10;
      if (!isNaN(v)) S.v = v;
      clearTimeout(odtW);
      odtW = setTimeout(function () { wzorRysuj(ui, false, mapa); }, 200);
    }
    wzSel.addEventListener("change", function () { S.wz = wzSel.value; pokazPola(); wzorZmiana(); });
    ui.inS.addEventListener("input", wzorZmiana);
    ui.inV.addEventListener("input", wzorZmiana);

    ui.meteo = el("div", "background:#1b202b;border:1px solid #2b3340;border-radius:7px;padding:6px 8px;margin-bottom:6px;font-size:10px;color:#b0b8c4", "Dane meteo (Open-Meteo): …");
    box.appendChild(ui.meteo);

    var przyciski = el("div", "display:flex;gap:6px;margin-bottom:6px");
    var licz = el("button", "flex:1", "🔍 Oblicz dryf"); licz.type = "button"; licz.className = "sk-btn-pri";
    var czysc = el("button", "flex:1", "🗑️ Wyczyść"); czysc.type = "button"; czysc.className = "sk-btn-sec";
    licz.addEventListener("click", function () { oblicz(ui, mapa); });
    czysc.addEventListener("click", function () {
      S.baza = []; S.wzor = []; S.wzorInfo = null; S.ost = null;
      odswiezMape(mapa);
      ui.wynik.textContent = "";
      pokazStat(ui);
    });
    przyciski.appendChild(licz); przyciski.appendChild(czysc);
    box.appendChild(przyciski);

    ui.wzorStat = el("div", "font-size:11px;margin-bottom:6px;white-space:pre-line;line-height:1.4;color:#b2f5ff;user-select:text;-webkit-user-select:text");
    box.appendChild(ui.wzorStat);
    ui.gpx = el("button", "width:100%;margin-bottom:6px;opacity:0.4", "Eksportuj GPX");
    ui.gpx.type = "button"; ui.gpx.className = "sk-btn-sec"; ui.gpx.disabled = true;
    ui.gpx.addEventListener("click", gpxPobierz);
    box.appendChild(ui.gpx);
    ui.wynik = el("div", "font-size:11px;white-space:pre-line;line-height:1.4;color:#fff;user-select:text;-webkit-user-select:text");
    box.appendChild(ui.wynik);
    box.appendChild(el("div", "font-size:9px;color:#8b949e;margin-top:6px;line-height:1.3",
      "Szacunek orientacyjny z modelu pogodowego i uproszczonych współczynników znosu oraz wzorów poszukiwań, nie narzędzie ratownicze. " +
      "W razie zagrożenia życia dzwoń pod 112 lub 985 (SAR morski). Dane pogodowe: Open-Meteo."));

    var odt = null;
    function zmiana() {
      var la = liczba(ui.lat.value), lo = liczba(ui.lon.value);
      if (!isNaN(la) && !isNaN(lo)) { S.lat = la; S.lon = lo; }
      clearTimeout(odt);
      odt = setTimeout(function () { podglad(ui); }, 700);
    }
    ui.lat.addEventListener("input", zmiana);
    ui.lon.addEventListener("input", zmiana);

    pokazStat(ui);
    podglad(ui);
  };
})();
