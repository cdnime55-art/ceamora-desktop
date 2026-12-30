const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ceamoraBar', {
  platform: process.platform,
  action: (name) => ipcRenderer.send('bar:action', String(name)),
  getState: () => ipcRenderer.invoke('bar:state'),
  onLangue: (fn) => {
    if (typeof fn === 'function') ipcRenderer.on('bar:langue', (_e, l) => fn(l));
  },
  onNetwork: (fn) => {
    if (typeof fn === 'function') {
      ipcRenderer.on('bar:network', (_e, online) => fn(Boolean(online)));
    }
  },
});
