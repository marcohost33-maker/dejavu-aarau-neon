// Echte Tasten, zwei Finger über das Prüfprotokoll des Browsers, nachgestellter Controller.
import {lauf,wahr,gleich} from './helfer.mjs';
const stand=()=>pruef('({mode,tasten:keys.size,finger:fingers.size,owner,x:stick.x,z:stick.z})'),ruhe={tasten:0,finger:0,owner:null,x:0,z:0};
const weg=(s,n)=>s.evaluate(n=>{const a=pruef('[p.x,p.z]');for(let i=0;i<n;i++)takt();const b=pruef('[p.x,p.z]');return Math.hypot(b[0]-a[0],b[1]-a[1])},n);
await lauf('Eingabe',{
 async taste_und_fokus(b){
  const s=await b.seite({breite:1280,hoehe:720});await s.evaluate(()=>{pruef('start(0)');for(let i=0;i<60;i++)takt()});
  await s.keyboard.down('KeyS');const lief=await weg(s,20);wahr(lief>.2,'Taste bewegt '+lief);
  await s.evaluate(()=>window.dispatchEvent(new Event('blur')));gleich(await s.evaluate(stand),{mode:'pause',...ruhe},'nach Fokusverlust');
  await s.evaluate(()=>{pruef('resume()');for(let i=0;i<60;i++)takt()});gleich(await s.evaluate(()=>pruef('mode')),'game','weiter');
  const nach=await weg(s,20);wahr(nach<.02,'keine hängende Taste '+nach);return lief.toFixed(2)+' m gegen '+nach.toFixed(3)+' m'
 },
 async zwei_finger_und_drehen(b){
  const s=await b.seite({breite:390,hoehe:844,touch:true});await s.evaluate(()=>{pruef('mobile=true;start(0)');for(let i=0;i<60;i++)takt()});
  const orte=await s.evaluate(()=>['#stick','#leap'].map(q=>{const r=document.querySelector(q).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,r:r.width}}));
  const c=await s.context().newCDPSession(s),sende=(type,touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints}),A={x:orte[0].x,y:orte[0].y+orte[0].r*.38,id:1},B={x:orte[1].x,y:orte[1].y,id:2};
  await sende('touchStart',[A]);await sende('touchStart',[A,B]);const zwei=await s.evaluate(stand);
  gleich([zwei.finger,zwei.owner!==null,zwei.z!==0],[1,true,true],'Stick und Sprung zugleich');
  // touchEnd nennt die Finger, die loslassen.
  await sende('touchEnd',[B]);const einer=await s.evaluate(stand);gleich([einer.finger,einer.owner!==null],[0,true],'Sprung los, Stick bleibt');
  await s.setViewportSize({width:844,height:390});await s.waitForFunction(()=>innerWidth===844,null,{polling:50,timeout:5000});await s.evaluate(()=>new Promise(ok=>setTimeout(ok,200)));
  gleich(await s.evaluate(stand),{mode:'game',...ruhe},'nach dem Drehen');
  await sende('touchCancel',[]);await s.evaluate(()=>{for(let i=0;i<60;i++)takt()});const nach=await weg(s,20);wahr(nach<.02,'Figur steht '+nach)
 },
 async controller_wechsel(b){
  const s=await b.seite({breite:1280,hoehe:720,vorher:"window.pads=[];navigator.getGamepads=()=>window.pads;document.hasFocus=()=>true;window.neuesPad=(index,id)=>({index,id,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))})"});
  const r=await s.evaluate(()=>{
   const o={},druck=(p,n,v)=>{p.buttons[n].pressed=v},bilder=n=>{for(let i=0;i<n;i++)takt()};pruef('start(0)');bilder(60);
   const a=neuesPad(0,'A');pads=[a];bilder(5);druck(a,0,true);bilder(1);druck(a,0,false);bilder(2);druck(a,0,true);let hoch=0;const y=pruef('p.y');for(let i=0;i<25;i++){bilder(1);hoch=Math.max(hoch,pruef('p.y')-y)}o.sprung=hoch>.3;
   druck(a,0,false);bilder(80);a.axes[1]=-1;bilder(10);pads=[];a.connected=false;bilder(2);o.getrennt=pruef('mode');
   const c=neuesPad(1,'B');druck(c,0,true);pads=[null,c];pruef('resume()');bilder(40);const y2=pruef('p.y');let h2=0;for(let i=0;i<30;i++){bilder(1);h2=Math.max(h2,Math.abs(pruef('p.y')-y2))}o.gehalten=h2<.05;o.modus=pruef('mode');
   druck(c,0,false);bilder(5);druck(c,0,true);bilder(1);druck(c,0,false);bilder(2);druck(c,0,true);let h3=0;for(let i=0;i<25;i++){bilder(1);h3=Math.max(h3,pruef('p.y')-y2)}o.danach=h3>.3;return o});
  gleich(r,{sprung:true,getrennt:'pause',gehalten:true,modus:'game',danach:true},'Controller')
 }
});
