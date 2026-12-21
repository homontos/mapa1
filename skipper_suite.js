window.SKIPPER_MODULES = [
  { id: 'planer-rejsu', icon: '🧭', title: '1. Planer Trasy + Symulacja Pogody' },
  { id: 'paliwo-zasieg', icon: '⛽', title: '2. Bilans Paliwa i Zasięg (1/3)' },
  { id: 'okno-pogodowe', icon: '🌊', title: '3. Okno Pogodowe 48h + Hipotermia' },
  { id: 'porty-pl', icon: '⚓', title: '4. Porty i Schronienia Wybrzeża PL' },
  { id: 'mayday-ukf', icon: '📻', title: '5. Generator MAYDAY + Kanały UKF PL' },
  { id: 'sar-patterns', icon: '🛟', title: '6. Wzory Poszukiwań SAR + GPX' },
  { id: 'colreg-lights', icon: '💡', title: '7. Ściąga COLREG (Światła)' },
  { id: 'signals-iala-bft', icon: '🔊', title: '8. Dźwięki, IALA, Beaufort' },
  { id: 'nav-calc', icon: '🧮', title: '9. Kalkulator Nawigacyjny' }
];

(function () {
  const st = document.createElement('style');
  st.textContent = `
    #sk-sub { position:fixed; z-index:1005; display:none; flex-direction:column; gap:3px; background:rgba(15,23,42,0.95); border:1px solid rgba(148,163,184,0.25); border-radius:10px; padding:4px; box-shadow:0 8px 30px rgba(0,0,0,0.6); max-height:82vh; overflow-y:auto; }
    #sk-sub.open { display:flex; }
    .sk-b { width:34px; height:34px; border:none; border-radius:7px; background:transparent; color:#e2e8f0; font-size:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
    .sk-b:hover { background:rgba(56,189,248,0.2); }
    .sk-b.active { background:#38bdf8; color:#0b0f19; }
    #sk-win { position:fixed; top:12px; left:98px; z-index:1010; width:350px; max-width:calc(100vw - 110px); max-height:calc(100vh - 50px); background:rgba(15,23,42,0.96); border:1px solid rgba(148,163,184,0.28); border-radius:12px; box-shadow:0 12px 40px rgba(0,0,0,0.7); color:#e2e8f0; display:none; flex-direction:column; overflow:hidden; font-family:sans-serif; }
    #sk-win.open { display:flex; }
    .sk-wh { display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border-bottom:1px solid rgba(148,163,184,0.2); background:rgba(11,15,25,0.6); font-size:13px; font-weight:bold; }
    .sk-wc { background:none; border:none; color:#94a3b8; font-size:18px; cursor:pointer; }
    .sk-wb { padding:12px; overflow-y:auto; font-size:12px; }
    .sk-pill, .sk-tab { background:transparent; border:1px solid rgba(148,163,184,0.3); color:#cbd5e1; border-radius:6px; padding:5px 8px; font-size:11px; cursor:pointer; }
    .sk-tab.active { background:#38bdf8; color:#0b0f19; border-color:#38bdf8; font-weight:bold; }
    .sk-inp { width:100%; box-sizing:border-box; background:rgba(15,23,42,0.9); border:1px solid rgba(148,163,184,0.3); color:#f8fafc; border-radius:6px; padding:5px 7px; font-size:12px; margin-top:2px; }
    .sk-card { background:rgba(30,41,59,0.75); border:1px solid rgba(148,163,184,0.2); border-radius:8px; padding:8px 10px; margin-bottom:7px; }
    @media (max-width:768px) { .sk-b { width:30px; height:30px; font-size:15px; } #sk-win { left:84px; width:calc(100vw - 92px); } }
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
    hub.style.cssText = sar.style.cssText + ';font-size:16px;';
    hub.title = 'Narzędzia Sternika';
    hub.textContent = '⛴️';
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
      b.textContent = m.icon;
      b.onclick = () => {
        if (active === m) return close();
        close();
        active = m;
        b.classList.add('active');
        document.getElementById('sk-wt').textContent = m.icon + ' ' + m.title;
        const body = document.getElementById('sk-wb');
        body.innerHTML = '<div style="color:#94a3b8;">Slot gotowy — czekam na kod modułu.</div>';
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
