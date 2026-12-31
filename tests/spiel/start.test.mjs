// Start: fehlendes WebGL 2, Kontextverlust in der Pause.
import {lauf,wahr,gleich} from './helfer.mjs';
const OHNE2=`const o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl2'?null:o.call(this,k,...a)}`;
await lauf('Start',{
 async webgl2_fehlt(b){
  const s=await b.seite({vorher:OHNE2,warten:false});
  await s.waitForFunction(()=>!!window.pruef||/WebGL 2/.test(document.querySelector('#loadAR').textContent),null,{polling:100,timeout:60000});
  wahr(await s.evaluate(()=>!window.pruef),'ohne WebGL 2 darf das Spiel nicht mit defekten Shadern starten');
  gleich(await s.evaluate(()=>document.querySelector('#loadAR').hidden),false,'Hinweis versteckt');
  await s.evaluate(()=>document.querySelector('#loadAR').click());
  await s.waitForFunction(()=>location.hash==='#classic'&&!document.querySelector('#home').hidden,null,{polling:100,timeout:60000})
 },
 async kontextverlust_in_der_pause(b){
  const s=await b.seite({bewegung:'no-preference'});
  const r=await s.evaluate(async()=>{
   const g=pruef('gl.getContext()'),ext=g.getExtension('WEBGL_lose_context'),r={};
   const farben=()=>{const w=g.drawingBufferWidth,h=g.drawingBufferHeight,a=new Uint8Array(4*w*h);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,a);const f=new Set();for(let i=0;i<a.length;i+=388)f.add(a[i]<<16|a[i+1]<<8|a[i+2]);return f.size};
   pruef('start(0)');takt();pruef('pauseAR()');takt();r.vor=farben();
   g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);r.leer=farben();
   const auf=n=>new Promise(ok=>pruef('canvas3').addEventListener(n,()=>setTimeout(ok,0),{once:true}));
   let w=auf('webglcontextlost');ext.loseContext();await w;takt();
   w=auf('webglcontextrestored');ext.restoreContext();await w;takt();r.nach=farben();r.modus=pruef('mode');return r});
  gleich(r.leer,1,'Gegenprobe leeres Bild');wahr(r.vor>100,'Bild vor dem Verlust');wahr(r.nach>100,'Bild nach der Rückkehr');gleich(r.modus,'pause','Modus');
  return r.vor+' / '+r.leer+' / '+r.nach+' Farben'
 }
});
