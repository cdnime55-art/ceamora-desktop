const{contextBridge,ipcRenderer:i}=require('electron');
contextBridge.exposeInMainWorld('ceamora',{reglages:()=>i.invoke('ouv:reglages'),pret:()=>i.invoke('ouv:pret'),montre:()=>i.send('ouv:montre'),fin:()=>i.send('ouv:fin'),surProgres:f=>{i.on('ouv:progres',(e,p)=>f(p))}});
