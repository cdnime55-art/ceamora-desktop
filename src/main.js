const { app } = require('electron');

const DEFAULT_SITE = 'https://ceamora1.vercel.app/';
const SITE = (process.env.CEAMORA_SITE_URL || DEFAULT_SITE).replace(/\/+$/, '') + '/';

app.setAppUserModelId('fr.ceamora.app');

if (process.defaultApp && process.argv.length >= 2) {
  app.setAsDefaultProtocolClient('ceamora', process.execPath, [process.argv[1]]);
} else {
  app.setAsDefaultProtocolClient('ceamora');
}

// Pendant l'ouverture, le site charge dans une fenêtre cachée : Windows lui donnait la priorité la plus basse,
// et sur un PC occupé il restait bloqué jusqu'à la fin de l'animation
app.commandLine.appendSwitch('disable-renderer-backgrounding');

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  let controller = null;

  app.on('second-instance', (_event, argv) => {
    if (controller?.fenetre) {
      const f = controller.fenetre;
      if (f.isMinimized()) f.restore();
      f.show();
      f.focus();
    }
    const arg = (argv || []).find((a) => a.startsWith('ceamora://') || a === '--videos' || a.startsWith('--go='));
    if (arg && controller?.handleDeepLink) controller.handleDeepLink(arg);
  });

  app.on('open-url', (event, url) => {
    event.preventDefault();
    if (controller?.handleDeepLink) controller.handleDeepLink(url);
  });

  require('./application.js')
    .lance({ site: SITE, sonde: new URL('/api/sante', SITE).href })
    .then((ctrl) => {
      controller = ctrl;
      const initialArg = process.argv.find((a) => a.startsWith('ceamora://') || a === '--videos' || a.startsWith('--go='));
      if (initialArg) ctrl.handleDeepLink(initialArg);
    });
}

app.on('window-all-closed', () => app.quit());
