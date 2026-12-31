// Jedes Fenster: Ausgang immer sichtbar, auch mit weiter und mit 30 % grösserer Schrift auf 320 × 568 und 568 × 320.
import {lauf,wahr,gleich} from './helfer.mjs';
const D={pause:'start(0);pauseAR()',optionen:'home();options(true)',karte:'start(0);map()',dachmenu:'home();menu37()',linien:'home();menu39(true)',zeiten:'home();menu40(true)',spruenge:'home();menuJumps38(true)',dachbank:'home();bank41(true)',loeschen:'home();purge40(true)',uhr:'begin39(0,false,true);pauseAR()',spielstand:'home();passport31(true)',sicherung:'home();passport31(true);bank35()',atelier:'home();passport31(true);folio32()',galerie:'start(0);gallery29()',bildzeiten:'home();measureMenu30(true)',fahrten:'home();lines30(true)',spray:'start(0);simulate({x:0,z:0},H);palette28()',ziel:'start(0,true);started=true;runClock=33;run35.times=[...Array(15).keys()].map(i=>(i+1)*2200);complete()'};
const messe=([code,art])=>{
 pruef(code);const sheet=document.querySelector('#sheet'),out=document.querySelector('#exit42');
 document.adoptedStyleSheets=[];
 if(art==='weit'){const c=new CSSStyleSheet();c.replaceSync('*{letter-spacing:.12em!important}');document.adoptedStyleSheets=[c]}
 if(art==='gross')for(const [e,f] of [...sheet.querySelectorAll('*')].filter(e=>!e.closest('svg')).map(e=>[e,parseFloat(getComputedStyle(e).fontSize)]))e.style.setProperty('font-size',f*1.3+'px','important');
 const w=[],r0=sheet.getBoundingClientRect();
 if(!out)return ['kein Schliessen-Knopf'];
 if(r0.left<0||r0.right>innerWidth-8)w.push('Fenster '+Math.round(r0.left)+' bis '+Math.round(r0.right));
 if(sheet.scrollWidth>sheet.clientWidth+1)w.push('quer '+(sheet.scrollWidth-sheet.clientWidth));
 for(const y of [0,1e6]){sheet.scrollTop=y;const r=out.getBoundingClientRect(),oben=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
  if(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth||!out.contains(oben))w.push('Ausgang verdeckt bei '+(y?'Ende':'Anfang')+' '+Math.round(r.top));
  if(r.width<44||r.height<44)w.push('Ausgang klein '+r.width+'×'+r.height)}
 const vor=pruef('mode');out.click();if(pruef('mode')===vor)w.push('schliesst nicht '+vor);
 document.adoptedStyleSheets=[];return w
};
const format=(breite,hoehe)=>async b=>{
 const s=await b.seite({breite,hoehe,touch:true,bewegung:'reduce'}),mangel=[];
 for(const [name,code] of Object.entries(D))for(const art of ['normal','weit','gross']){const r=await s.evaluate(messe,[code,art]);if(r.length)mangel.push(name+'/'+art+': '+r.join(', '))}
 gleich(s.fehler,[],'Seitenfehler');if(mangel.length)throw Error(mangel.length+' Mängel · '+mangel.slice(0,9).join(' | '));return Object.keys(D).length*3+' Fenster'
};
await lauf('Fenster',{
 hoch_320:format(320,568),quer_568:format(568,320),
 async fokus_und_name(b){
  const s=await b.seite({breite:1280,hoehe:800});
  const r=await s.evaluate(()=>{pruef('home();menu39(true)');const a=document.activeElement;return {fokus:a.id==='exit42',drin:document.querySelector('#sheet').contains(a),name:document.querySelector('#heading').textContent,tag:document.querySelector('#heading').tagName}});
  gleich(r,{fokus:false,drin:true,name:'Dachlinien',tag:'H1'},'Fokus und Name');
  await s.keyboard.press('Escape');gleich(await s.evaluate(()=>pruef('mode')),'home','Escape')
 }
});
