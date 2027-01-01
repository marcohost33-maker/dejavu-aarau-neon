// Die Kantenschule nur mit echten Eingaben: Tasten, Finger über das Prüfprotokoll des Browsers und nachgestellter Controller.
// Ein Mensch trifft den Absprung nie genau. Deshalb prüft der letzte Teil, wie viel Spielraum die Sprungübungen lassen.
import {lauf,wahr,gleich} from './helfer.mjs';
const PAD="window.pads=[];navigator.getGamepads=()=>window.pads;document.hasFocus=()=>true;window.neuesPad=id=>({index:0,id,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))})";
// Der 1. Januar 2027, ein Freitag, Tag 20819.
const NEUJAHR="{const E=Date;window.Date=class extends E{constructor(...a){a.length?super(...a):super(2027,0,1,12)}static now(){return E.now()}}}";
const wert=(s,c)=>s.evaluate(c=>pruef(c),c),bilder=(s,n)=>s.evaluate(n=>{for(let k=0;k<n;k++)takt(33)},n);

/** Jedes Gerät bietet an(was) und aus(was). */
async function tastatur(s){
 const K={vor:'w',links:'a',rechts:'d',sprint:'Shift',sprung:' ',klettern:'v',tief:'c',blick:'f',zurueck:'r'};
 return {an:k=>s.keyboard.down(K[k]),aus:k=>s.keyboard.up(K[k])}
}
async function controller(s){
 await s.evaluate(()=>{window.pads=[neuesPad('Xbox Wireless Controller (STANDARD GAMEPAD)')]});
 const setze=(k,v)=>s.evaluate(([k,v])=>{const p=pads[0],b={sprung:0,tief:1,zurueck:3,klettern:6,sprint:7,blick:11}[k];if(k==='vor')p.axes[1]=-v;else if(k==='links')p.axes[0]=-v;else if(k==='rechts')p.axes[0]=v;else p.buttons[b]={pressed:!!v,value:v}},[k,v]);
 return {an:k=>setze(k,1),aus:k=>setze(k,0)}
}
async function finger(s){
 const c=await s.context().newCDPSession(s),f=new Map(),r={},knopf={sprung:'#leap',klettern:'#grip18',tief:'#duck18',blick:'#navAR',zurueck:'#do18'};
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
/** Eine ganze Strecke, wie ein Mensch sie läuft: Blick aufs nächste Dach, vorwärts, Sprint, Sprung an der Kante. */
async function strecke(s,g,n){
 await wert(s,`start(0);begin60(${n});0`);await bilder(s,4);
 const lage=()=>s.evaluate(()=>pruef(`(()=>{const l=line60;if(!l||l.done||mode!=='game')return {ende:true,m:mode,i:l?.i,ms:l?.ms};const m=l.marks[l.i],a=sin(p.face),b=cos(p.face),d=Math.atan2(sin(face(p,m)-yaw),cos(face(p,m)-yaw));
  return {i:l.i,fern:near(m),a:p.action?(p.action.o.free59?p.action.stage:'wand'):'',boden:p.ground,quer:Math.abs(d),leiter:!p.onRoof37&&m.y-p.y>3.3&&!!findGate37(),tief:l.i>0&&!p.onRoof37&&p.ground&&m.y-p.y>3.3,
   kante:surface(p.x+a*.75,p.z+b*.75,p.y+.36).y<p.y-.55&&m.y>p.y-4.5,mauer:roof37(p.x+a*.6,p.z+b*.6)>p.y+.6,steht:hypot(p.vx,p.vz)<.5}})()`));
 const gedrueckt=new Set(),an=async k=>{if(!gedrueckt.has(k)){gedrueckt.add(k);await g.an(k)}},aus=async k=>{if(gedrueckt.delete(k))await g.aus(k)},tipp=async(k,n=2)=>{await an(k);await bilder(s,n);await aus(k)};
 let zurueck=0,steht=0,fest=0,z,k=0;
 for(;k<900;k++){
  z=await lage();if(z.ende)break;
  if(z.a==='wand'||z.leiter){await aus('vor');await aus('sprint');await an('klettern');await bilder(s,3);continue}
  await aus('klettern');
  if(z.a){if(z.a==='lip')await tipp('sprung');await bilder(s,1);continue}
  // Steht die Figur unten oder kommt sie nicht weiter, geht es zurück aufs letzte Dach.
  if(z.tief||fest>24){zurueck++;fest=0;for(const q of [...gedrueckt])await aus(q);await g.zurueck();await bilder(s,2);continue}
  if(z.boden&&z.quer>.06)await tipp('blick',1);
  // Über dem Ziel nimmt man den Daumen weg, sonst trägt der Schwung über das Dach hinaus.
  if(!z.boden&&z.fern<2.2){await aus('vor');await aus('sprint');await bilder(s,1);continue}
  await an('sprint');await an('vor');steht=z.steht?steht+1:0;fest=z.steht?fest+1:Math.max(0,fest-2);
  if(z.boden&&(z.kante||z.mauer||steht>6)){steht=0;await an('sprung');await bilder(s,9);await aus('sprung')}else await bilder(s,1)
 }
 for(const q of [...gedrueckt])await aus(q);
 return {...z,zurueck,k}
}
await lauf('Geräte',{
 async kantenlauf_mit_tasten(b){
  const s=await b.seite({breite:320,hoehe:200}),g=await tastatur(s);g.zurueck=()=>s.keyboard.press('r');const r=await strecke(s,g,0);
  gleich([r.ende,r.m,r.i],[true,'result60',7],'im Ziel '+JSON.stringify(r));return (r.ms/1000).toFixed(1)+' s, '+r.zurueck+' × zurück'
 },
 async kantenlauf_mit_fingern(b){
  const s=await b.seite({breite:375,hoehe:667,touch:true});await wert(s,'mobile=true;start(0);roam=true;0');await bilder(s,3);
  const g=await finger(s);g.zurueck=async()=>{await g.an('zurueck');await bilder(s,2);await g.aus('zurueck')};const r=await strecke(s,g,2);
  gleich([r.ende,r.m,r.i],[true,'result60',8],'im Ziel '+JSON.stringify(r));return (r.ms/1000).toFixed(1)+' s, '+r.zurueck+' × zurück'
 },
 async kantenlauf_mit_controller(b){
  const s=await b.seite({breite:320,hoehe:200,vorher:PAD}),g=await controller(s);g.zurueck=async()=>{await g.an('zurueck');await bilder(s,2);await g.aus('zurueck')};const r=await strecke(s,g,1);
  gleich([r.ende,r.m,r.i],[true,'result60',8],'im Ziel '+JSON.stringify(r));return (r.ms/1000).toFixed(1)+' s, '+r.zurueck+' × zurück'
 },
 async tageslinie_mit_fingern(b){
  // Vom Startbild mit echten Berührungen bis ins Ziel, auf dem kleinsten Bildschirm.
  const s=await b.seite({breite:320,hoehe:568,touch:true,vorher:NEUJAHR});await wert(s,'mobile=true;menu37(true);0');
  const tippe=async q=>{const e=s.locator(q);await e.scrollIntoViewIfNeeded();await e.tap()};
  await tippe('#openLauf60');await tippe('#open61');
  const m=await s.evaluate(()=>{const s=document.querySelector('#sheet'),t=[...s.querySelectorAll('button')].map(e=>e.getBoundingClientRect());return [s.scrollWidth<=s.clientWidth,Math.min(...t.map(r=>r.height))>=44,Math.min(...t.map(r=>r.width))>=32,document.documentElement.scrollWidth]});
  gleich(m,[true,true,true,320],'Platz und Tippflächen');
  await tippe('[data-tag="20818"]');gleich(await wert(s,"$('day61').textContent"),'Donnerstag, 31. Dezember','gestern gewählt');await tippe('[data-tag="20819"]');await tippe('#run61');gleich(await wert(s,'[mode,line60.n]'),['game',20819],'läuft');
  const g=await finger(s);g.zurueck=async()=>{await g.an('zurueck');await bilder(s,2);await g.aus('zurueck')};const r=await strecke(s,g,20816);
  gleich([r.ende,r.m,r.i],[true,'result60',await wert(s,'course61(20816).marks.length')],'im Ziel '+JSON.stringify(r));return (r.ms/1000).toFixed(1)+' s, '+r.zurueck+' × zurück'
 },
 async kalender_mit_tasten_und_steuerkreuz(b){
  const s=await b.seite({breite:740,hoehe:360,vorher:PAD+';'+NEUJAHR}),wo=()=>s.evaluate(()=>{const a=document.activeElement;return a.dataset.tag?+a.dataset.tag-20819:a.id||a.textContent});
  await wert(s,'menu61(true);0');const weg=[await wo()];
  for(const k of ['ArrowDown','ArrowUp','ArrowDown','ArrowUp','ArrowUp','ArrowLeft','ArrowDown','ArrowDown','ArrowDown','ArrowUp']){await s.keyboard.press(k);weg.push(await wo())}
  // Freitag zuunterst: nach oben hinaus auf den Knopf, links ein Tag, nach unten wieder hinaus zum nächsten Knopf.
  gleich(weg,['run61',0,-7,0,-7,-14,-15,-8,-1,'Alle Linien',0],'Pfeiltasten');
  await s.keyboard.press('ArrowRight');gleich(await wo(),0,'morgen ist noch zu');await s.keyboard.press('ArrowLeft');await s.keyboard.press('Enter');gleich([await wert(s,"$('day61').textContent"),await wo()],['Donnerstag, 31. Dezember',-1],'Enter wählt');
  await s.keyboard.press('Shift+Tab');gleich(await wo(),'run61','Tab hält nur einmal im Kalender');
  await s.evaluate(()=>{window.pads=[neuesPad('Xbox Wireless Controller (STANDARD GAMEPAD)')]});await bilder(s,3);
  const druck=async n=>{await s.evaluate(n=>{pads[0].buttons[n]={pressed:true,value:1}},n);await bilder(s,2);await s.evaluate(n=>{pads[0].buttons[n]={pressed:false,value:0}},n);await bilder(s,2)},spur=[];
  for(const n of [13,12,14,15,15]){await druck(n);spur.push(await wo())}
  gleich(spur,[-1,-8,-9,-8,-7],'Steuerkreuz');await druck(0);gleich(await wert(s,"$('day61').textContent"),'Freitag, 25. Dezember','A wählt');await wert(s,"$('run61').focus();0");await druck(0);gleich(await wert(s,'[mode,line60.n]'),['game',20812],'A startet')
 },
 async zweiter_finger(b){
  // Der linke Daumen hält den Stick. Pause, Karte und Anzeige müssen mit dem zweiten Finger trotzdem gehen, und nur einmal.
  const s=await b.seite({breite:375,hoehe:667,touch:true});await wert(s,'mobile=true;start(0);roam=true;0');await bilder(s,3);
  const c=await s.context().newCDPSession(s),ort=q=>s.evaluate(q=>{const r=document.querySelector(q).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}},q),sende=(type,touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
  const halte={...await ort('#stick'),id:1},tippe=async(q,mit)=>{const o={...await ort(q),id:2};if(mit)await sende('touchStart',[halte]);await sende('touchStart',mit?[halte,o]:[o]);await sende('touchEnd',[o]);await s.waitForTimeout(60);const m=await wert(s,'mode');if(mit)await sende('touchEnd',[halte]).catch(()=>{});return m};
  gleich(await tippe('#pauseAR',true),'pause','Pause mit gehaltenem Stick');await wert(s,'resume();0');await bilder(s,2);
  gleich(await tippe('#pauseAR',false),'pause','Pause mit einem Finger');await wert(s,'resume();0');await bilder(s,2);
  gleich(await tippe('#mapAR',true),'map','Karte mit gehaltenem Stick');await wert(s,'resume();begin60(0);yaw+=2;0');await bilder(s,2);
  await tippe('#navAR',true);wahr(await wert(s,'cos(yaw-face(p,line60.marks[0]))>.999'),'Anzeige dreht den Blick');
  // Nach längerem Halten lässt sich das Ende der Berührung nicht mehr abbrechen. Der Tipp zählt trotzdem, ein später Klick des Browsers nicht noch einmal.
  await s.evaluate(()=>{const e=document.querySelector('#pauseAR'),r=e.getBoundingClientRect(),t=(id,target)=>new Touch({identifier:id,target,clientX:r.x+5,clientY:r.y+5});
   e.dispatchEvent(new TouchEvent('touchend',{bubbles:true,cancelable:false,touches:[t(1,document.querySelector('#stick'))],changedTouches:[t(2,e)]}))});
  gleich(await wert(s,'mode'),'pause','Pause nach langem Halten');await wert(s,'resume();0');await s.mouse.click(...Object.values(await ort('#pauseAR')));gleich(await wert(s,'mode'),'game','kein zweites Auslösen');
  await s.waitForTimeout(550);await s.mouse.click(...Object.values(await ort('#pauseAR')));gleich(await wert(s,'mode'),'pause','danach wieder normal')
 },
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
