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
