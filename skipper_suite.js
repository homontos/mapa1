(function () {
  const ICONS = {
    hub: '<span style="font-size:17px;line-height:1;">⛴️</span>',
    sar: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>',
    planer: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    paliwo: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M15 10h2a2 2 0 0 1 2 2v4a2 2 0 0 0 4 0V9l-3-3"/><path d="M6 9h6"/></svg>',
    pogoda: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',
    porty: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 22V10l3-6 3 6v12"/><path d="M7 22h10"/><path d="M9 10h6"/><path d="M4 7l3 1"/><path d="M20 7l-3 1"/><path d="M12 2v2"/></svg>',
    mayday: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>',
    colreg: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    dzwieki: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    kalk: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/></svg>',
    kotwica: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>',
    logbook: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="#e03131" stroke="none"/></svg>'
  };

  window.SKIPPER_MODULES = [
    { id: 'sar-drift', svg: ICONS.sar, title: 'Kalkulator znosu (SAR)' },
    { id: 'planer-rejsu', svg: ICONS.planer, title: 'Planer Rejsu + Paliwo + Pogoda' },
    { id: 'okno-pogodowe', svg: ICONS.pogoda, title: 'Okno Pogodowe 48h + Hipotermia' },
    { id: 'porty-pl', svg: ICONS.porty, title: 'Porty i Schronienia Wybrzeża PL' },
    { id: 'colreg-lights', svg: ICONS.colreg, title: 'Ściąga COLREG (Światła w nocy)' },
    { id: 'nav-calc', svg: ICONS.kalk, title: 'Kalkulator Nawigacyjny i Jednostki' },
    { id: 'anchor-watch', svg: ICONS.kotwica, title: 'Alarm Kotwiczny (Anchor Watch)' },
    { id: 'logbook', svg: ICONS.logbook, title: 'Rejestrator REC i Logbook' },
    { id: 'mob-mayday', svg: ICONS.mayday, title: 'MOB + MAYDAY / PAN-PAN + UKF' }


  ];

  const st = document.createElement('style');
  st.textContent = `
    #sk-sub { position:fixed; z-index:1005; display:none; flex-direction:column; gap:3px; background:#14171f; border:1px solid #2b3340; border-radius:8px; padding:3px; box-shadow:0 6px 24px rgba(0,0,0,0.8); }
    #sk-sub.open { display:flex; }
    .sk-b { width:32px; height:32px; border:1px solid transparent; border-radius:6px; background:#1b202b; color:#ffffff; cursor:pointer; display:flex; align-items:center; justify-content:center; }
    .sk-b.active { background:#e03131; border-color:#f03e3e; color:#ffffff; }
        .sk-b { position:relative; width:auto; min-width:32px; padding:0 7px; gap:7px; justify-content:flex-start; }
    .sk-lbl-pop { font-size:11px; font-weight:600; color:#ffffff; white-space:nowrap; max-width:190px; overflow:hidden; opacity:1; transition:max-width 0.35s ease, opacity 0.25s ease, margin 0.35s ease; }
    #sk-sub.compact .sk-lbl-pop { max-width:0; opacity:0; margin:0; }
    #sk-sub.compact .sk-b { padding:0; justify-content:center; width:32px; }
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
      .sk-toggles { display:flex; flex-direction:column; gap:3px; border-bottom:1px solid #2b3340; padding-bottom:4px; margin-bottom:2px; }
    .sk-tgl { justify-content:flex-start !important; width:auto !important; min-width:32px; padding:0 7px !important; gap:6px; font-size:11px; font-weight:600; }
    .sk-tgl.on { background:#1c7ed6 !important; border-color:#339af0 !important; color:#ffffff !important; }
    .sk-tgl.night-on { background:#c92a2a !important; border-color:#ff6b6b !important; color:#ffffff !important; }
    #sk-sub.compact .sk-tgl { width:32px !important; padding:0 !important; justify-content:center !important; }
    #sk-sub.compact .sk-tgl .sk-lbl-pop { max-width:0; opacity:0; margin:0; }
    body.sk-night-vision { filter: sepia(100%) hue-rotate(-50deg) saturate(450%) brightness(0.65) contrast(1.2); }
  `;
  document.head.appendChild(st);

  function boot() {
    if (document.getElementById('btn-skipper-hub')) return;
    const lewa = document.getElementById('lewa');
    const refBtn = lewa ? (Array.from(lewa.querySelectorAll('button')).find(b => (b.textContent || '').includes('⚓')) || lewa.lastElementChild) : null;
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
    const tglBox = document.createElement('div');
    tglBox.className = 'sk-toggles';
    tglBox.innerHTML = `
      <button type="button" class="sk-b sk-tgl" id="sk-t-osm" title="Mapa morska (OpenSeaMap)">🗺️<span class="sk-lbl-pop">Mapa morska</span></button>
      <button type="button" class="sk-b sk-tgl" id="sk-t-bhmw" title="Strefy BHMW i poligony wojskowe">⚠️<span class="sk-lbl-pop">Strefy BHMW</span></button>
      <button type="button" class="sk-b sk-tgl" id="sk-t-night" title="Tryb nocny (Night Vision)">🔴<span class="sk-lbl-pop">Tryb nocny</span></button>
    `;
    sub.appendChild(tglBox);

    const btnOsm = tglBox.querySelector('#sk-t-osm');
    const btnBhmw = tglBox.querySelector('#sk-t-bhmw');
    const btnNight = tglBox.querySelector('#sk-t-night');

        btnOsm.onclick = () => {
      const on = btnOsm.classList.toggle('on');
      if (typeof map === 'undefined') return;

      const API_KEY = '58aebaa5-926d-4ce4-8f06-a39507448b70';
      const beforeLayer = map.getLayer('statki-postoj') ? 'statki-postoj' : undefined;

      // 1. Podkład Stadia Maps Alidade Smooth (czysty styl jak Orca)
      const baseUrl = 'https://' + ['tiles', 'stadiamaps', 'com'].join('.') +
        `/tiles/alidade_smooth/{z}/{x}/{y}.png?api_key=${API_KEY}`;

      // 2. Niebieska batymetria + linie głębokości (EMODnet)
      const bathyUrl = 'https://' + ['ows', 'emodnet-bathymetry', 'eu'].join('.') +
        '/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&FORMAT=image%2Fpng&TRANSPARENT=true' +
        '&LAYERS=emodnet%3Amean_atlas_land,emodnet%3Acontours&STYLES=&CRS=EPSG%3A3857&WIDTH=256&HEIGHT=256&BBOX={bbox-epsg-3857}';

      // 3. Pławy, światła sektorowe i tory wodne (OpenSeaMap)
      const seamarkUrl = 'https://' + ['tiles', 'openseamap', 'org'].join('.') +
        '/seamark/{z}/{x}/{y}.png';

      const layers = [
        { id: 'sk-enc-base-api', url: baseUrl, maxzoom: 19, opacity: 1.0 },
        { id: 'sk-bathy-api', url: bathyUrl, maxzoom: 16, opacity: 0.45 },
        { id: 'sk-osm-api', url: seamarkUrl, maxzoom: 18, opacity: 1.0 }
      ];

      layers.forEach(l => {
        if (!map.getSource(l.id)) {
          map.addSource(l.id, { type: 'raster', tiles: [l.url], tileSize: 256, maxzoom: l.maxzoom });
          map.addLayer({
            id: l.id + '-layer', type: 'raster', source: l.id,
            paint: { 'raster-opacity': l.opacity }
          }, beforeLayer);
        }
        map.setLayoutProperty(l.id + '-layer', 'visibility', on ? 'visible' : 'none');
      });
    };

    btnBhmw.onclick = () => {
      const on = btnBhmw.classList.toggle('on');
      if (window.BALTYK_API) window.BALTYK_API.setStrefy(on);
    };
    btnNight.onclick = () => {
      const on = btnNight.classList.toggle('night-on');
      document.body.classList.toggle('sk-night-vision', on);
    };

    const win = document.createElement('div');
    win.id = 'sk-win';
    win.innerHTML = '<div class="sk-wh"><span id="sk-wt" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span><div class="sk-wbtns"><button type="button" class="sk-wc" id="sk-wmin" title="Zwiń/Rozwiń">▾</button><button type="button" class="sk-wc" id="sk-wc" title="Zamknij">&times;</button></div></div><div class="sk-wb" id="sk-wb"></div>';
    document.body.appendChild(win);

    let active = null;
    
    const close = () => {
      if (active && active.onClose && typeof map !== 'undefined') active.onClose(map);
      document.querySelectorAll('[id*="sar"]').forEach(el => {
        if (el.id !== 'sk-sub' && !el.closest('#sk-sub')) el.style.display = 'none';
      });
      active = null;
      win.classList.remove('open');
      sub.querySelectorAll('.sk-b').forEach(x => x.classList.remove('active'));
    };
        let labelsTimer = null;
    let userGpsMarker = null;

    window.SKIPPER_MODULES.forEach(m => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sk-b';
      b.title = m.title;
      b.innerHTML = `${m.svg}<span class="sk-lbl-pop">${m.title}</span>`;
      b.onclick = () => {
        sub.classList.add('compact');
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

      if (!open) {
        close();
        if (labelsTimer) clearTimeout(labelsTimer);
        return;
      }

      // 1. Pokaż nazwy modułów przy ikonkach na 4 sekundy
      sub.classList.remove('compact');
      if (labelsTimer) clearTimeout(labelsTimer);
      labelsTimer = setTimeout(() => {
        sub.classList.add('compact');
      }, 8000);

      // 2. Pobierz geolokalizację z telefonu i najedź mapą na pozycję użytkownika
      if (navigator.geolocation && typeof map !== 'undefined') {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const coords = [pos.coords.longitude, pos.coords.latitude];
            map.flyTo({ center: coords, zoom: Math.max(map.getZoom(), 13), duration: 1200 });
            if (!userGpsMarker) {
              const el = document.createElement('div');
              el.style.cssText = 'width:9px;height:9px;border-radius:50%;background:#38bdf8;border:1.5px solid #ffffff;box-shadow:0 0 8px #38bdf8;';
              userGpsMarker = new maplibregl.Marker({ element: el }).setLngLat(coords).addTo(map);
            } else {
              userGpsMarker.setLngLat(coords);
            }
          },
          () => {
            // Jeśli GPS wyłączony lub brak zgody – pokaż krótkie ostrzeżenie u góry
            const toast = document.createElement('div');
            toast.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:1050;background:#14171f;border:1px solid #e03131;color:#fff;padding:8px 14px;border-radius:8px;font:12px sans-serif;box-shadow:0 4px 16px rgba(0,0,0,0.8);';
            toast.textContent = '⚠️ Włącz GPS w telefonie, aby wyśrodkować mapę na Twojej pozycji.';
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 3500);
          },
          { enableHighAccuracy: true, timeout: 8000 }
        );
      }
    };

    document.getElementById('sk-wc').onclick = close;
  }
  setTimeout(boot, 450);
})();
// === MODUŁ 1: PLANER REJSU + PALIWO 1/3 + GPX + KARTA BEZPIECZEŃSTWA ===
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
  function exportRouteGPX(points) {
    if (points.length < 2) return;
    const nowIso = new Date().toISOString();
    const wptsXml = points.map((p, i) =>
      `  <wpt lat="${p[1].toFixed(6)}" lon="${p[0].toFixed(6)}"><name>WP${i + 1}</name></wpt>`
    ).join('\n');
    const rteptsXml = points.map((p, i) =>
      `    <rtept lat="${p[1].toFixed(6)}" lon="${p[0].toFixed(6)}"><name>WP${i + 1}</name></rtept>`
    ).join('\n');
    const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="NawiPlaner" xmlns="http://topografix.com">
  <metadata><time>${nowIso}</time></metadata>
${wptsXml}
  <rte>
    <name>Trasa_${nowIso.slice(0, 10)}</name>
${rteptsXml}
  </rte>
</gpx>`;
    const blob = new Blob([gpx], { type: 'application/gpx+xml' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `trasa_${nowIso.slice(0, 10)}.gpx`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  mod.onClose = (mapa) => { if (mapa && clickHandler) { mapa.off('click', clickHandler); clickHandler = null; } clearMap(mapa); };
  mod.render = (box, mapa) => {
    const now = new Date();
    const defTime = `${String(now.getHours()).padStart(2, '0')}:00`;
    const savedBoat = localStorage.getItem('sk_fp_boat') || '';
    const savedCrew = localStorage.getItem('sk_fp_crew') || '2';
    const savedTel = localStorage.getItem('sk_fp_tel') || '';

    box.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:4px;margin-bottom:6px;">
        <div style="min-width:0;"><span class="sk-lbl">Start</span><input id="rp-time" type="time" value="${defTime}" class="sk-inp" style="padding:0 4px;font-size:11px;"></div>
        <div style="min-width:0;"><span class="sk-lbl">Prędk.(kt)</span><input id="rp-spd" type="number" min="1" max="50" value="12" class="sk-inp" style="padding:0 5px;"></div>
        <div style="min-width:0;"><span class="sk-lbl">Paliwo(L)</span><input id="rp-fuel-lit" type="number" min="1" max="5000" value="60" class="sk-inp" style="padding:0 5px;"></div>
        <div style="min-width:0;"><span class="sk-lbl">Spal.(L/h)</span><input id="rp-fuel-burn" type="number" min="0.5" max="500" step="0.5" value="12" class="sk-inp" style="padding:0 5px;"></div>
      </div>
      <div style="display:flex;gap:4px;margin-bottom:6px;">
        <button id="rp-calc" class="sk-btn-pri" style="flex:1;">Oblicz trasę</button>
        <button id="rp-gpx" class="sk-btn-sec" title="Pobierz plik GPX">📥 GPX</button>
        <button id="rp-fp-tgl" class="sk-btn-sec" title="Karta Bezpieczeństwa">📋 Float Plan</button>
        <button id="rp-clr" class="sk-btn-sec" title="Wyczyść">✕</button>
      </div>

      <div id="rp-fp-box" style="display:none;" class="sk-card">
        <div class="sk-card-hdr"><span>📋 Karta Bezpieczeństwa (Float Plan)</span><span style="font-size:9px;color:#51cf66;">SMS / WhatsApp</span></div>
        <div style="display:grid;grid-template-columns:1.5fr 0.7fr;gap:4px;margin-bottom:4px;">
          <div><span class="sk-lbl">Jednostka (nazwa / opis)</span><input id="fp-boat" class="sk-inp" placeholder="np. Jacht białoczerwony 7m" value="${savedBoat}"></div>
          <div><span class="sk-lbl">Osób</span><input id="fp-crew" type="number" min="1" max="30" class="sk-inp" value="${savedCrew}"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;">
          <div><span class="sk-lbl">Cel / Aktywność</span><input id="fp-dest" class="sk-inp" placeholder="np. Zatoka Gdańska / Hel"></div>
          <div><span class="sk-lbl">Tel. alarmowy ląd</span><input id="fp-tel" type="tel" class="sk-inp" placeholder="+48..." value="${savedTel}"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
          <button id="fp-sms" class="sk-btn-sec" style="padding:5px 4px;font-size:10px;">💬 SMS</button>
          <button id="fp-cpy" class="sk-btn-sec" style="padding:5px 4px;font-size:10px;">📄 Kopiuj</button>
        </div>
        <div id="fp-msg-info" style="font-size:9px;color:#51cf66;margin-top:4px;display:none;"></div>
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
          playBtn = box.querySelector('#rp-play'), legsEl = box.querySelector('#rp-legs'),
          fpBox = box.querySelector('#rp-fp-box');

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
    function buildFloatPlanText() {
      const boat = box.querySelector('#fp-boat').value.trim() || 'Jednostka rekreacyjna';
      const crew = box.querySelector('#fp-crew').value || '1';
      const dest = box.querySelector('#fp-dest').value.trim() || 'Zatoka Gdańska';
      const tel = box.querySelector('#fp-tel').value.trim();
      localStorage.setItem('sk_fp_boat', boat);
      localStorage.setItem('sk_fp_crew', crew);
      localStorage.setItem('sk_fp_tel', tel);

      const { start, end, totalDist } = getRouteStats();
      const fmtT = d => d.toTimeString().slice(0, 5);
      const startPt = wps[0] ? `${wps[0][1].toFixed(4)}°N, ${wps[0][0].toFixed(4)}°E` : (mapa ? `${mapa.getCenter().lat.toFixed(4)}°N, ${mapa.getCenter().lng.toFixed(4)}°E` : 'Port wyjścia');
      const endPt = wps.length > 1 ? `${wps[wps.length - 1][1].toFixed(4)}°N, ${wps[wps.length - 1][0].toFixed(4)}°E` : dest;
      const routeSummary = wps.length > 1 ? `Dystans: ${totalDist.toFixed(1)} NM (${wps.length} pkt), Koniec: ${endPt}` : `Akwen: ${dest}`;

      return `⚓ KARTA BEZPIECZEŃSTWA (FLOAT PLAN)\n` +
        `Jednostka: ${boat}\n` +
        `Załoga: ${crew} os.\n` +
        `Wyjście: ${fmtT(start)} z (${startPt})\n` +
        `Trasa / Cel: ${dest} (${routeSummary})\n` +
        `Planowany powrót (ETA): ${fmtT(end)}\n` +
        `W razie braku kontaktu po planowanym czasie powrotu dzwoń na SAR Morski: +48 58 620 55 51 lub 984.`;
    }

        box.querySelector('#rp-fp-tgl').onclick = () => {
      fpBox.style.display = fpBox.style.display === 'none' ? 'block' : 'none';
    };

    box.querySelector('#fp-sms').onclick = () => {
      const tel = box.querySelector('#fp-tel').value.trim().replace(/\s+/g, '');
      window.location.href = `sms:${tel}?body=${encodeURIComponent(buildFloatPlanText())}`;
    };
    box.querySelector('#fp-cpy').onclick = () => {
      navigator.clipboard?.writeText(buildFloatPlanText());
      const info = box.querySelector('#fp-msg-info');
      info.style.display = 'block';
      info.textContent = '✅ Skopiowano Kartę Bezpieczeństwa do schowka!';
      setTimeout(() => { info.style.display = 'none'; }, 3000);
    };

    box.querySelector('#rp-gpx').onclick = () => {
      if (wps.length < 2) {
        alertsEl.innerHTML = `<div class="sk-card" style="color:#ff922b;padding:5px 8px;">⚠️ Kliknij min. 2 punkty na mapie, aby wyeksportować trasę GPX.</div>`;
        return;
      }
      exportRouteGPX(wps);
    };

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

      if (!boatMarker) {
        const el = document.createElement('div');
        boatMarker = new maplibregl.Marker({ element: el }).setLngLat(pos).addTo(mapa);
      } else boatMarker.setLngLat(pos);
      boatMarker.getElement().innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" style="transform:rotate(${course}deg);display:block;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.85));"><path d="M12 2L20 21L12 16.5L4 21Z" fill="#e03131" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/></svg>`;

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

    ['#rp-spd', '#rp-fuel-lit', '#rp-fuel-burn', '#rp-time'].forEach(sel => box.querySelector(sel).addEventListener('input', renderLegs));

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
        <button class="sk-tab" data-m="vts" style="grid-column:span 2;">🚢 Zasady VTS i TSS (Zatoka / Świnoujście)</button>
      </div>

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
    function drawVts() {
      const rules = [
        { t: 'Przecinanie toru TSS (Prawidło 10 COLREG)', c: '#f03e3e', d: 'Tor wodny statków morskich przecinaj ZAWSZE pod kątem prostym (90°) względem kierunku ruchu statków — nigdy na skos ani wzdłuż toru!' },
        { t: 'VTS Zatoka Gdańska — Kanał 12 UKF', c: '#339af0', d: 'Obowiązkowe zgłoszenie przed wejściem na tor podejściowy do Portu Gdynia i Gdańska dla jednostek > 20 m oraz przy ograniczonej widzialności.' },
        { t: 'VTS Świnoujście / Szczecin — Kanał 12 / 69 UKF', c: '#339af0', d: 'Tor wodny Świnoujście–Szczecin: całkowity zakaz kotwiczenia w torze, obowiązek ustępowania dużym statkom (CBD) i stały nasłuch UKF.' },
        { t: 'Strefy zakazu wokół infrastruktury (Oksywie / Naftoport)', c: '#ff922b', d: 'Bezwzględny zakaz wpływania i kotwiczenia w strefach ochronnych portów wojennych (Oksywie, Hel) oraz terminalu Naftoport (promień 500 m).' },
        { t: 'Ważne kanały UKF (Wybrzeże PL)', c: '#51cf66', d: 'Ch 16: Wywołanie i bezpieczeństwo (DSC) · Ch 12: VTS Zatoka / Świnoujście · Ch 14: Kapitanat Gdynia / Gdańsk · Ch 10: Bosmanat Hel / Jastarnia / Puck / Władysławowo.' }
      ];
      viewEl.innerHTML = rules.map(r => `
        <div class="sk-card" style="border-left:3px solid ${r.c};padding:6px 8px;">
          <div style="font-weight:700;font-size:11px;color:#ffffff;margin-bottom:2px;">${r.t}</div>
          <div style="font-size:10px;color:#b0b8c4;line-height:1.35;">${r.d}</div>
        </div>
      `).join('');
    }

        box.querySelectorAll('.sk-tab').forEach(b => {
      b.onclick = () => {
        box.querySelectorAll('.sk-tab').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        mode = b.dataset.m;
        if (mode === 'lights') drawLights();
        else if (mode === 'iala') drawIala();
        else if (mode === 'sound') drawSound();
        else if (mode === 'bft') drawBft();
        else if (mode === 'vts') drawVts();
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
// === MODUŁ 6: ALARM KOTWICZNY (ANCHOR WATCH + GPS + ALARM DŹWIĘKOWY/WIZUALNY) ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'anchor-watch');
  if (!mod) return;

  const toRad = d => (d * Math.PI) / 180;

  function distMeters(p1, p2) {
    const R = 6371000;
    const dLat = toRad(p2[1] - p1[1]), dLon = toRad(p2[0] - p1[0]);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function circleGeoJSON(center, radiusM) {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = toRad((i / 64) * 360);
      const dLat = (radiusM * Math.cos(a)) / 111320;
      const dLon = (radiusM * Math.sin(a)) / (111320 * Math.cos(toRad(center[1])));
      pts.push([center[0] + dLon, center[1] + dLat]);
    }
    return { type: 'Feature', geometry: { type: 'Polygon', coordinates: [pts] } };
  }

  let anchorMarker = null, boatMarker = null, clickHandler = null;
  let watchId = null, wakeLock = null, audioCtx = null, alarmTimer = null;
  let isAlarm = false, alarmMuted = false;

  const flashStyle = document.createElement('style');
  flashStyle.textContent = `@keyframes skAncFlash{0%,100%{background-color:rgba(220,38,38,0.08);box-shadow:inset 0 0 0 0 rgba(220,38,38,0)}50%{background-color:rgba(220,38,38,0.68);box-shadow:inset 0 0 70px 25px rgba(239,68,68,0.95)}}.sk-anc-flash{position:fixed;inset:0;pointer-events:none;z-index:9999;animation:skAncFlash .75s infinite;display:none;}`;
  document.head.appendChild(flashStyle);
  const flashEl = document.createElement('div');
  flashEl.className = 'sk-anc-flash';
  document.body.appendChild(flashEl);

  function playAlarmBeep() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(880, audioCtx.currentTime);
      o.frequency.setValueAtTime(640, audioCtx.currentTime + 0.22);
      g.gain.setValueAtTime(0.35, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.45);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.46);
    } catch (e) {}
  }

  function stopAlarmEffects() {
    isAlarm = false;
    flashEl.style.display = 'none';
    if (alarmTimer) { clearInterval(alarmTimer); alarmTimer = null; }
  }

  function clearMap(mapa) {
    if (anchorMarker) { anchorMarker.remove(); anchorMarker = null; }
    if (boatMarker) { boatMarker.remove(); boatMarker = null; }
    if (!mapa) return;
    ['sk-anc-fill', 'sk-anc-line', 'sk-anc-tether'].forEach(l => { if (mapa.getLayer(l)) mapa.removeLayer(l); });
    ['sk-anc-src', 'sk-anc-tether-src'].forEach(s => { if (mapa.getSource(s)) mapa.removeSource(s); });
  }

  function stopAll(mapa) {
    if (watchId !== null) { navigator.geolocation.clearWatch(watchId); watchId = null; }
    if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
    stopAlarmEffects();
    alarmMuted = false;
    clearMap(mapa);
  }

  mod.onClose = (mapa) => {
    if (mapa && clickHandler) { mapa.off('click', clickHandler); clickHandler = null; }
    stopAll(mapa);
  };
  mod.render = (box, mapa) => {
    let ancPos = null;

    box.innerHTML = `
      <div class="sk-card">
        <div class="sk-card-hdr"><span>Pozycja rzucenia kotwicy</span><span id="aw-rad-lbl" style="color:#51cf66;">Promień: 45 m</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px;">
          <div><span class="sk-lbl">φ (Lat)</span><input id="aw-lat" type="number" step="0.00001" placeholder="54.54120" class="sk-inp"></div>
          <div><span class="sk-lbl">λ (Lon)</span><input id="aw-lon" type="number" step="0.00001" placeholder="18.55480" class="sk-inp"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
          <button id="aw-gps" class="sk-btn-sec">📡 Z mojego GPS</button>
          <button id="aw-pick" class="sk-btn-sec">📍 Wskaż na mapie</button>
        </div>
      </div>

      <div class="sk-card">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
          <div><span class="sk-lbl">Łańcuch / lina (m)</span><input id="aw-chain" type="number" value="30" min="5" max="300" class="sk-inp"></div>
          <div><span class="sk-lbl">Łódź + zapas (m)</span><input id="aw-margin" type="number" value="15" min="0" max="100" class="sk-inp"></div>
        </div>
      </div>

      <div id="aw-status" class="sk-card" style="color:#b0b8c4;line-height:1.35;">
        Ustaw pozycję kotwicy (GPS lub kliknięciem na mapie) i włącz strażnika.
      </div>

      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:5px;">
        <button id="aw-main-btn" class="sk-btn-pri" style="background:#2f9e44;border-color:#40c057;">🛡️ Włącz strażnika</button>
        <button id="aw-stop" class="sk-btn-sec">⏹️ Stop / Wyczyść</button>
      </div>
    `;

    const latIn = box.querySelector('#aw-lat'), lonIn = box.querySelector('#aw-lon');
    const chainIn = box.querySelector('#aw-chain'), marginIn = box.querySelector('#aw-margin');
    const radLbl = box.querySelector('#aw-rad-lbl'), statusEl = box.querySelector('#aw-status');
    const mainBtn = box.querySelector('#aw-main-btn');

    const getRadius = () => (parseFloat(chainIn.value) || 30) + (parseFloat(marginIn.value) || 15);

    function setCircleColor(alertMode) {
      if (!mapa || !mapa.getLayer('sk-anc-line')) return;
      const col = alertMode ? '#e03131' : '#51cf66';
      mapa.setPaintProperty('sk-anc-line', 'line-color', col);
      mapa.setPaintProperty('sk-anc-fill', 'fill-color', col);
    }

    function drawZone(lon, lat, fly = true) {
      ancPos = [lon, lat];
      latIn.value = lat.toFixed(5);
      lonIn.value = lon.toFixed(5);
      const r = getRadius();
      radLbl.textContent = `Promień: ${r} m`;

      if (!mapa) return;
      if (fly) mapa.flyTo({ center: ancPos, zoom: 17 });

      if (!anchorMarker) {
        const el = document.createElement('div');
        el.style.cssText = 'background:#14171f;border:2px solid #fff;color:#fff;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.9);';
        el.textContent = '⚓';
        anchorMarker = new maplibregl.Marker({ element: el }).setLngLat(ancPos).addTo(mapa);
      } else anchorMarker.setLngLat(ancPos);

      const poly = circleGeoJSON(ancPos, r);
      if (mapa.getSource('sk-anc-src')) mapa.getSource('sk-anc-src').setData(poly);
      else {
        mapa.addSource('sk-anc-src', { type: 'geojson', data: poly });
        mapa.addLayer({ id: 'sk-anc-fill', type: 'fill', source: 'sk-anc-src', paint: { 'fill-color': '#51cf66', 'fill-opacity': 0.16 } });
        mapa.addLayer({ id: 'sk-anc-line', type: 'line', source: 'sk-anc-src', paint: { 'line-color': '#51cf66', 'line-width': 2, 'line-dasharray': [3, 2] } });
      }
    }

    [chainIn, marginIn].forEach(inp => inp.addEventListener('input', () => {
      radLbl.textContent = `Promień: ${getRadius()} m`;
      if (ancPos) drawZone(ancPos[0], ancPos[1], false);
    }));

    if (mapa) {
      clickHandler = (e) => drawZone(e.lngLat.lng, e.lngLat.lat, false);
      mapa.on('click', clickHandler);
    }
    box.querySelector('#aw-pick').onclick = () => {
      statusEl.innerHTML = `<span style="color:#fcc419;">🎯 Kliknij bezpośrednio na mapie miejsce rzucenia kotwicy...</span>`;
    };

    box.querySelector('#aw-gps').onclick = () => {
      if (!navigator.geolocation) { statusEl.innerHTML = `<span style="color:#f03e3e;">Brak obsługi GPS w przeglądarce.</span>`; return; }
      statusEl.textContent = '⏳ Pobieranie pozycji kotwicy z GPS...';
      navigator.geolocation.getCurrentPosition(
        p => {
          drawZone(p.coords.longitude, p.coords.latitude, true);
          statusEl.innerHTML = `<span style="color:#51cf66;">✅ Ustawiono kotwicę z GPS (±${Math.round(p.coords.accuracy)} m).</span>`;
        },
        () => { statusEl.innerHTML = `<span style="color:#f03e3e;">❌ Błąd odczytu GPS. Sprawdź uprawnienia.</span>`; },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    };

    mainBtn.onclick = async () => {
      if (isAlarm) {
        alarmMuted = true;
        stopAlarmEffects();
        mainBtn.style.background = '#2f9e44';
        mainBtn.style.borderColor = '#40c057';
        mainBtn.textContent = '🛡️ Włącz strażnika';
        statusEl.innerHTML = `<span style="color:#fcc419;">🔕 Alarm wyciszony. Monitoring GPS nadal aktywny.</span>`;
        return;
      }

      const lat = parseFloat(latIn.value), lon = parseFloat(lonIn.value);
      if (isNaN(lat) || isNaN(lon)) {
        statusEl.innerHTML = `<span style="color:#f03e3e;">⚠️ Najpierw podaj lub wskaż pozycję kotwicy!</span>`;
        return;
      }

      alarmMuted = false;
      drawZone(lon, lat, true);

      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) {}

      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
      statusEl.innerHTML = `<span style="color:#51cf66;">🛡️ Strażnik aktywny! Oczekiwanie na sygnał GPS...</span>`;

      watchId = navigator.geolocation.watchPosition(
        p => {
          const cur = [p.coords.longitude, p.coords.latitude];
          const acc = Math.round(p.coords.accuracy);
          const r = getRadius();
          const d = Math.round(distMeters(ancPos, cur));

          if (mapa) {
            if (!boatMarker) {
              const bel = document.createElement('div');
              bel.style.cssText = 'width:14px;height:14px;border-radius:50%;background:#38bdf8;border:2px solid #fff;box-shadow:0 0 10px #38bdf8;';
              boatMarker = new maplibregl.Marker({ element: bel }).setLngLat(cur).addTo(mapa);
            } else boatMarker.setLngLat(cur);

            const lineGeo = { type: 'Feature', geometry: { type: 'LineString', coordinates: [ancPos, cur] } };
            if (mapa.getSource('sk-anc-tether-src')) mapa.getSource('sk-anc-tether-src').setData(lineGeo);
            else {
              mapa.addSource('sk-anc-tether-src', { type: 'geojson', data: lineGeo });
              mapa.addLayer({ id: 'sk-anc-tether', type: 'line', source: 'sk-anc-tether-src', paint: { 'line-color': '#ffffff', 'line-width': 1.5, 'line-dasharray': [2, 2] } });
            }
          }

          if (d > r) {
            setCircleColor(true);
            statusEl.style.borderColor = '#e03131';
            statusEl.innerHTML = `<div style="color:#f03e3e;font-weight:700;">🚨 ALARM! ZERWANIE KOTWICY!</div><div style="color:#fff;">Odległość: <b>${d} m</b> (limit ${r} m)</div>`;
            if (!alarmMuted && !isAlarm) {
              isAlarm = true;
              flashEl.style.display = 'block';
              playAlarmBeep();
              alarmTimer = setInterval(playAlarmBeep, 900);
              if (navigator.vibrate) navigator.vibrate([500, 200, 500]);
              mainBtn.style.background = '#e03131';
              mainBtn.style.borderColor = '#f03e3e';
              mainBtn.textContent = '🔕 Wyłącz alarm';
            }
          } else {
            alarmMuted = false;
            stopAlarmEffects();
            setCircleColor(false);
            statusEl.style.borderColor = '#2b3340';
            mainBtn.style.background = '#2f9e44';
            mainBtn.style.borderColor = '#40c057';
            mainBtn.textContent = '🛡️ Włącz strażnika';
            statusEl.innerHTML = `<span style="color:#51cf66;font-weight:700;">🟢 Bezpiecznie: ${d} m / ${r} m</span> <span style="color:#b0b8c4;">(GPS ±${acc} m)</span>`;
          }
        },
        () => { statusEl.innerHTML = `<span style="color:#ff922b;">⚠️ Utracono sygnał GPS podczas monitorowania!</span>`; },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
      );
    };

    box.querySelector('#aw-stop').onclick = () => {
      stopAll(mapa);
      ancPos = null;
      statusEl.style.borderColor = '#2b3340';
      statusEl.textContent = '⏹️ Strażnik zatrzymany. Wyczyszczono.';
      mainBtn.style.background = '#2f9e44';
      mainBtn.style.borderColor = '#40c057';
      mainBtn.textContent = '🛡️ Włącz strażnika';
      };
  };
})();
// === MODUŁ 7: REJESTRATOR REC I LOGBOOK Z WYKRESEM PRĘDKOŚCI ===
// === MODUŁ 7: REJESTRATOR REC I LOGBOOK Z WYKRESEM PRĘDKOŚCI ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'logbook');
  if (!mod) return;

  const toRad = d => (d * Math.PI) / 180;
  function distNm(p1, p2) {
    const R = 3440.065;
    const dLat = toRad(p2[1] - p1[1]), dLon = toRad(p2[0] - p1[0]);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function calcCog(p1, p2) {
    const dLon = toRad(p2[0] - p1[0]);
    const y = Math.sin(dLon) * Math.cos(toRad(p2[1]));
    const x = Math.cos(toRad(p1[1])) * Math.sin(toRad(p2[1])) - Math.sin(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.cos(dLon);
    return (Math.round((Math.atan2(y, x) * 180) / Math.PI) + 360) % 360;
  }

  let recWatch = null, recTimer = null, isRec = false, startTs = 0;
  let trackPts = [], totalNm = 0, maxSog = 0, curSog = 0, curCog = null;
  let startWeather = 'Brak danych pogody', onTickUI = null;

  const fab = document.createElement('button');
  fab.id = 'sk-rec-fab';
  fab.type = 'button';
  fab.style.cssText = 'position:fixed;bottom:54px;right:12px;z-index:1004;background:#14171f;border:1.5px solid #e03131;color:#fff;border-radius:20px;padding:7px 13px;font:700 12px -apple-system,sans-serif;display:flex;align-items:center;gap:6px;box-shadow:0 4px 16px rgba(0,0,0,0.85);cursor:pointer;';
  fab.innerHTML = '<span style="width:9px;height:9px;border-radius:50%;background:#e03131;display:inline-block;"></span><span>REC</span>';
  document.body.appendChild(fab);

  function drawTrackOnMap(mapa, coords, color) {
    if (!mapa || !coords || coords.length < 2) return;
    const c = color || '#ff922b';
    const geo = { type: 'Feature', geometry: { type: 'LineString', coordinates: coords } };
    if (mapa.getSource('sk-log-src')) mapa.getSource('sk-log-src').setData(geo);
    else {
      mapa.addSource('sk-log-src', { type: 'geojson', data: geo });
      mapa.addLayer({ id: 'sk-log-line', type: 'line', source: 'sk-log-src', paint: { 'line-color': c, 'line-width': 3 } });
    }
    mapa.setPaintProperty('sk-log-line', 'line-color', c);
  }

  async function fetchStartWeather(lat, lon) {
    try {
      const q = '?latitude=' + lat.toFixed(3) + '&longitude=' + lon.toFixed(3);
      const u1 = 'https://' + ['api', 'open-meteo', 'com'].join('.') + '/v1/forecast' + q + '&current=temperature_2m,wind_speed_10m,wind_direction_10m&wind_speed_unit=kn';
      const u2 = 'https://' + ['marine-api', 'open-meteo', 'com'].join('.') + '/v1/marine' + q + '&current=wave_height';
      const [w, m] = await Promise.all([fetch(u1).then(r => r.json()), fetch(u2).then(r => r.json())]);
      const ws = Math.round(w.current && w.current.wind_speed_10m ? w.current.wind_speed_10m : 0);
      const wd = Math.round(w.current && w.current.wind_direction_10m ? w.current.wind_direction_10m : 0);
      const ta = w.current && w.current.temperature_2m != null ? Math.round(w.current.temperature_2m) + '°C' : '';
      const wh = m.current && m.current.wave_height != null ? ', fala ' + m.current.wave_height.toFixed(1) + 'm' : '';
      startWeather = ('Wiatr ' + ws + 'kt (' + wd + '°)' + wh + ' ' + ta).trim();
    } catch (e) { startWeather = 'Offline (brak pogody)'; }
  }

  function startRecording() {
    if (!navigator.geolocation) return alert('Brak obsługi GPS w przeglądarce.');
    isRec = true;
    startTs = Date.now();
    trackPts = [];
    totalNm = 0;
    maxSog = 0;
    curSog = 0;
    curCog = null;
    startWeather = 'Pobieranie pogody...';
    fab.style.background = '#e03131';

    recTimer = setInterval(() => {
      const sec = Math.floor((Date.now() - startTs) / 1000);
      const h = String(Math.floor(sec / 3600)).padStart(2, '0');
      const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      fab.innerHTML = '<span style="width:9px;height:9px;border-radius:50%;background:#fff;display:inline-block;"></span><span>STOP ' + h + ':' + m + ':' + s + '</span>';
      if (onTickUI) onTickUI();
    }, 1000);

    recWatch = navigator.geolocation.watchPosition(p => {
      const lon = p.coords.longitude;
      const lat = p.coords.latitude;
      const sog = (p.coords.speed != null && p.coords.speed >= 0) ? +(p.coords.speed * 1.94384).toFixed(1) : 0;
      const validHdg = (p.coords.heading != null && !isNaN(p.coords.heading) && p.coords.heading >= 0);
      let cog = validHdg ? Math.round(p.coords.heading) : curCog;

      if (trackPts.length === 0) {
        fetchStartWeather(lat, lon);
      } else {
        const prev = trackPts[trackPts.length - 1];
        const d = distNm([prev.lon, prev.lat], [lon, lat]);
        if (d > 0.0015) totalNm += d;
        if (!validHdg && (prev.lon !== lon || prev.lat !== lat)) {
          cog = calcCog([prev.lon, prev.lat], [lon, lat]);
        }
      }

      if (sog > maxSog) maxSog = sog;
      curSog = sog;
      curCog = cog;
      trackPts.push({ lon, lat, t: Date.now(), sog, cog });
      if (typeof map !== 'undefined') drawTrackOnMap(map, trackPts.map(x => [x.lon, x.lat]), '#ff922b');
      if (onTickUI) onTickUI();
    }, null, { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 });
  }
  function stopRecording() {
    isRec = false;
    if (recWatch !== null) { navigator.geolocation.clearWatch(recWatch); recWatch = null; }
    if (recTimer) { clearInterval(recTimer); recTimer = null; }
    fab.style.background = '#14171f';
    fab.innerHTML = '<span style="width:9px;height:9px;border-radius:50%;background:#e03131;display:inline-block;"></span><span>REC</span>';

    if (trackPts.length > 0) {
      const durSec = Math.max(1, Math.floor((Date.now() - startTs) / 1000));
      const avgSog = +(totalNm / (durSec / 3600)).toFixed(1);
      const logs = JSON.parse(localStorage.getItem('sk_logbook') || '[]');
      logs.unshift({
        id: Date.now(),
        date: new Date(startTs).toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        durSec,
        nm: +totalNm.toFixed(2),
        avgSog,
        maxSog: +maxSog.toFixed(1),
        weather: startWeather,
        pts: trackPts
      });
      localStorage.setItem('sk_logbook', JSON.stringify(logs.slice(0, 25)));
    }
    if (onTickUI) onTickUI();
  }

  fab.onclick = () => (isRec ? stopRecording() : startRecording());

  function buildSpeedChartSVG(pts) {
    if (!pts || pts.length < 2) return '<div style="font-size:10px;color:#8b949e;text-align:center;padding:12px 0;">Zbyt mało punktów GPS do wyrysowania wykresu prędkości.</div>';
    const W = 268, H = 68;
    const maxV = Math.max(5, ...pts.map(p => p.sog));
    const coords = pts.map((p, i) => {
      const x = (i / (pts.length - 1)) * W;
      const y = H - 6 - ((p.sog / maxV) * (H - 14));
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="' + H + '" style="background:#0d1017;border:1px solid #2b3340;border-radius:6px;display:block;">' +
      '<line x1="0" y1="' + (H / 2) + '" x2="' + W + '" y2="' + (H / 2) + '" stroke="#2b3340" stroke-dasharray="3,3" stroke-width="0.8"/>' +
      '<polygon points="0,' + H + ' ' + coords + ' ' + W + ',' + H + '" fill="rgba(56,189,248,0.18)"/>' +
      '<polyline points="' + coords + '" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<text x="4" y="11" fill="#b0b8c4" font-size="8" font-family="monospace">MAX ' + maxV.toFixed(1) + ' kt</text>' +
      '<text x="4" y="' + (H - 3) + '" fill="#8b949e" font-size="8" font-family="monospace">0 kt</text>' +
    '</svg>';
  }

  function exportTrackGPX(log) {
    const iso = new Date(log.id).toISOString();
    const trkpts = log.pts.map(p =>
      '<trkpt lat="' + p.lat.toFixed(6) + '" lon="' + p.lon.toFixed(6) + '"><time>' + new Date(p.t).toISOString() + '</time><speed>' + (p.sog / 1.94384).toFixed(2) + '</speed></trkpt>'
    ).join('');
    const xml = '<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="NawiPlaner" xmlns="http://topografix.com"><trk><name>Rejs_' + iso.slice(0, 10) + '</name><trkseg>' + trkpts + '</trkseg></trk></gpx>';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([xml], { type: 'application/gpx+xml' }));
    a.download = 'logbook_' + iso.slice(0, 10) + '.gpx';
    a.click();
  }

  mod.onClose = () => { onTickUI = null; };
  mod.render = (box, mapa) => {
    let selectedLog = null;

    function renderUI() {
      const logs = JSON.parse(localStorage.getItem('sk_logbook') || '[]');
      const sec = isRec ? Math.floor((Date.now() - startTs) / 1000) : 0;
      const fmtDur = s => String(Math.floor(s / 3600)).padStart(2, '0') + ':' + String(Math.floor((s % 3600) / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      const activePts = isRec ? trackPts : (selectedLog ? selectedLog.pts : (logs[0] && logs[0].pts ? logs[0].pts : []));

      box.innerHTML =
        '<div class="sk-card" style="border-color:' + (isRec ? '#e03131' : '#2b3340') + ';">' +
          '<div class="sk-card-hdr">' +
            '<span>' + (isRec ? '🔴 NAGRYWANIE TRASY' : '⏱️ Rejestrator Rejsu') + '</span>' +
            '<span style="font-family:monospace;color:' + (isRec ? '#ff922b' : '#b0b8c4') + ';">' + fmtDur(sec) + '</span>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;text-align:center;margin-bottom:6px;">' +
                       '<div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px;"><div style="font-size:9px;color:#b0b8c4;">Dystans</div><div style="font-weight:700;font-size:12px;color:#51cf66;">' + totalNm.toFixed(2) + ' NM</div></div>' +
            '<div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px;"><div style="font-size:9px;color:#b0b8c4;">SOG / Max</div><div style="font-weight:700;font-size:12px;color:#38bdf8;">' + curSog.toFixed(1) + ' / ' + maxSog.toFixed(1) + ' kt</div></div>' +
            '<div style="background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:4px;"><div style="font-size:9px;color:#b0b8c4;">Kurs COG</div><div style="font-weight:700;font-size:12px;color:#ffffff;">' + (curCog !== null ? String(curCog).padStart(3, '0') + '°' : '---°') + '</div></div>' +
          '</div>' +
          '<button id="lb-rec-btn" class="sk-btn-pri" style="width:100%;background:' + (isRec ? '#e03131' : '#2f9e44') + ';border-color:' + (isRec ? '#f03e3e' : '#40c057') + ';">' +
            (isRec ? '⏹️ Zakończ i zapisz rejs w Logbooku' : '🔴 Rozpocznij nagrywanie trasy (REC)') +
          '</button>' +
        '</div>' +
        '<div class="sk-card">' +
          '<div class="sk-card-hdr"><span>📈 Wykres prędkości (SOG)</span><span style="font-size:9px;color:#b0b8c4;">' + (isRec ? 'Na żywo' : (selectedLog ? selectedLog.date : 'Ostatni rejs')) + '</span></div>' +
          buildSpeedChartSVG(activePts) +
        '</div>' +
        '<div class="sk-card" style="margin-bottom:0;">' +
          '<div class="sk-card-hdr"><span>📖 Historia rejsów (' + logs.length + ')</span></div>' +
          (logs.length === 0 ? '<div style="color:#8b949e;font-size:10px;">Brak zapisanych rejsów. Kliknij REC przed wypłynięciem.</div>' :
            logs.map((l, idx) =>
              '<div style="padding:5px 0;border-bottom:1px solid #242b38;font-size:10px;">' +
                '<div style="display:flex;justify-content:space-between;font-weight:700;color:#ffffff;"><span>' + l.date + '</span><span style="color:#51cf66;">' + l.nm + ' NM · ' + fmtDur(l.durSec) + '</span></div>' +
                '<div style="color:#b0b8c4;margin:2px 0;">Śr. ' + l.avgSog + ' kt (Max ' + l.maxSog + ' kt) · ' + l.weather + '</div>' +
                '<div style="display:flex;gap:4px;margin-top:3px;">' +
                  '<button class="sk-btn-sec lb-show" data-i="' + idx + '" style="padding:2px 6px;font-size:9px;">🗺️ Pokaż na mapie</button>' +
                  '<button class="sk-btn-sec lb-gpx" data-i="' + idx + '" style="padding:2px 6px;font-size:9px;">📥 GPX</button>' +
                  '<button class="sk-btn-sec lb-del" data-i="' + idx + '" style="padding:2px 6px;font-size:9px;color:#ff6b6b;">✕</button>' +
                '</div>' +
              '</div>'
            ).join('')) +
        '</div>';

      box.querySelector('#lb-rec-btn').onclick = () => (isRec ? stopRecording() : startRecording());
      box.querySelectorAll('.lb-show').forEach(b => b.onclick = () => {
        selectedLog = logs[b.dataset.i];
        if (mapa && selectedLog && selectedLog.pts && selectedLog.pts.length) {
          const coords = selectedLog.pts.map(p => [p.lon, p.lat]);
          drawTrackOnMap(mapa, coords, '#38bdf8');
          mapa.flyTo({ center: coords[0], zoom: 13 });
        }
        renderUI();
      });
      box.querySelectorAll('.lb-gpx').forEach(b => b.onclick = () => exportTrackGPX(logs[b.dataset.i]));
      box.querySelectorAll('.lb-del').forEach(b => b.onclick = () => {
        logs.splice(b.dataset.i, 1);
        localStorage.setItem('sk_logbook', JSON.stringify(logs));
        renderUI();
      });
    }
    onTickUI = renderUI;
    renderUI();
  };
})();

// === MODUŁ 8: MOB (CZŁOWIEK ZA BURTĄ) + MAYDAY / PAN-PAN + ŚCIĄGA UKF ===
// === MODUŁ 8: MOB (CZŁOWIEK ZA BURTĄ) + MAYDAY / PAN-PAN (PL/EN) + ŚCIĄGA UKF ===
(function () {
  const mod = window.SKIPPER_MODULES && window.SKIPPER_MODULES.find(m => m.id === 'mob-mayday');
  if (!mod) return;

  const toRad = d => (d * Math.PI) / 180;
  const toDeg = r => (r * 180) / Math.PI;

  function navVec(p1, p2) {
    const R = 3440.065;
    const dLat = toRad(p2[1] - p1[1]), dLon = toRad(p2[0] - p1[0]);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.sin(dLon / 2) ** 2;
    const dist = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const y = Math.sin(dLon) * Math.cos(toRad(p2[1]));
    const x = Math.cos(toRad(p1[1])) * Math.sin(toRad(p2[1])) - Math.sin(toRad(p1[1])) * Math.cos(toRad(p2[1])) * Math.cos(dLon);
    return { dist, brg: (Math.round(toDeg(Math.atan2(y, x))) + 360) % 360 };
  }

  function movePt(pt, brgDeg, distNm) {
    const a = toRad(brgDeg);
    return [
      pt[0] + (distNm * Math.sin(a)) / (60 * Math.cos(toRad(pt[1]))),
      pt[1] + (distNm * Math.cos(a)) / 60
    ];
  }

  function fmtDM(lat, lon) {
    const f = (v, p, n) => {
      const a = Math.abs(v), d = Math.floor(a), m = ((a - d) * 60).toFixed(3).padStart(6, '0');
      return String(d).padStart(p === 'E' ? 3 : 2, '0') + '° ' + m + "' " + (v >= 0 ? p : n);
    };
    return f(lat, 'N', 'S') + ', ' + f(lon, 'E', 'W');
  }

  let mobStartPt = null, mobTs = 0, mobTimer = null, mobWatch = null;
  let boatPos = null, driftSpd = 0.4, driftDir = 90;
  let mobMarker = null, datumMarker = null;

  function clearMobMap(mapa) {
    if (mobMarker) { mobMarker.remove(); mobMarker = null; }
    if (datumMarker) { datumMarker.remove(); datumMarker = null; }
    if (!mapa) return;
    ['sk-mob-ret', 'sk-mob-drift'].forEach(l => { if (mapa.getLayer(l)) mapa.removeLayer(l); });
    if (mapa.getSource('sk-mob-src')) mapa.removeSource('sk-mob-src');
  }

  function updateMobMap(mapa, curDatum) {
    if (!mapa || !mobStartPt) return;
    if (!mobMarker) {
      const el = document.createElement('div');
      el.style.cssText = 'background:#e03131;border:2px solid #fff;color:#fff;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font:800 9px sans-serif;box-shadow:0 0 12px #e03131;';
      el.textContent = 'MOB';
      mobMarker = new maplibregl.Marker({ element: el }).setLngLat(mobStartPt).addTo(mapa);
    } else mobMarker.setLngLat(mobStartPt);

    if (!datumMarker) {
      const del = document.createElement('div');
      del.style.cssText = 'background:#ff922b;border:1.5px solid #fff;color:#000;border-radius:50%;width:14px;height:14px;box-shadow:0 0 8px #ff922b;';
      datumMarker = new maplibregl.Marker({ element: del }).setLngLat(curDatum).addTo(mapa);
    } else datumMarker.setLngLat(curDatum);

    const features = [
      { type: 'Feature', properties: { k: 'd' }, geometry: { type: 'LineString', coordinates: [mobStartPt, curDatum] } }
    ];
    if (boatPos) {
      features.push({ type: 'Feature', properties: { k: 'r' }, geometry: { type: 'LineString', coordinates: [boatPos, curDatum] } });
    }
    const fc = { type: 'FeatureCollection', features };
    if (mapa.getSource('sk-mob-src')) mapa.getSource('sk-mob-src').setData(fc);
    else {
      mapa.addSource('sk-mob-src', { type: 'geojson', data: fc });
      mapa.addLayer({ id: 'sk-mob-drift', type: 'line', source: 'sk-mob-src', filter: ['==', 'k', 'd'], paint: { 'line-color': '#ff922b', 'line-width': 2, 'line-dasharray': [2, 2] } });
      mapa.addLayer({ id: 'sk-mob-ret', type: 'line', source: 'sk-mob-src', filter: ['==', 'k', 'r'], paint: { 'line-color': '#38bdf8', 'line-width': 3 } });
    }
  }
  async function autoFetchDrift(lat, lon) {
    try {
      const u = 'https://' + ['api', 'open-meteo', 'com'].join('.') + '/v1/forecast?latitude=' + lat.toFixed(3) + '&longitude=' + lon.toFixed(3) + '&current=wind_speed_10m,wind_direction_10m&wind_speed_unit=kn';
      const w = await fetch(u).then(r => r.json());
      if (w.current && w.current.wind_speed_10m != null) {
        driftSpd = +(w.current.wind_speed_10m * 0.03).toFixed(2);
        driftDir = (Math.round(w.current.wind_direction_10m) + 180) % 360;
      }
    } catch (e) {}
  }

  mod.onClose = () => {
    if (mobTimer) { clearInterval(mobTimer); mobTimer = null; }
    if (mobWatch !== null) { navigator.geolocation.clearWatch(mobWatch); mobWatch = null; }
  };

  mod.render = (box, mapa) => {
    const savedName = localStorage.getItem('sk_vhf_name') || '';
    const savedMmsi = localStorage.getItem('sk_vhf_mmsi') || '';
    const c = mapa ? mapa.getCenter() : { lat: 54.52, lng: 18.55 };
    let curRef = [c.lng, c.lat];

    box.innerHTML =
      '<div style="display:flex;gap:4px;margin-bottom:6px;">' +
        '<button id="tb-mob" class="sk-tab active" style="flex:1;">🆘 MOB / Dryf</button>' +
        '<button id="tb-mayday" class="sk-tab" style="flex:1;">📻 MAYDAY / UKF</button>' +
      '</div>' +
      '<div id="pane-mob">' +
        '<div class="sk-card" style="border-color:#e03131;">' +
          '<div class="sk-card-hdr"><span>🚨 CZŁOWIEK ZA BURTĄ (MOB)</span><span id="mob-clk" style="color:#ff922b;font-family:monospace;">00:00</span></div>' +
          '<button id="mob-trigger" class="sk-btn-pri" style="width:100%;padding:9px;font-size:12px;margin-bottom:6px;">🆘 ZAZNACZ POZYCJĘ MOB TERAZ</button>' +
          '<div id="mob-readout" style="display:none;background:#14171f;border:1px solid #2b3340;border-radius:6px;padding:6px;margin-bottom:6px;">' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;text-align:center;">' +
              '<div><div style="font-size:9px;color:#b0b8c4;">KURS POWROTNY</div><div id="mob-brg" style="font-size:16px;font-weight:800;color:#38bdf8;">---°</div></div>' +
              '<div><div style="font-size:9px;color:#b0b8c4;">DYSTANS (Z DRYFEM)</div><div id="mob-dst" style="font-size:16px;font-weight:800;color:#51cf66;">-- m</div></div>' +
            '</div>' +
            '<div id="mob-pos-txt" style="font-size:9px;color:#b0b8c4;margin-top:4px;text-align:center;"></div>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">' +
            '<div><span class="sk-lbl">Prędk. dryfu (kt)</span><input id="mob-dspd" type="number" step="0.1" value="' + driftSpd + '" class="sk-inp"></div>' +
            '<div><span class="sk-lbl">Kierunek dryfu (°)</span><input id="mob-ddir" type="number" min="0" max="360" value="' + driftDir + '" class="sk-inp"></div>' +
          '</div>' +
          '<button id="mob-clr" class="sk-btn-sec" style="width:100%;margin-top:6px;padding:4px;font-size:10px;">✕ Zakończ alarm i wyczyść mapę</button>' +
        '</div>' +
      '</div>' +
      '<div id="pane-mayday" style="display:none;">' +
        '<div class="sk-card">' +
          '<div class="sk-card-hdr"><span>📻 Generator wezwania (Kanał 16)</span></div>' +
          '<div style="display:grid;grid-template-columns:1.3fr 1fr;gap:4px;margin-bottom:4px;">' +
            '<div><span class="sk-lbl">Nazwa jachtu</span><input id="vhf-name" class="sk-inp" placeholder="np. S/Y POLARIS" value="' + savedName + '"></div>' +
            '<div><span class="sk-lbl">Znak / MMSI</span><input id="vhf-mmsi" class="sk-inp" placeholder="np. 261001234" value="' + savedMmsi + '"></div>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:4px;">' +
            '<button id="btn-mayday" class="sk-tab active" style="padding:4px;font-size:10px;">🔴 MAYDAY (Życie)</button>' +
            '<button id="btn-pan" class="sk-tab" style="padding:4px;font-size:10px;">🟠 PAN-PAN (Pilne)</button>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;">' +
            '<button id="btn-lang-pl" class="sk-tab active" style="padding:3px;font-size:10px;">🇵🇱 Polski</button>' +
            '<button id="btn-lang-en" class="sk-tab" style="padding:3px;font-size:10px;">🇬🇧 English (IMO)</button>' +
          '</div>' +
          '<div id="vhf-script" style="background:#0d1017;border:1px solid #2b3340;border-radius:6px;padding:6px;font-family:monospace;font-size:10px;color:#ffffff;line-height:1.4;"></div>' +
        '</div>' +
        '<div class="sk-card" style="margin-bottom:0;">' +
          '<div class="sk-card-hdr"><span>🇵🇱 Ściąga UKF i Telefony Ratunkowe</span></div>' +
          '<div style="font-size:10px;line-height:1.45;color:#b0b8c4;">' +
            '• <b style="color:#fff;">Kanał 16 (156.800 MHz):</b> Wywołanie i niebezpieczeństwo<br>' +
            '• <b style="color:#fff;">VTS Zatoka Gdańska:</b> Kanał 71 (Gdynia/Gdańsk)<br>' +
            '• <b style="color:#fff;">VTS Świnoujście / Szczecin:</b> Kanał 10 / 12 / 69<br>' +
            '• <b style="color:#fff;">Kapitanaty / Mariny PL:</b> Kanał 10 lub 12' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px;">' +
            '<a href="tel:984" class="sk-btn-pri" style="text-align:center;text-decoration:none;padding:6px 4px;font-size:10px;">📞 SAR 984 (Woda)</a>' +
            '<a href="tel:+48601100100" class="sk-btn-sec" style="text-align:center;text-decoration:none;padding:6px 4px;font-size:10px;">📞 MRCK Gdynia</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    let mode = 'MAYDAY', lang = 'PL';
    const scriptEl = box.querySelector('#vhf-script');
    const updateScript = () => {
      const nm = (box.querySelector('#vhf-name').value.trim() || '[NAZWA / VESSEL]').toUpperCase();
      const mm = (box.querySelector('#vhf-mmsi').value.trim() || '[MMSI / CALLSIGN]').toUpperCase();
      localStorage.setItem('sk_vhf_name', box.querySelector('#vhf-name').value.trim());
      localStorage.setItem('sk_vhf_mmsi', box.querySelector('#vhf-mmsi').value.trim());
      const p = mobStartPt || boatPos || curRef;
      const posStr = fmtDM(p[1], p[0]);

      if (lang === 'PL') {
        if (mode === 'MAYDAY') {
          scriptEl.innerHTML = 'MAYDAY, MAYDAY, MAYDAY.<br>TU JACHT <b>' + nm + '</b>, ZNAK <b>' + mm + '</b>.<br>MAYDAY <b>' + nm + '</b>.<br>POZYCJA: <b style="color:#51cf66;">' + posStr + '</b>.<br>' + (mobStartPt ? 'CZŁOWIEK ZA BURTĄ (MOB).<br>' : 'TONIEMY / POŻAR / ZAGROŻENIE ŻYCIA.<br>') + 'POTRZEBUJĘ NATYCHMIASTOWEJ POMOCY.<br>ODBIÓR.';
        } else {
          scriptEl.innerHTML = 'PAN-PAN, PAN-PAN, PAN-PAN.<br>WSZYSTKIE STACJE (3x).<br>TU JACHT <b>' + nm + '</b>, ZNAK <b>' + mm + '</b>.<br>POZYCJA: <b style="color:#fcc419;">' + posStr + '</b>.<br>AWARIA SILNIKA / STERU. PROSZĘ O ASYSTĘ.<br>ODBIÓR.';
        }
      } else {
        if (mode === 'MAYDAY') {
          scriptEl.innerHTML = 'MAYDAY, MAYDAY, MAYDAY.<br>THIS IS <b>' + nm + '</b>, CALLSIGN / MMSI <b>' + mm + '</b>.<br>MAYDAY <b>' + nm + '</b>.<br>POSITION: <b style="color:#51cf66;">' + posStr + '</b>.<br>' + (mobStartPt ? 'PERSON OVERBOARD (MOB).<br>' : 'SINKING / FIRE / GRAVE AND IMMINENT DANGER.<br>') + 'REQUIRE IMMEDIATE ASSISTANCE.<br>OVER.';
        } else {
          scriptEl.innerHTML = 'PAN-PAN, PAN-PAN, PAN-PAN.<br>ALL STATIONS (3x).<br>THIS IS <b>' + nm + '</b>, CALLSIGN / MMSI <b>' + mm + '</b>.<br>POSITION: <b style="color:#fcc419;">' + posStr + '</b>.<br>ENGINE / STEERING FAILURE. REQUIRE ASSISTANCE.<br>OVER.';
        }
      }
    };

    box.querySelector('#tb-mob').onclick = () => {
      box.querySelector('#tb-mob').classList.add('active');
      box.querySelector('#tb-mayday').classList.remove('active');
      box.querySelector('#pane-mob').style.display = 'block';
      box.querySelector('#pane-mayday').style.display = 'none';
    };
    box.querySelector('#tb-mayday').onclick = () => {
      box.querySelector('#tb-mayday').classList.add('active');
      box.querySelector('#tb-mob').classList.remove('active');
      box.querySelector('#pane-mayday').style.display = 'block';
      box.querySelector('#pane-mob').style.display = 'none';
      updateScript();
    };
    box.querySelector('#btn-mayday').onclick = () => { mode = 'MAYDAY'; box.querySelector('#btn-mayday').classList.add('active'); box.querySelector('#btn-pan').classList.remove('active'); updateScript(); };
    box.querySelector('#btn-pan').onclick = () => { mode = 'PAN'; box.querySelector('#btn-pan').classList.add('active'); box.querySelector('#btn-mayday').classList.remove('active'); updateScript(); };
    box.querySelector('#btn-lang-pl').onclick = () => { lang = 'PL'; box.querySelector('#btn-lang-pl').classList.add('active'); box.querySelector('#btn-lang-en').classList.remove('active'); updateScript(); };
    box.querySelector('#btn-lang-en').onclick = () => { lang = 'EN'; box.querySelector('#btn-lang-en').classList.add('active'); box.querySelector('#btn-lang-pl').classList.remove('active'); updateScript(); };
    ['#vhf-name', '#vhf-mmsi'].forEach(s => box.querySelector(s).addEventListener('input', updateScript));

    function refreshMobCalc() {
      if (!mobStartPt) return;
      const elapsedHrs = (Date.now() - mobTs) / 3600000;
      const spd = Math.max(0, parseFloat(box.querySelector('#mob-dspd').value) || 0);
      const dir = parseFloat(box.querySelector('#mob-ddir').value) || 0;
      const curDatum = movePt(mobStartPt, dir, spd * elapsedHrs);
      updateMobMap(mapa, curDatum);

      const refBoat = boatPos || curRef;
      const vec = navVec(refBoat, curDatum);
      const meters = Math.round(vec.dist * 1852);
      box.querySelector('#mob-readout').style.display = 'block';
      box.querySelector('#mob-brg').textContent = String(vec.brg).padStart(3, '0') + '°';
      box.querySelector('#mob-dst').textContent = meters < 1000 ? meters + ' m' : vec.dist.toFixed(2) + ' NM';
      box.querySelector('#mob-pos-txt').textContent = 'Start MOB: ' + fmtDM(mobStartPt[1], mobStartPt[0]);
    }

    ['#mob-dspd', '#mob-ddir'].forEach(s => box.querySelector(s).addEventListener('input', refreshMobCalc));

    if (navigator.geolocation) {
      mobWatch = navigator.geolocation.watchPosition(p => {
        boatPos = [p.coords.longitude, p.coords.latitude];
        curRef = boatPos;
        refreshMobCalc();
        updateScript();
      }, null, { enableHighAccuracy: true, maximumAge: 0 });
    }

    box.querySelector('#mob-trigger').onclick = async () => {
      const startMobAt = async (pt) => {
        mobStartPt = pt;
        mobTs = Date.now();
        await autoFetchDrift(pt[1], pt[0]);
        box.querySelector('#mob-dspd').value = driftSpd;
        box.querySelector('#mob-ddir').value = driftDir;
        if (mapa) mapa.flyTo({ center: pt, zoom: 16 });
        if (mobTimer) clearInterval(mobTimer);
        mobTimer = setInterval(() => {
          const sec = Math.floor((Date.now() - mobTs) / 1000);
          box.querySelector('#mob-clk').textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
          refreshMobCalc();
        }, 1000);
        refreshMobCalc();
        updateScript();
      };

      if (boatPos) startMobAt(boatPos);
      else if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          p => startMobAt([p.coords.longitude, p.coords.latitude]),
          () => startMobAt(curRef),
          { enableHighAccuracy: true, timeout: 4000 }
        );
      } else startMobAt(curRef);
    };

    box.querySelector('#mob-clr').onclick = () => {
      mobStartPt = null;
      if (mobTimer) { clearInterval(mobTimer); mobTimer = null; }
      box.querySelector('#mob-clk').textContent = '00:00';
      box.querySelector('#mob-readout').style.display = 'none';
      clearMobMap(mapa);
    };

    updateScript();
    if (mobStartPt) refreshMobCalc();
  };
})();
