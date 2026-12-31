// Die Figur bleibt nirgends stecken: nicht im Rand einer Bank, eines Busses oder einer Hauswand und nicht unter einem Dach am Hang.
import {lauf,wahr,gleich} from './helfer.mjs';
// Geprüft wird nur die Bewegung. Tausende Bilder ohne Pause stauen sich sonst in der Grafik und halten die nächste Seite auf.
const WERKZEUG=`(()=>{
 const taste=(art,code)=>window.dispatchEvent(new KeyboardEvent(art,{code,key:code,bubbles:true}));
 const setze=(x,z,y)=>{flight=null;p.x=x;p.z=z;p.y=y;p.vx=p.vy=p.vz=0;p.action=null;p.ground=true;p.onRoof37=false;tracking=false};
 window.koerper={taste,setze,fest:()=>blocked(p.x,p.z,p.y),lage:()=>[p.x,p.z,p.y]};
 start(0);roam=true;job=null;wait=0;trafficOn=false;gl.render=()=>{}
})()`;
const buehne=async b=>{const s=await b.seite({breite:240,hoehe:136});await s.evaluate(code=>pruef(code),WERKZEUG);return s};
// Gemessene Stellen im Kollisionsrand: x, z, Höhe.
const RAND=[['Sitzbank',1009.34,721.56,34],['Bus am Bahnhof',1017.1204,739.5413,33.917]];
await lauf('Koerper',{
 async raus_aus_dem_rand(b){
  const s=await buehne(b),r=await s.evaluate(orte=>{
   // Dazu Hauswände: von aussen bis fünf Zentimeter in den Rand hinein.
   const {gates,...f}=pruef('({gates:gates37,ground,blocked})');
   for(let n=0;n<gates.length&&orte.length<8;n+=61){const g=gates[n];for(let d=1.4;d>0;d-=.05){const x=g.x-g.dx*d,z=g.z-g.dz*d,y=f.ground(x,z);if(!f.blocked(x,z,y))continue;if(d<1.3)orte.push(['Hauswand '+n,x+g.dx*.05,z+g.dz*.05,f.ground(x+g.dx*.05,z+g.dz*.05)]);break}}
   return orte.map(([name,x,z,y])=>{
   const {setze,taste,fest,lage}=window.koerper,aus={name,anfang:false,still:0,ruck:0,weit:0};
   setze(x,z,y);aus.anfang=fest();
   for(let i=0;i<30;i++){const a=lage();takt(16.7);const c=lage();aus.ruck=Math.max(aus.ruck,Math.hypot(c[0]-a[0],c[1]-a[1]))}
   aus.frei=!fest();const c=lage();aus.still=Math.hypot(c[0]-x,c[1]-z);
   for(let w=0;w<8;w++){setze(x,z,y);pruef('yaw='+w*.785);taste('keydown','KeyW');for(let i=0;i<40;i++)takt(16.7);taste('keyup','KeyW');const q=lage();aus.weit=Math.max(aus.weit,Math.hypot(q[0]-x,q[1]-z));for(let i=0;i<8;i++)takt(16.7)}
   return aus})},RAND);
  wahr(r.length===8,'zu wenige Stellen: '+r.length);
  for(const o of r){
   wahr(o.anfang,o.name+' · die Stelle liegt nicht mehr im Rand, neue Stelle suchen');
   wahr(o.weit>1.5,o.name+' · kommt laufend nur '+o.weit.toFixed(2)+' m weit');
   wahr(o.frei,o.name+' · steht nach einer halben Sekunde noch im Rand');
   wahr(o.still<.6,o.name+' · rutscht '+o.still.toFixed(2)+' m weg');
   wahr(o.ruck<.12,o.name+' · springt '+o.ruck.toFixed(2)+' m in einem Bild')
  }
  return r.map(o=>o.name+' '+o.weit.toFixed(1)+' m').join(', ')
 },
 async niedriges_dach_traegt(b){
  const s=await buehne(b),r=await s.evaluate(()=>{
   const {setze,fest}=window.koerper,flach=[],{gates,ground,roof37,sampleAt}=pruef('({gates:gates37,ground,roof37,sampleAt})');
   for(const g of gates)for(let k=-6;k<=6;k+=.75)for(let d=.2;d<7;d+=.75){
    const x=g.x+g.dx*d-g.dz*k,z=g.z+g.dz*d+g.dx*k,boden=ground(x,z),hoch=roof37(x,z)-boden;
    if(hoch>.05&&hoch<.33&&sampleAt(x,z)>=8)flach.push([x,z,boden])}
   let tief=0,gebaut=0;for(const [x,z,y] of flach.filter((o,i)=>i%Math.ceil(flach.length/60)===0)){setze(x,z,y);for(let i=0;i<3;i++)takt(16.7);if(fest())continue;gebaut++;tief=Math.max(tief,pruef('roof37(p.x,p.z)-p.y'))}
   return {stellen:flach.length,gebaut,tief}});
  wahr(r.gebaut>=10,'zu wenige Dächer am Hang gefunden: '+r.gebaut+' von '+r.stellen);
  wahr(r.tief<.03,'die Figur watet '+r.tief.toFixed(2)+' m tief im Dach');
  return r.gebaut+' Stellen'
 },
 async zufallslauf(b){
  const s=await buehne(b),r=await s.evaluate(()=>{
   const {taste,fest,lage}=window.koerper;let K=31337;const zu=()=>((K=Math.imul(1664525,K)+1013904223>>>0)/4294967296);
   const T=['KeyW','KeyW','KeyW','KeyA','KeyS','KeyD','ShiftLeft','Space','Space','KeyE','KeyV','KeyV','Comma','Period'],an=new Set(),fund=[];
   const zuFuss=()=>pruef("mode==='game'&&!flight&&!p.action&&!work28&&!ride30");let bilder=0;
   for(let n=0;n<70;n++){
    const g=Math.floor(zu()*pruef('gates37.length'));pruef(`(()=>{const g=gates37[${g}];flight=null;p.x=g.x-g.dx*2;p.z=g.z-g.dz*2;p.y=ground(p.x,p.z);p.vx=p.vy=p.vz=0;p.action=null;p.ground=true;p.onRoof37=false})()`);
    let zeit=0;
    for(let k=0;k<900;k++){
     if(k%15===0){const c=T[Math.floor(zu()*T.length)];if(an.has(c)){an.delete(c);taste('keyup',c)}else{an.add(c);taste('keydown',c)}}
     takt(zu()<.5?16:33);bilder++;
     if(pruef('mode')!=='game')break;
     // Eine halbe Sekunde am Stück im Rand eines Körpers ist festgefahren.
     zeit=zuFuss()&&fest()?zeit+1:0;if(zeit>20){fund.push(lage().map(v=>v.toFixed(2)).join(' '));break}
    }
    for(const c of an)taste('keyup',c);an.clear();if(pruef('mode')!=='game')pruef('home();start(0);roam=true;job=null')
   }return {fund,bilder}});
  gleich(r.fund.length,0,'festgefahren bei '+r.fund.slice(0,4).join(' | '));
  return r.bilder+' Bilder'
 }
});
