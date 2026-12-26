/* Dans la fenêtre du site, au premier chargement seulement : l'intro du site travaille sans se montrer (l'ouverture de l'application la remplace),
   et l'application est prévenue du vrai chargement, puis de l'endroit exact du logo du menu. */
const { ipcRenderer: i, contextBridge } = require('electron');

if (process.isMainFrame && i.sendSync('ouv:premier')) {
  let dit = 0;
  let st;
  const css = '#ceamora-intro{opacity:0!important}ceamora-logo[wordmark]{visibility:visible!important}';
  const film = () => {
    try {
      const c = document.documentElement.style.getPropertyValue('--film').trim() || localStorage.getItem('ceamora-film');
      return /^#[0-9a-f]{6}$/i.test(c) ? c : null;
    } catch {
      return null;
    }
  };
  const pret = () => {
    if (dit) return;
    dit = 1;
    setTimeout(() => {
      const L = document.querySelector('ceamora-logo');
      const r = L && (L.shadowRoot?.querySelector('svg') || L).getBoundingClientRect();
      const ok = r && r.width > 10 && r.top >= 0 && r.top < innerHeight;
      i.send('ouv:pret', {
        accent: film(),
        cible: ok ? { x: r.x, y: r.y, l: r.width, h: r.height, mot: L.hasAttribute('wordmark') } : null,
      });
    }, 60);
  };
  const suit = () => {
    st = document.createElement('style');
    st.textContent = css;
    document.documentElement.append(st);
    const vu = new WeakSet();
    const voit = () => {
      const e = document.getElementById('ceamora-intro');
      if (!e || vu.has(e)) return;
      vu.add(e);
      const lit = () => {
        const p = +e.getAttribute('aria-valuenow') / 100 || 0;
        i.send('ouv:progres', p);
        if (p >= 1) pret();
      };
      new MutationObserver(lit).observe(e, { attributes: true, attributeFilter: ['aria-valuenow'] });
      lit();
    };
    new MutationObserver(voit).observe(document.documentElement, { childList: true, subtree: true });
    voit();
  };
  document.documentElement
    ? suit()
    : new MutationObserver((_m, o) => {
        if (document.documentElement) {
          o.disconnect();
          suit();
        }
      }).observe(document, { childList: true });
  addEventListener('load', () =>
    setTimeout(() => {
      if (!document.getElementById('ceamora-intro')) pret();
    }, 150),
  );
  i.once('ouv:finie', () => {
    setTimeout(() => st?.remove(), document.getElementById('ceamora-intro') ? 4000 : 0);
    window.dispatchEvent(new CustomEvent('ceamora:intro-end'));
  });
}

/* Bridge desktop minimal et isolé pour la page Télécharger, les mises à jour et le lecteur */
if (process.isMainFrame && location.protocol !== 'file:') {
  contextBridge.exposeInMainWorld('ceamoraDesktop', {
    isDesktop: true,
    platform: process.platform,
    getInfo: () => i.invoke('desktop:info'),
    checkForUpdates: () => i.invoke('desktop:check-updates'),
    openMesVideos: () => i.send('desktop:open-videos'),
    setPlaybackState: (playing) => i.send('desktop:playback-state', Boolean(playing)),
    installUpdateNow: () => i.send('desktop:install-update'),
    logoutCleanCache: () => i.invoke('desktop:logout-clean'),
    onUpdateReady: (fn) => {
      if (typeof fn === 'function') {
        i.on('desktop:update-ready', (_e, info) => fn(info));
      }
    },
    onPromptRating: (fn) => {
      if (typeof fn === 'function') {
        i.on('desktop:prompt-rating', () => fn());
      }
    },
    onAuthCode: (fn) => {
      if (typeof fn === 'function') {
        i.on('desktop:auth-code', (_e, code) => fn(String(code || '')));
      }
    },
    onMediaKey: (fn) => {
      if (typeof fn === 'function') {
        i.on('desktop:media-key', (_e, cmd) => fn(String(cmd || '')));
      }
    },
  });
}

/* l'écran hors ligne de l'application, et lui seul, reçoit ces fonctions */
if (process.isMainFrame && location.protocol === 'file:' && /\/hors-ligne\.html$/.test(decodeURIComponent(location.pathname))) {
  const { webUtils } = require('electron');
  const d = (n, ...a) => i.invoke('app:' + n, ...a);
  contextBridge.exposeInMainWorld('ceamoraApp', {
    infos: () => d('infos'),
    reessaie: () => d('reessaie'),
    entre: () => d('entre'),
    surReseau: (f) => {
      i.on('app:reseau', (_e, v) => f(!!v));
    },
    videos: {
      liste: () => d('v:liste'),
      choisis: () => d('v:choisis'),
      ajoute: (F) =>
        d(
          'v:ajoute',
          [...F]
            .map((x) => {
              try {
                return webUtils.getPathForFile(x);
              } catch {
                return '';
              }
            })
            .filter(Boolean),
        ),
      retire: (x) => d('v:retire', x),
      retrouve: (x) => d('v:retrouve', x),
      montre: (x) => d('v:montre', x),
      note: (x, n) => d('v:note', x, n),
    },
  });
}

/* éviter les conflits Service Worker vs copie.js dans Electron */
if (process.isMainFrame && location.protocol !== 'file:') {
  try {
    window.addEventListener('load', () => {
      if (navigator.serviceWorker?.getRegistrations) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
          for (const reg of regs) reg.unregister().catch(() => {});
        }).catch(() => {});
      }
    });
  } catch {}
}

/* erreur de chargement dans le site : on vérifie tout de suite le réseau */
addEventListener('offline', () => i.send('app:doute'));
addEventListener('online', () => i.send('app:doute'));
