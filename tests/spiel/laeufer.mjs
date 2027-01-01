// Läufer für den Kantenlauf: hält die Richtung zum nächsten Dach, sprintet und springt kurz vor einer Kante oder Wand.
// w: Winkelfehler, d: Abstand des Absprungs zur Kante, mitte: zuerst bis so nah an die Marke laufen. Nach einem Sturz geht er mit R zurück.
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
