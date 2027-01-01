// Kantenlauf: feste und eigene Strecken, Uhr, Rückkehr, Echo, Code, Spielstand und Bericht. Alles mit der Physik des Spiels gerechnet.
import {lauf,wahr,gleich} from './helfer.mjs';
// Der Läufer hält die Richtung zum nächsten Dach, sprintet und springt kurz vor einer Kante oder Wand. Nach einem Sturz geht er mit R zurück.
export const LAEUFER=`window.E=k=>({x:0,z:0,jump:false,hold:false,softLow:false,low:false,sprint:false,act:false,dodge:false,do:false,doHold:false,grip:false,gripHold:false,...k});
 window.renne=(n,{w=0,d=.55,mitte=0,max=9000}={})=>{
  if(n!==null)begin60(n);const l=line60,T=l.ticks;let sprung=0,leg=-1,seit=0,ruh=0,zur=false,sturz=0,griffe=0,war=null;
  for(let t=1;t<=max&&line60===l&&!l.done;t++){
   if(l.i!==leg){leg=l.i;seit=t;zur=mitte>0&&l.i>0}
   if(zur&&(near(l.marks[l.i-1])<mitte||t-seit>320))zur=false;
   const z=l.marks[zur?l.i-1:l.i],dx=z.x-p.x,dz=z.z-p.z,D=hypot(dx,dz),a=Math.atan2(dx,dz)+w*min(1,D/6),ux=sin(a),uz=cos(a),i={x:ux,z:-uz,sprint:true};
   if(t-seit>1100){sturz++;seit=t;reset();continue}
   if(p.action){if(p.action!==war){war=p.action;griffe+=!!p.action.o.free59}
    if(!p.action.o.free59){i.x=i.z=0;i.sprint=false;i.gripHold=true}else if(p.action.stage==='lip'&&p.action.t>.25&&t%30===0)i.jump=true;else if(p.action.stage==='lip')i.x=i.z=0}
   else if(p.ground){sprung=0;const g=!p.onRoof37&&z.y-p.y>3.3&&findGate37();
    if(g&&g.id===z.id){i.x=i.z=0;i.grip=i.gripHold=true}
    else{if(l.i&&!p.onRoof37&&z.y-p.y>3.3&&++ruh>30){ruh=0;sturz++;seit=t;reset();continue}
     const v=surface(p.x+ux*d,p.z+uz*d,p.y+.36).y,vor=roof37(p.x+ux*.5,p.z+uz*.5);
     if(!zur&&v<p.y-.55&&z.y>p.y-4.5||vor>p.y+.6||hypot(p.vx,p.vz)<1&&t-seit>40){i.jump=true;sprung=1}}
   }else{i.hold=sprung&&p.vy>0;if(D<1.2){i.x=i.z=0;i.sprint=false}}
   if(i.jump)i.hold=true;simulate(E(i),H)
  }
  return {ok:l.done,ms:l.ms,soll:Math.round(l.ticks*1000/120+l.lost),sturz,griffe,lost:l.lost,times:l.times.slice()}
 };0`;
const buehne=async(b,o)=>{const s=await b.seite(o);await s.evaluate(c=>pruef(c),LAEUFER);return s};
const js=(s,c)=>s.evaluate(c=>pruef(c),c),text=(s,q)=>s.evaluate(q=>document.querySelector(q)?.textContent.trim()??null,q);
const knopf=(s,t)=>s.evaluate(t=>{const k=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.trim().toLowerCase().startsWith(t.toLowerCase()));if(!k)throw Error('Knopf fehlt: '+t);k.click()},t);
await lauf('Lauf',{
 async strecken_sind_gueltig(b){
  const s=await buehne(b),r=await js(s,`lines60.map((l,n)=>{const c=courseOf60(n);return c&&{n:c.marks.length,haeuser:new Set(c.marks.map(m=>m.id)).size,frei:c.marks.every(m=>!blocked(m.x,m.z,m.y)&&roof37(m.x,m.z)===m.y),trocken:!surface(c.start.x,c.start.z,c.start.y+.36).wet,
   paesse:c.marks.slice(1).every((m,j)=>near(m,c.marks[j])<32),medaillen:goal60(n,0)<goal60(n,1)&&goal60(n,1)<goal60(n,2)}})`);
  gleich(r.length,6,'sechs Strecken');for(const c of r)wahr(!!c&&c.n>=7&&c.haeuser===c.n&&c.frei&&c.trocken&&c.paesse&&c.medaillen,'Strecke '+JSON.stringify(c));
 },
 async alle_strecken_laufen(b){
  // Drei Läufer je Strecke: geradeaus, schräg mit frühem Absprung und über die Dachmitte. Jeder muss ankommen, einer davon ohne Sturz.
  const s=await buehne(b),r=await js(s,`lines60.map((l,n)=>[{},{w:.08,d:.9},{w:.08,mitte:1.2}].map(q=>{const a=renne(n,q);return [a.ok,a.ms===a.soll,a.sturz,a.griffe,medal60(n,a.ms),a.ms,a.ms<=goal60(n,0)]}))`);
  r.forEach((v,n)=>{wahr(v.every(a=>a[0]),'Strecke '+n+' im Ziel '+JSON.stringify(v));wahr(v.every(a=>a[1]),'Uhr gleich Rechenschritte');wahr(v.some(a=>!a[2]),'Strecke '+n+' ohne Sturz '+JSON.stringify(v));wahr(v.some(a=>a[6]),'Gold erreichbar '+n);wahr(v.some(a=>a[3]>0),'braucht die Kante '+n)});
  return r.map(v=>(Math.min(...v.map(a=>a[5]))/1000).toFixed(1)).join(', ')+' s'
 },
 async uhr_rueckkehr_und_pause(b){
  const s=await buehne(b),bilder=n=>s.evaluate(n=>{for(let k=0;k<n;k++)takt(33)},n),ms=()=>js(s,'line60.ms');
  await js(s,'start(0);menu37(false);0');await s.click('#openLauf60');wahr((await text(s,'#sheet')).includes('0 / 6 gelaufen'),'Menü');
  await s.click('[data-lauf="0"]');await bilder(20);gleich(await ms(),0,'Uhr wartet auf den ersten Schritt');gleich(await text(s,'#scoreAR'),'0:00,00','Anzeige');
  // F dreht den Blick zum Dach.
  await js(s,'yaw+=2;0');await s.keyboard.press('f');wahr(await js(s,'abs(sin(yaw-face(p,line60.marks[0])))<1e-6&&cos(yaw-face(p,line60.marks[0]))>0'),'F zeigt auf das Dach');
  await s.keyboard.down('s');await bilder(6);await s.keyboard.up('s');const a=await ms();wahr(a>100&&a<400,'läuft mit dem ersten Schritt '+a);
  await s.keyboard.press('Escape');gleich(await text(s,'#heading'),'Uhr angehalten','Pause');await bilder(30);gleich(await ms(),a,'steht in der Pause');
  await s.keyboard.press('Escape');await bilder(6);wahr(await ms()>a,'läuft weiter');
  // R vor dem ersten Dach führt an den Start, danach aufs letzte Dach. Beides kostet zwei Sekunden, die Uhr läuft weiter.
  const m=await ms();await s.keyboard.press('r');wahr(await js(s,'near(line60.home)<.01&&p.ground'),'am Start');await bilder(2);wahr(await ms()>m+1990&&await ms()<m+2200,'zwei Sekunden '+(await ms()-m));
  await js(s,'renne(null,{max:900});0');const vor=await js(s,'line60.i');wahr(vor>0,'Dach berührt');
  await js(s,'Object.assign(p,{x:p.x+9,y:p.y+4,ground:false});0');await s.keyboard.press('r');
  gleich(await js(s,'[line60.i,near(line60.marks[line60.i-1])<.01,p.onRoof37,p.ground,line60.lost]'),[vor,true,true,true,4000],'auf dem letzten Dach');
  // Die Aktionstaste tut dasselbe, damit am Handy eine Berührung genügt.
  await js(s,'Object.assign(p,{x:p.x+3});0');await s.keyboard.press('g');await bilder(2);gleich(await js(s,'[near(line60.marks[line60.i-1])<.01,line60.lost]'),[true,6000],'Aktion führt zurück');
  await js(s,'renne(null);0');gleich(await text(s,'#heading'),'Im Ziel','Ziel');wahr((await text(s,'#sheet')).includes('Darin 6 s'),'Rückkehr ausgewiesen');
  await s.keyboard.press('r');gleich(await js(s,'[mode,line60.i,line60.ms,line60.run]'),['game',0,0,false],'R startet neu');
  await js(s,'renne(0);0');await s.keyboard.press('Escape');gleich(await text(s,'#heading'),'Kantenlauf','Escape führt zu den Strecken');wahr((await text(s,'#sheet')).includes('1 / 6 gelaufen'),'gezählt')
 },
 async bestzeit_und_echo(b){
  const s=await buehne(b),r=await js(s,`(()=>{const o={};const a=renne(0,{mitte:1.2,d:.9});o.erst=record60(0).times.join()===a.times.join();
   begin60(0);let sicht=0,n=0;const l=line60;for(let k=0;k<400;k++){simulate(E({x:.2}),H);if(k%10===0){drawEcho35();n++;sicht+=!!ghost35?.shape.visible}}o.echo=sicht/n;
   show35=false;drawEcho35();o.aus=ghost35.shape.visible;show35=true;
   const b=renne(0);o.besser=b.ms<a.ms?record60(0).times.join()===b.times.join():record60(0).times.join()===a.times.join();
   const roh=load('lauf60.0');best60.clear();o.gelesen=last60(record60(0))===Math.min(a.ms,b.ms)&&record60(0).frames.length>100;
   o.schlecht=['{','null','{"v":1,"times":[1,2]}',roh.replace('"times":[','"times":[9999999,'),roh.replace('"v":1','"v":2')].map(t=>read60(t,7));
   const weit=JSON.parse(roh);weit.frames[5][7]=999;o.bilder=read60(JSON.stringify(weit),7).frames.length;
   // Jeder Modus, der die Strecke verlässt, räumt sie auf.
   o.weg=[()=>start(0),()=>home(),()=>begin59(0),()=>begin39(2,false),()=>start38(0),()=>start(0,true),()=>resetTour37(gates37[0])].map(f=>{trafficOn=true;close60();begin60(1);const aus=!trafficOn;f();return [aus,line60===null,trafficOn]});return o})()`);
  gleich([r.erst,r.besser,r.gelesen],[true,true,true],'Bestzeit');wahr(r.echo>.9,'Echo sichtbar '+r.echo);gleich(r.aus,false,'Echo abschaltbar');gleich(r.schlecht,[null,null,null,null,null],'beschädigte Einträge');gleich(r.bilder,0,'beschädigtes Echo fällt weg, die Zeit bleibt');
  gleich(r.weg,Array(7).fill([true,true,true]),'Verkehr kehrt zurück, keine Strecke bleibt offen')
 },
 async eigene_strecke(b){
  const s=await buehne(b);
  // Aufnehmen: dieselben Dächer wie die Dachreihe, aber ohne Ziele. Danach gilt die Aufnahme als erste Bestzeit.
  const r=await js(s,`(()=>{const o={},c=courseOf60(2);start(0);roam=true;begin60(-1,true);Object.assign(line60.home,{});put60(c.start,false);line60.home={...c.start,roof:false};
   o.leer=[line60.rec,line60.marks.length];const ziel=c.marks.slice();
   // Der Läufer bekommt die Dächer einzeln, das Spiel sieht nur, wo er landet.
   const l=line60;let n=0;for(const m of ziel.slice(0,5)){const h={};for(let t=0,hoch=0;t<1500;t++){roof37(p.x,p.z,h);if(p.ground&&p.onRoof37&&!p.action&&h.id===m.id){for(let k=0;k<14;k++)simulate(E({}),H);break}
     const dx=m.x-p.x,dz=m.z-p.z,D=hypot(dx,dz),ux=dx/D,uz=dz/D,i={x:ux,z:-uz,sprint:true};
     if(p.action){i.x=i.z=0;i.gripHold=!p.action.o.free59;if(p.action.stage==='lip'&&t%30===0)i.jump=true}
     else if(p.ground){hoch=0;const g=!p.onRoof37&&findGate37();if(g&&g.id===m.id){i.x=i.z=0;i.grip=i.gripHold=true}else if(surface(p.x+ux*.55,p.z+uz*.55,p.y+.36).y<p.y-.55||roof37(p.x+ux,p.z+uz)>p.y+.36){i.jump=true;hoch=1}}
     else i.hold=hoch&&p.vy>0;
     if(i.jump)i.hold=true;simulate(E(i),H)}n++}
   o.marken=l.marks.length;o.haeuser=ziel.slice(0,5).every(m=>l.marks.some(k=>k.id===m.id));simulate(E({do:true}),H);o.fenster=mode;return o})()`);
  gleich(r.leer,[true,0],'Aufnahme beginnt leer');wahr(r.marken>=5&&r.haeuser,'jedes betretene Dach wird Marke '+r.marken);gleich(r.fenster,'made60','G beendet die Aufnahme');
  await s.keyboard.press('Escape');gleich(await js(s,'mode'),'made60','Escape wirft die Aufnahme nicht weg');
  await knopf(s,'Speichern');wahr((await text(s,'#sheet')).includes('Linie gespeichert'),'gespeichert');
  const code=await js(s,'code60(mine60())'),zeit=await js(s,'last60(record60(-1))');wahr(/^K60-[0-9A-Z-]+$/.test(code),'Code '+code);
  gleich(await js(s,`(()=>{const a=mine60(),c=parse60(${JSON.stringify(code)}.toLowerCase().replaceAll('-',' '));return [c.marks.map(m=>m.id).join()===a.marks.map(m=>m.id).join(),near(c.start,a.start)<.08,c.marks.every((m,j)=>near(m,a.marks[j])<1e-9)]})()`),[true,true,true],'Code führt zu denselben Dächern');
  // Jede einzelne falsche Ziffer fällt auf.
  gleich(await js(s,`(()=>{const t=code60(mine60()).slice(4).replaceAll('-','');let durch=0;for(let i=0;i<t.length;i++){const k=t[i]==='7'?'8':'7';if(parse60(t.slice(0,i)+k+t.slice(i+1)))durch++}return [durch,parse60(''),parse60(t.slice(6)),parse60('K60-'+'ZZZZZZ'.repeat(5)),parse60('<b>')]})()`),[0,null,null,null,null],'Tippfehler');
  // Tippen: Buchstaben gehören ins Feld, nicht zu den Kürzeln des Spiels.
  await knopf(s,'Code eingeben');await s.keyboard.type('pjmk');gleich(await js(s,'[mode,$("field60").value]'),['code60','pjmk'],'Kürzel ruhen im Feld');
  await s.keyboard.press('Enter');wahr((await text(s,'#wrong60')).includes('unvollständig'),'Hinweis');gleich(await js(s,'code60(mine60())'),code,'alte Linie bleibt');
  const neu=await js(s,'code60(courseOf60(0))');await s.fill('#field60',neu);await s.keyboard.press('Enter');wahr((await text(s,'#sheet')).includes('Linie übernommen'),'übernommen');gleich(await js(s,'[code60(mine60()),record60(-1)]'),[neu,null],'neue Linie ohne Zeit');
  await js(s,'renne(-1);0');gleich(await text(s,'#heading'),'Im Ziel','eigene Linie laufbar');
  const t=await js(s,'last60(record60(-1))'),z=await b.seite({kontext:s.context()});gleich(await js(z,'[code60(mine60()),last60(record60(-1))]'),[neu,t],'nach dem Neuladen');
  return r.marken+' Dächer, '+(zeit/1000).toFixed(1)+' s, '+code.length+' Zeichen'
 },
 async spielstand(b){
  const s=await buehne(b),r=await js(s,`(()=>{const o={};renne(0);renne(4);setOwn60(courseOf60(2),null);renne(-1);passed59=37;for(const n of [...plan59].slice(0,300))roofs59.add(n);saveRoofs59();
   const d=JSON.parse(JSON.stringify(full31())),p=d.progress.roofs60;o.datei=JSON.stringify(d);o.klein=JSON.stringify(p).length;o.soll=[passed59,[...roofs59].sort().join(),record60(0).times,record60(4).times,code60(mine60()),record60(-1).times];
   // Ein alter Stand kennt den Teil nicht, ein beschädigter darf die Galerie nicht kosten.
   const alt=JSON.parse(o.datei);delete alt.progress.roofs60;o.alt='roofs60' in progressRead31(alt.progress);
   o.kaputt=[7,{school:'x',roofs:'<',times:[[1]],own:{code:'K60-1'}},{roofs:'A'.repeat(9999)}].map(k=>{alt.progress.roofs60=k;return progressRead31(alt.progress).roofs60});
   o.stabil=JSON.stringify(progressRead31(d.progress))===JSON.stringify(progressRead31(progressRead31(d.progress)));return o})()`);
  gleich(r.alt,false,'alter Stand');gleich(r.kaputt[1],{school:0,roofs:'',times:Array(6).fill(null),own:null},'Beschädigtes fällt weg');wahr(r.stabil,'zweimal lesen gibt dasselbe');wahr(r.klein<1800,'klein '+r.klein);
  const z=await buehne(b),n=await js(z,`(()=>{const a=unlock31,d=JSON.parse(${JSON.stringify(r.datei)});renne(0,{mitte:1.2,w:.08,d:.9});const eigene=record60(0).times;a(union31(progressRead31(d.progress)));return {ist:[passed59,[...roofs59].sort().join(),record60(0).times,record60(4).times,code60(mine60()),record60(-1).times],eigene}})()`);
  const schnell=n.eigene.at(-1)<r.soll[2].at(-1)?n.eigene:r.soll[2];r.soll[2]=schnell;const da=new Set(n.ist[1].split(','));wahr(r.soll[1].split(',').every(k=>da.has(k)),'alle Dächer übernommen');r.soll[1]=n.ist[1];gleich(n.ist,r.soll,'auf einem anderen Gerät ergänzt');
  // Der echte Weg über das Menü mit einer Datei.
  const y=await buehne(b);await js(y,'home();passport31(true);0');await y.setInputFiles('#file31',{name:'stand.json',mimeType:'application/json',buffer:Buffer.from(r.datei)});
  await y.waitForFunction(()=>document.querySelector('#heading')?.textContent==='Stand übernehmen?',null,{polling:50,timeout:20000});await knopf(y,'Übernehmen');gleich(await js(y,'[passed59,!!record60(4),!!mine60()]'),[37,true,true],'über Einlesen');
  return r.klein+' Zeichen'
 },
 async bericht_vom_geraet(b){
  const s=await buehne(b,{vorher:"Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.kopie=t}}})"});
  await js(s,`home();jobs45.set('1',{p50ms:16.7,p95ms:18.34,over50ms:2,intervals:2650,bufferAtStart:[1170,2532],route45:{limited:0,parts:track45.map((key,j)=>({key,p95ms:17+j}))}});renne(0);close60();home();device45();0`);
  await knopf(s,'Bericht');await knopf(s,'Kopieren');const t=await s.evaluate(()=>window.kopie);
  gleich(t.split('\n'),['DÉJÀ VU Aarau Neon R60 · Bericht vom Gerät','Normal · Drei Orte · 1170 × 2532 px · Median 16,7 ms · P95 18,3 ms · 2 von 2650 über 50 ms','   P95 je Ort: Gleisblick 17,0 ms · Stadtterrasse 18,0 ms · Bahnhof West 19,0 ms','Eingabe: Tastatur · Kantenschule 0 von 6 · Kantenlauf 1 von 6 · '+await js(s,'roofs59.size')+' Dächer entdeckt'],'Text');
  gleich(await text(s,'#sheet .choices button'),'Kopiert','Rückmeldung');
  await s.keyboard.press('Escape');gleich(await text(s,'#heading'),'Gerätetest','zurück')
 }
});
