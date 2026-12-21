/**
 * skipper_suite.js
 * Modułowy Panel Sternika / Operatora Łodzi
 * Automatycznie podpina ikonkę ⛴️ pod przyciskiem SAR w lewym pasku
 * i rozwija drugą pionową kolumnę z modułami.
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. LISTA MODUŁÓW (tutaj będziemy po kolei dopisywać kolejne ikonki i funkcje)
  // =========================================================================
  const SKIPPER_MODULES = [
    {
      id: 'planer-rejsu',
      icon: '🧭',
      title: 'Planer Rejsu i Pogody',
      render: (container, mapa) => {
        container.innerHTML = `<div style="color:#94a3b8;font-size:12px;">Gotowe pod rozbudowę — tutaj dodamy planer trasy z symulacją pogody i paliwa.</div>`;
      },
      onClose: (mapa) => {}
    }
    // Kolejne ikonki i funkcje dopiszemy tutaj!
  ];

  // =========================================================================
  // 2. STYLE CSS (dopasowane do ciemnego motywu Twoich pasków)
  // =========================================================================
  function dodajStyle() {
    if (document.getElementById('skipper-suite-css')) return;
    const style = document.createElement('style');
    style.id = 'skipper-suite-css';
    style.textContent = `
      #skipper-subbar {
        position: fixed;
        z-index: 1005;
        display: none;
        flex-direction: column;
        gap: 4px;
        background: rgba(15, 23, 42, 0.94);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(148, 163, 184, 0.25);
        border-radius: 10px;
        padding: 4px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.55);
      }
      #skipper-subbar.open {
        display: flex;
      }
      .sk-sub-btn {
        width: 34px;
        height: 34px;
        border: none;
        border-radius: 7px;
        background: transparent;
        color: #e2e8f0;
        font-size: 16px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s, transform 0.1s;
      }
      .sk-sub-btn:hover {
        background: rgba(56, 189, 248, 0.18);
      }
      .sk-sub-btn.active {
        background: #38bdf8;
        color: #0b0f19;
      }
      #skipper-window {
        position: fixed;
        top: 12px;
        left: 98px;
        z-index: 1010;
        width: 340px;
        max-width: calc(100vw - 110px);
        max-height: calc(100vh - 50px);
        background: rgba(15, 23, 42, 0.95);
        backdrop-filter: blur(14px);
        border: 1px solid rgba(148, 163, 184, 0.25);
        border-radius: 12px;
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.65);
        color: #e2e8f0;
        display: none;
        flex-direction: column;
        overflow: hidden;
        font-family: sans-serif;
      }
      #skipper-window.open {
        display: flex;
      }
      .sk-win-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 12px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.2);
        background: rgba(11, 15, 25, 0.5);
        font-size: 13px;
        font-weight: bold;
      }
      .sk-win-close {
        background: none;
        border: none;
        color: #94a3b8;
        font-size: 18px;
        cursor: pointer;
        line-height: 1;
        padding: 0 4px;
      }
      .sk-win-close:hover {
        color: #f87171;
      }
      .sk-win-body {
        padding: 12px;
        overflow-y: auto;
        font-size: 12px;
      }
      @media (max-width: 768px) {
        .sk-sub-btn { width: 30px; height: 30px; font-size: 15px; }
        #skipper-window { left: 84px; width: calc(100vw - 92px); }
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================================
  // 3. ZNALEZIENIE PRZYCISKU SAR W LEWYM PASKU I WSTAWIENIE IKONKI ⛴️
  // =========================================================================
  function znajdzPrzyciskSar() {
    // Szuka przycisku po title/id związanym z SAR / dryfem / kołem ratunkowym
    const przyciski = Array.from(document.querySelectorAll('button'));
    return przyciski.find(b => {
      const txt = ((b.id || '') + ' ' + (b.title || '') + ' ' + (b.getAttribute('aria-label') || '')).toLowerCase();
      return txt.includes('sar') || txt.includes('dryf') || txt.includes('znos');
    });
  }

  function inicjujPanelSternika() {
    if (document.getElementById('btn-skipper-hub')) return;

    const sarBtn = znajdzPrzyciskSar();
    if (!sarBtn || !sarBtn.parentElement) {
      // Jeśli skrypty jeszcze budują pasek, spróbuj ponownie za 300 ms
      setTimeout(inicjujPanelSternika, 300);
      return;
    }

    dodajStyle();

    // Tworzymy ikonkę ⛴️ kopiując klasy i styl z przycisku SAR
    const hubBtn = document.createElement('button');
    hubBtn.id = 'btn-skipper-hub';
    hubBtn.type = 'button';
    hubBtn.className = sarBtn.className;
    hubBtn.title = 'Narzędzia Sternika';
    hubBtn.style.cssText = sarBtn.style.cssText;
    hubBtn.style.fontSize = '16px';
    hubBtn.textContent = '⛴️';

    // Wstawiamy dokładnie POD przyciskiem SAR
    sarBtn.insertAdjacentElement('afterend', hubBtn);

    // Tworzymy drugą pionową kolumnę ikonek
    const subBar = document.createElement('div');
    subBar.id = 'skipper-subbar';
    document.body.appendChild(subBar);

    // Tworzymy okno robocze modułu
    const win = document.createElement('div');
    win.id = 'skipper-window';
    win.innerHTML = `
      <div class="sk-win-head">
        <span id="sk-win-title"></span>
        <button type="button" class="sk-win-close" id="sk-win-close">&times;</button>
      </div>
      <div class="sk-win-body" id="sk-win-body"></div>
    `;
    document.body.appendChild(win);

    const winTitle = document.getElementById('sk-win-title');
    const winBody = document.getElementById('sk-win-body');
    const winClose = document.getElementById('sk-win-close');
    let aktywnyId = null;

    function zamknijModul() {
      if (aktywnyId) {
        const mod = SKIPPER_MODULES.find(m => m.id === aktywnyId);
        if (mod && typeof mod.onClose === 'function' && typeof map !== 'undefined') {
          mod.onClose(map);
        }
        aktywnyId = null;
      }
      win.classList.remove('open');
      subBar.querySelectorAll('.sk-sub-btn').forEach(b => b.classList.remove('active'));
    }

    function otworzModul(mod) {
      if (aktywnyId === mod.id) {
        zamknijModul();
        return;
      }
      zamknijModul();
      aktywnyId = mod.id;

      const btn = subBar.querySelector(`[data-sk-id="${mod.id}"]`);
      if (btn) btn.classList.add('active');

      winTitle.textContent = `${mod.icon} ${mod.title}`;
      winBody.innerHTML = '';
      win.classList.add('open');

      if (typeof mod.render === 'function') {
        mod.render(winBody, typeof map !== 'undefined' ? map : null);
      }
    }

    // Generujemy przyciski modułów w drugiej kolumnie
    SKIPPER_MODULES.forEach(mod => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sk-sub-btn';
      b.dataset.skId = mod.id;
      b.title = mod.title;
      b.textContent = mod.icon;
      b.addEventListener('click', () => otworzModul(mod));
      subBar.appendChild(b);
    });

    // Pozycjonowanie drugiej kolumny dokładnie obok lewego paska
    function ustawPozycjePaska() {
      const rect = sarBtn.parentElement.getBoundingClientRect();
      subBar.style.left = (rect.right + 6) + 'px';
      subBar.style.top = (rect.top + rect.height / 2) + 'px';
      subBar.style.transform = 'translateY(-50%)';
    }

    hubBtn.addEventListener('click', () => {
      ustawPozycjePaska();
      const otwarte = subBar.classList.toggle('open');
      hubBtn.classList.toggle('active', otwarte);
      if (!otwarte) zamknijModul();
    });

    winClose.addEventListener('click', zamknijModul);
    window.addEventListener('resize', () => {
      if (subBar.classList.contains('open')) ustawPozycjePaska();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(inicjujPanelSternika, 400));
  } else {
    setTimeout(inicjujPanelSternika, 400);
  }
})();
