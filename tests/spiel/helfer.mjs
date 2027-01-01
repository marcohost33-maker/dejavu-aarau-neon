// Gemeinsamer Aufbau der Spieltests. Geprüft wird die ausgelieferte Einzeldatei über http.
// Einzige Zutat ist eine Zeile an der vorhandenen Marke "// TEST_HOOK": window.pruef(code)
// rechnet im Spielbereich. Die Sicherheitsrichtlinie wird dafür nur im Testbrowser umgangen.
import {createServer} from 'node:http';
import {readFileSync,readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export const HIER=dirname(fileURLToPath(import.meta.url));
const STAMM=join(HIER,'../..');
const DATEI=resolve(process.env.NEON_HTML||join(STAMM,readdirSync(STAMM).find(n=>/^DEJA_VU_.*\.html$/.test(n))||'Spieldatei fehlt'));
const PORT=Number(process.env.NEON_PORT||4612);
const {chromium}=createRequire(process.env.NEON_PLAYWRIGHT||import.meta.url)('playwright');

export function gleich(ist,soll,was){
 if(ist===undefined)throw Error(was+': Messwert fehlt');
 if(JSON.stringify(ist)!==JSON.stringify(soll))throw Error(was+': '+JSON.stringify(ist)+' statt '+JSON.stringify(soll))
}
export function wahr(v,was){if(v!==true)throw Error(was+' ('+JSON.stringify(v)+')')}

/** halt: der Server stoppt vor dieser Marke, bis weiter() gerufen wird. */
export async function buehne({halt=''}={}){
 let html=readFileSync(DATEI,'utf8');
 if(html.split('// TEST_HOOK').length!==2)throw Error('Marke TEST_HOOK fehlt oder ist mehrfach vorhanden');
 html=html.replace('// TEST_HOOK',()=>'window.pruef=code=>eval(code);');
 const server=createServer((q,a)=>{
  if(new URL(q.url,'http://x').pathname!=='/'){a.writeHead(404);a.end();return}
  a.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  const n=halt?html.indexOf(halt):-1;if(halt&&n<0)throw Error('Haltemarke fehlt');
  if(n<0)a.end(html);else{a.write(html.slice(0,n));warten.push(()=>a.end(html.slice(n)))}
 });
 const warten=[];
 await new Promise((ok,nein)=>{server.once('error',nein);server.listen(PORT,'127.0.0.1',ok)});
 // Software-WebGL. Zeiten daraus sind keine Gerätewerte.
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const offen=[],seiten=[];
 return {
  adresse:'http://127.0.0.1:'+PORT+'/',browser,anteil:halt?html.indexOf(halt)/html.length:1,
  weiter(){while(warten.length)warten.pop()()},
  /** takt: true ersetzt den Bildtakt durch window.takt(ms). bewegung wird immer ausdrücklich gesetzt. */
  async seite({breite=375,hoehe=667,touch=false,bewegung='no-preference',takt=true,vorher='',kontext=null,hash='',warten=true}={}){
   const ctx=kontext||await browser.newContext({viewport:{width:breite,height:hoehe},hasTouch:touch,isMobile:touch,reducedMotion:bewegung,bypassCSP:true,serviceWorkers:'block'});
   if(!kontext)offen.push(ctx);
   const s=await ctx.newPage();s.fehler=[];seiten.push(s);
   s.on('pageerror',e=>s.fehler.push(e.message));
   await s.addInitScript(({takt,vorher})=>{
    try{localStorage.setItem('dv.aarau.26.quality','.72')}catch{}
    if(takt){
     let liste=[],jetzt=1000;
     window.requestAnimationFrame=f=>{liste.push(f);return liste.length};
     window.takt=(ms=16)=>{jetzt+=ms;const l=liste;liste=[];for(const f of l)f(jetzt);return l.length}
    }
    if(vorher)(0,eval)(vorher)
   },{takt,vorher});
   await s.goto('http://127.0.0.1:'+PORT+'/'+hash,{waitUntil:warten?'domcontentloaded':'commit',timeout:90000});
   if(warten)await s.waitForFunction(()=>!!window.pruef,null,{polling:100,timeout:90000});
   return s
  },
  /** takt() rechnet schneller, als die Software zeichnet. Der Rest staut sich im Grafikprozess, auch nach dem Schliessen der
   *  Seite, und das Laden der nächsten wartet darauf. Ein Lesezugriff arbeitet den Stau ab, bevor die nächste Prüfung beginnt. */
  async leeren(){for(const s of seiten.splice(0))await s.evaluate(()=>{const g=pruef('gl').getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4))}).catch(()=>{})},
  async ende(){for(const c of offen)await c.close().catch(()=>{});await browser.close();server.closeAllConnections?.();await new Promise(ok=>server.close(ok))}
 }
}
/** Führt die Prüfungen nacheinander aus. Auswahl mit einem Teil des Namens als Argument. */
export async function lauf(titel,pruefungen,wahlweise){
 const wahl=process.argv[2]||'',b=await buehne(wahlweise);let rot=0,n=0;
 try{
  for(const [name,f] of Object.entries(pruefungen)){
   if(wahl&&!name.includes(wahl))continue;
   n++;const t=Date.now();
   try{const notiz=await f(b);console.log('GRUEN '+name+(notiz?' · '+notiz:'')+' ['+((Date.now()-t)/1000).toFixed(1)+' s]')}
   catch(e){rot++;console.log('ROT   '+name+' · '+String(e.message).split('\n')[0])}
   await b.leeren()
  }
 }catch(e){rot++;console.log('ROT   Abbruch · '+e.message)}
 if(!n){console.log('ROT   keine Prüfung ausgewählt');rot=1}
 console.log(titel+': '+(n-rot)+' von '+n+' bestanden');
 process.exitCode=rot?1:0;
 // Der klassische Teil baut im Hintergrund weiter und hält das Schliessen auf. Das Ergebnis steht dann schon fest.
 await Promise.race([b.ende().catch(()=>{}),new Promise(ok=>setTimeout(ok,6000))]);
 process.exit()
}
