// Grafikarbeit und Bildgrösse, gezählt statt gestoppt. Die Werte gelten auf jedem Gerät.
import {lauf,wahr,gleich} from './helfer.mjs';
const STRASSE="start(0);travel28(true);for(let i=0;i<4;i++)render(1/60)",DACH='start38(0);for(let i=0;i<4;i++)render(1/60)';
await lauf('Tempo',{
 async reihenfolge(b){
  const s=await b.seite();
  const r=await s.evaluate(code=>{pruef(code);return pruef(`(()=>{
   const seen=[],back=[];sky.traverse(o=>{if(o.isMesh){back.push([o,o.onBeforeRender]);o.onBeforeRender=()=>seen.push(o)}});
   gl.render(sky,cam);for(const [o,f] of back)o.onBeforeRender=f;
   const art=o=>o.material===cityMat?'haus':o.material===floorMat?'boden':o===dome?'himmel':'';
   const weit=o=>Math.hypot(cam.position.x-o.userData.x,cam.position.z-o.userData.z);
   return {folge:[...new Set(seen.map(art).filter(Boolean))],haus:seen.filter(o=>art(o)==='haus').map(weit),boden:seen.filter(o=>art(o)==='boden').map(weit)}})()`)},STRASSE);
  gleich(r.folge,['haus','boden','himmel'],'Reihenfolge');
  for(const k of ['haus','boden']){wahr(r[k].length>3,k+' gezählt '+r[k].length);gleich(r[k],[...r[k]].sort((x,y)=>x-y),k+' von nah nach fern')}
  return r.haus.length+' Häuserkacheln, '+r.boden.length+' Bodenkacheln'
 },
 async dunst_verdeckt(b){
  const s=await b.seite({breite:480,hoehe:270});
  const r=await s.evaluate(code=>{pruef(code);return pruef(`(()=>{
   const px=()=>{const g=gl.getContext(),a=new Uint8Array(canvas3.width*canvas3.height*4);gl.render(sky,cam);g.readPixels(0,0,canvas3.width,canvas3.height,g.RGBA,g.UNSIGNED_BYTE,a);return a};
   const unterschied=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)n+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>6;return n};
   const ohne=px(),weg=tiles.filter(m=>{const d=m.userData;return !m.visible&&Math.hypot(cam.position.x-d.x,cam.position.z-d.z)<d.r+222});
   for(const m of weg)m.visible=true;const mit=px();for(const m of weg)m.visible=false;
   haze.value=.2;const klar=px();haze.value=1;
   return {weg:weg.length,anders:unterschied(ohne,mit),probe:unterschied(ohne,klar)}})()`)},DACH);
  wahr(r.weg>0,'ausgelassene Kacheln '+r.weg);wahr(r.probe>1000,'Gegenprobe ohne Dunst '+r.probe);wahr(r.anders<20,'Bildpunkte anders '+r.anders);
  return r.weg+' Kacheln weniger, '+r.anders+' Bildpunkte anders'
 },
 async vorladen_im_titel(b){
  const s=await b.seite();
  const r=await s.evaluate(async()=>{
   const stand=()=>pruef('({netze:gl.info.memory.geometries,bilder:gl.info.memory.textures,shader:gl.info.programs.length})');
   const sicht=()=>pruef('(()=>{const a=[];sky.traverse(o=>a.push([o.layers.mask,o.frustumCulled]));return JSON.stringify(a.filter(x=>x[0]!==1))})()');
   const vorher=stand();let n=0;while((n<3||pruef('cold42.length'))&&n++<900)takt(16);
   const licht=sicht(),maske=pruef('cam.layers.mask'),geladen=stand();
   pruef('start(1);roam=true;for(let i=0;i<4;i++)render(1/60);start(0);travel28(false);render(1/60);start38(0);render(1/60)');
   return {n,vorher,geladen,nachher:stand(),licht:JSON.parse(licht).length,lichter:pruef('sky.children.filter(o=>o.isLight).length'),maske}});
  wahr(r.n<900,'Vorladen endet nach '+r.n);wahr(r.geladen.netze>r.vorher.netze+100,'geladen '+r.geladen.netze);
  gleich(r.maske,1,'Kameraebene');gleich(r.licht,r.lichter,'nur Lichter auf der Ladeebene');
  gleich(r.nachher.netze,r.geladen.netze,'Netze nach Insel, Perron, Dach');gleich(r.nachher.shader,r.geladen.shader,'Shader');gleich(r.nachher.bilder,r.geladen.bilder,'Bilder');
  return r.vorher.netze+' auf '+r.geladen.netze+' Netze in '+r.n+' Titelbildern'
 },
 async bildgroesse(b){
  const s=await b.seite({breite:1920,hoehe:1080,vorher:"const g=Storage.prototype.getItem;Storage.prototype.getItem=function(k){return k==='dv.aarau.26.quality'?'auto':g.call(this,k)}"});
  const r=await s.evaluate(()=>{
   const neu=v=>pruef(`scale=${v};Object.assign(auto42,{ms:[],work:[],beat:16.7,slow:0,good:0,skip:0,rest:0,restFor:90,until:0,hold:90,block:9,climbed:0,tried:0,idle:0,from:1});fitAR()`);
   const adapt=pruef('(a,b)=>adapt27(a,b)'),groesse=pruef('()=>scale');
   // Bildkarte mit Zeitbedarf je Bildpunkt, am Bildschirmtakt ausgerichtet. Gibt Endwert, Kleinstwert und Zahl der Wechsel.
   const spiel=(start,sek,takt,karte,eigen)=>{neu(start);let t=0,w=0,alt=groesse(),tief=alt,rest=0;
    while(t<sek){const q=groesse();let braucht=Math.max(karte(q),eigen)+rest,ms=Math.max(1,Math.ceil(braucht/takt-1e-6))*takt;rest=Math.max(0,Math.min(0,braucht-ms));t+=ms/1000;adapt(ms/1000,eigen);if(groesse()!==alt){w++;alt=groesse();tief=Math.min(tief,alt)}}
    return {ende:+alt.toFixed(3),tief:+tief.toFixed(3),wechsel:w}};
   return {profil:pruef('profile'),anfang:+pruef('min(topScale42(),max(1,devicePixelRatio||1))').toFixed(3),oben:+pruef('topScale42()').toFixed(3),
    schnell:spiel(1,30,1000/60,()=>6,3),langsam:spiel(1,60,1000/60,q=>21*q*q,3),grenze:spiel(1,300,1000/60,q=>14.5*q*q,3),
    prozessor:spiel(1,60,1000/60,()=>8,26),gedrosselt:spiel(1,20,1000/30,()=>5,3),
    takt120:spiel(1,30,1000/120,q=>4*q*q,2),takt120voll:spiel(1,60,1000/120,q=>10*q*q,2),takt144:spiel(1,60,1000/144,q=>6.4*q*q,2)}});
  gleich(r.profil,'auto','Einstellung');gleich(r.anfang,1,'Anfangsgrösse');
  gleich(r.schnell.ende,r.oben,'schnelle Karte');wahr(r.langsam.ende<.9,'langsame Karte '+r.langsam.ende);
  wahr(r.grenze.wechsel<=9,'Wechsel in fünf Minuten an der Grenze '+r.grenze.wechsel);
  gleich(r.prozessor,{ende:1,tief:1,wechsel:0},'Prozessor bremst');gleich(r.gedrosselt.ende,1,'30-Bilder-Sperre behält die Schärfe');
  gleich(r.takt120.ende,r.oben,'120 Hz mit Reserve');wahr(r.takt120voll.tief>=1&&10*r.takt120voll.ende**2<=1000/60&&r.takt120voll.wechsel<=9,'120 Hz ohne Reserve, mindestens 60 Bilder '+JSON.stringify(r.takt120voll));wahr(r.takt144.wechsel<=9&&r.takt144.tief>=1,'144 Hz '+JSON.stringify(r.takt144));
  return JSON.stringify(r)
 },
 async nachtbild(b){
  const s=await b.seite({breite:480,hoehe:270});
  const r=await s.evaluate(code=>{pruef(code);return pruef(`(()=>{
   const px=()=>{const g=gl.getContext(),a=new Uint8Array(canvas3.width*canvas3.height*4);gl.render(sky,cam);g.readPixels(0,0,canvas3.width,canvas3.height,g.RGBA,g.UNSIGNED_BYTE,a);return a};
   const n=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)n+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>12;return n};
   const fehler=gl.info.programs.filter(p=>!gl.getContext().getProgramParameter(p.program,35714)).length;
   const alt=profile;profile='.72';render(0);const sparsam=rich.value;profile='1';render(0);const normal=rich.value;fitAR();render(0);
   dome.visible=false;const an=px();time.value+=.21;const spaeter=px();rich.value=0;const aus=px();dome.visible=true;profile=alt;fitAR();
   return {fehler,sparsam,normal,wirkt:n(an,aus),flackert:n(an,spaeter),karte:[0,1,2].map(c=>{let m=0;for(let i=c;i<glowTex.image.data.length;i+=4)m=Math.max(m,glowTex.image.data[i]);return m})}})()`)},STRASSE);
  gleich([r.fehler,r.sparsam,r.normal],[0,0,1],'Shaderfehler, sparsam, normal');wahr(r.wirkt>3000,'nasser Boden und Räume sichtbar '+r.wirkt);gleich(r.flackert,0,'Boden und Fenster stehen still');
  wahr(Math.min(...r.karte)>120,'Lichtkarte '+r.karte);return r.wirkt+' Bildpunkte, Lichtkarte bis '+r.karte
 }
});
