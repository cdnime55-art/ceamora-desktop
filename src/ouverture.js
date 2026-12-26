/* Ouvre la fenêtre du site cachée derrière l'animation. Supporte BrowserWindow ou WebContentsView via siteView. */
const { BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');

exports.ouvre = function (fenetre, { accent, rapide = false, rayon = process.platform === 'darwin' ? 10 : 8, hautBarre = 0, siteView = null } = {}) {
  return new Promise((fini) => {
    let premier = true;
    let o;
    let rend;
    let garde;
    let clos = 0;

    const pret = new Promise((r) => (rend = r));
    const site = siteView ? siteView.webContents : fenetre.webContents;
    const b = fenetre.getBounds();
    const a = screen.getDisplayMatching(b).bounds;
    const deSite = (e) => e.sender === site;
    const deOuv = (e) => o && !o.isDestroyed() && e.sender === o.webContents;

    const montre = () => {
      if (!fenetre.isDestroyed() && !fenetre.isVisible()) {
        fenetre.show();
        if (o && !o.isDestroyed()) o.moveTop();
      }
    };

    const fin = () => {
      if (clos) return;
      clos = 1;
      clearTimeout(garde);
      montre();
      if (!fenetre.isDestroyed()) {
        fenetre.focus();
        if (!site.isDestroyed()) site.send('ouv:finie');
      }
      if (o && !o.isDestroyed()) o.destroy();
      for (const c of ['ouv:reglages', 'ouv:pret']) ipcMain.removeHandler(c);
      for (const [c, f] of Object.entries(E)) ipcMain.removeListener(c, f);
      ipcMain.on('ouv:premier', (e) => {
        e.returnValue = false;
      });
      fini();
    };

    const E = {
      'ouv:premier': (e) => {
        e.returnValue = deSite(e) && premier;
        if (deSite(e)) premier = false;
      },
      'ouv:progres': (e, p) => {
        if (deSite(e) && o && !o.isDestroyed()) o.webContents.send('ouv:progres', +p || 0);
      },
      'ouv:pret': (e, r) => {
        if (!deSite(e)) return;
        const c = r?.cible;
        rend({
          accent: r?.accent,
          cible: c && { ...c, x: c.x + b.x - a.x, y: c.y + b.y - a.y + hautBarre },
        });
      },
      'ouv:montre': (e) => deOuv(e) && montre(),
      'ouv:fin': (e) => deOuv(e) && fin(),
    };

    ipcMain.removeAllListeners('ouv:premier');
    for (const [c, f] of Object.entries(E)) ipcMain.on(c, f);

    ipcMain.handle('ouv:reglages', () => ({
      cadre: { x: b.x - a.x, y: b.y - a.y, l: b.width, h: b.height, rayon },
      accent,
      rapide,
    }));
    ipcMain.handle('ouv:pret', () => pret);

    site.once('did-fail-load', () => rend({}));

    o = new BrowserWindow({
      ...a,
      transparent: true,
      frame: false,
      show: false,
      resizable: false,
      movable: false,
      skipTaskbar: true,
      alwaysOnTop: true,
      focusable: false,
      hasShadow: false,
      enableLargerThanScreen: true,
      webPreferences: {
        preload: path.join(__dirname, 'preload-ouverture.js'),
        contextIsolation: true,
        sandbox: true,
        nodeIntegration: false,
        backgroundThrottling: false,
      },
    });

    o.setIgnoreMouseEvents(true);
    o.setBounds(a);
    o.once('ready-to-show', () => {
      o.showInactive();
      if (process.env.CEAMORA_CAPTURE_DIR) {
        const fs = require('fs');
        const dir = process.env.CEAMORA_CAPTURE_DIR;
        const tag = (process.env.CEAMORA_CAPTURE_TAG || 'site').replace(/[^a-z0-9._-]/gi, '');
        const prefix = tag === 'site' ? 'windows-intro' : `windows-intro-${tag}`;
        const snap = (file) => {
          if (!o || o.isDestroyed()) return;
          o.webContents
            .capturePage()
            .then((img) => {
              if (img && !img.isEmpty()) {
                fs.mkdirSync(dir, { recursive: true });
                fs.writeFileSync(path.join(dir, file), img.toPNG());
              }
            })
            .catch(() => {});
        };
        setTimeout(() => snap(`${prefix}-early.png`), 1100);
        setTimeout(() => snap(`${prefix}.png`), 2400);
      }
    });
    o.webContents.on('render-process-gone', fin);
    o.on('closed', fin);
    fenetre.on('closed', fin);

    // Failsafe: never leave window stuck hidden
    garde = setTimeout(fin, 20000);
    o.loadFile(path.join(__dirname, 'ouverture.html')).catch(fin);
  });
};
