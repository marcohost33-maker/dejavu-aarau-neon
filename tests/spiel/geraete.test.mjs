// Die Kantenschule nur mit echten Eingaben: Tasten, Finger über das Prüfprotokoll des Browsers und nachgestellter Controller.
// Ein Mensch trifft den Absprung nie genau. Deshalb prüft der letzte Teil, wie viel Spielraum die Sprungübungen lassen.
import {lauf,wahr,gleich} from './helfer.mjs';
const PAD="window.pads=[];navigator.getGamepads=()=>window.pads;document.hasFocus=()=>true;window.neuesPad=id=>({index:0,id,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))})";
const wert=(s,c)=>s.evaluate(c=>pruef(c),c),bilder=(s,n)=>s.evaluate(n=>{for(let k=0;k<n;k++)takt(33)},n);

/** Jedes Gerät bietet an(was) und aus(was). */
async function tastatur(s){
 const K={vor:'w',links:'a',rechts:'d',sprint:'Shift',sprung:' ',klettern:'v',tief:'c'};
 return {an:k=>s.keyboard.down(K[k]),aus:k=>s.keyboard.up(K[k])}
}
async function controller(s){
 await s.evaluate(()=>{window.pads=[neuesPad('Xbox Wireless Controller (STANDARD GAMEPAD)')]});
 const setze=(k,v)=>s.evaluate(([k,v])=>{const p=pads[0],b={sprung:0,tief:1,klettern:6,sprint:7}[k];if(k==='vor')p.axes[1]=-v;else if(k==='links')p.axes[0]=-v;else if(k==='rechts')p.axes[0]=v;else p.buttons[b]={pressed:!!v,value:v}},[k,v]);
 return {an:k=>setze(k,1),aus:k=>setze(k,0)}
}
async function finger(s){
 const c=await s.context().newCDPSession(s),f=new Map(),r={},knopf={sprung:'#leap',klettern:'#grip18',tief:'#duck18'};
 const ort=q=>s.evaluate(q=>{const e=document.querySelector(q),r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(!r.width||!e.contains(document.elementFromPoint(x,y)))throw Error(q+' ist nicht antippbar');return {x,y,r:r.width}},q);
 const sende=(type,touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints}),mitte=await ort('#stick');
 const stick=async()=>{
  const x=(r.rechts||0)-(r.links||0),y=-(r.vor||0),weit=mitte.r*(r.sprint?.5:.36);
  if(!x&&!y){const q=f.get('stick');if(q){f.delete('stick');await sende('touchEnd',[q])}return}
  if(!f.has('stick')){f.set('stick',{x:mitte.x,y:mitte.y,id:1});await sende('touchStart',[...f.values()])}
  f.set('stick',{x:mitte.x+x*weit,y:mitte.y+y*weit,id:1});await sende('touchMove',[...f.values()])
 };
 return {an:async k=>{if(!knopf[k]){r[k]=1;return stick()}const o=await ort(knopf[k]);f.set(k,{x:o.x,y:o.y,id:2+Object.keys(knopf).indexOf(k)});await sende('touchStart',[...f.values()])},
  aus:async k=>{if(!knopf[k]){r[k]=0;return stick()}const q=f.get(k);f.delete(k);await sende('touchEnd',[q])}}
}
async function schule(s,g){
 const hinweise=new Set(),lies=async()=>hinweise.add((await s.textContent('#tipAR')).trim()),tippe=async k=>{await g.an(k);await bilder(s,2);await g.aus(k);await bilder(s,1)};
 const bis=async(c,n,schritt=3)=>{for(let k=0;k<n&&!(await wert(s,c));k++)await bilder(s,schritt)};
 const gewonnen='school59.won',haengt="p.action?.stage==='lip'",offen=[];
 for(let n=0;n<6;n++){
  await wert(s,`begin59(${n});0`);await bilder(s,3);await lies();
  if(n===5){await tippe('klettern');await bis(haengt,20);await lies();await tippe('tief')}
  else if(n===2||n===3){
   const q=n===2?'links':'rechts';await g.an('vor');await bilder(s,12);await g.aus('vor');await tippe('klettern');await bis(haengt,20);await lies();
   await g.an(q);await bis('!!p.action&&ready59(p.action)',70,5);await g.aus(q);await bilder(s,4);await lies();await tippe('sprung')
  }else{
   if(n)await g.an('sprint');await g.an('vor');
   await bis(n===4?'p.ground&&surface(p.x+sin(p.face)*.6,p.z+cos(p.face)*.6,p.y+.4).y<p.y-1.2':'p.ground&&hypot(p.x-school59.mark[0],p.z-school59.mark[2])<1.5',90,1);
   await g.an('sprung');await bilder(s,8);await g.aus('sprung');await bis(gewonnen,20,4);await g.aus('vor');if(n)await g.aus('sprint')
  }
  await bis(gewonnen,20,4);await bilder(s,2);await lies();if(!await wert(s,gewonnen))offen.push(n+1)
 }
 gleich(offen,[],'nicht geschaffte Übungen');return [...hinweise]
}
await lauf('Geräte',{
 async kantenschule_mit_tasten(b){
  const s=await b.seite({breite:320,hoehe:200});await wert(s,'start(0);roam=true;0');await bilder(s,3);
  const h=await schule(s,await tastatur(s));wahr(h.includes('Leertaste · Hochziehen')&&h.includes('C · Loslassen'),'Tasten im Hinweis '+h)
 },
 async kantenschule_mit_fingern(b){
  const s=await b.seite({breite:375,hoehe:667,touch:true});await wert(s,'mobile=true;start(0);roam=true;0');await bilder(s,3);
  const h=await schule(s,await finger(s));wahr(h.includes('Hoch antippen')&&h.includes('Lösen antippen'),'Knöpfe im Hinweis '+h)
 },
 async kantenschule_mit_controller(b){
  const s=await b.seite({breite:320,hoehe:200,vorher:PAD});await wert(s,'start(0);roam=true;0');await bilder(s,3);
  const h=await schule(s,await controller(s));wahr(h.includes('A · Hochziehen')&&h.includes('B · Loslassen')&&h.includes('Steuerkreuz · Nächste Übung'),'Tasten im Hinweis '+h);
  gleich(h.filter(t=>/Leertaste|(^|· )[VCG]( ·|$)/.test(t)).slice(1),[],'keine Tastatur im Hinweis, sobald der Controller benutzt ist');
  // Das zuletzt benutzte Gerät entscheidet. Jede Marke nennt ihre eigenen Tasten.
  const name=id=>s.evaluate(id=>{pads[0].id=id;pruef('slot19.id='+JSON.stringify(id)+";padTalk13=true;announce('V Halt · S runter · Q Abstoss · Leertaste')");return document.querySelector('#msgAR').textContent},id);
  gleich([await name('Xbox'),await name('DualSense (Vendor: 054c)'),await name('Pro Controller (Vendor: 057e)')],['LT Halt · Stick ↓ runter · LB Abstoss · A','L2 Halt · Stick ↓ runter · L1 Abstoss · ✕','ZL Halt · Stick ↓ runter · L Abstoss · B'],'drei Marken');
  await s.evaluate(()=>{pads=[]});await s.keyboard.press('ArrowUp');gleich(await s.evaluate(()=>{pruef("announce('V · Zur Leiter · Bus E5, 4 D-Mark')");return document.querySelector('#msgAR').textContent}),'V · Zur Leiter · Bus E5, 4 D-Mark','zurück an der Tastatur')
 },
 async spielraum_beim_absprung(b){
  const s=await b.seite({breite:320,hoehe:200}),r=await s.evaluate(()=>pruef(`(()=>{const o={};start(0);roam=true;trafficOn=false;
   const E=k=>({x:0,z:0,jump:false,hold:false,softLow:false,low:false,sprint:false,act:false,dodge:false,do:false,doHold:false,grip:false,gripHold:false,...k});
   for(const [n,abstaende] of [[0,[.6,1.2,2,3]],[1,[.6,1.2,2,3,4]],[4,[3.7,4.5,5.5]]]){let gut=0,alle=0;
    for(const w of [-.26,0,.26])for(const d of abstaende){alle++;begin59(n);wait=0;const a=lessons59[n][4],m=school59.mark;let j=-1;
     for(let k=0;k<420&&!school59.won;k++){const J=j<0&&(m[0]-p.x)*sin(a)+(m[2]-p.z)*cos(a)<=d;if(J)j=k;evolve35(E({x:sin(a+w),z:-cos(a+w),sprint:n>0,jump:J,hold:j>=0&&k-j<14}),H)}
     gut+=school59.won}
    o[n+1]=gut+'/'+alle}
   return o})()`));
  gleich(r,{1:'12/12',2:'15/15',5:'9/9'},'früh, spät und schräg');return Object.values(r).join(', ')
 }
});
