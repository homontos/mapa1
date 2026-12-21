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
    { id: 'paliwo-zasieg', svg: ICONS.paliwo, title: 'Bilans Paliwa i Zasięg (Reguła 1/3)' },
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
// === MODUŁ 1: PLANER REJSU + SYMULACJA POGODY ===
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

  let wps = [], clickHandler = null, simTimer = null, boatMarker = null, wpMarkers = [], forecast = null;

  function clearMap(mapa) {
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    if (boatMarker) { boatMarker.remove(); boatMarker = null; }
    wpMarkers.forEach(m => m.remove());
    wpMarkers = [];
    if (!mapa) return;
    if (mapa.getLayer('sk-route-line')) mapa.removeLayer('sk-route-line');
    if (mapa.getSource('sk-route-src')) mapa.removeSource('sk-route-src');
  }

  function drawRoute(mapa) {
    if (!mapa) return;
    wpMarkers.forEach(m => m.remove());
    wpMarkers = wps.map((pt, i) => {
      const el = document.createElement('div');
      el.style.cssText = 'background:#2563eb;color:#fff;border:1.5px solid #fff;border-radius:50%;width:20px;height:20px;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.6);';
      el.textContent = i + 1;
      return new maplibregl.Marker({ element: el }).setLngLat(pt).addTo(mapa);
    });
    const geo = { type: 'Feature', geometry: { type: 'LineString', coordinates: wps } };
    if (mapa.getSource('sk-route-src')) mapa.getSource('sk-route-src').setData(geo);
    else {
      mapa.addSource('sk-route-src', { type: 'geojson', data: geo });
      mapa.addLayer({ id: 'sk-route-line', type: 'line', source: 'sk-route-src', paint: { 'line-color': '#38bdf8', 'line-width': 3, 'line-dasharray': [2, 1] } });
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
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
        <div style="min-width:0;"><span class="sk-lbl">Godzina wyjścia</span><input id="rp-time" type="time" value="${defTime}" class="sk-inp" style="min-width:0;max-width:100%;padding:7px 6px;"></div>
        <div style="min-width:0;"><span class="sk-lbl">Prędkość (kt)</span><input id="rp-spd" type="number" min="1" max="50" value="12" class="sk-inp" style="min-width:0;max-width:100%;padding:7px 8px;"></div>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <button id="rp-calc" class="sk-btn-pri" style="flex:1;">Oblicz i pobierz pogodę</button>
        <button id="rp-clr" class="sk-btn-sec">Wyczyść</button>
      </div>
      <div id="rp-alerts"></div>
      <div id="rp-sim-box" style="display:none;" class="sk-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <b style="color:#f0f6fc;">Symulacja rejsu</b>
          <button id="rp-play" class="sk-btn-pri" style="padding:4px 10px;font-size:11px;">▶ Odtwórz</button>
        </div>
        <input id="rp-slider" type="range" min="0" max="100" value="0" style="width:100%;accent-color:#2563eb;">
        <div id="rp-sim-info" style="margin-top:6px;font-size:11px;line-height:1.5;"></div>
      </div>
      <div id="rp-legs"></div>
    `;

    const alertsEl = box.querySelector('#rp-alerts'), simBox = box.querySelector('#rp-sim-box'),
          simInfo = box.querySelector('#rp-sim-info'), slider = box.querySelector('#rp-slider'),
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

    function renderLegs() {
      if (wps.length < 2) {
        legsEl.innerHTML = `<div class="sk-card" style="color:#8b949e;">Wybrano punktów: ${wps.length}. Kliknij min. 2 punkty na mapie.</div>`;
        return;
      }
      const { totalDist, legs, end } = getRouteStats();
      const fmtT = d => d.toTimeString().slice(0, 5);
      legsEl.innerHTML = `<div class="sk-card">
        <div style="display:flex;justify-content:space-between;font-weight:600;color:#38bdf8;margin-bottom:5px;">
          <span>Dystans: ${totalDist.toFixed(1)} NM</span><span>Powrót (ETA): ${fmtT(end)}</span>
        </div>
        ${legs.map(l => `<div style="font-size:11px;border-top:1px solid #2b3340;padding:3px 0;display:flex;justify-content:space-between;">
          <span>WP${l.from} → WP${l.to} (${Math.round(l.brg)}°)</span><span>${l.dist.toFixed(1)} NM | ${fmtT(l.eta)}</span>
        </div>`).join('')}
      </div>`;
    }
    function updateSim(pct) {
      if (!mapa || wps.length < 2) return;
      const { start, end, totalDist, legs } = getRouteStats();
      const targetDist = (pct / 100) * totalDist;
      let acc = 0, pos = wps[0];
      for (let i = 0; i < legs.length; i++) {
        const d = legs[i].dist;
        if (acc + d >= targetDist || i === legs.length - 1) {
          const f = d > 0 ? Math.min(1, (targetDist - acc) / d) : 0;
          pos = [wps[i][0] + (wps[i + 1][0] - wps[i][0]) * f, wps[i][1] + (wps[i + 1][1] - wps[i][1]) * f];
          break;
        }
        acc += d;
      }
      const curTime = new Date(start.getTime() + (pct / 100) * (end - start));
      const hrIdx = Math.min(47, curTime.getHours() + (curTime.getDate() !== start.getDate() ? 24 : 0));
      let wTxt = 'Brak danych meteo', dir = 0;
      if (forecast && forecast.w && forecast.w.hourly) {
        const ws = forecast.w.hourly.wind_speed_10m[hrIdx];
        const wg = forecast.w.hourly.wind_gusts_10m[hrIdx];
        dir = forecast.w.hourly.wind_direction_10m[hrIdx] || 0;
        const wh = forecast.m?.hourly?.wave_height?.[hrIdx] ?? '–';
        wTxt = `Wiatr: <b>${Math.round(ws)} kt</b> (porywy ${Math.round(wg)} kt) z ${Math.round(dir)}° | Fala: <b>${wh} m</b>`;
      }
      if (!boatMarker) {
        const el = document.createElement('div');
        el.style.cssText = 'background:#151921;border:2px solid #38bdf8;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 0 12px rgba(56,189,248,.6);';
        boatMarker = new maplibregl.Marker({ element: el }).setLngLat(pos).addTo(mapa);
      } else boatMarker.setLngLat(pos);
      boatMarker.getElement().innerHTML = `<span style="display:inline-block;transform:rotate(${(dir + 180) % 360}deg);color:#38bdf8;font-weight:bold;">⬇</span>`;
      simInfo.innerHTML = `Godzina na trasie: <b style="color:#38bdf8;">${curTime.toTimeString().slice(0, 5)}</b> (${targetDist.toFixed(1)} NM)<br>${wTxt}`;
    }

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
          fetch(u1 + q + '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&daily=sunset&wind_speed_unit=kn').then(r => r.json()),
          fetch(u2 + q + '&hourly=wave_height,wave_direction,wave_period').then(r => r.json())
        ]);
        forecast = { w: wRes, m: mRes };
      } catch (err) {
        alertsEl.innerHTML = `<div class="sk-card" style="border-color:#ef4444;color:#fca5a5;">Błąd połączenia z Open-Meteo: ${err.message}</div>`;
        return;
      }
      const { start, end } = getRouteStats();
      const alerts = [];
      const sunsetStr = forecast?.w?.daily?.sunset?.[0];
      if (sunsetStr) {
        const sunset = new Date(sunsetStr), sTime = sunset.toTimeString().slice(0, 5);
        alerts.push(end > sunset
          ? `<div class="sk-card" style="border-color:#ef4444;background:rgba(239,68,68,.12);color:#fca5a5;">⚠️ <b>Alert zachodu słońca:</b> Zachód o <b>${sTime}</b>. Powrót (${end.toTimeString().slice(0, 5)}) po zmroku!</div>`
          : `<div class="sk-card" style="border-color:#22c55e;background:rgba(34,197,94,.1);color:#86efac;">☀️ Powrót przed zachodem słońca (zachód o ${sTime}).</div>`);
      }
      const hStart = start.getHours(), hEnd = Math.min(47, end.getHours() + (end.getDate() !== start.getDate() ? 24 : 0));
      let maxW = 0, maxG = 0, maxH = 0;
      for (let h = hStart; h <= hEnd; h++) {
        maxW = Math.max(maxW, forecast.w.hourly.wind_speed_10m[h] || 0);
        maxG = Math.max(maxG, forecast.w.hourly.wind_gusts_10m[h] || 0);
        maxH = Math.max(maxH, forecast.m?.hourly?.wave_height?.[h] || 0);
      }
      if (maxW >= 18 || maxG >= 24 || maxH >= 1.5) {
        alerts.push(`<div class="sk-card" style="border-color:#f59e0b;background:rgba(245,158,11,.12);color:#fcd34d;">🌬️ <b>Uwaga pogoda:</b> Wiatr do <b>${Math.round(maxW)} kt</b> (porywy ${Math.round(maxG)} kt), fala do <b>${maxH.toFixed(1)} m</b>.</div>`);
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
    box.querySelector('#rp-clr').onclick = () => { wps = []; forecast = null; alertsEl.innerHTML = ''; simBox.style.display = 'none'; clearMap(mapa); renderLegs(); };
    renderLegs();
  };
})();

