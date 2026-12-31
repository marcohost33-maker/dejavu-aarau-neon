// Titellogo: Neon zeigt AARAU NEON, der klassische Einstieg behält AAREPLAY.
import {lauf,wahr,gleich} from './helfer.mjs';
const lies=()=>{
 const logo=document.querySelector('#neonBrand,#brand'),t=logo.querySelector('text'),balken=[...logo.querySelectorAll('path')].at(-1),a=t.getBoundingClientRect(),b=balken.getBoundingClientRect(),l=logo.getBoundingClientRect();
 return {text:t.textContent,name:logo.getAttribute('aria-label'),schrift:getComputedStyle(t).fontFamily,neigung:t.getAttribute('transform'),laenge:t.getComputedTextLength(),balken:balken.getBBox().width,hoch:a.height,sichtbar:l.width>0&&l.left>=0&&l.right<=innerWidth,drin:a.left>=b.left&&a.right<=b.right}
};
await lauf('Logo',{
 async neon_320(b){
  const s=await b.seite({breite:320,hoehe:568,touch:true}),r=await s.evaluate(lies);
  gleich(r.text,'AARAU NEON','Schriftzug');gleich(r.name,'Déjà Vu Aarau Neon','Name für Vorlesehilfen');
  wahr(r.sichtbar,'Logo im Bild');wahr(r.drin,'Schriftzug im gelben Balken');wahr(r.laenge<r.balken*.9,'Rand im Balken '+r.laenge+'/'+r.balken);wahr(r.hoch>=14,'Schrifthöhe '+r.hoch);
  return 'Textlänge '+Math.round(r.laenge)+' von '+Math.round(r.balken)+', '+r.hoch.toFixed(1)+' px hoch'
 },
 async klassisch(b){
  const s=await b.seite({hash:'#classic',warten:false});
  await s.waitForFunction(()=>!document.querySelector('#home').hidden,null,{polling:100,timeout:60000});
  const r=await s.evaluate(lies);gleich(r.text,'AAREPLAY','klassischer Schriftzug');gleich(r.name,'Déjà Vu Aareplay','klassischer Name');
  wahr(await s.evaluate(()=>document.querySelector('#logoAR').children.length===0),'Neon-Logo leer')
 }
});
