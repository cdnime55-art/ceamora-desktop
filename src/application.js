/* Assemble le tout : barre 40px, WebContentsView, ouverture, site, copie locale, réseau, Mes vidéos, raccourcis, veille, mises à jour. */
const {
  app,
  BrowserWindow,
  WebContentsView,
  ipcMain,
  protocol,
  session,
  screen,
  shell,
  globalShortcut,
  powerSaveBlocker,
  Menu,
  nativeImage,
} = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const videos = require('./videos.js');
const Copie = require('./copie.js');
const Reseau = require('./reseau.js');
const Langues = require('./langues.js');
const { ouvre } = require('./ouverture.js');

let autoUpdater = null;
try {
  autoUpdater = require('electron-updater').autoUpdater;
} catch {
  autoUpdater = null;
}

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'ceamora-media',
    privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true },
  },
]);

const BAR_HEIGHT = 40;
const DAY_KEY = () => new Date().toISOString().slice(0, 10);

function readSettingsSafe(regPath) {
  try {
    const parsed = JSON.parse(fs.readFileSync(regPath, 'utf8'));
    if (parsed && typeof parsed === 'object') return parsed;
  } catch {
    // Recover silently from missing or corrupt settings file
    try {
      if (fs.existsSync(regPath)) fs.unlinkSync(regPath);
    } catch {}
  }
  return {};
}

function resolveWindowBounds(saved) {
  const displays = screen.getAllDisplays();
  const primary = screen.getPrimaryDisplay().workArea;
  const fallbackW = Math.min(1360, primary.width - 60);
  const fallbackH = Math.min(860, primary.height - 50);
  const fallback = {
    x: Math.round(primary.x + (primary.width - fallbackW) / 2),
    y: Math.round(primary.y + (primary.height - fallbackH) / 2),
    width: fallbackW,
    height: fallbackH,
  };

  if (!saved || typeof saved.width !== 'number' || typeof saved.height !== 'number') {
    return fallback;
  }

  const w = Math.max(420, Math.round(saved.width));
  const h = Math.max(520, Math.round(saved.height));
  const x = Math.round(saved.x ?? fallback.x);
  const y = Math.round(saved.y ?? fallback.y);

  const visibleOnSomeDisplay = displays.some((d) => {
    const wa = d.workArea;
    return x + w > wa.x + 80 && x < wa.x + wa.width - 80 && y + h > wa.y + 40 && y < wa.y + wa.height - 40;
  });

  if (!visibleOnSomeDisplay) return fallback;
  return { x, y, width: w, height: h };
}

exports.lance = async function ({ site, sonde, intervalles } = {}) {
  await app.whenReady();

  const REG = path.join(app.getPath('userData'), 'reglages.json');
  const R = readSettingsSafe(REG);
  if (!R.deviceId) R.deviceId = crypto.randomBytes(16).toString('hex');
  if (!R.installedAt) R.installedAt = Date.now();
  if (!R.langue) R.langue = app.getLocale().slice(0, 2).toLowerCase() || 'fr';
  const langue = () => ({ langue: R.langue, mots: Langues.table(R.langue) });
  const dit = (fr) => Langues.table(R.langue)[fr] || fr;
  const today = DAY_KEY();
  const isFirstOpenOfDay = R.lastOpenDay !== today;
  const isVeryFirstOpen = !R.firstOpenSent;
  R.lastOpenDay = today;

  // Écrit d'un coup, à côté puis renommé : l'écriture directe, coupée par la fermeture, laissait un fichier vide
  let mg = 0;
  const gardeVite = () => {
    clearTimeout(mg);
    mg = 0;
    try {
      fs.writeFileSync(REG + '.tmp', JSON.stringify(R));
      fs.renameSync(REG + '.tmp', REG);
    } catch {}
  };
  const garde = () => {
    mg ||= setTimeout(gardeVite, 300);
  };
  garde();

  const ORI = new URL(site).origin;
  const SONDE = sonde || new URL('/api/sante', site).href;
  const HL = path.join(__dirname, 'hors-ligne.html');
  const BAR_HTML = path.join(__dirname, 'titlebar.html');
  const ses = session.defaultSession;

  videos.protocole();
  const copie = Copie.cree(ses, { site });

  const bounds = resolveWindowBounds(R.bounds);
  const iconFile =
    process.platform === 'darwin'
      ? path.join(__dirname, '..', 'icones', 'icone-mac-1024.png')
      : path.join(__dirname, '..', 'icones', 'ceamora.ico');

  const f = new BrowserWindow({
    ...bounds,
    minWidth: 420,
    minHeight: 520,
    show: false,
    // Invisible jusqu'à la fin de l'ouverture : le site se dessine derrière, sans se voir (voir ouverture.js)
    opacity: 0,
    frame: false,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'hidden',
    backgroundColor: '#0b0b0f',
    icon: fs.existsSync(iconFile) ? iconFile : undefined,
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      devTools: !app.isPackaged,
    },
  });

  if (R.maximized) {
    try {
      f.maximize();
    } catch {}
  }

  const barView = new WebContentsView({
    webPreferences: {
      preload: path.join(__dirname, 'preload-titlebar.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      devTools: !app.isPackaged,
    },
  });

  const siteView = new WebContentsView({
    webPreferences: {
      preload: path.join(__dirname, 'preload-site.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      backgroundThrottling: false,
      devTools: !app.isPackaged,
    },
  });

  f.contentView.addChildView(barView);
  f.contentView.addChildView(siteView);

  const w = siteView.webContents;
  const barW = barView.webContents;

  const layoutViews = () => {
    if (f.isDestroyed()) return;
    const [cw, ch] = f.getContentSize();
    const isFs = f.isFullScreen();
    const bh = isFs ? 0 : BAR_HEIGHT;
    barView.setBounds({ x: 0, y: 0, width: cw, height: bh });
    barView.setVisible(!isFs);
    siteView.setBounds({ x: 0, y: bh, width: cw, height: Math.max(0, ch - bh) });
  };

  layoutViews();
  f.on('resize', layoutViews);
  f.on('enter-full-screen', layoutViews);
  f.on('leave-full-screen', layoutViews);

  let ici = '';
  let choisi = false;
  let pretMain = false;
  let blockerId = null;

  const surHL = () => w.getURL().startsWith('file:');
  const bandeau = fs
    .readFileSync(path.join(__dirname, 'CeamoraHorsLigne.mjs'), 'utf8')
    .replace(/^export (default [A-Za-z]+;?)?/gm, '');

  const montreBandeau = (v) =>
    w
      .executeJavaScript(
        `(()=>{${bandeau};CeamoraBandeau({enLigne:${v},accent:${JSON.stringify(R.accent || '#ff6a4d')},texte:${JSON.stringify(dit(v ? 'De retour en ligne' : 'Hors ligne, tu peux continuer ce qui est déjà ouvert'))}})})()`,
      )
      .catch(() => {});

  const versSite = async (u = R.page && R.page.startsWith(ORI) ? R.page : site) => {
    ici = 'site';
    choisi = false;
    await w.loadURL(u).catch(() => reseau.doute());
  };

  const versHL = async (c = false) => {
    ici = 'hl';
    choisi = c;
    await w.loadFile(HL).catch(() => {});
  };

  const versRoute = async (hash) => {
    const target = `${ORI}/#${hash}`;
    if (surHL()) {
      await versSite(target);
    } else {
      await w.executeJavaScript(`window.location.hash = ${JSON.stringify('#' + hash)}`).catch(() => versSite(target));
    }
  };

  const postEvent = (kind, version = app.getVersion()) => {
    const platform = process.platform === 'darwin' ? 'macos' : 'windows';
    fetch(`${ORI}/api/telechargement/event`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        platform,
        version,
        kind,
        deviceId: R.deviceId,
      }),
    }).catch(() => {});
  };

  const reseau = Reseau.cree(
    site,
    (v) => {
      copie.horsLigne(!v);
      if (!barW.isDestroyed()) barW.send('bar:network', !!v);
      if (!pretMain) return;
      if (surHL()) return w.send('app:reseau', v);
      montreBandeau(v);
    },
    { adresse: SONDE, ...intervalles },
  );

  // Titlebar IPC
  ipcMain.handle('bar:state', () => ({ online: reseau.enLigne, platform: process.platform, langue: langue() }));
  ipcMain.on('app:langue', (e, l) => {
    if (e.sender !== w || !/^[a-z]{2}$/.test(l) || l === R.langue) return;
    R.langue = l;
    garde();
    if (!barW.isDestroyed()) barW.send('bar:langue', langue());
    menusSysteme();
  });
  ipcMain.on('bar:action', (e, action) => {
    if (e.sender !== barW) return;
    if (action === 'back') {
      if (w.canGoBack()) w.goBack();
      else w.executeJavaScript('history.back()').catch(() => {});
    } else if (action === 'forward') {
      if (w.canGoForward()) w.goForward();
      else w.executeJavaScript('history.forward()').catch(() => {});
    } else if (action === 'reload') {
      w.reload();
    } else if (action === 'downloads') {
      versRoute('/offline');
    } else if (action === 'minimize') {
      f.minimize();
    } else if (action === 'maximize') {
      f.isMaximized() ? f.unmaximize() : f.maximize();
    } else if (action === 'close') {
      f.close();
    }
  });

  // Offline screen IPC
  const deMoi = (e) => e.sender === w && e.senderFrame?.url.startsWith('file:');
  const sur = (n, g) =>
    ipcMain.handle('app:' + n, (e, ...x) => {
      if (!deMoi(e)) throw Error('refusé');
      return g(...x);
    });

  sur('infos', () => ({ enLigne: reseau.enLigne, accent: R.accent, choisi, ...langue() }));
  sur('reessaie', () => reseau.verifie());
  sur('entre', () => versSite());
  sur('v:liste', () => videos.liste());
  sur('v:choisis', () => videos.choisis(f));
  sur('v:ajoute', (x) => videos.ajoute(Array.isArray(x) ? x : []));
  sur('v:retire', (x) => videos.retire(x));
  sur('v:retrouve', (x) => videos.retrouve(x, f));
  sur('v:montre', (x) => videos.montre(x));
  sur('v:note', (x, n) => videos.note(x, n));

  // Desktop bridge IPC
  ipcMain.handle('desktop:info', () => ({
    version: app.getVersion(),
    platform: process.platform,
    packaged: app.isPackaged,
    online: reseau.enLigne,
  }));
  ipcMain.handle('desktop:check-updates', async () => {
    if (!autoUpdater || !app.isPackaged) {
      return { ok: false, message: 'Vérification disponible dans la version installée.' };
    }
    if (process.platform === 'darwin') {
      return { ok: false, message: 'Sur Mac, télécharge la nouvelle version sur cette page.' };
    }
    try {
      const res = await autoUpdater.checkForUpdates();
      return { ok: true, version: res?.updateInfo?.version || app.getVersion() };
    } catch {
      return { ok: false, message: 'Impossible de contacter le serveur de mises à jour.' };
    }
  });
  ipcMain.on('desktop:open-videos', (e) => {
    if (e.sender === w) versHL(true);
  });
  let isPlaying = false;
  ipcMain.on('desktop:playback-state', (e, playing) => {
    if (e.sender !== w) return;
    isPlaying = Boolean(playing);
    if (playing) {
      if (blockerId === null || !powerSaveBlocker.isStarted(blockerId)) {
        blockerId = powerSaveBlocker.start('prevent-display-sleep');
      }
    } else if (blockerId !== null && powerSaveBlocker.isStarted(blockerId)) {
      powerSaveBlocker.stop(blockerId);
      blockerId = null;
    }
  });
  ipcMain.on('desktop:install-update', (e) => {
    if (e.sender !== w || !autoUpdater || !app.isPackaged) return;
    try {
      autoUpdater.quitAndInstall();
    } catch {}
  });
  ipcMain.handle('desktop:logout-clean', async () => {
    // Wipe cached site copy without touching user's local "Mes vidéos"
    await copie.vide().catch(() => {});
    return { ok: true };
  });

  ipcMain.on('app:doute', (e) => e.sender === w && reseau.doute());
  ipcMain.on('ouv:pret', (e, r) => {
    if (e.sender === w && /^#[0-9a-f]{6}$/i.test(r?.accent || '') && !surHL()) {
      R.accent = r.accent;
      garde();
    }
  });

  // Connexion Google : Google la refuse dans une application. Elle se fait dans le navigateur, puis revient ici
  // par ceamora://connexion-google. Le site vérifie lui-même la réponse (state et nonce gardés dans sa session).
  let departGoogle = null;
  const connexionGoogle = (adresse) => {
    const u = new URL(adresse);
    const state = u.searchParams.get('state') || '';
    if (!/^[0-9a-f]{16,}$/i.test(state)) return;
    departGoogle = { state, fin: Date.now() + 10 * 60_000 };
    u.searchParams.set('state', `${state}.app`);
    shell.openExternal(u.href);
    w.executeJavaScript("window.dispatchEvent(new CustomEvent('ceamora:connexion-navigateur'))").catch(() => {});
  };
  const retourGoogle = (u) => {
    const r = new URLSearchParams(u.hash.slice(1));
    const attendu = departGoogle;
    if (!attendu || Date.now() > attendu.fin || r.get('state') !== `${attendu.state}.app`) return;
    departGoogle = null;
    r.set('state', attendu.state);
    w.loadURL(`${ORI}/connexion-google.html#${r}`).catch(() => {});
  };

  // Security: domain lock, deny popups, external https links open in default browser
  w.on('will-navigate', (e, u) => {
    if (u.startsWith('https://accounts.google.com/o/oauth2/')) {
      e.preventDefault();
      connexionGoogle(u);
      return;
    }
    if (!u.startsWith(ORI) && !u.startsWith('file:')) e.preventDefault();
  });
  w.setWindowOpenHandler(({ url }) => {
    if (/^https:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  barW.on('will-navigate', (e) => e.preventDefault());
  barW.setWindowOpenHandler(() => ({ action: 'deny' }));

  // Persist last page & window bounds
  const note = (_e, u) => {
    if (u.startsWith(ORI)) {
      R.page = u;
      garde();
    }
  };
  w.on('did-navigate', note);
  w.on('did-navigate-in-page', note);

  const saveBounds = () => {
    if (f.isDestroyed()) return;
    R.maximized = f.isMaximized();
    if (!R.maximized && !f.isFullScreen()) {
      R.bounds = f.getBounds();
    }
    garde();
  };
  f.on('move', saveBounds);
  f.on('resize', saveBounds);
  f.on('close', () => {
    saveBounds();
    gardeVite();
  });
  app.on('before-quit', gardeVite);

  // Keyboard shortcuts
  w.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') {
      event.preventDefault();
      f.setFullScreen(!f.isFullScreen());
    } else if (input.alt && input.key === 'ArrowLeft') {
      event.preventDefault();
      if (w.canGoBack()) w.goBack();
    } else if ((input.control || input.meta) && input.key.toLowerCase() === 'r') {
      event.preventDefault();
      w.reload();
    } else if (input.key === 'Escape' && f.isFullScreen()) {
      event.preventDefault();
      f.setFullScreen(false);
    }
  });

  // Global media keys
  const bindMedia = (key, cmd) => {
    try {
      globalShortcut.register(key, () => {
        if (!w.isDestroyed()) w.send('desktop:media-key', cmd);
      });
    } catch {}
  };
  bindMedia('MediaPlayPause', 'play-pause');
  bindMedia('MediaNextTrack', 'next');
  bindMedia('MediaPreviousTrack', 'prev');

  // Windows Jump List & Thumbnail toolbar, dans la langue du site
  function menusSysteme() {
  if (process.platform === 'win32') {
    try {
      app.setUserTasks([
        { program: process.execPath, arguments: '--go=/', iconPath: process.execPath, iconIndex: 0, title: dit('Reprendre'), description: 'Ceamora' },
        { program: process.execPath, arguments: '--go=/search', iconPath: process.execPath, iconIndex: 0, title: dit('Rechercher'), description: 'Ceamora' },
        { program: process.execPath, arguments: '--go=/favs', iconPath: process.execPath, iconIndex: 0, title: dit('Ma liste'), description: 'Ceamora' },
        { program: process.execPath, arguments: '--go=/offline', iconPath: process.execPath, iconIndex: 0, title: dit('Téléchargements'), description: dit('Films, épisodes et mangas téléchargés') },
        { program: process.execPath, arguments: '--videos', iconPath: process.execPath, iconIndex: 0, title: dit('Mes vidéos'), description: dit('Tes fichiers se lisent ici, avec ou sans connexion.') },
      ]);
      const ico = fs.existsSync(iconFile) ? nativeImage.createFromPath(iconFile) : nativeImage.createEmpty();
      f.setThumbarButtons([
        { tooltip: dit('Précédent'), icon: ico, click: () => !w.isDestroyed() && w.send('desktop:media-key', 'prev') },
        { tooltip: dit('Lecture / Pause'), icon: ico, click: () => !w.isDestroyed() && w.send('desktop:media-key', 'play-pause') },
        { tooltip: dit('Suivant'), icon: ico, click: () => !w.isDestroyed() && w.send('desktop:media-key', 'next') },
      ]);
    } catch {}
  }

  // macOS Dock menu
  if (process.platform === 'darwin' && app.dock) {
    try {
      app.dock.setMenu(
        Menu.buildFromTemplate([
          { label: dit('Reprendre'), click: () => versRoute('/') },
          { label: dit('Rechercher'), click: () => versRoute('/search') },
          { label: dit('Ma liste'), click: () => versRoute('/favs') },
          { label: dit('Téléchargements'), click: () => versRoute('/offline') },
          { label: dit('Mes vidéos'), click: () => versHL(true) },
        ]),
      );
    } catch {}
  }
  }
  menusSysteme();

  // Error & crash recovery
  w.on('did-fail-load', async (_e, code, _d, _u, main) => {
    if (!main || code === -3 || surHL()) return;
    await reseau.verifie();
    if ((!reseau.enLigne && !(await copie.existe())) || reseau.enLigne) versHL();
  });
  w.on('render-process-gone', () => {
    const t = Date.now();
    if (t - (w.chute || 0) > 1e4) {
      w.chute = t;
      ici === 'hl' ? versHL() : versSite();
    }
  });
  app.on('child-process-gone', () => {
    // Graceful recovery if GPU process crashes
    if (!f.isDestroyed()) layoutViews();
  });

  // Auto-updater (launch + every 4 hours when packaged)
  // Sur Mac, une application non signée par Apple ne peut pas se mettre à jour toute seule
  if (autoUpdater && app.isPackaged && process.platform !== 'darwin') {
    const updaterLog = path.join(app.getPath('userData'), 'updater.log');
    const logUpd = (msg) => {
      try {
        fs.appendFileSync(updaterLog, `${new Date().toISOString()} [v${app.getVersion()}] ${msg}\n`);
      } catch {}
    };
    autoUpdater.autoDownload = true;
    logUpd(`init userData=${app.getPath('userData')} autoInstall=${process.env.CEAMORA_AUTO_INSTALL_UPDATE === '1'}`);
    let lastPct = -1;
    autoUpdater.on('checking-for-update', () => logUpd('checking-for-update'));
    autoUpdater.on('update-available', (info) => logUpd(`update-available: ${info?.version || '?'}`));
    autoUpdater.on('update-not-available', (info) => logUpd(`update-not-available: ${info?.version || '?'}`));
    autoUpdater.on('download-progress', (p) => {
      const bucket = Math.floor((p?.percent || 0) / 25) * 25;
      if (bucket > lastPct) {
        lastPct = bucket;
        logUpd(`download-progress: ${Math.round(p?.percent || 0)}%`);
      }
    });
    autoUpdater.on('error', (err) => logUpd(`error: ${err?.message || String(err)}`));
    autoUpdater.on('update-downloaded', (info) => {
      const nextVer = info?.version || app.getVersion();
      logUpd(`update-downloaded: ${nextVer}`);
      postEvent('auto_update', nextVer);
      if (!w.isDestroyed()) {
        w.send('desktop:update-ready', { version: nextVer });
      }
      if (process.env.CEAMORA_AUTO_INSTALL_UPDATE === '1') {
        logUpd(`auto-install-triggered: ${nextVer}`);
        setTimeout(() => {
          try {
            autoUpdater.quitAndInstall(true, true);
          } catch (e) {
            logUpd(`quitAndInstall-error: ${e?.message || String(e)}`);
          }
        }, 1200);
      }
    });
    const firstCheckDelay = process.env.CEAMORA_AUTO_INSTALL_UPDATE === '1' ? 2500 : 8000;
    setTimeout(() => autoUpdater.checkForUpdatesAndNotify().catch(() => {}), firstCheckDelay);
    setInterval(() => autoUpdater.checkForUpdatesAndNotify().catch(() => {}), 4 * 60 * 60 * 1000);
  }

  // Ask the user to rate Ceamora ONCE after 3 days of use, never during video playback
  if (!R.ratingPrompted && Date.now() - R.installedAt >= 3 * 86400_000) {
    const ratingTimer = setInterval(() => {
      if (R.ratingPrompted || f.isDestroyed() || w.isDestroyed()) {
        clearInterval(ratingTimer);
        return;
      }
      if (!isPlaying && pretMain && !surHL()) {
        R.ratingPrompted = true;
        garde();
        w.send('desktop:prompt-rating');
        clearInterval(ratingTimer);
      }
    }, 30_000);
  }

  app.on('before-quit', () => {
    globalShortcut.unregisterAll();
    if (blockerId !== null && powerSaveBlocker.isStarted(blockerId)) {
      powerSaveBlocker.stop(blockerId);
    }
    videos.enregistre();
    copie.enregistre();
  });

  // L'ouverture part tout de suite ; la barre, le site et le réseau se préparent pendant qu'elle joue
  const ouverture = ouvre(f, {
    accent: R.accent || '#ff6a4d',
    rapide: !isFirstOpenOfDay,
    hautBarre: BAR_HEIGHT,
    siteView,
  });
  barView.webContents.loadFile(BAR_HTML).catch(() => {});
  versSite();
  const v = await reseau.verifie();
  if (!v) await ((await copie.existe()) ? versSite() : versHL());
  await ouverture;

  // Une fois l'application ouverte et tranquille, elle garde tout le site pour marcher sans internet
  const gardeLeSite = async () => {
    if (w.isDestroyed()) return;
    if (!reseau.enLigne) return setTimeout(gardeLeSite, 60_000);
    try {
      const r = await w.session.fetch(`${ORI}/applications/infos.json`, { cache: 'no-store' });
      const infos = r.ok && /json/.test(r.headers.get('content-type') || '') ? await r.json().catch(() => null) : null;
      let liste = (infos?.maj?.fichiers || []).map((x) => x.path);
      // Un site plus ancien n'a pas cette liste : celle de son mode hors ligne la remplace
      if (!liste.length) {
        const sw = await w.session.fetch(`${ORI}/sw.js`, { cache: 'no-store' });
        liste = [...(await sw.text()).matchAll(/url:"([^"]+)"/g)].map((x) => x[1]);
      }
      const fichiers = liste.filter((x) => /^(assets|ceamora)\/|^[\w.-]+\.(js|css|png|svg|ico)$/.test(x));
      // le programme d'abord, les images ensuite
      const rang = (x) => (/\.(js|css)$/.test(x) ? 0 : 1);
      await copie.complete(fichiers.sort((x, y) => rang(x) - rang(y)).map((x) => `/${x}`));
    } catch {
      setTimeout(gardeLeSite, 10 * 60_000);
    }
  };
  setTimeout(gardeLeSite, 25_000);

  pretMain = true;
  if (!v && !surHL()) montreBandeau(false);

  if (process.env.CEAMORA_CAPTURE_DIR) {
    const dir = process.env.CEAMORA_CAPTURE_DIR;
    const tag = (process.env.CEAMORA_CAPTURE_TAG || 'site').replace(/[^a-z0-9._-]/gi, '');
    const runCapture = async () => {
      try {
        fs.mkdirSync(dir, { recursive: true });
        await new Promise((res) => setTimeout(res, 4000));
        if (w.isDestroyed()) return;
        const [siteImg, barImg, meta] = await Promise.all([
          w.capturePage().catch(() => null),
          !barW.isDestroyed() ? barW.capturePage().catch(() => null) : Promise.resolve(null),
          w
            .executeJavaScript(
              `({ title: document.title, url: location.href, text: (document.body?.innerText || '').slice(0, 400), bg: getComputedStyle(document.body).backgroundColor })`,
            )
            .catch((err) => ({ error: String(err) })),
        ]);
        if (siteImg && !siteImg.isEmpty()) {
          fs.writeFileSync(path.join(dir, `windows-${tag}.png`), siteImg.toPNG());
        }
        if (barImg && !barImg.isEmpty()) {
          fs.writeFileSync(path.join(dir, `windows-titlebar-${tag}.png`), barImg.toPNG());
        }
        fs.writeFileSync(
          path.join(dir, `capture-info-${tag}.json`),
          JSON.stringify(
            {
              version: app.getVersion(),
              userData: app.getPath('userData'),
              online: reseau.enLigne,
              surHL: surHL(),
              siteSize: siteImg ? siteImg.getSize() : null,
              barSize: barImg ? barImg.getSize() : null,
              meta,
            },
            null,
            2,
          ),
        );
      } catch (err) {
        try {
          fs.writeFileSync(path.join(dir, `capture-error-${tag}.txt`), String(err));
        } catch {}
      }
    };
    runCapture();
  }

  if (isVeryFirstOpen) {
    R.firstOpenSent = true;
    garde();
    postEvent('first_open');
  }

  const handleDeepLink = (urlStr) => {
    if (!urlStr || typeof urlStr !== 'string') return;
    if (urlStr === '--videos') {
      versHL(true);
      return;
    }
    if (urlStr.startsWith('--go=')) {
      versRoute(urlStr.slice(5));
      return;
    }
    try {
      const u = new URL(urlStr);
      if (u.protocol === 'ceamora:' && u.hostname === 'connexion') {
        const code = u.searchParams.get('code') || '';
        if (code && !w.isDestroyed()) {
          w.send('desktop:auth-code', code);
        }
      }
      if (u.protocol === 'ceamora:' && u.hostname === 'connexion-google' && !w.isDestroyed()) retourGoogle(u);
    } catch {}
  };

  return {
    fenetre: f,
    reseau,
    copie,
    mesVideos: () => versHL(true),
    versSite,
    handleDeepLink,
  };
};
