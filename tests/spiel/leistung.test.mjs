// Arbeit je Bild, gezählt statt gestoppt. Zählwerte hängen nicht vom Gerät ab.
import {lauf,wahr,gleich} from './helfer.mjs';
await lauf('Leistung',{
 async ruhige_anzeige(b){
  const s=await b.seite({bewegung:'no-preference'});
  const r=await s.evaluate(()=>{
   const o=new MutationObserver(()=>{}),zaehl=f=>{o.takeRecords();f();return o.takeRecords().length};
   pruef('start(0);roam=true');for(let i=0;i<400;i++)pruef('simulate({x:0,z:0},H)');for(let i=0;i<10;i++)takt();
   o.observe(document.querySelector('#ar'),{subtree:true,childList:true,attributes:true,characterData:true});
   return {ruhe:zaehl(()=>{for(let i=0;i<10;i++)pruef('hudAR()')}),leben:zaehl(()=>{pruef('hp37=88;hudAR()')}),text:document.querySelector('#life37').getAttribute('aria-label')}});
  wahr(r.leben>=2,'Gegenprobe: neuer Wert schreibt '+r.leben);gleich(r.text,'88 von 160 Lebenspunkten','Vorlesetext');gleich(r.ruhe,0,'Schreibzugriffe ohne Änderung');return r.leben+' bei neuem Wert'
 },
 async feste_teile(b){
  const s=await b.seite({bewegung:'no-preference'});
  const r=await s.evaluate(()=>{
   pruef('start(0);roam=true');for(let i=0;i<5;i++)takt();
   const P=pruef('T.Object3D.prototype'),alt=P.updateMatrix;let n=0;P.updateMatrix=function(){n++;return alt.call(this)};takt();P.updateMatrix=alt;
   // Ein Werk an einem festen Haus muss trotzdem an seiner Stelle erscheinen.
   const lage=pruef(`(()=>{const a={...find28(true),m:3,w:1.65,sticker:false,color:inks[4],ratio:1.6},o=make28(a),soll=surfaces28.get(a.id).o.matrixWorld.toArray();takt();const ist=o.matrixWorld.toArray();dropArt(o);return {soll,ist,fest:!surfaces28.get(a.id).dynamic}})()`);
   let fern=0;for(const p of pruef('people'))if(p.root.visible&&!p.root.matrixWorldAutoUpdate)fern++;
   return {n,lage,fern}});
  gleich(r.lage.fest,true,'festes Teil');gleich(r.lage.ist,r.lage.soll,'Lage des Werks');gleich(r.fern,0,'sichtbare Leute ohne Bewegung');
  wahr(r.n>100,'Zählung greift '+r.n);wahr(r.n<950,'Matrizen je Bild '+r.n);return r.n+' Matrizen je Bild'
 }
});
