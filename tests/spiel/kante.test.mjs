// Dachkanten als Griff, Kantenschule, neue Aufstiege, Griffrhythmus und Gelände. Alles mit der Physik des Spiels gerechnet.
import {lauf,wahr,gleich} from './helfer.mjs';
const BOT=`window.E=k=>({x:0,z:0,jump:false,hold:false,softLow:false,low:false,sprint:false,act:false,dodge:false,do:false,doHold:false,grip:false,gripHold:false,...k});
 window.entlang=(s,f=0)=>{const g=p.action?.o;return g?{x:-g.dz*s+g.dx*f,z:-(g.dx*s+g.dz*f)}:{x:0,z:0}};
 window.hin=(x,z,a)=>{spawn(0);roam=true;const f=surface(x,z,ground(x,z)+60);Object.assign(p,{x,z,y:f.y,fall:f.y,face:a,foot:null,onRoof37:f.roof});yaw=Math.atan2(sin(a),-cos(a));return f};
 window.springe=(a,o={})=>{let j=false,stufen=[];for(let n=0;n<500;n++){const e=ray59(p.x,p.z,sin(a),cos(a),1.5,p.y+.36,p.y+3.4),J=!j&&!!e;evolve35(E({x:sin(a),z:-cos(a),sprint:true,hold:true,jump:J,...o}),H);if(J)j=true;const s=p.action?.stage;if(s&&s!==stufen.at(-1))stufen.push(s);if(j&&p.ground&&n>20)break}return {stufen,oben:p.onRoof37,y:p.y}};
 start(0);roam=true;trafficOn=false;0`;
const buehne=async(b,o)=>{const s=await b.seite(o);await s.evaluate(c=>pruef(c),BOT);return s};
const ORT='181.82,500.05,1.855';// 3,11 m hohe Kante, allein mit dem Sprung nicht erreichbar
await lauf('Kante',{
 async greifen_im_sprung(b){
  const s=await buehne(b),r=await s.evaluate(o=>pruef(`(()=>{const o={};
   hin(${o});const y0=p.y;o.hilfe=springe(1.855);o.hoehe=p.y-y0;
   assistAR=false;hin(${o});o.ohne=springe(1.855);hin(${o});o.taste=springe(1.855,{gripHold:true}).stufen;assistAR=true;
   hin(${o});o.tief=springe(1.855,{low:true}).stufen;return o})()`),ORT);
  gleich(r.hilfe.stufen,['catch','lip','mantle'],'Griffhilfe greift und zieht hoch');wahr(r.hilfe.oben&&r.hoehe>2.9,'auf dem Dach '+r.hoehe);
  gleich(r.ohne.stufen,[],'ohne Griffhilfe greift nichts von selbst');wahr(!r.ohne.oben,'unten geblieben');
  gleich(r.taste[0],'catch','Klettern gehalten greift auch ohne Griffhilfe');gleich(r.tief,[],'Tief verhindert den Griff');
  return r.hoehe.toFixed(2)+' m'
 },
 async greifen_aus_dem_stand(b){
  // Die Figur steht schon an der Wand, unter dem Dachvorsprung. Die Kante liegt dann hinter ihrem Kopf.
  const s=await buehne(b);await s.evaluate(()=>{pruef('begin59(0);wait=0;0');for(let n=0;n<4;n++)takt()});
  await s.keyboard.down('w');await s.evaluate(()=>{for(let n=0;n<70;n++)takt()});
  const unter=await s.evaluate(()=>pruef('p.ground&&!p.action&&roof37(p.x,p.z)>p.y+2'));
  await s.keyboard.press(' ');await s.evaluate(()=>{for(let n=0;n<110;n++)takt()});await s.keyboard.up('w');
  wahr(unter,'steht unter dem Vorsprung');gleich(await s.evaluate(()=>pruef('[school59.won,p.onRoof37]')),[true,true],'W halten und Leertaste antippen genügt')
 },
 async schraeg_und_seitlich(b){
  // Drei Orte mit schrägem Anlauf: Wer die Richtung hält, will hinauf und nicht seitwärts hangeln.
  // Zwei Orte unter dem Dachrand: Die Kante liegt seitlich hinter der Figur.
  const s=await buehne(b),r=await s.evaluate(()=>pruef(`[[973.3,414.6,3.68],[422,825.9,6.22],[421.6,171.5,.88],[672.4,499,4.08],[381.7,185.2,5.52]].map(([x,z,a])=>{
   hin(x-3.4*sin(a),z-3.4*cos(a),a);let j=false,griff=false;
   for(let n=0;n<420&&!(j&&p.ground&&n>20);n++){const J=!j&&(hypot(p.x-x,p.z-z)<1.25||n>90);evolve35(E({x:sin(a),z:-cos(a),sprint:true,hold:true,jump:J}),H);if(J)j=true;griff||=!!p.action?.o.free59}return [griff,p.onRoof37]})`));
  gleich(r,Array(5).fill([true,true]),'greift und zieht sich hoch')
 },
 async um_die_ecke(b){
  const s=await buehne(b),r=await s.evaluate(()=>pruef(`(()=>{
   hin(134.48,585.2,3.408);for(let n=0;n<200&&p.action?.stage!=='lip';n++)evolve35(p.action?E({}):E({x:sin(3.408),z:-cos(3.408),grip:n%20===19}),H);
   if(p.action?.stage!=='lip')return {fehlt:true};
   let schritt=0,abstand=0,innen=0,x=p.x,y=p.y,z=p.z,n=0;
   for(;n<1500&&p.action&&abs(p.action.turned59)<1.3;n++){evolve35(E(entlang(1)),H);schritt=max(schritt,hypot(p.x-x,p.y-y,p.z-z));x=p.x;y=p.y;z=p.z;
    const g=p.action.o;abstand=max(abstand,abs(hypot(p.x-g.x,p.z-g.z)-.46));if(roof37(p.x,p.z)>p.y+.4)innen++}
   const a=p.action,weg=a.slide,dreh=abs(a.turned59);evolve35(E({jump:true}),H);for(let k=0;k<200&&p.action;k++)evolve35(E({}),H);
   return {weg,dreh,schritt,abstand,innen,oben:p.onRoof37}})()`));
  wahr(!r.fehlt&&r.weg>3,'Weg '+r.weg);wahr(r.dreh>=1.3,'um die Ecke '+r.dreh);wahr(r.schritt<.04,'kein Sprung im Bild '+r.schritt);
  wahr(r.abstand<.2,'bleibt an der Kante '+r.abstand);gleich(r.innen,0,'nie im Haus');wahr(r.oben,'zieht sich danach hoch');return r.weg.toFixed(1)+' m'
 },
 async loslassen_und_abstossen(b){
  const s=await buehne(b),r=await s.evaluate(o=>pruef(`(()=>{const o={};
   const haenge=()=>{hin(${o});springe(1.855,{x:0,z:0});hin(${o});for(let n=0;n<300&&p.action?.stage!=='lip';n++)evolve35(p.action?E({}):E({x:sin(1.855),z:-cos(1.855),grip:n%20===19}),H);for(let n=0;n<60;n++)evolve35(E({}),H);return p.action?.stage};
   o.haengt=haenge();evolve35(E({low:true}),H);o.los=[p.action,p.vy];for(let n=0;n<200&&!p.ground;n++)evolve35(E({gripHold:true}),H);o.boden=p.ground&&!p.onRoof37;
   haenge();const g=p.action.o;evolve35(E({dodge:true}),H);o.ab=[p.action,p.vy>6,p.vx*g.dx+p.vz*g.dz<-5];return o})()`),ORT);
  gleich(r.haengt,'lip','hängt ruhig ohne Eingabe');gleich(r.los,[null,0],'Tief löst');wahr(r.boden,'landet unten, ohne sofort wieder zu greifen');gleich(r.ab,[null,true,true],'Abstoss')
 },
 async nur_im_freien_lauf(b){
  const s=await buehne(b),r=await s.evaluate(()=>pruef(`(()=>{const o={frei:walk59(),neue:[]};
   const n=gates37.filter(g=>g.key>=1000)[0];const steh=()=>{[p.x,p.z]=gatePos37(n,-1.4);p.y=ground(p.x,p.z);p.action=null;p.cool37=0;p.ground=true;return findGate37()===n};
   o.neue.push(steh());begin39(2,false);o.linie=walk59();o.neue.push(steh());begin39(2,false,true);o.zeit=walk59();start38(0);o.sprung=[walk59(),rhythm59()];start(0,true);o.rennen=walk59();beginJob(0);o.auftrag=walk59();begin50(0);o.hoehe=[walk59(),rhythm59()];return o})()`));
  gleich([r.frei,r.linie,r.zeit,r.rennen,r.auftrag],[true,false,false,false,false],'Kantengriff');gleich([r.sprung,r.hoehe],[[false,false],[false,false]],'Dachtraining und Höhenrunde');
  gleich(r.neue,[true,false],'neue Aufstiege verändern keine gewertete Strecke')
 },
 async kantenschule(b){
  const s=await buehne(b),r=await s.evaluate(()=>pruef(`(()=>{const o=[];
   for(let n=0;n<6;n++){if(n)evolve35(E({do:true}),H);else begin59(0);const s=school59;if(s?.n!==n)return {o,falsch:n};
    const a=lessons59[n][4],v={x:sin(a),z:-cos(a)};let k=0,j=false;
    if(s.kind==='down'){for(;k<200&&p.action?.stage!=='lip';k++)evolve35(E({grip:!p.action}),H);evolve35(E({low:true}),H)}
    else if(s.way){for(;k<500&&p.action?.stage!=='lip';k++)evolve35(p.action?E({}):E({...v,grip:k%20===19}),H);
     if(n===2){evolve35(E({jump:true}),H);for(let q=0;q<200&&p.action;q++)evolve35(E({}),H);o.push(['zu früh',s.won]);begin59(2);for(k=0;k<500&&p.action?.stage!=='lip';k++)evolve35(p.action?E({}):E({...v,grip:k%20===19}),H)}
     for(;k<2500&&p.action&&!ready59(p.action);k++)evolve35(E(entlang(school59.way)),H);evolve35(E({jump:true}),H)}
    for(;k<2700&&!school59.won;k++){const J=!j&&!p.action&&(n===4?surface(p.x+v.x*.35,p.z-v.z*.35,p.y+.4).y<p.y-1.2:hypot(p.x-s.mark[0],p.z-s.mark[2])<1.5);evolve35(s.way||s.kind==='down'?E({}):E({...v,sprint:n>0,hold:true,jump:J}),H);if(J)j=true}
    o.push([n,school59.won])}
   evolve35(E({do:true}),H);return {o,ende:school59,gespeichert:load('kante59')}})()`));
  gleich(r,{o:[[0,true],[1,true],['zu früh',false],[2,true],[3,true],[4,true],[5,true]],ende:null,gespeichert:'63'},'sechs Übungen')
 },
 async neue_aufstiege(b){
  const s=await buehne(b),r=await s.evaluate(()=>pruef(`(()=>{const neu=gates37.filter(g=>g.key>=1000),alt=new Set(gates37.filter(g=>g.key<1000).map(g=>g.id)),schlecht=[];
   for(const g of neu){resetTour37(g);tour37=null;evolve35(E({grip:true,gripHold:true}),H);for(let n=0;n<6000&&(p.action||!p.ground);n++)evolve35(E({gripHold:true}),H);
    const hit={};roof37(p.x,p.z,hit);if(hit.id!==g.id||!p.onRoof37){schlecht.push([g.key,'hoch']);continue}
    p.cool37=0;evolve35(E({grip:true}),H);for(let n=0;n<9000&&(p.action||!p.ground);n++)evolve35(E({}),H);if(abs(p.y-ground(p.x,p.z))>.3)schlecht.push([g.key,'runter'])}
   return {roh:gateData59.length,neu:neu.length,doppelt:neu.filter(g=>alt.has(g.id)).length,schlecht}})()`));
  gleich(r.schlecht,[],'hoch und wieder hinunter');wahr(r.neu>=180&&r.neu===r.roh,'alle eingebaut '+r.neu+'/'+r.roh);wahr(r.doppelt<=3,'fast nur Häuser ohne Aufstieg '+r.doppelt);return r.neu+' Häuser'
 },
 async griffrhythmus(b){
  const s=await buehne(b),r=await s.evaluate(()=>pruef(`(()=>{const g=gates37.find(g=>g.build.h>22&&g.build.type!==3&&g.key<1000);
   const steige=(f,hold=false)=>{resetTour37(g);evolve35(E({grip:true}),H);for(let n=0;n<200&&p.action.stage!=='rise';n++)evolve35(E({}),H);const y=p.y;for(let n=0;n<600;n++)evolve35(E({jump:f(n,p.action),hold}),H);return (p.y-y)/5};
   return {ohne:steige(()=>false),haemmern:steige(n=>n%8===0),takt:steige((n,a)=>!a.boost&&(a.recover||0)<.08),halten:steige(n=>n===0,true)}})()`));
  wahr(r.ohne<r.haemmern&&r.takt>r.haemmern*1.05,'Takt lohnt sich '+JSON.stringify(r));wahr(r.halten>1.9&&r.halten<r.takt,'Halten ersetzt das Hämmern '+r.halten);wahr(r.haemmern>2,'zu früher Druck geht nicht verloren '+r.haemmern);wahr(r.takt<3.2,'bleibt unter dem Tempo der Dachlinien '+r.takt);
  return Object.values(r).map(v=>v.toFixed(2)).join(' / ')+' m/s'
 },
 async gelaende(b){
  const s=await buehne(b),r=await s.evaluate(()=>pruef(`(()=>{let tief=0,sprung=0;
   for(const [x,z] of [[421.7,486.5],[426.4,489.9],[486.8,809],[638.4,422.4]])for(let a=0;a<16;a++){hin(x+3*cos(a),z+3*sin(a),0);if(p.onRoof37)continue;let y=p.y;for(let n=0;n<200;n++){const i=E({x:cos(a*PI/8),z:sin(a*PI/8),sprint:true,hold:true,jump:n%60===5});evolve35(i,H);if(!p.wet)tief=max(tief,ground(p.x,p.z)-p.y);if(!p.action)sprung=max(sprung,p.y-y);y=p.y}}
   const frei=[[113.8,780.7],[117.2,771.8]].map(([x,z])=>{spawn(0);roam=true;Object.assign(p,{x,z,y:ground(x,z),foot:null});for(let n=0;n<240;n++)evolve35(E({x:1}),H);return !blocked(p.x,p.z,p.y)});
   return {tief,sprung,frei}})()`));
  wahr(r.tief<1.2,'taucht nicht in die Böschung '+r.tief);wahr(r.sprung<1.2,'kein Satz nach oben '+r.sprung);gleich(r.frei,[true,true],'findet aus Lücken im Gebäudeplan hinaus')
 },
 async dachbuch(b){
  const s=await buehne(b,{vorher:"try{if(!localStorage.getItem('dv.aarau.26.roofs59'))localStorage.setItem('dv.aarau.26.roofs59','zzzz !x')}catch{}"});
  const r=await s.evaluate(o=>pruef(`(()=>{const o={vorher:[...roofs59]};hin(${o});springe(1.855);o.nachher=[...roofs59];o.lager=load('roofs59');o.text=rank59();changeAR('pause');map();o.karte=$('sheet').querySelector('.roofs59').textContent;return o})()`),ORT);
  gleich(r.vorher,[],'unbekannte Nummern fallen weg');gleich([r.nachher,r.lager],[[129],'3l'],'neues Dach gespeichert');gleich(r.karte,r.text,'Karte');return r.text
 }
});
