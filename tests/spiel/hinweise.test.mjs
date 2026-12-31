// Hinweis, Aktionszeile und Streife liegen frei: keine Überschneidung untereinander, mit Zielkasten oder Tasten.
import {lauf,wahr,gleich} from './helfer.mjs';
const messe=weit=>{
 pruef('start(0)');for(let i=0;i<3;i++)takt();
 document.adoptedStyleSheets=[];if(weit){const c=new CSSStyleSheet();c.replaceSync('*{letter-spacing:.12em!important}');document.adoptedStyleSheets=[c]}
 const r=e=>e.getBoundingClientRect(),da=e=>e.getClientRects().length&&r(e).width>0,trifft=(a,b)=>a.left<b.right-.5&&b.left<a.right-.5&&a.top<b.bottom-.5&&b.top<a.bottom-.5;
 const aus=[];let unten=1,n=0;
 for(const jagd of [0,9])for(const text of [document.querySelector('#msgAR').textContent,'Noa · Sammle drei Dosen für den Steg']){
  pruef('chase='+jagd+';danger=.3;announce('+JSON.stringify(text)+',3);hudAR()');
  const texte=['#msgAR','#tipAR','#policeAR'].map(q=>document.querySelector(q)).filter(da),rest=[...document.querySelectorAll('#navAR,#toolsAR>*,#belt33>*,#touch button,#touch .stick,#stick,#viewStick')].filter(da);
  if(texte.length!==(jagd?3:2))aus.push('sichtbar '+texte.length);n+=rest.length;
  for(const [i,a] of texte.entries()){const q=r(a);if(q.left<0||q.right>innerWidth||q.top<0||q.bottom>innerHeight)aus.push(a.id+' ausserhalb');
   for(const e of [...texte.slice(i+1),...rest])if(trifft(q,r(e)))aus.push(a.id+' auf '+(e.id||e.textContent.trim()))}
  unten=Math.min(unten,r(document.querySelector('#msgAR')).top/innerHeight)
 }
 // Im Rabenflug kommen die Flugtasten dazu.
 pruef('chase=0;danger=0;wait=0');pruef('takeFlight();hudAR()');
 {const texte=['#msgAR','#tipAR'].map(q=>document.querySelector(q)).filter(da),tasten=[...document.querySelectorAll('#skyKeys button,#navAR,#toolsAR>*,#belt33>*,#stick,#viewStick,#touch button')].filter(da);
  if(texte.length!==2||!da(document.querySelector('#skyUp')))aus.push('Flug nicht messbar');
  for(const a of texte)for(const e of tasten)if(trifft(r(a),r(e)))aus.push('Flug '+a.id+' auf '+(e.id||e.textContent.trim()))}
 pruef('leaveFlight(false)');document.adoptedStyleSheets=[];return {aus:[...new Set(aus)],unten,n}
};
const faelle={};
for(const [breite,hoehe,touch] of [[1280,720,false],[1920,1080,false],[390,844,true],[844,390,true],[320,568,true],[568,320,true]])faelle['f'+breite+'x'+hoehe]=async b=>{
 const s=await b.seite({breite,hoehe,touch,bewegung:'reduce'}),notiz=[];
 for(const weit of [false,true]){const r=await s.evaluate(messe,weit);wahr(r.n>8,'verglichene Teile '+r.n);gleich(r.aus,[],weit?'weite Schrift':'normal');if(!touch)wahr(r.unten>.65,'Hinweis im unteren Bereich '+r.unten);notiz.push(r.unten.toFixed(2))}
 await s.close();return 'Oberkante bei '+notiz.join(' / ')
};
await lauf('Hinweise',faelle);
