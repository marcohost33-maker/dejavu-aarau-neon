// Linie des Tages: der Vorrat, die Wahl nach Datum, Kalender, Teilen und Spielstand.
import {readFileSync} from 'node:fs';
import {lauf,wahr,gleich} from './helfer.mjs';
import {LAEUFER} from './laeufer.mjs';
const buehne=async(b,o)=>{const s=await b.seite(o);await s.evaluate(c=>pruef(c),LAEUFER);return s};
const js=(s,c)=>s.evaluate(c=>pruef(c),c),text=(s,q)=>s.evaluate(q=>document.querySelector(q)?.textContent.trim()??null,q);
const knopf=(s,t)=>s.evaluate(t=>{const k=[...document.querySelectorAll('#sheet button')].find(b=>b.textContent.trim().toLowerCase().startsWith(t.toLowerCase()));if(!k)throw Error('Knopf fehlt: '+t);k.click()},t);
// Ein fester Tag, damit der Test morgen dasselbe prüft: Freitag, 1. Januar 2027.
const HEUTE="{const E=Date;window.Date=class extends E{constructor(...a){a.length?super(...a):super(2027,0,1,12)}static now(){return E.now()}}}",TAG=20819;
const KOPIE="Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.kopie=t}},configurable:true});";

await lauf('Tageslinie',{
 async vorrat_ist_vollstaendig(b){
  const s=await buehne(b),r=await js(s,`(()=>{const o={n:pool61.length,falsch:[],gleich:0,nass:0,eng:0};const arten=new Set(),d=Array(7).fill(0);let vor=null;
   for(let k=0;k<pool61.length;k++){const day=${TAG}+k,c=course61(day);if(!c){o.falsch.push(k);continue}
    const ids=c.marks.map(m=>m.id);arten.add(ids.join());if(new Set(ids).size!==ids.length||c.marks.length<5||c.marks.length>10)o.falsch.push(k);if(surface(c.start.x,c.start.z,c.start.y+.36).wet)o.nass++;
    if(!(goal60(day,0)<goal60(day,1)&&goal60(day,1)<goal60(day,2)))o.falsch.push(k);if(vor&&vor.marks.filter(m=>ids.includes(m.id)).length>2)o.eng++;vor=c;d[weekday61(day)]+=c.marks.length/52}
   o.arten=arten.size;o.daecher=d.map(v=>+v.toFixed(1));o.doppelt=pool61.length-new Set(pool61).size;return o})()`);
  gleich([r.n,r.falsch,r.nass,r.arten,r.doppelt,r.eng],[364,[],0,364,0,0],'Vorrat');wahr(r.daecher.every((v,i)=>!i||v>=r.daecher[i-1]),'von Montag bis Sonntag länger '+r.daecher);return 'Dächer je Wochentag '+r.daecher.join(' ')
 },
 async alle_364_linien_laufen(b){
  // Derselbe Läufer wie im Kantenlauf, jede Linie geradeaus und schräg mit spätem Absprung. Kein Sturz, kein Umweg, Gold ist möglich.
  const s=await buehne(b);const soll=JSON.parse(readFileSync(new URL('./tageslinien.json',import.meta.url)));let n=0,schlecht=[],anders=0,lang=0,kurz=1e9;
  for(let k=0;k<364;k+=91){const r=await js(s,`(()=>{record36=false;const o=[];for(let d=${TAG+k};d<${TAG+k+91};d++)for(const q of [{},{w:-.08,d:.4}]){const a=renne(d,q);o.push([d,a.ok,a.sturz,a.griffe,a.ms,a.ms<=goal60(d,0)]);book61=null;best60.clear()}return o})()`);
   for(let i=0;i<r.length;i+=2){const p=[r[i],r[i+1]];anders+=p.some((a,j)=>a[4]!==soll[n][j]);n++;if(!p.every(a=>a[1]&&!a[2])||!p.some(a=>a[3]>0)||!p.some(a=>a[5]))schlecht.push(p);lang=Math.max(lang,p[0][4]);kurz=Math.min(kurz,p[0][4])}}
  gleich(schlecht,[],'Linien mit Mangel');gleich(n,364,'gelaufen');
  // tageslinien.json hält die Zeiten fest. Ändert sich die Physik, läuft niemand mehr dieselbe Linie wie gestern.
  gleich(anders,0,'Linien mit anderer Zeit als festgehalten');return (kurz/1000).toFixed(1)+' bis '+(lang/1000).toFixed(1)+' s'
 },
 async datum(b){
  // Ortszeit zählt: den ganzen Tag dieselbe Linie, um Mitternacht die nächste, auch wenn die Uhren umgestellt werden.
  const o={};
  for(const zone of ['Europe/Zurich','America/Los_Angeles','Pacific/Auckland','Asia/Kathmandu']){
   const c=await b.browser.newContext({timezoneId:zone,bypassCSP:true,viewport:{width:320,height:200}}),s=await b.seite({kontext:c});
   o[zone]=await js(s,`(()=>{let falsch=0,vor=null;for(let n=0;n<800;n++){const t=[0,3,12,23].map(h=>today61(new Date(2026,11,20+n,h,59,59))),w=new Date(2026,11,20+n,12).getDay();if(new Set(t).size>1||vor!==null&&t[0]!==vor+1||weekday61(t[0])!==(w+6)%7)falsch++;vor=t[0]}
    return [falsch,today61(new Date(2027,0,1)),date61(${TAG}),date61(${TAG},true),slot61(${TAG})===slot61(${TAG}+364),slot61(-5)>=0]})()`);await c.close()}
  for(const [z,r] of Object.entries(o))gleich(r,[0,TAG,'Freitag, 1. Januar','1.1.2027',true,true],z)
 },
 async kalender_und_bestzeit(b){
  const s=await buehne(b,{vorher:HEUTE});await js(s,'start(0);menu37(false);0');wahr((await text(s,'#openLauf60')).includes('Tageslinie offen'),'Hinweis im Menü');
  await s.click('#openLauf60');wahr((await text(s,'#open61')).includes('Freitag, 1. Januar · noch offen'),'Karte');await s.click('#open61');
  gleich(await js(s,`[mode,$('day61').textContent,document.activeElement.id,$('sheet').querySelectorAll('[data-tag]').length,[...$('sheet').querySelectorAll('[data-tag]:disabled')].map(e=>e.textContent).join(),$('sheet').querySelector('[aria-current]').textContent]`),['menu61','Freitag, 1. Januar','run61',28,'2,3','1'],'Kalender');
  await s.click('[data-tag="'+(TAG-2)+'"]');gleich(await js(s,`[$('day61').textContent,document.activeElement.dataset.tag]`),['Mittwoch, 30. Dezember',String(TAG-2)],'Tag gewählt, Fokus bleibt');
  await s.click('#run61');gleich(await js(s,'[mode,line60.n,trafficOn]'),['game',TAG-2,false],'Lauf beginnt');await js(s,'renne(null);0');
  gleich(await text(s,'#heading'),'Im Ziel','Ziel');wahr(/mittwoch, 30. dezember/i.test(await text(s,'#sheet')),'Datum im Ergebnis');await s.keyboard.press('Escape');gleich(await js(s,`[mode,$('day61').textContent]`),['menu61','Mittwoch, 30. Dezember'],'zurück im Kalender');
  wahr(/Gold|Silber|Bronze/.test(await s.getAttribute('[data-tag="'+(TAG-2)+'"]','aria-label')),'Medaille auch als Wort');await knopf(s,'Alle Linien');await knopf(s,'Zurück');gleich(await js(s,'[mode,line60===null,trafficOn]'),['roofMenu37',true,true],'keine offene Linie');
  // Zweite Linie: ihr Echo ersetzt das erste, beide Zeiten bleiben.
  await js(s,`renne(${TAG});0`);const r=await js(s,`[last60(record60(${TAG-2})),last60(record60(${TAG}))]`),z=await buehne(b,{kontext:s.context(),vorher:HEUTE});
  gleich(await js(z,`[last60(record60(${TAG-2})),last60(record60(${TAG})),record60(${TAG-2}).frames.length,record60(${TAG}).frames.length>50]`),[...r,0,true],'nach dem Neuladen');
  // Eine schlechtere Zeit ändert nichts, eine bessere zählt.
  gleich(await js(z,`(()=>{const a=last60(record60(${TAG}));renne(${TAG},{mitte:1.2,w:.08,d:.9});const c=last60(record60(${TAG}));return [c<=a,line60.best!==null]})()`),[true,true],'Bestzeit');
  // Beschädigte oder fremde Einträge zählen als nicht gelaufen und halten den Start nicht auf.
  for(const roh of ['{','[]','null','{"20819":"x"}','{"20819":[1,2]}','{"20819":[3,2,1,4,5,6,7]}','{"abc":[1]}']){await z.evaluate(t=>localStorage.setItem(Object.keys(localStorage).find(k=>k.endsWith('lauf61.tage')),t),roh);const y=await b.seite({kontext:s.context(),vorher:HEUTE});gleich(await js(y,`[record60(${TAG}),typeof menu61]`),[null,'function'],roh);await y.close()}
  return r.map(v=>(v/1000).toFixed(2)).join(' und ')+' s'
 },
 async ueber_mitternacht(b){
  // Der Lauf beginnt am 1. Januar und endet am 2. Seine Zeit zählt für den 1., und der Kalender zeigt danach den neuen Tag.
  const s=await buehne(b,{vorher:HEUTE});await js(s,`begin60(today61());0`);await js(s,"window.Date=(E=>class extends E{constructor(...a){a.length?super(...a):super(2027,0,2,0,1)}})(Date);0");
  gleich(await js(s,`(()=>{renne(null);const o=[today61()-${TAG},!!record60(${TAG}),record60(${TAG+1})];menu61(false);o.push($('day61').textContent,$('sheet').querySelector('[data-tag="${TAG}"]').className);return o})()`),[1,true,null,'Samstag, 2. Januar','done61'],'Tag des Starts')
 },
 async zwei_offene_tabs(b){
  // Ein Tab von gestern liegt noch offen. Was der andere inzwischen gespeichert hat, darf er nicht überschreiben.
  const s=await buehne(b,{vorher:HEUTE}),alt=await buehne(b,{kontext:s.context(),vorher:HEUTE});
  // Der alte Tab hat zwei Linien gelaufen und den Kalender gezeigt. Den Tag davor kennt er nur als offen.
  await js(alt,`renne(${TAG-3},{mitte:1.2,w:.08,d:.9});renne(0,{mitte:1.2,d:.9});menu61(false);0`);
  const gut=await js(s,`(()=>{renne(${TAG-1});renne(${TAG-3});renne(0);return [${TAG-1},${TAG-3},0].map(n=>last60(record60(n)))})()`),mehr=await js(s,'[...roofs59].length');
  // Der alte Tab läuft weiter: eine neue Linie, und die anderen absichtlich langsam.
  await js(alt,`renne(${TAG});for(const n of [${TAG-3},0,${TAG-1}]){begin60(n);const l=line60;for(let k=0;k<240;k++)simulate(E({x:k<2?.2:0}),H);renne(null)}0`);
  const z=await buehne(b,{kontext:s.context(),vorher:HEUTE}),r=await js(z,`[[${TAG-1},${TAG-3},0].map(n=>last60(record60(n))),!!record60(${TAG}),roofs59.size>=${mehr}]`);
  wahr(r[0].every((v,i)=>v<=gut[i]),'Bestzeiten bleiben '+JSON.stringify([r[0],gut]));gleich(r.slice(1),[true,true],'neue Linie und Dächer');
  // Dasselbe gilt für die Übungen der Kantenschule.
  await js(s,'begin59(1);win59();0');await js(alt,'begin59(4);win59();0');gleich(await js(await buehne(b,{kontext:s.context(),vorher:HEUTE}),'passed59'),2+16,'Übungen aus beiden Tabs')
 },
 async viele_tage(b){
  // Nach zwei Jahren bleiben die letzten 120 Tage, und das Menü bleibt klein.
  const s=await buehne(b,{vorher:HEUTE}),r=await js(s,`(()=>{for(let d=${TAG}-700;d<=${TAG};d++){const c=course61(d);keep60(d,{v:1,times:c.marks.map((m,i)=>(i+1)*3000),frames:[]})}const k=Object.keys(JSON.parse(load(keyDays61))).map(Number);return [k.length,Math.min(...k),Math.max(...k),load(keyDays61).length<12000,pack60().days&&Object.keys(pack60().days).length]})()`);
  gleich(r,[120,TAG-119,TAG,true,35],'Umfang')
 },
 async teilen(b){
  const s=await buehne(b,{vorher:HEUTE+KOPIE+"navigator.share=async d=>{window.geteilt=d;if(window.abbruch){const e=Error();e.name=window.abbruch;throw e}}"});
  await js(s,`renne(${TAG});0`);await knopf(s,'Ergebnis teilen');const t=await js(s,"$('text60').textContent"),z=t.split('\n');
  gleich([z.length,z[0],/^0:\d\d,\d\d · (Gold|Silber) · \d+ Dächer$/.test(z[1]),/^K60-[0-9A-Z-]+$/.test(z[2])],[3,'DÉJÀ VU Aarau Neon · Linie vom 1.1.2027',true,true],t);
  await knopf(s,'Teilen');gleich(await s.evaluate(()=>[window.geteilt.text,Object.keys(window.geteilt).join(),'kopie' in window]),[t,'text',false],'nur dieser Text');
  // Abbrechen ist kein Fehler. Verweigert der Browser das Teilen, landet der Text in der Zwischenablage.
  await s.evaluate(()=>{window.abbruch='AbortError'});await knopf(s,'Teilen');await s.waitForTimeout(30);gleich(await s.evaluate(()=>'kopie' in window),false,'abgebrochen');
  await s.evaluate(()=>{window.abbruch='NotAllowedError'});await knopf(s,'Teilen');await s.waitForFunction(()=>!!window.kopie);gleich(await s.evaluate(()=>window.kopie),t,'sonst kopiert');
  // Ohne Teilen-Dienst, etwa bei einer lokal geöffneten Datei, bleibt Kopieren.
  const o=await buehne(b,{vorher:HEUTE+KOPIE+"Object.defineProperty(navigator,'share',{value:undefined})"});await js(o,`renne(${TAG});share61(false,${TAG});0`);gleich(await text(o,'#sheet .choices button'),'Kopieren','ohne Teilen');
  // Empfangen: der ganze Text lässt sich einfügen und zählt für seinen Tag. Die eigene Linie bleibt.
  await js(o,`setOwn60(courseOf60(2),null);book61=null;best60.clear();storeLocal(keyDays61,'{}');enter60(false);0`);await o.fill('#field60',t);await o.keyboard.press('Enter');gleich(await js(o,'[mode,line60.n,code60(mine60())===code60(courseOf60(2))]'),['game',TAG,true],'Linie von heute');
  // Eine ältere Linie läuft als Gast, auf Wunsch wird sie zur eigenen.
  const alt=await js(o,`code60(course61(${TAG}-60))`);await js(o,'enter60(false);0');await o.fill('#field60',alt.toLowerCase());await knopf(o,'Laufen');gleich(await js(o,'[mode,line60.n,name60(line60.n)]'),['game',-2,'Geteilte Linie'],'Gast');
  await js(o,'renne(null);0');wahr((await text(o,'#sheet')).includes('nur in dieser Sitzung'),'nicht gespeichert');gleich(await js(o,`code60(mine60())===code60(courseOf60(2))`),true,'eigene Linie unberührt');
  await knopf(o,'Als eigene Linie speichern');gleich(await js(o,'[code60(mine60()),!!record60(-1)]'),[alt,true],'übernommen');
  await js(o,'enter60(false);0');await o.fill('#field60','Hallo K60-12');await o.keyboard.press('Enter');wahr((await text(o,'#wrong60')).includes('unvollständig'),'Hinweis')
 },
 async spielstand(b){
  const s=await buehne(b,{vorher:HEUTE}),d=await js(s,`(()=>{renne(${TAG});renne(${TAG-3});return JSON.stringify([full31(),record60(${TAG}).times,record60(${TAG-3}).times])})()`),[datei,a,c]=JSON.parse(d);
  const z=await buehne(b,{vorher:HEUTE}),r=await js(z,`(()=>{const d=${JSON.stringify(datei)};renne(${TAG},{mitte:1.2,w:.08,d:.9});const hier=record60(${TAG}).times;unlock31(union31(progressRead31(d.progress)));
   const alt=JSON.parse(JSON.stringify(d.progress));delete alt.roofs60.days;const o=[record60(${TAG}).times,hier,record60(${TAG-3}).times,progressRead31(alt).roofs60.days];
   alt.roofs60.days={'20819':[1],'x':[1,2],'99999999':[1],'20818':'a'};o.push(progressRead31(alt).roofs60.days);unlock31(union31(progressRead31(alt)));o.push(!!record60(${TAG-3}));return o})()`);
  gleich([r[0],r[2]],[r[1].at(-1)<a.at(-1)?r[1]:a,c],'bessere Zeit gewinnt');gleich([r[3],r[4],r[5]],[{},{},true],'alte und beschädigte Dateien')
 }
});
