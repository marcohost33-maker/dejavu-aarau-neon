// Uhr: Pause, Fokusverlust, Neustart, Kontrollpunkt und Uhrsprung nach dem Aufwachen.
import {lauf,wahr,gleich} from './helfer.mjs';
const lauf40=s=>s.evaluate(()=>{pruef("opt40=true;begin39(0,false,true);keys.add('KeyV')");for(let i=0;i<40;i++)takt(16);return pruef('clock40().ms')});
const lauf35=s=>s.evaluate(()=>{pruef("start(0,true);keys.add('KeyW')");for(let i=0;i<40;i++)takt(16);return pruef('runClock')});
// Eine Seite für alle Fälle, jeder Fall beginnt auf dem Startbild.
let eine;
const seite=async b=>{eine||=await b.seite();await eine.evaluate(()=>pruef('home();keys.clear();opt40=false;results40.clear();wait=0'));return eine};
await lauf('Zeitlauf',{
 async uhrsprung_dachzeit(b){
  const s=await seite(b),vor=await lauf40(s);wahr(vor>300,'Uhr läuft');
  // Ein langsames Bild unter zwei Sekunden zählt weiter als gespielte Zeit.
  const zaeh=await s.evaluate(()=>{takt(1500);return [pruef('mode'),pruef('clock40().ms')]});gleich(zaeh[0],'game','langsames Bild');wahr(zaeh[1]-vor>1400,'langsames Bild zählt '+(zaeh[1]-vor));
  const r=await s.evaluate(()=>{takt(600000);const a=[pruef('mode'),pruef('clock40().ms')];takt();pruef('resume()');for(let i=0;i<40;i++)takt(16);return [...a,pruef('clock40().ms')]});
  gleich(r[0],'pause','Modus nach zehn Minuten Schlaf');gleich(r[1],zaeh[1],'Uhr steht');wahr(r[2]-r[1]>300&&r[2]-r[1]<800,'Uhr läuft danach weiter '+(r[2]-r[1]))
 },
 async uhrsprung_stadtzeit(b){
  const s=await seite(b),vor=await lauf35(s);wahr(vor>.3,'Uhr läuft');
  const r=await s.evaluate(()=>{takt(600000);return [pruef('mode'),pruef('runClock')]});gleich(r[0],'pause','Modus');gleich(r[1],vor,'Uhr steht')
 },
 async fokus_pause_neustart(b){
  const s=await seite(b),vor=await lauf40(s);
  const r=await s.evaluate(()=>{const o=[];window.dispatchEvent(new Event('blur'));o.push(pruef('mode'));for(let i=0;i<200;i++)takt(16);o.push(pruef('clock40().ms'));
   pruef('resume()');takt(16);o.push(pruef('clock40().ms'));pruef('reset()');o.push(pruef('clock40().ms'),pruef('clock40().times.length'),pruef('p.action'));return o});
  gleich(r[0],'pause','Fokusverlust');gleich(r[1],vor,'Uhr in der Pause');wahr(r[2]-vor<=17,'kein Sprung beim Weiterspielen');gleich([r[3],r[4],r[5]],[0,0,null],'Neustart')
 },
 async kontrollpunkt_strafe(b){
  const s=await seite(b);await lauf35(s);
  gleich(await s.evaluate(()=>{const a=pruef('penalty');pruef('reset()');return [a,pruef('penalty'),pruef('racing')]}),[0,3,true],'Strafe je Kontrollpunkt')
 },
 async streife_in_dachlinie(b){
  const s=await seite(b);
  const r=await s.evaluate(()=>{pruef('begin39(2,false)');const v=pruef('[p.x,p.z]');pruef('p.x+=3;p.z-=3;chase=9;danger=1.2');pruef('simulate({x:0,z:0},H)');const w=pruef('[p.x,p.z]');
   const o={weg:Math.hypot(w[0]-v[0],w[1]-v[1]),chase:pruef('chase'),danger:pruef('danger'),linie:pruef('trail39.retries')};for(let i=0;i<3;i++)pruef('simulate({x:0,z:0},H)');o.nochmals=pruef('trail39.retries');return o});
  wahr(r.weg<.1,'zurück am Kontrollpunkt, Abstand '+r.weg);gleich([r.chase,r.danger],[0,0],'Verfolgung beendet');gleich([r.linie,r.nochmals],[1,1],'genau eine Rücksetzung')
 }
});
