import{CeamoraHorsLigne}from'./CeamoraHorsLigne.mjs';import StreamoraLecteur from'./StreamoraLecteur.mjs';
const p=window.ceamoraApp,i=await p.infos();
/* les textes sont écrits en français ; ils sont remplacés dès qu'ils apparaissent */
const M=i.mots||{},texte=n=>{const t=M[n.data.trim()];if(t)n.data=n.data.replace(n.data.trim(),t)},attr=e=>{for(const a of['title','aria-label','placeholder']){const t=M[e.getAttribute?.(a)];if(t)e.setAttribute(a,t)}},tout=n=>{if(n.nodeType===3)return texte(n);if(n.nodeType!==1||/^(style|script)$/i.test(n.nodeName))return;attr(n);n.childNodes.forEach(tout)};
if(Object.keys(M).length){document.documentElement.lang=i.langue;new MutationObserver(l=>l.forEach(m=>m.type==='characterData'?texte(m.target):m.type==='attributes'?attr(m.target):m.addedNodes.forEach(tout))).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder']})}
const e=CeamoraHorsLigne({conteneur:document.body,accent:i.accent||'#ff6a4d',enLigne:i.enLigne,retourAuto:!i.choisi,lecteur:StreamoraLecteur,app:p});
p.surReseau(v=>e.reseau(v));
