// Das Bild zeigt überall, was da ist: nichts Sichtbares wird ausgelassen, nichts flackert in der Ferne, kein Fahrzeug füllt die Linse,
// und kein ungültiger Rechenwert macht schwarze Punkte.
// Feste Zufallsfolge, damit jeder Lauf dieselben Stellen prüft.
import {lauf,wahr,gleich} from './helfer.mjs';
const WERKZEUG=`(()=>{
 let k=4242;const z0=()=>((k=Math.imul(1664525,k)+1013904223>>>0)/4294967296);
 const px=()=>{const g=gl.getContext(),a=new Uint8Array(canvas3.width*canvas3.height*4);gl.render(sky,cam);g.readPixels(0,0,canvas3.width,canvas3.height,g.RGBA,g.UNSIGNED_BYTE,a);return a};
 const fern=(a,b,i)=>Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24;
 const anders=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)n+=fern(a,b,i);return n};
 const gehe=(x,z,y,az,pi)=>{flight=null;p.x=x;p.z=z;p.y=y??ground(x,z);p.vx=p.vy=p.vz=0;p.action=null;p.ground=true;p.onRoof37=y!==undefined;yaw=az;pitch=pi;tracking=false;arm38=0;p.face=PI-az;render(0)};
 const fliege=(x,z,y,az,pi)=>{flight={x,z,y,vx:0,vz:0,vy:0,bank:0,heading:az,oldYaw:az,oldPitch:.3,next:0};yaw=az;pitch=pi;tracking=false;render(0)};
 const nah=n=>{cam.near=n;cam.updateProjectionMatrix();return px()};
 window.bild={px,anders,fern,gehe,nah,
  stelle(art){
   for(;;){
    if(art==='flug'){fliege(X+20+z0()*1360,Z+20+z0()*720,60+z0()*130,z0()*6.283,.1+z0()*1.2);return}
    if(art==='dach'){const g=gates37[Math.floor(z0()*gates37.length)],x=g.x+g.dx,z=g.z+g.dz,y=roof37(x,z);if(!Number.isFinite(y))continue;gehe(x,z,y,z0()*6.283,.05+z0()*.6);return}
    const w=z0()*6.283,q=art==='insel'?[-5,425]:[1008,716],r=z0()*90,x=q[0]+Math.cos(w)*r,z=q[1]+Math.sin(w)*r;
    if(sampleAt(x,z)>=8)continue;gehe(x,z,undefined,z0()*6.283,.05+z0()*.5);return
   }
  }};
 start(0);roam=true;job=null;wait=0
})()`;
const buehne=async b=>{const s=await b.seite({breite:480,hoehe:270});await s.evaluate(code=>pruef(code),WERKZEUG);return s};
const schlimm=l=>Math.max(...l);
await lauf('Bild',{
 async nichts_ausgelassen(b){
  const s=await buehne(b),r=await s.evaluate(()=>{
   const aus={haus:[],zone:[],gleis:[],probe:0};
   for(const art of ['platz','insel','dach','flug'])for(let i=0;i<9;i++){
    bild.stelle(art);const ist=bild.px();
    const zeige=(liste,feld)=>{const weg=liste.filter(o=>!o.visible);weg.forEach(o=>o.visible=true);aus[feld].push(weg.length?bild.anders(ist,bild.px()):0);weg.forEach(o=>o.visible=false)};
    zeige(pruef('tiles'),'haus');zeige(pruef('zones.map(z=>z.root)'),'zone');zeige(pruef("rail.children.filter(o=>o!==express)"),'gleis');
    // Gegenprobe: eine sichtbare Kachel zu wenig muss auffallen.
    const da=pruef('tiles.filter(m=>m.visible)');da.forEach(o=>o.visible=false);aus.probe=Math.max(aus.probe,bild.anders(ist,bild.px()));da.forEach(o=>o.visible=true)
   }return aus});
  wahr(r.probe>10000,'Gegenprobe '+r.probe);
  for(const [k,l] of Object.entries(r))if(k!=='probe')wahr(schlimm(l)<60,'ausgelassen und doch sichtbar, '+k+' '+schlimm(l));
  return r.haus.length+' Stellen, höchstens '+schlimm([...r.haus,...r.zone,...r.gleis])+' Bildpunkte anders'
 },
 async gleise_vom_platz(b){
  const s=await buehne(b),r=await s.evaluate(()=>{const aus=[];
   for(let u=-50;u<=50;u+=20)for(const v of [-20,10,34]){const [x,z]=pruef('S').at(u,v);if(pruef('sampleAt')(x,z)>=8)continue;
    for(const ziel of [-90,-30,30,90]){bild.gehe(x,z,undefined,Math.atan2(ziel-u,v-82)-pruef('A'),.1);
     const ist=bild.px(),weg=pruef("[rail,...rail.children].filter(o=>!o.visible&&o!==express)");weg.forEach(o=>o.visible=true);aus.push(bild.anders(ist,bild.px()));weg.forEach(o=>o.visible=false)}}
   return aus});
  wahr(r.length>12,'geprüfte Stellen '+r.length);wahr(schlimm(r)<60,'Gleise fehlen im Bild '+schlimm(r));return r.length+' Blicke, höchstens '+schlimm(r)
 },
 async ferne_flackert_nicht(b){
  const s=await buehne(b),r=await s.evaluate(()=>{const aus={};
   for(const art of ['dach','flug']){const l=aus[art]=[];
    for(let i=0;i<14;i++){bild.stelle(art);const n=pruef('cam.near'),ist=bild.px(),a=bild.nah(Math.max(.18,n*2)),c=bild.nah(Math.max(.36,n*4));let f=0;
     // Zwei viel feinere Bilder sind sich einig, das gezeigte weicht ab: dort entscheidet die Rundung.
     for(let q=0;q<ist.length;q+=4)f+=!bild.fern(a,c,q)&&bild.fern(ist,a,q);bild.nah(n);l.push(f)}
    l.sort((x,y)=>x-y)}
   return aus});
  const mitte=l=>l[l.length>>1];
  for(const [k,l] of Object.entries(r))wahr(mitte(l)<=7,'unsichere Bildpunkte '+k+' im Mittel '+mitte(l));
  return 'Mitte Dach '+mitte(r.dach)+', Flug '+mitte(r.flug)
 },
 async keine_schwarzen_punkte(b){
  // Ein ungültiger Rechenwert kommt als Schwarz an. Hier malt ihn jeder Shader grün. Die Blicke hatten in R41.1 je mehrere davon.
  const s=await buehne(b),r=await s.evaluate(()=>{
   const orte=[[1027.4,476.56,47.23,3.54,.38],[882.28,607.17,null,3.2,.41],[1142.13,879.48,46.84,4.67,.62],[836.79,443.09,37.3,3.47,.56],[779.31,683.95,39.01,.99,.25],[889.48,407.54,null,3.69,.27],[698.92,511.74,null,1.81,.54],[284.44,524.5,21.58,5.98,.39],[768.87,712.79,44.76,.9,.47],[800.78,762.6,53.77,3.37,.32]];
   const bilder=()=>orte.map(([x,z,y,az,pi])=>{bild.gehe(x,z,y??undefined,az,pi);return bild.px()}),vorher=bilder(),arten=new Set();
   pruef('sky').traverse(o=>{for(const m of [].concat(o.material||[]))arten.add(m)});
   const alle=bedingung=>{for(const m of arten){const mal=t=>t.slice(0,t.lastIndexOf('}'))+';if('+bedingung+')gl_FragColor=vec4(0.,1.,0.,1.);}';
     const vor=m.vor43??=m.isShaderMaterial?m.fragmentShader:m.onBeforeCompile,key=m.key43??=m.customProgramCacheKey();
     if(m.isShaderMaterial)m.fragmentShader=mal(vor);else{m.onBeforeCompile=function(q,g){vor.call(this,q,g);q.fragmentShader=mal(q.fragmentShader)};m.customProgramCacheKey=()=>bedingung+key}
     m.needsUpdate=true}},
    gruen=l=>l.map((a,i)=>{let n=0;for(let j=0;j<a.length;j+=4)n+=a[j+1]-vorher[i][j+1]>40;return n});
   const c='gl_FragColor.';alle('!('+['r','g','b'].map(k=>'abs('+c+k+')<1e6').join('&&')+')');const n=gruen(bilder());
   // Gegenprobe: dieselbe Färbung, wenn sie immer greift.
   alle('gl_FragCoord.x<9.');return {n,probe:gruen(bilder()),arten:arten.size}});
  wahr(Math.min(...r.probe)>500,'Gegenprobe der Färbung '+r.probe);wahr(r.n.every(n=>!n),'ungültige Rechenwerte '+r.n);return r.n.length+' Blicke, '+r.arten+' Materialien'
 },
 async bus_in_der_linse(b){
  const s=await buehne(b),r=await s.evaluate(()=>{
   const flach=()=>{const a=bild.px(),z=new Map();for(let i=0;i<a.length;i+=4){const k=a[i]<<16|a[i+1]<<8|a[i+2];z.set(k,(z.get(k)||0)+1)}return Math.max(...z.values())/(a.length/4)};
   // Die Figur steht so, dass die Linse in einem Fahrzeug liegt. Gesucht ist eins, vor dem die Kamera Platz hat.
   for(const a of pruef("streams.flatMap(s=>s.cars.filter(a=>a.s>12&&a.s<s.len-12))")){
    const o=a.o.position,x=o.x,z=o.z;bild.gehe(x,z-4.6,undefined,0,.05);
    if(pruef('arm38')<4.6||Math.hypot(pruef('cam.position.x')-x,pruef('cam.position.z')-z)>.3)continue;
    const weg=!a.o.visible,ohne=flach();a.o.visible=true;const mit=flach();a.o.visible=false;
    bild.gehe(x,z-14,undefined,0,.05);return {weg,ohne,mit,zurueck:a.o.visible}
   }return {weg:'kein Fahrzeug gefunden'}});
  wahr(r.weg,'Bus an der Linse ausgelassen');wahr(r.mit>r.ohne*2,'Gegenprobe mit Bus '+r.mit.toFixed(2)+' gegen '+r.ohne.toFixed(2));wahr(r.zurueck,'Bus wieder da');
  return 'gleichfarbig '+(100*r.ohne).toFixed(0)+' statt '+(100*r.mit).toFixed(0)+' %'
 },
 async nach_kontextverlust_dasselbe(b){
  // Das Betriebssystem darf die Grafik jederzeit wegnehmen. Danach muss alles wieder da sein, auch gebackenes Licht und Himmel.
  const s=await buehne(b),r=await s.evaluate(async()=>{
   const orte=[],auf=n=>new Promise(ok=>pruef('canvas3').addEventListener(n,()=>setTimeout(ok,0),{once:true}));
   for(const art of ['platz','insel','dach','flug']){bild.stelle(art);orte.push(pruef('({x:p.x,z:p.z,y:p.y,dach:p.onRoof37,yaw,pitch,flug:flight})'))}
   const zeige=o=>{window.ort=o;pruef(`(()=>{const o=window.ort;if(o.flug){flight=o.flug;yaw=o.yaw;pitch=o.pitch;tracking=false;render(0)}else bild.gehe(o.x,o.z,o.dach?o.y:undefined,o.yaw,o.pitch)})()`);return bild.px()};
   const vor=orte.map(zeige),nochmals=orte.map(zeige),g=pruef('gl.getContext()'),ext=g.getExtension('WEBGL_lose_context');
   let w=auf('webglcontextlost');ext.loseContext();await w;const weg=g.isContextLost(),vorher=pruef('mode');w=auf('webglcontextrestored');ext.restoreContext();await w;
   const nach=orte.map(zeige);
   // Auch die Spielschleife selbst muss wieder zeichnen, nicht nur dieser Test.
   let gezeichnet=0;const R=pruef('gl'),echt=R.render;R.render=function(...a){gezeichnet++;return echt.apply(this,a)};pruef('resume()');for(let i=0;i<4;i++)takt();R.render=echt;
   return {weg,vorher,gezeichnet,ruhig:orte.map((o,i)=>bild.anders(vor[i],nochmals[i])),nach:orte.map((o,i)=>bild.anders(vor[i],nach[i])),probe:bild.anders(vor[0],vor[1])}});
  wahr(r.weg,'Kontext war nicht weg');wahr(r.probe>10000,'Gegenprobe zwei Orte '+r.probe);wahr(schlimm(r.ruhig)<20,'schon ohne Verlust anders '+schlimm(r.ruhig));
  gleich(r.vorher,'pause','Spielzustand ohne Bild');wahr(r.gezeichnet>0,'Das Spiel zeichnet nach der Rückkehr nicht weiter');
  wahr(schlimm(r.nach)<20,'nach der Rückkehr anders '+schlimm(r.nach)+' Bildpunkte');return r.nach.length+' Orte, höchstens '+schlimm(r.nach)+' Bildpunkte anders'
 }
});
