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
 },
 /** Jeder Versuch baut ein Ergebnisfenster neu. Das gibt viel Abfall, aber nach der Bereinigung darf nichts hängen bleiben. */
 async abfall_statt_leck(b){
  const s=await b.seite({breite:320,hoehe:200}),c=await s.context().newCDPSession(s);await c.send('Performance.enable');await c.send('HeapProfiler.enable');
  const stand=async()=>{await c.send('HeapProfiler.collectGarbage');const m=Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));return [m.Nodes,m.JSEventListeners]};
  const runde=n=>s.evaluate(n=>pruef(`(()=>{for(let k=0;k<${n};k++){trainD(k%2,0,true,null,true);const t=trail39;p.vy=0;resultD(t,false,true);menu60(false);begin60(k%6);line60.times=line60.marks.map((m,j)=>(j+1)*1000);line60.skip=true;finish60()}home()})()`),n);
  await runde(6);const vor=await stand();for(let k=0;k<12;k++)await runde(25);const nach=await stand();
  wahr(nach[0]-vor[0]<150,'Knoten '+vor[0]+' → '+nach[0]);wahr(nach[1]-vor[1]<30,'Hörer '+vor[1]+' → '+nach[1]);return '300 Versuche · Knoten '+vor[0]+' → '+nach[0]+' · Hörer '+vor[1]+' → '+nach[1]
 },
 async dauerlauf(b){
  // Spielminuten im Zeitraffer. Nach dem Anlauf darf nichts mehr wachsen: Speicher, Texturen, Elemente, Ereignisempfänger.
  const s=await b.seite({breite:240,hoehe:136}),c=await s.context().newCDPSession(s);
  await c.send('Performance.enable');await c.send('HeapProfiler.enable');
  const messe=async()=>{
   for(let i=0;i<2;i++)await c.send('HeapProfiler.collectGarbage');
   const m=Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
   return {mb:m.JSHeapUsedSize/1048576,elemente:m.Nodes,empfaenger:m.JSEventListeners,texturen:await s.evaluate(()=>pruef('gl.info.memory.textures')),programme:await s.evaluate(()=>pruef('gl.info.programs.length'))}};
  await s.evaluate(()=>{const R=pruef('gl'),o=R.render.bind(R);let z=0,K=99;R.render=(a,k)=>{if(z++%12===0)o(a,k)};
   const zu=()=>((K=Math.imul(1664525,K)+1013904223>>>0)/4294967296),T=['KeyW','KeyW','KeyA','KeyS','KeyD','ShiftLeft','Space','KeyV','Comma','Period'],an=new Set(),f=(a,code)=>window.dispatchEvent(new KeyboardEvent(a,{code,key:code,bubbles:true}));
   window.spiele=minuten=>{for(let k=0;k<minuten*1818;k++){
    if(k%20===0){const t=T[Math.floor(zu()*T.length)];if(an.has(t)){an.delete(t);f('keyup',t)}else{an.add(t);f('keydown',t)}}
    if(k%900===0){const g=Math.floor(zu()*pruef('gates37.length'));pruef(`(()=>{const g=gates37[${g}];flight=null;p.x=g.x-g.dx*2;p.z=g.z-g.dz*2;p.y=ground(p.x,p.z);p.vx=p.vy=p.vz=0;p.action=null;p.ground=true;p.onRoof37=false})()`)}
    takt(33);if(pruef('mode')!=='game')pruef('home();start(0);roam=true;job=null')}for(const t of an)f('keyup',t);an.clear()};
   pruef('start(0);roam=true;job=null')});
  for(let i=0;i<4;i++)await s.evaluate(()=>window.spiele(2));const vor=await messe();
  for(let i=0;i<4;i++)await s.evaluate(()=>window.spiele(2));const nach=await messe();
  const mehr=nach.mb-vor.mb;wahr(mehr<1.5,'Speicher wächst in acht Spielminuten um '+mehr.toFixed(1)+' MB');
  for(const k of ['elemente','empfaenger'])wahr(nach[k]-vor[k]<=20,k+' wachsen von '+vor[k]+' auf '+nach[k]);
  wahr(nach.texturen-vor.texturen<=12,'Texturen wachsen von '+vor.texturen+' auf '+nach.texturen);wahr(nach.programme-vor.programme<=1,'Shader wachsen von '+vor.programme+' auf '+nach.programme);
  return '16 Spielminuten, zuletzt '+mehr.toFixed(2)+' MB mehr, '+nach.texturen+' Texturen'
 }
});
