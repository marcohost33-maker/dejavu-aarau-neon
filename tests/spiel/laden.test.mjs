// Langsame Leitung: das Spiel beginnt, während die Musik noch kommt. Ein halber Titel wird nicht angespielt.
import {lauf,wahr,gleich} from './helfer.mjs';
await lauf('Laden',{
 async spiel_vor_der_musik(b){
  // Die Haltemarke liegt mitten in den Titeln: der erste ist da, sein Nachfolger noch nicht.
  const s=await b.seite({warten:false});
  await s.waitForFunction(()=>!!window.pruef,null,{polling:100,timeout:45000});
  const r=await s.evaluate(()=>{const o={zustand:document.readyState};pruef('start(0)');for(let i=0;i<5;i++)takt();o.modus=pruef('mode');pruef('open33();play33(0)');o.halb=document.querySelector('#status33').textContent;o.titel=pruef('source33');return o});
  gleich(r,{zustand:'loading',modus:'game',halb:'Musik lädt noch · gleich nochmals tippen',titel:-1},'während des Ladens');
  b.weiter();await s.waitForFunction(()=>document.readyState!=='loading'&&document.querySelector('#mp33_3'),null,{polling:100,timeout:20000});
  const q=await s.evaluate(async()=>{await pruef('play33(0)');return [pruef('source33'),document.querySelector('#status33').textContent,await new Promise(ok=>{const d=pruef('deck33');if(d.duration>0)ok(Math.round(d.duration));else d.addEventListener('loadedmetadata',()=>ok(Math.round(d.duration)))})]});
  gleich([q[0],q[2]],[0,92],'ganzer Titel');wahr(!/lädt noch/.test(q[1]),'Hinweis weg');
  return 'Spielbeginn nach '+Math.round(b.anteil*100)+' % der Datei'
 }
},{halt:'<template id="mp33_1">'});
