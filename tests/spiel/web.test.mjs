// Verhalten auf einer Webadresse: Neuladen, zwei Fenster, voller und gesperrter Speicher, passende Hinweise, keine fremde Marke.
import {lauf,wahr,gleich} from './helfer.mjs';
let ctx;const bereich=async b=>ctx||=await b.browser.newContext({viewport:{width:375,height:667},reducedMotion:'no-preference',bypassCSP:true});
const zeit=(n,ms)=>`(()=>{const t=make39(${n},true);t.watch={ms:${ms},keep:true,times:[...t.legs.map((_,i)=>1000*(i+1)),${ms}-500,${ms}],frames:[]};return store40(t)})()`;
await lauf('Web',{
 async neuladen(b){
  const s=await b.seite({kontext:await bereich(b)});
  const lies=()=>s.evaluate(()=>pruef("({opt40,zeit:best40(make39(0,true))?.times.at(-1)??null,gain33,stadt:best(),stationen:earned.size,stock28,archiv:list35.length})"));
  const leer=await lies();gleich([leer.zeit,leer.stock28,leer.stationen],[null,12,0],'Ausgangslage');
  await s.evaluate(z=>{pruef("opt40=true;storeLocal('roofOpt40',1);gain33=17;saveFM34('level',17);storeLocal('t0',33.3);earned.add(routes[2].id);storeLocal('p'+routes[2].id,'1');stock28=7;save28()");pruef(z)},zeit(0,9000));
  await s.waitForFunction(()=>pruef('list35.length')===1,null,{polling:100,timeout:10000});
  await s.reload({waitUntil:'domcontentloaded'});await s.waitForFunction(()=>window.pruef&&pruef('list35.length')===1,null,{polling:100,timeout:60000});
  gleich(await lies(),{opt40:true,zeit:9000,gain33:17,stadt:33.3,stationen:1,stock28:7,archiv:1},'nach dem Neuladen');await s.close()
 },
 async zwei_fenster(b){
  const k=await bereich(b),a=await b.seite({kontext:k}),c=await b.seite({kontext:k});
  await a.evaluate(()=>pruef('stock28=5;save28()'));await c.waitForFunction(()=>pruef('dirty28'),null,{polling:50,timeout:5000});
  gleich(await c.evaluate(()=>pruef('stock28=9;save28()')),false,'zweites Fenster überschreibt nicht');
  await c.evaluate(z=>pruef(z),zeit(1,9000));gleich(await a.evaluate(z=>pruef(z),zeit(1,9500)),'Bisherige Bestzeit bleibt','langsamere Zeit');
  gleich(await a.evaluate(()=>pruef('best40(make39(1,true)).times.at(-1)')),9000,'schnellere Zeit aus dem anderen Fenster');await a.close();await c.close()
 },
 async voll_und_gesperrt(b){
  const s=await b.seite();
  const r=await s.evaluate(z=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('voll','QuotaExceededError')};try{return [pruef('opt40=true;'+z),pruef('best40(make39(2,true)).times.at(-1)')]}finally{Storage.prototype.setItem=o}},zeit(2,9500));
  gleich(r,['Bestzeit nur in dieser Sitzung',9500],'voller Speicher');await s.close();
  const z=await b.seite({vorher:"for(const k of ['localStorage','indexedDB'])Object.defineProperty(window,k,{get(){throw new DOMException('zu','SecurityError')}})"});
  gleich(await z.evaluate(()=>{pruef('start(0,true)');for(let i=0;i<5;i++)takt();return pruef('mode')}),'game','Spiel ohne Speicher');gleich(z.fehler,[],'Seitenfehler');await z.close()
 },
 async hinweise(b){
  const s=await b.seite(),t=await s.evaluate(()=>{const o={};pruef('home();menu40(true)');o.zeiten=document.querySelector('#race40').textContent;pruef('home();passport31(true);bank35()');o.sicherung=document.querySelector('#note35').textContent;pruef('home();open33()');o.radio=document.querySelector('#radio33 header').textContent;return o});
  wahr(/in diesem Browser/.test(t.zeiten)&&!/beim Neuladen verloren/.test(t.zeiten),'Text Dachzeiten');wahr(/in diesem Browser/.test(t.sicherung)&&!/Dateipfad/.test(t.sicherung),'Text Sicherung');
  wahr(/In-Ears/.test(t.radio)&&!/AirPods/i.test(t.radio),'Radio '+t.radio)
 }
});
