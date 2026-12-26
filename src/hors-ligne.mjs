import{CeamoraHorsLigne}from'./CeamoraHorsLigne.mjs';import StreamoraLecteur from'./StreamoraLecteur.mjs';
const p=window.ceamoraApp,i=await p.infos();
const e=CeamoraHorsLigne({conteneur:document.body,accent:i.accent||'#ff6a4d',enLigne:i.enLigne,retourAuto:!i.choisi,lecteur:StreamoraLecteur,app:p});
p.surReseau(v=>e.reseau(v));
