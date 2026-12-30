/* Dans la fenêtre du site, au premier chargement seulement : l'intro du site travaille sans se montrer (l'ouverture de l'application la remplace),
   et l'application est prévenue du vrai chargement, puis de l'endroit exact du logo du menu. */
const { ipcRenderer: i, contextBridge } = require('electron');

// La vue naît sur une page vide : elle ne doit pas prendre la place du vrai premier chargement (l'ouverture attendait alors 12 s)
if (process.isMainFrame && /^(https?|file):$/.test(location.protocol) && i.sendSync('ouv:premier')) {
  // L'intro du site travaillait cachée derrière l'ouverture, pour rien : on la dit déjà vue
  try {
    sessionStorage.setItem('ceamora-intro', '1');
    localStorage.setItem('ceamora-intro-done', String(Date.now()));
  } catch {}
  let dit = 0;
  let st;
  const css = '#ceamora-intro{opacity:0!important;pointer-events:none!important}ceamora-logo[wordmark]{visibility:visible!important}';
  const film = () => {
    try {
      const c = document.documentElement.style.getPropertyValue('--film').trim() || localStorage.getItem('ceamora-film');
      return /^#[0-9a-f]{6}$/i.test(c) ? c : null;
    } catch {
      return null;
    }
  };
  // Le logo que l'on voit vraiment : sur l'accueil, c'est le nom complet, et le C seul du menu est transparent
  const cadreLogo = () => {
    let choix = null;
    for (const L of document.querySelectorAll('ceamora-logo')) {
      const r = (L.shadowRoot?.querySelector('svg') || L).getBoundingClientRect();
      if (r.width <= 10 || r.top < 0 || r.top >= innerHeight || r.left < 0 || r.left >= innerWidth) continue;
      let vu = 1;
      for (let e = L; e && e.nodeType === 1; e = e.parentElement) vu *= +getComputedStyle(e).opacity;
      if (vu < 0.5) continue;
      const c = { x: r.x, y: r.y, l: r.width, h: r.height, mot: L.hasAttribute('wordmark') };
      if (c.mot) return c;
      choix ||= c;
    }
    return choix;
  };
  const pret = () => {
    if (dit) return;
    dit = 1;
    i.send('ouv:pret', { accent: film(), cible: cadreLogo() });
  };
  const suit = () => {
    st = document.createElement('style');
    st.textContent = css;
    document.documentElement.append(st);
    const vu = new WeakSet();
    const voit = () => {
      const e = document.getElementById('ceamora-intro');
      // Le menu est dessiné : l'application peut s'ouvrir. (Une minuterie attendait 2 s de plus, la page étant occupée.)
      if (!e && !dit && cadreLogo()) pret();
      if (!e || vu.has(e)) return;
      vu.add(e);
      let attend;
      const lit = () => {
        const p = +e.getAttribute('aria-valuenow') / 100 || 0;
        i.send('ouv:progres', p);
        if (p >= 1) pret();
        // l'accueil est connu (30 %) : les dernières affiches finissent d'arriver sans retenir l'ouverture
        else if (p >= 0.3) attend ||= setTimeout(pret, 1200);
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
  // page sans menu (hors ligne, retour de connexion…) : on n'attend pas plus
  const sansIntro = (ms) => () =>
    setTimeout(() => {
      if (!document.getElementById('ceamora-intro')) pret();
    }, ms);
  addEventListener('load', sansIntro(1500));
  i.once('ouv:finie', () => {
    // l'intro du site reste cachée jusqu'à ce qu'elle soit vraiment finie
    const libere = () => (document.getElementById('ceamora-intro') ? setTimeout(libere, 500) : st?.remove());
    libere();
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

/* la langue du site devient celle de la barre du haut. La page naît en français puis change : on attend qu'elle se fixe */
if (process.isMainFrame && /^https?:$/.test(location.protocol)) {
  let av = '';
  let mt;
  const suis = () => {
    clearTimeout(mt);
    mt = setTimeout(() => {
      const l = document.documentElement.lang.slice(0, 2).toLowerCase();
      if (l && l !== av) i.send('app:langue', (av = l));
    }, 1200);
  };
  addEventListener('DOMContentLoaded', () => {
    suis();
    new MutationObserver(suis).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  });
}

/* erreur de chargement dans le site : on vérifie tout de suite le réseau */
addEventListener('offline', () => i.send('app:doute'));
addEventListener('online', () => i.send('app:doute'));
