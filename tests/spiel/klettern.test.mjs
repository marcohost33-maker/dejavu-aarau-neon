// Erster Aufstieg: ein zu früher Sprung wird erklärt, ändert am Steigen aber nichts.
import {lauf,wahr,gleich} from './helfer.mjs';
const steige=sprung=>{
 pruef('opt40=false;home();begin39(0,true)');
 for(let k=0;k<400&&pruef('p.action?.stage')!=='rise';k++)pruef(`simulate({x:0,z:0,grip:${k===0},gripHold:true},H)`);
 const o={start:pruef('p.action?.stage'),tipp:0};pruef("wait=0;announce('leer',9);hudAR()");o.tipp=document.querySelector('#tipAR').textContent;
 for(let k=0;k<20;k++)pruef(`simulate({x:0,z:0,gripHold:true,jump:${sprung&&k===5}},H)`);
 o.meldung=document.querySelector('#msgAR').textContent;o.lage=[pruef('p.y'),pruef('p.action.stage'),pruef('p.action.t')];
 let n=0;for(;n<900&&pruef('p.action?.stage')!=='lip';n++)pruef('simulate({x:0,z:0,gripHold:true},H)');
 pruef("announce('leer',9);simulate({x:0,z:0,jump:true},H)");o.kante=[n,pruef('p.action?.stage'),document.querySelector('#msgAR').textContent];return o
};
await lauf('Klettern',{
 async frueher_sprung(b){
  const s=await b.seite(),ohne=await s.evaluate(steige,false),mit=await s.evaluate(steige,true);
  gleich([ohne.start,ohne.meldung],['rise','leer'],'ohne Sprung');
  gleich(mit.lage,ohne.lage,'gleiches Steigen');gleich(mit.kante,ohne.kante,'gleicher Weg an die Kante');gleich(mit.kante.slice(1),['mantle','leer'],'Sprung an der Kante wirkt');
  gleich(mit.meldung,'Noch nicht oben · Sprung erst an der Dachkante','Meldung');gleich(mit.tipp,'Bis zur Dachkante · dann Sprung','Aktionszeile')
 }
});
