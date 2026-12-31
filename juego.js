/* narrador: voz grabada */
let voz=true,cola=[];
try{voz=localStorage.getItem('puntaceniza.voz')!=='0'}catch(e){}
/* voz grabada (Piper «daniela») para la historia; lo que lleva nombres de jugadores usa la voz del equipo */
let vIdx=null,vTurno=0;const vBin={},vAud=new Audio();
fetch('voz-idx.json?v=18').then(r=>r.json()).then(j=>vIdx=j).catch(()=>{});
const norma=t=>String(t).replace(/[✦♥✺★—«»]/g,' ').replace(/\s+/g,' ').trim();
const vParte=n=>vBin[n]||(vBin[n]=fetch(n+'?v=18').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete vBin[n];throw e}));
function callar(){cola=[];vTurno++;vAud.pause();}
/* en voz alta cada jugador es su rol: así todo sale con la voz grabada */
const comoRol=t=>{const l=(G?.pj||[]).filter(p=>p.n!==PJ[p.i].r).sort((a,b)=>b.n.length-a.n.length);if(!l.length)return t;
 const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return t.replace(new RegExp('(?<![\\p{L}\\p{N}])('+l.map(p=>esc(p.n)).join('|')+')(?![\\p{L}\\p{N}])','gu'),n=>PJ[l.find(p=>p.n===n).i].r)};
/* lee frase por frase */
function decir(textos){vTurno++;vAud.pause();const yo=vTurno,q=[];
 for(const t of [].concat(textos))for(const f of norma(comoRol(String(t))).split(/(?<=[.!?])\s+/))if(f)q.push(f);
 const sig=()=>{if(yo!==vTurno)return;const f=q.shift();if(f===undefined)return;const r=vIdx&&vIdx[f];if(!r){window.__miss?.push(f);return sig()}
  vParte(r[0]).then(b=>{if(yo!==vTurno)return;URL.revokeObjectURL(vAud.src);vAud.src=URL.createObjectURL(new Blob([b.slice(r[1],r[1]+r[2])],{type:'audio/mpeg'}));vAud.onended=sig;return vAud.play()}).catch(()=>{if(yo===vTurno)sig()})};
 sig()}
const limpiar=t=>t.replace(/: [^:]*\[[\d ]+\] (no )?lo logra\./,(m,no)=>no?' no lo logra.':' lo logra.').replace(/^— .* —$/,'').replace(/^PISTA: /,'Nueva pista. ').replace(/^Descubren: ([^.]+)\./,'Entran en: $1.');
function contar(){const c=cola;cola=[];if(voz&&c.length)decir(c.map(limpiar))}
function narrador(){voz=!voz;try{localStorage.setItem('puntaceniza.voz',voz?'1':'0')}catch(e){}if(!voz)callar();render();if(voz)decir('Narrador activado.')}
const oir=i=>decir('Pista. '+G.clues.filter(Boolean)[i]);
const oirSala=()=>{const r=S().rooms[P().pos];decir(r[0]+'. '+r[1])};
const oirIntro=()=>decir([S().t+'.',S().intro]);
const KEY='puntaceniza.v3';
const IMG={};
const PJ=[
{r:'Informático',why:'Ve el patrón que otros pasan por alto.',hp:6,sa:6,F:2,A:5,T:2,S:3,x:'Ve patrones: si falla el cofre no pierde calma.'},
{r:'Agente de campo',why:'Entra primero y saca al resto.',hp:8,sa:5,F:5,A:2,T:3,S:2,x:'Sus golpes hacen 1 de daño extra.'},
{r:'Médica forense',why:'Lee los cuerpos y sostiene al equipo.',hp:6,sa:7,F:2,A:3,T:5,S:2,x:'Puede curar 2 de salud a quien esté con ella.'},
{r:'Periodista',why:'Llega a donde nadie la quiere.',hp:6,sa:6,F:2,A:3,T:2,S:5,x:'Olfato: empieza con 1 corazonada extra.'}];
const ATT={F:'Fuerza',A:'Agudeza',T:'Temple',S:'Sigilo'};
const DIF={f:{n:'Tranquila',max:12},m:{n:'Normal',max:10},d:{n:'Brava',max:8}};
/* plano fijo: posición en la grilla de 4x4 */
const POS={S:13,K:12,W:9,B:14,R:10,C:11,D:6,G:7,V:5,M:4,X:1,O:8,E:2,Z:3};
const DOORS=[['S','K'],['S','W'],['S','B'],['B','R','llave'],['R','C'],['R','D'],['C','G'],['D','V','luz'],['V','M'],['V','X'],['M','O'],['X','E','fin'],['E','Z']];
const SC={
faro:{t:'La marea de Punta Ceniza',timer:'Marea',intro:'Expediente sin resolver. Invierno de 1953. La hostería del faro dejó de contestar la radio. El equipo desembarca de noche y la lancha se va.',
 goal:'encender el final: apagar la lámpara del faro',win:'La luz se apaga. La marea retrocede. Sobrevivieron.',lose:'El agua cubre Punta Ceniza.',finalKey:'la llave del faro',
 rooms:{S:['Vestíbulo','Abrigos empapados cuelgan de un perchero. Nadie contesta.'],K:['Cocina','La olla sigue tibia en el fogón.'],W:['Taller','Herramientas ordenadas y una silla volcada.'],B:['Biblioteca','Libros de navegación abiertos sobre la mesa. Al fondo, una puerta cerrada con llave.'],R:['Sala de radio','El equipo está mudo: le falta el fusible.'],C:['Capilla','Velas consumidas frente a una virgen de los navegantes.'],D:['Despensa','Barriles, latas y una trampilla negra que baja al sótano.'],G:['Galería','Los ventanales tiemblan con cada ola.'],V:['Sótano','El agua llega a los tobillos.'],M:['Sala de mapas','Cartas náuticas marcadas con círculos sobre el faro.'],X:['Cisterna','El agua tapa algo grabado en el fondo.'],O:['Oficina','El escritorio del farero y un cofre con diales.'],E:['Escalera caracol','Cien escalones de hierro que suben a la lámpara.'],Z:['Lámpara del faro','La lente gira sola. Su luz llama a algo en el mar.']},
 sym:['⚓','☾','✶','♆','☠'],riddle:['lo que deja quieto a un barco','quien manda sobre las mareas','lo que guiaba a los marinos antes de los faros','el arma de tres puntas del rey del mar','lo único que queda de un ahogado'],
 lore:['«La marca {n} es {r}», anotó el farero en el margen de una bitácora.','Por los parlantes, una voz cansada repite: «La marca {n}: {r}».','El agua baja y en la piedra se lee: «La marca {n} es {r}».','En el reverso de una estampita: «La marca {n}: {r}».'],
 mon:{a:'Ahogado',s:'Cría de sal',g:'El Farero',p:'Pregonero'}},
mina:{t:'El hondo de Cerro Mudo',timer:'Derrumbe',intro:'Expediente sin resolver. Puna de Jujuy, 1961. La mina cerró hace años, pero de noche vuelve a sonar la sirena. La entrada se derrumba detrás del equipo.',
 goal:'inundar la veta',win:'El agua inunda la veta. La sirena calla. Sobrevivieron.',lose:'El cerro se cierra sobre ustedes.',finalKey:'la palanca de las válvulas',
 rooms:{S:['Bocamina','La salida quedó tapada por la roca.'],K:['Comedor','Platos servidos, cubiertos de polvo.'],W:['Fragua','Las brasas todavía brillan.'],B:['Archivo','Planillas de turnos firmadas por muertos. Al fondo, una reja con candado.'],R:['Sala de control','El tablero está muerto: le falta el fusible.'],C:['Capilla','Velas y ofrendas para pedir permiso al cerro.'],D:['Polvorín','Cajones vacíos y un pique negro que baja.'],G:['Galería','Los puntales crujen sobre los rieles.'],V:['Socavón','La oscuridad parece respirar.'],M:['Vestuario','Cascos colgados. Uno todavía se balancea.'],X:['Galería inundada','El agua tapa algo grabado en la pared.'],O:['Oficina del capataz','Un escritorio y un cofre con diales.'],E:['Montacargas','La jaula cuelga sobre el pozo.'],Z:['Pozo maestro','Grandes válvulas sobre la veta que late.']},
 sym:['⛏','☀','☾','✚','☠'],riddle:['la herramienta que abre la piedra','lo que nunca llega al fondo de la mina','la que sale cuando el sol se va','lo que pide el herido','lo que queda del que no volvió'],
 lore:['Una planilla dice: «La marca {n} es {r}».','Una grabación salta y repite: «La marca {n}: {r}».','El agua baja y en la pared se lee: «La marca {n} es {r}».','Bajo una ofrenda hay un papel: «La marca {n}: {r}».'],
 mon:{a:'Capataz hueco',s:'Larva de veta',g:'La Veta Madre',p:'Campanero'}}};
const MON={a:{hp:3,dmg:2,h:1},s:{hp:2,dmg:1,h:1},g:{hp:7,dmg:3,h:2},p:{hp:2,dmg:0,h:1}};
const ITEM={llave:'Llave oxidada',farol:'Farol vacío',aceite:'Aceite',fusible:'Fusible',manivela:'Manivela',fierro:'Fierro (+1 daño)',botiquin:'Botiquín',sal:'Saco de sal',final:'Llave final'};
/* textos propios de cada historia */
const TXT={
faro:{sal:'Revisar el perchero',k1:'Abrir la alacena',w1:'Revisar el banco de trabajo',cafe:'Calentar la olla',diario:'Leer la bitácora',radio:'Poner el fusible y encender la radio',vela:'Buscar en el altar',reza:'Encender una vela',despensa:'Forzar el cajón trabado',sacos:'Revisar los sacos',gal:'Descolgar el farol',mirar:'Mirar por los ventanales',sot:'Tantear los estantes',map:'Sacar la manivela sin hacer ruido',agua:'Desagotar con la manivela',esc:'Respirar antes de subir'},
mina:{sal:'Revisar la vagoneta',k1:'Abrir la alacena',w1:'Revisar el yunque',cafe:'Cebar un mate cocido',diario:'Revisar las planillas',radio:'Poner el fusible y dar corriente',vela:'Buscar entre las ofrendas',reza:'Dejar una ofrenda',despensa:'Forzar el cajón trabado',sacos:'Revisar las bolsas',gal:'Descolgar el farol',mirar:'Escuchar los puntales',sot:'Tantear la pared',map:'Sacar la manivela sin hacer ruido',agua:'Desagotar con la manivela',esc:'Respirar antes de bajar'}};

let G=null,pick=[0,1],dif='m',scn='faro',mute=false;
const rnd=n=>Math.floor(Math.random()*n);
const clean=t=>String(t||'').replace(/[<>&"'`]/g,'').trim().slice(0,16);
let jug=['','','',''];
try{const x=JSON.parse(localStorage.getItem('puntaceniza.names'));if(Array.isArray(x))jug=x}catch(e){}
function setName(i,v){jug[i]=v;try{localStorage.setItem('puntaceniza.names',JSON.stringify(jug))}catch(e){}}
const S=()=>SC[G?G.sc:scn],mn=t=>S().mon[t],rn=k=>S().rooms[k][0];
const cfg=n=>({code:n>2?4:3,seals:n===3?['C','M']:n>3?['C','M','X']:[],caller:n>1});
const cfgText=n=>{const c=cfg(n);return `${c.code} pistas y cofre de ${c.code} símbolos${c.caller?' · hay un enemigo que llama a otros':''}${c.seals.length?` · ${c.seals.length} sellos, cada uno con un investigador distinto`:''}`};
const extra=n=>[6,2,0,0][n-1];
const nActs=p=>(G.pj.length===1?4:3)-(p.shock?1:0);
function save(){try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}}
function log(t){cola.push(t);if(G.rep)G.rep.push(t);G.log.unshift(t);G.log.length=Math.min(G.log.length,60)}
const P=()=>G.pj[G.turn],has=i=>G.inv.includes(i),give=i=>{G.inv.push(i);log('Consiguen: '+ITEM[i]+'.')},drop=i=>{const k=G.inv.indexOf(i);if(k>=0)G.inv.splice(k,1)};
const light=()=>has('farol')&&has('aceite');
let foes=(pos=P().pos)=>G.mons.filter(m=>m.pos===pos);
const sealsOk=()=>cfg(G.pj.length).seals.every(k=>G.seals[k]!==undefined);

/* acciones de cada sala. need = [objeto, texto]; test = atributo */
function acts(room){const t=TXT[G.sc],n=G.pj.length,c=cfg(n),p=P(),L=[];
 const A=(id,label,o)=>{if(!G.done[id])L.push({id,label,...o})};
 const clue=i=>{const s=G.code[i];G.clues[i]=S().lore[i].replace('{n}',i+1).replace('{r}',S().riddle[s]);log('PISTA: '+G.clues[i])};
 const loot=(where)=>where===G.keyAt?give('llave'):give(where==='K'?'botiquin':'fierro');
 if(room==='S')A('sal',t.sal,{ok:()=>give('sal')});
 if(room==='K'){A('k1',t.k1,{test:'A',ok:()=>loot('K')});A('cafe',t.cafe,{hint:'Recuperas 2 de calma',ok:()=>{p.SA=Math.min(p.sa,p.SA+2);log(p.n+' recupera la calma.')}})}
 if(room==='W')A('w1',t.w1,{test:'A',ok:()=>loot('W')});
 if(room==='B')A('diario',t.diario,{test:'A',hint:'Pista',ok:()=>clue(0)});
 if(room==='R')A('radio',t.radio,{need:['fusible','el fusible'],hint:'Pista',ok:()=>{drop('fusible');clue(1)}});
 if(room==='C'){A('vela',t.vela,{test:'T',ok:()=>{give('aceite');if(c.code>3)clue(3)}});A('reza',t.reza,{hint:'+1 corazonada',ok:()=>{p.hunch++;log(p.n+' junta coraje: +1 corazonada.')}})}
 if(room==='D'){A('despensa',t.despensa,{test:'F',ok:()=>give('fusible')});A('sacos',t.sacos,{ok:()=>give('sal')})}
 if(room==='G'){A('gal',t.gal,{ok:()=>give('farol')});A('mirar',t.mirar,{test:'T',hint:'+1 corazonada, o pierdes calma',once:true,ok:()=>{p.hunch++;log(p.n+' aprende a leer las señales: +1 corazonada.')},ko:()=>{log('Algo le devuelve la mirada a '+p.n+'.');hurt(p,0,1)}})}
 if(room==='V')A('sot',t.sot,{test:'A',ok:()=>give('botiquin')});
 if(room==='M')A('map',t.map,{test:'S',hint:'Si fallas, algo te escucha',ok:()=>give('manivela'),ko:()=>{spawn('s','M')}});
 if(room==='X')A('agua',t.agua,{need:['manivela','la manivela'],hint:'Pista',ok:()=>{drop('manivela');clue(2)}});
 if(room==='E')A('esc',t.esc,{hint:'+1 corazonada',ok:()=>{p.hunch++;log(p.n+' recupera el aliento: +1 corazonada.')}});
 if(c.seals.includes(room)&&G.seals[room]===undefined){const used=Object.values(G.seals).includes(G.turn);L.push({id:'seal',label:'Activar el sello ✦',hint:'Uno por investigador',block:used?'Ya activaste un sello: le toca a otro':'',ok:()=>{G.seals[room]=G.turn;log(`${p.n} activa un sello.`)}})}
 return L}

/* dados: éxito con 5 o 6 */
function roll(n){return Array.from({length:Math.max(1,n)},()=>1+rnd(6))}
const hits=d=>d.filter(x=>x>4).length;
let dice=(p,att)=>p[att];
function test(att,then){const p=P(),d=roll(dice(p,att));sfx('dice');
 if(!hits(d)&&p.hunch>0){G.modal={d,then};return}
 resolve(d,then)}
function resolve(d,then){const ok=hits(d)>0;G.modal=null;G.last={d,ok,label:then.label};log(`${P().n}: ${then.label} [${d.join(' ')}] ${ok?'lo logra':'no lo logra'}.`);apply(then,ok,hits(d))}
function reroll(){const m=G.modal;P().hunch--;resolve(m.d.map(x=>x>4?x:1+rnd(6)),m.then);after()}
function accept(){const m=G.modal;resolve(m.d,m.then);after()}
function apply(t,ok,h){const p=P();
 if(t.k==='act'){const a=acts(p.pos).find(x=>x.id===t.id);if(!a)return;if(ok){G.done[a.id]=1;a.ok()}else{if(a.once)G.done[a.id]=1;a.ko&&a.ko()}}
 else if(t.k==='hit'){const m=G.mons.find(x=>x.id===t.id);if(!m)return;const d=ok?h+(has('fierro')?1:0)+(p.i===1?1:0):0;m.hp-=d;
  log(d?`Hace ${d} de daño a ${mn(m.t)}.`:'Falla el golpe.');if(m.hp<=0){G.mons=G.mons.filter(x=>x!==m);log(mn(m.t)+' se deshace.')}}
 else if(t.k==='flee'){if(ok)walk(t.path);else{log('No logra escapar.');hurt(p,1,0)}}}
function hurt(p,hp,sa){p.HP-=hp;p.SA-=sa;if(hp||sa)sfx('hurt');
 if(p.HP<=0&&!p.out){p.out=true;log(`${p.n} cae y queda fuera.`)}
 if(p.SA<=0&&!p.out){if(p.shock){p.out=true;log(`${p.n} pierde la razón y queda fuera.`)}else{p.shock=true;p.SA=Math.ceil(p.sa/2);log(`${p.n} queda en shock: una acción menos.`)}}}
function horror(p){foes(p.pos).forEach(m=>{if(p.out||p.seenM.includes(m.id))return;p.seenM.push(m.id);const d=roll(p.T);if(!hits(d)){log(`${p.n} ve a ${mn(m.t)} y pierde ${MON[m.t].h} de calma.`);hurt(p,0,MON[m.t].h)}else log(`${p.n} ve a ${mn(m.t)} y aguanta.`)})}
function spawn(t,pos){sfx('spawn');G.mons.push({id:G.mid++,t,pos,hp:MON[t].hp+(t==='g'?2*G.pj.length-2:0)});log(`¡Aparece ${mn(t)} en ${rn(pos)}!`)}

/* puertas y recorridos */
const lockOk=l=>!l||G.open[l]||(l==='llave'&&has('llave'))||(l==='luz'&&light())||(l==='fin'&&has('final')&&sealsOk());
const lockText=l=>l==='llave'?'la llave oxidada':l==='luz'?(has('farol')?'aceite para el farol':has('aceite')?'un farol':'un farol con aceite'):has('final')?'activar los sellos ✦':S().finalKey;
const links=k=>DOORS.filter(d=>d[0]===k||d[1]===k).map(d=>({to:d[0]===k?d[1]:d[0],lock:d[2]}));
/* camino más corto. Solo atraviesa salas ya conocidas */
function route(from,to,anyLock){const q=[[from,[]]],s=new Set([from]);while(q.length){const [c,path]=q.shift();if(c===to)return path;
 if(c!==from&&!G.seen[c])continue;for(const l of links(c))if(!s.has(l.to)&&(anyLock||lockOk(l.lock))){s.add(l.to);q.push([l.to,[...path,l.to]])}}return null}
function walk(path){const p=P();let first=true;
 for(const k of path){if(!first){if(G.acts<1||p.out||foes().length)break;G.acts--}first=false;
  const lock=links(p.pos).find(l=>l.to===k).lock;
  if(lock&&!G.open[lock]){G.open[lock]=1;if(lock==='llave')drop('llave');log(lock==='luz'?'La luz del farol abre paso en la oscuridad.':'Abren la puerta.')}
  p.pos=k;if(!G.seen[k]){enter(k);break}horror(p)}}
function enter(k){const p=P();G.seen[k]=1;log(`Descubren: ${rn(k)}. ${S().rooms[k][1]}`);G.news=k;
 if(k==='V')spawn('a',k);else if(k==='C'&&G.pj.length>1)spawn('p','G');else if(!['E','Z','S'].includes(k)&&rnd(5)===0)spawn('s',k);
 horror(p)}

function start(){const n=pick.length,sc=scn;
 G={v:4,flood:{},cine:[],seenCine:{},flags:{},used:{},ev:{},sc,max:DIF[dif].max+extra(n),tide:0,turn:0,acts:n===1?4:3,inv:[],done:{},seen:{S:1},open:{},seals:{},clues:[],keyAt:rnd(2)?'K':'W',
  code:Array.from({length:cfg(n).code},()=>rnd(5)),guess:Array(cfg(n).code).fill(0),mons:[],mid:1,log:[],help:true,
  pj:pick.map(i=>({...PJ[i],i,n:clean(jug[i])||PJ[i].r,HP:PJ[i].hp,SA:PJ[i].sa,pos:'S',hunch:i===3?3:2,out:false,shock:false,seenM:[]}))};
 const w=n>3?4:3,L=Array(w*w).fill(0);if(sc!=='mina'){do{for(let i=0;i<3;i++)toggle(L,rnd(w*w))}while(!L.some(x=>x));G.lens=L}
 else{const k=n>2?4:3,V=Array(k).fill(0);do{V.fill(0);for(let i=0;i<k;i++)for(let t=rnd(3);t;t--){const j=(i+1)%k;V[i]=(V[i]+3)%4;V[j]=(V[j]+3)%4}}while(!V.some(x=>x));G.valves=V}
 log(SC[sc].intro);ambience();render();contar();window.scrollTo?.(0,0)}
function toggle(L,i){const w=Math.sqrt(L.length),x=i%w;[i,i-w,i+w,x?i-1:-1,x<w-1?i+1:-1].forEach(j=>{if(j>=0&&j<L.length)L[j]^=1})}
function turnValve(V,i){V[i]=(V[i]+1)%4;const j=(i+1)%V.length;V[j]=(V[j]+1)%4}
function win(){G.end='win';log(S().win);sfx('win')}

function act(k,v){
 if(!G||G.end||G.modal||G.report)return;const p=P();G.msg=null;callar();
 if(k==='end'){nextTurn();render();return contar()}
 if(G.acts<1||p.out)return;
 if(k==='go'){if(v===p.pos)return;const path=route(p.pos,v);
  if(!path){const any=route(p.pos,v,true);let at=p.pos,lock;for(const r of any||[]){const l=links(at).find(x=>x.to===r).lock;if(!lockOk(l)){lock=l;break}at=r}
   G.msg=lock?`Camino cerrado. Necesitan ${lockText(lock)}.`:'Todavía no conocen el camino hasta ahí.';render();return voz&&decir(G.msg)}
  G.last=null;G.news=null;G.acts--;if(foes().length)test('S',{k:'flee',path,label:'Escapar (Sigilo)'});else walk(path)}
 else if(k==='do'){const a=acts(p.pos).find(x=>x.id===v);if(!a||a.block||(a.need&&!has(a.need[0]))||foes().length)return;G.acts--;G.last=null;
  if(a.test)test(a.test,{k:'act',id:a.id,label:a.label});else{if(a.id!=='seal')G.done[a.id]=1;a.ok()}}
 else if(k==='hit'){G.acts--;test('F',{k:'hit',id:v,label:'Atacar (Fuerza)'})}
 else if(k==='kit'){if(!has('botiquin'))return;G.acts--;drop('botiquin');p.HP=Math.min(p.hp,p.HP+4);log(p.n+' usa el botiquín (+4 salud).')}
 else if(k==='salt'){const m=foes().find(x=>x.t!=='g');if(!m||!has('sal'))return;G.acts--;drop('sal');G.mons=G.mons.filter(x=>x!==m);log('La sal disuelve a '+mn(m.t)+'.')}
 else if(k==='heal'){const t=G.pj[v];if(p.i!==2||t.pos!==p.pos||t.HP>=t.hp)return;G.acts--;t.HP=Math.min(t.hp,t.HP+2);log(`${p.n} cura a ${t.n}.`)}
 else if(k==='chest'){if(p.pos!=='O'||has('final')||foes().length)return;G.acts--;const ex=G.guess.filter((x,i)=>x===G.code[i]).length;
  if(ex===G.code.length){give('final');log('El cofre se abre: tienen '+S().finalKey+'. ¡Algo despierta!');spawn('g','E')}
  else{G.msg=`El cofre no cede: ${ex} de ${G.code.length} símbolos en su lugar. ${p.i===0?'':' Pierdes 1 de calma.'}`;log(G.msg);if(p.i!==0)hurt(p,0,1)}}
 else if(k==='lens'){if(p.pos!=='Z'||foes().length)return;G.acts--;sfx('tick');toggle(G.lens,v);if(!G.lens.some(x=>x))win()}
 else if(k==='valve'){if(p.pos!=='Z'||foes().length)return;G.acts--;sfx('tick');turnValve(G.valves,v);if(!G.valves.some(x=>x))win()}
 after()}
function check(){if(!G.end&&G.pj.every(p=>p.out)){G.end='lose';log('No queda nadie en pie.')}}
function after(){check();if(!G.end&&!G.modal&&P().out)nextTurn();render();contar()}
function nextTurn(){if(G.end)return;let i=G.turn+1;while(i<G.pj.length&&G.pj[i].out)i++;
 if(i>=G.pj.length){G.rep=[];house();const r=G.rep;G.rep=null;if(G.end)return;G.report=r;i=G.pj.findIndex(p=>!p.out)}
 G.turn=i;G.last=null;G.news=null;G.msg=null;G.acts=nActs(G.pj[i])}
function house(){G.tide++;log(`— ${S().timer} ${G.tide} de ${G.max} —`);
 if(G.tide>=G.max){G.end='lose';log(S().lose);sfx('spawn');return}
 const live=()=>G.pj.filter(p=>!p.out);
 G.mons.forEach(m=>{if(!live().length||m.t==='g'||m.t==='p'||live().some(p=>p.pos===m.pos))return;
  const paths=live().map(p=>route(m.pos,p.pos,false)).filter(Boolean).sort((a,b)=>a.length-b.length);if(paths.length&&rnd(3)){m.pos=paths[0][0];log(`${mn(m.t)} se arrastra hasta ${G.seen[m.pos]?rn(m.pos):'una sala oscura'}.`)}});
 G.mons.forEach(m=>{const v=live().filter(p=>p.pos===m.pos);if(!v.length||m.t==='p')return;const p=v[rnd(v.length)];horror(p);if(p.out)return;
  const d=roll(dice(p,'S')),dmg=Math.max(0,MON[m.t].dmg-hits(d));log(`${mn(m.t)} ataca a ${p.n}: ${dmg?`recibe ${dmg} de daño`:'lo esquiva'}.`);hurt(p,dmg,0)});
 check();if(G.end)return;
 const p=live()[rnd(live().length)],e=rnd(6);
 if(e===0){const d=roll(p.T);log(`Se apaga la luz cerca de ${p.n}.${hits(d)?' Mantiene la calma.':' Pierde 1 de calma.'}`);if(!hits(d))hurt(p,0,1)}
 else if(e===1){const d=roll(p.F);log(`Cede una viga sobre ${p.n}.${hits(d)?' La sostiene.':' Pierde 1 de salud.'}`);if(!hits(d))hurt(p,1,0)}
 else if(e===2){p.hunch++;log(`${p.n} recuerda un detalle: +1 corazonada.`)}
 const every=G.pj.length===1?5:4;
 if(G.tide%every===0&&G.mons.filter(m=>m.t!=='g'&&m.t!=='p').length<Math.max(1,G.pj.length-1)){const far=Object.keys(G.seen).filter(k=>!live().some(q=>q.pos===k));if(far.length)spawn(rnd(2)?'a':'s',far[rnd(far.length)])}
 G.mons.filter(m=>m.t==='p').forEach(m=>{if(rnd(4)===0&&G.mons.length<G.pj.length+1){log(mn('p')+' llama en la oscuridad.');spawn('s',m.pos)}});
 check()}
/* sonido sintetizado */
let AC=null,amb=null;
try{mute=localStorage.getItem(KEY+'.mute')==='1'}catch(e){}
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,type='sine',vol=.15,at=0){const a=ac();if(!a||mute)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}
function sfx(k){if(k==='dice')[0,.05,.11].forEach(t=>tone(300+rnd(500),.04,'square',.06,t));
 else if(k==='hurt')tone(110,.35,'sawtooth',.18);else if(k==='spawn'){tone(70,.9,'sawtooth',.15);tone(74,.9,'sawtooth',.15)}
 else if(k==='tick')tone(880,.08,'triangle',.1);else if(k==='win')[392,494,587,784].forEach((f,i)=>tone(f,.5,'triangle',.15,i*.16))}
function ambience(){stopAmb();const a=ac();if(!a||mute||!G)return;
 const n=a.sampleRate*4,buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);let v=0;for(let i=0;i<n;i++){v=(v+(Math.random()*2-1)*.04)/1.02;d[i]=v*(G.sc==='faro'?1.5+Math.sin(i/n*Math.PI*2):1.6)}
 const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=buf;src.loop=true;f.type='lowpass';f.frequency.value=G.sc==='faro'?600:160;g.gain.value=.25;src.connect(f).connect(g).connect(a.destination);src.start();amb=src}
function stopAmb(){try{amb&&amb.stop()}catch(e){}amb=null}
function sound(){mute=!mute;try{localStorage.setItem(KEY+'.mute',mute?'1':'0')}catch(e){}mute?stopAmb():ambience();render()}
addEventListener('pointerdown',()=>{if(G&&!amb&&!mute)ambience()});

/* ilustraciones propias */
const COL=['#e8a33d','#5fb4c9','#d9738a','#8fbf6a'];
const svg=(c,b,v='0 0 40 40')=>`<svg class="${c}" viewBox="${v}" aria-hidden="true">${b}</svg>`;
const L=(d,w=2)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ic=(k,c='ico')=>svg(c,L(I[k]));
const I={
 pot:'M8 17h24v10a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6zM5 17h30M15 11q-3-3 0-6M24 11q-3-3 0-6',
 book:'M20 10q-6-5-14-2v24q8-3 14 2q6-5 14-2V8q-8-3-14 2v24',
 radio:'M6 16h28v18H6zM10 16l20-10M14 25a4 4 0 1 0 .1 0M25 22h5M25 28h5',
 bed:'M5 32V10M5 26h30v6M5 19h10v7M15 20h14a6 6 0 0 1 6 6',
 cross:'M15 6h10v9h9v10h-9v9H15v-9H6V15h9z',
 wave:'M4 15q6-7 11 0t11 0t10 0M4 26q6-7 11 0t11 0t10 0',
 gear:'M20 13a7 7 0 1 0 .1 0M20 4v6M20 30v6M4 20h6M30 20h6M9 9l4 4M27 27l4 4M31 9l-4 4M13 27l-4 4',
 lamp:'M15 6h10M20 6v4M12 16l8-6 8 6M13 16h14v14H13zM10 34h20M20 20q-4 5 0 7q4-2 0-7',
 barrel:'M12 6h16q7 14 0 28H12q-7-14 0-28zM9 14h22M9 26h22',
 tunnel:'M6 34V20a14 14 0 0 1 28 0v14M14 34V22a6 8 0 0 1 12 0v12',
 leaf:'M8 32q-2-22 26-24q0 26-22 24M8 34L24 18',
 map:'M5 9l10-4 10 4 10-4v26l-10 4-10-4-10 4zM15 5v26M25 9v26',
 coat:'M20 11a3 3 0 1 1 3-3M20 11v4L5 29h30L20 15',
 scale:'M20 6v28M12 34h16M8 11h24M8 11l-5 12h10zM32 11l-5 12h10z',
 door:'M9 35V8l18-3v32zM27 8h5v27M22 21h.1',
 tower:'M15 36l3-22h4l3 22zM16 14h8v-6h-8zM13 8h14M6 7l5 3M34 7l-5 3',
 valve:'M20 8a12 12 0 1 0 .1 0M20 8v24M8 20h24M20 32v5',
 search:'M17 6a11 11 0 1 0 .1 0M25 25l10 10',
 fist:'M8 32l22-22M24 6l10 10M28 4l8 8M6 28l6 6',
 next:'M8 8l14 12L8 32zM30 8v24',
 heal:'M20 34S5 25 5 15a8 8 0 0 1 15-4a8 8 0 0 1 15 4c0 10-15 19-15 19zM20 15v10M15 20h10',
 bag:'M9 14h22l3 21H6zM14 14a6 7 0 0 1 12 0',
 give:'M6 20h26M23 11l10 9-10 9',
 seal:'M20 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z'};
const ROOMI={Cocina:'pot',Comedor:'pot',Despensa:'barrel','Depósito':'barrel','Polvorín':'barrel','Sótano':'barrel',Biblioteca:'book',Archivo:'book',Oficina:'book','Sala de radio':'radio',Lavadero:'wave',Muelle:'wave',Cisterna:'wave','Sala de bombas':'wave','Dormitorio 3':'bed','Dormitorio 7':'bed',Capilla:'cross','Enfermería':'cross',Invernadero:'leaf','Sala de mapas':'map','Galería':'tunnel','Galería norte':'tunnel','Galería sur':'tunnel',Socavón:'tunnel','Desván':'lamp','Lampistería':'lamp',Taller:'gear',Fragua:'gear',Montacargas:'gear',Chimenea:'tunnel',Rampa:'tunnel',Refugio:'coat',Vestuario:'coat',Balanza:'scale','Vestíbulo':'door',Bocamina:'door',Faro:'tower','Pozo maestro':'valve'};

/* retratos: fondo de color, figura y atributo de cada rol */
const face=(col,hat,tool)=>svg('face',`<circle cx="32" cy="32" r="31" fill="${col}"/><path d="M10 58c2-18 12-22 22-22s20 4 22 22q-22 12-44 0z" fill="#14232b"/><circle cx="32" cy="25" r="12" fill="#f0d2b4"/>${hat}<circle cx="27.5" cy="26" r="1.6" fill="#14232b"/><circle cx="36.5" cy="26" r="1.6" fill="#14232b"/><path d="M28 31q4 2.5 8 0" stroke="#14232b" stroke-width="1.5" fill="none"/>${tool}`,'0 0 64 64');
const PIC=[
 face(COL[0],'<path d="M17 20q15-18 30 0l5 2H12z" fill="#6b4a2b"/>','<path d="M36 43l8-3 8 3 6-2v13l-6 2-8-3-8 3z" fill="#f3ead2" stroke="#6b4a2b" stroke-width="1.5"/><path d="M40 49q4-5 8 0t8-1" stroke="#a5473d" stroke-width="1.5" fill="none" stroke-dasharray="2 2"/>'),
 face(COL[1],'<path d="M19 22a13 13 0 0 1 26 0z" fill="#2d5564"/><path d="M19 22h26" stroke="#9fd6e3" stroke-width="3"/>','<circle cx="47" cy="49" r="9" fill="#c9973f" stroke="#6b4a1d" stroke-width="2"/><circle cx="47" cy="49" r="4" fill="#9fd6e3"/>'),
 face(COL[2],'<path d="M20 24q-2-14 12-14t12 14l-4-6H24z" fill="#3b241f"/><path d="M23 12h18l-2 7H25z" fill="#fff"/><path d="M32 13v5M29.5 15.5h5" stroke="#c0392b" stroke-width="2"/>','<rect x="39" y="43" width="18" height="14" rx="3" fill="#fff"/><path d="M48 46v8M44 50h8" stroke="#c0392b" stroke-width="3"/>'),
 face(COL[3],'<path d="M19 21q13-14 26 0l-13-3z" fill="#1f1a17"/><path d="M18 27a14 15 0 0 1 28 0" fill="none" stroke="#2b3a42" stroke-width="3"/><rect x="15" y="23" width="6" height="10" rx="2" fill="#2b3a42"/><rect x="43" y="23" width="6" height="10" rx="2" fill="#2b3a42"/>','<rect x="38" y="44" width="19" height="13" rx="2" fill="#5a3f2a"/><circle cx="44" cy="50" r="3.5" fill="#e3c26b"/><path d="M50 48h4M50 52h4M52 44l6-8" stroke="#e3c26b" stroke-width="1.5"/>')];

const mon=(b)=>b;
const MPIC={
 a:'<path d="M9 37c0-9 2-12 3-17C13 9 17 4 20 4s8 5 8 16c1 5 4 8 3 17l-5-4-3 5-3-5-4 5-2-5z" fill="#4f8f8b"/><circle cx="17" cy="15" r="2.3" fill="#eaff9a"/><circle cx="24" cy="15" r="2.3" fill="#eaff9a"/><path d="M16 22q4 5 9 0" stroke="#0c1b1d" stroke-width="2.5" fill="none"/>',
 s:'<path d="M7 27C7 13 33 13 33 27z" fill="#c8694f"/><path d="M9 27l-5 9M15 28l-2 9M25 28l2 9M31 27l5 9M13 17L8 9M27 17l5-8" stroke="#c8694f" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="22" r="2" fill="#fff"/><circle cx="24" cy="22" r="2" fill="#fff"/>',
 g:'<path d="M20 2l9 10-1 10 10 17H2l10-17-1-10z" fill="#5b3a63"/><circle cx="20" cy="14" r="7" fill="#15101a"/><circle cx="17" cy="13" r="2" fill="#ffcf4d"/><circle cx="23" cy="13" r="2" fill="#ffcf4d"/><path d="M6 36q8-10 14 0q6-10 14 0" stroke="#9c6aa6" stroke-width="2" fill="none"/>',
 p:'<path d="M9 29q5-5 5-15a6 7 0 0 1 12 0q0 10 5 15z" fill="#b98b34"/><circle cx="20" cy="33" r="4" fill="#e8c56a"/><path d="M5 11q-4 7 0 14M35 11q4 7 0 14" stroke="#e8c56a" stroke-width="2" fill="none"/>'};
const mico=(t,c='mon')=>svg(c,MPIC[t]);

/* fotos: imágenes incluidas y las que suba cada jugador */
const FOTO=ART.cover;
let fotos=['','','',''];
try{const x=JSON.parse(localStorage.getItem('puntaceniza.fotos'));if(Array.isArray(x))fotos=x.map(v=>/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v)?v:'')}catch(e){}
const pic=i=>{const src=fotos[i];return `<img class="face" src="${src||ART.pj[i]}" alt="">`};
const scene=k=>`<img class="scene" src="${FOTO[k]}" alt="">`;
function keep(i,v){fotos[i]=v;try{localStorage.setItem('puntaceniza.fotos',JSON.stringify(fotos))}catch(e){}render()}
function upload(i,input){const file=input.files&&input.files[0];if(!file)return;
 const say=t=>{const e=document.getElementById('e'+i);if(e)e.textContent=t};
 const fail=()=>{input.value='';say('No pude abrir esa imagen. Prueba con una foto JPG o PNG.')};
 say('Cargando foto…');
 const rd=new FileReader();rd.onerror=fail;
 rd.onload=()=>{const img=new Image();img.onerror=fail;
  img.onload=()=>{try{const c=document.createElement('canvas'),m=Math.min(img.width,img.height);c.width=c.height=320;
   c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,320,320);keep(i,c.toDataURL('image/jpeg',.85))}catch(e){fail()}};
  img.src=rd.result};
 rd.readAsDataURL(file)}
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const die=n=>svg('die'+(n>4?' ok':''),`<rect x="2" y="2" width="36" height="36" rx="8"/>`+PIPS[n].map(p=>`<circle cx="${10+10*(p%3)}" cy="${10+10*(p/3|0)}" r="3.4"/>`).join(''));

const roomArt=(k,cls)=>{const src=(ART.view[G.sc]||{})[k]||ART.top[G.sc][k];return `<img class="${cls}" src="${src}" alt="">`};
const monArt=(t,c='mon')=>`<img class="${c}" src="${ART.mon[G.sc][t]}" alt="">`;
const RI={S:'door',K:'pot',W:'gear',B:'book',R:'radio',C:'cross',D:'barrel',G:'coat',V:'tunnel',M:'map',X:'wave',O:'book',E:'tunnel',Z:'tower'};
const B=(t,f,o={})=>`<button class="${o.c||''}" ${o.d?'disabled':''} onclick="${f}">${t}</button>`;
const token=p=>`<i class="tok" style="background:${COL[p.i]}">${p.n.slice(0,2)}</i>`;
const vozBtn=()=>B(voz?'🗣 Narrador activado':'🤫 Narrador apagado','narrador()',{c:'ghost'});
const soundBtn=()=>B(mute?'🔇 Sonido apagado':'🔊 Sonido activado','sound()',{c:'ghost'});
const bar=(v,max,col)=>`<span class="bar"><i style="width:${Math.max(0,100*v/max)}%;background:${col}"></i></span>`;

function goalText(){const p=P(),n=G.code.length,got=G.clues.filter(Boolean).length;
 if(foes().length)return['¡Hay un enemigo aquí!','Atácalo abajo, o toca otra sala para intentar escapar.'];
 if(!G.open.llave)return has('llave')?['Abran la puerta cerrada',`Toquen la sala que está detrás de: ${rn('B')}.`]:['Busquen la llave','Exploren las salas contiguas y revisen sus muebles.'];
 if(!G.open.luz&&!light())return['Consigan luz para bajar',has('farol')?'Tienen el farol. Falta aceite.':has('aceite')?'Tienen aceite. Falta un farol.':'Necesitan un farol y aceite.'];
 if(!G.open.luz)return['Bajen con el farol',`Desde: ${rn('D')}.`];
 if(!has('final'))return got<n?[`Reúnan las pistas (${got}/${n})`,'Algunas salas piden un objeto para revelar la suya.']:['Abran el cofre',`En: ${G.seen.O?rn('O'):'alguna sala del fondo'}. Lean las pistas en la libreta.`];
 if(!sealsOk())return['Activen los sellos ✦',`Faltan: ${cfg(G.pj.length).seals.filter(k=>G.seals[k]===undefined).map(k=>G.seen[k]?rn(k):'una sala sin explorar').join(', ')}.`];
 return[`Lleguen a: ${rn('Z')}`,p.pos==='Z'?'Resuelvan el mecanismo.':'El camino final ya se puede abrir.']}

function setup(){return `
 <h2><b class="step">1</b>Elijan el caso</h2>${caseList()}
 <h2><b class="step">2</b>Elijan su rol</h2><div class="two">${B('<b>🧍 Un jugador</b>','setSolo(true)',{c:'dif '+(solo?'on':'')})}${B('<b>👥 Grupo (2 a 4)</b>','setSolo(false)',{c:'dif '+(solo?'':'on')})}</div><div class="dim">${solo?'Juegas tú solo: elige un personaje.':'De 2 a 4 jugadores, pasándose este dispositivo.'}</div>${PJ.map((p,i)=>{const on=pick.includes(i);return `<div class="role ${on?'on':''}" style="--c:${COL[i]}">${B(`${pic(i)}<span><b>${p.r}</b><small>${p.x}</small></span><em>${on?'✓':'+'}</em>`,`tog(${i})`,{c:'pickrole'})}
 <div class="stats">${[['Salud',p.hp],['Calma',p.sa],['Fuerza',p.F],['Agudeza',p.A],['Temple',p.T],['Sigilo',p.S]].map(([n,v])=>`<span>${n}<b>${v}</b></span>`).join('')}</div>${on?`<label for="n${i}">Nombre del jugador</label><input id="n${i}" maxlength="16" autocomplete="off" placeholder="Escribe tu nombre" value="${clean(jug[i])}" oninput="setName(${i},this.value)"><div class="row photo"><label class="file">📷 Cámara<input type="file" accept="image/*" capture="user" onchange="upload(${i},this)"></label><label class="file">🖼️ Galería<input type="file" accept="image/*" onchange="upload(${i},this)"></label>${fotos[i]?B('Quitar foto',`keep(${i},'')`):''}</div><div class="bad" id="e${i}"></div>`:''}</div>`}).join('')}
 <h2><b class="step">3</b>Dificultad</h2><div class="three">${Object.entries(DIF).map(([k,v])=>B(`<b>${v.n}</b><small>${v.max+extra(pick.length)} rondas</small>`,`dif='${k}';render()`,{c:'dif '+(dif===k?'on':'')})).join('')}</div>
 <div class="box"><b>${pick.length===1?'Partida en solitario':'Con '+pick.length+' jugadores'}</b><div class="dim">${pick.length?cfgText(pick.length):'Elijan al menos un rol.'}</div></div><p class="row">${soundBtn()}${vozBtn()}${B('▶ Escuchar la historia','oirIntro()',{c:'ghost'})}</p>
 <div class="dock">${B(pick.length?'Empezar partida ▸':'Elijan un rol para empezar','start()',{c:'go',d:!pick.length})}</div>`}

function mapHtml(){const p=P();
 const known=k=>G.mapped||G.seen[k]||links(k).some(l=>G.seen[l.to]);
 const cells=Array.from({length:16},(_,i)=>{const k=Object.keys(POS).find(x=>POS[x]===i);if(!k||!known(k))return '<div class="cell"></div>';
  const who=G.pj.filter(q=>!q.out&&q.pos===k),m=G.mons.filter(q=>q.pos===k),seen=G.seen[k];
  const todo=seen&&(acts(k).some(a=>!a.block)||(k==='O'&&!has('final'))||k==='Z');
  const near=links(p.pos).some(l=>l.to===k),reach=k!==p.pos&&G.acts>0&&route(p.pos,k);
  const doors=DOORS.filter(d=>d[0]===k||d[1]===k).map(d=>{const other=d[0]===k?d[1]:d[0],o=POS[other]-i;
   /* cada puerta se dibuja una sola vez: desde la sala izquierda o de arriba */
   if(o!==1&&o!==4)return'';const open=!d[2]||G.open[d[2]],passed=open&&seen&&G.seen[other];
   return `<i class="door ${o===1?'r':'b'} ${passed?'pass':open?'shut':lockOk(d[2])?'ready':'locked'}">${open?'':'🔒'}</i>`}).join('');
  return `<div class="cell">${B(`${seen||G.mapped?`<img class="tile" src="${ART.top[G.sc][k]}" alt="">`:'<b class="q">?</b>'}<span class="toks">${who.map(token).join('')}</span><span class="foes">${m.map(q=>monArt(q.t)).join('')}</span><span class="rn">${seen?rn(k):'Sin explorar'}</span>${todo?'<i class="todo">!</i>':''}`,`act('go','${k}')`,{c:`rm ${seen?'seen':'known'} ${k===p.pos?'here':''} ${reach?(near?'move':'far'):''}`})}${doors}</div>`}).join('');
 return `<div class="map">${cells}</div><div class="legend dim"><span><i class="todo s">!</i> hay algo por hacer</span><span>🔒 puerta cerrada</span><span>Toca una sala para ir: 1 acción por paso</span></div>`}

function roomHtml(){const p=P(),k=p.pos,f=foes(),can=G.acts>0&&!f.length,list=acts(k);let h='';
 const card=(label,sub,fn,off,why)=>B(`<span><b>${label}</b><small>${why||sub}</small></span><em>${off?'🔒':'▸'}</em>`,fn,{c:'do '+(off?'off':''),d:off||!can});
 h+=list.map(a=>{const miss=a.need&&!has(a.need[0]);return card(a.label,[a.test?`Prueba de ${ATT[a.test]}: ${dice(p,a.test)} dados`:'Sin tirada',a.hint].filter(Boolean).join(' · '),`act('do','${a.id}')`,miss||!!a.block,miss?`Necesitas ${a.need[1]}`:a.block)}).join('');
 if(k==='O'&&!has('final'))h+=`<div class="puz"><h3>Cofre con ${G.code.length} diales</h3><div class="dim">Cada pista describe un símbolo. Toca cada dial hasta formar la clave.</div><div class="dials">${G.guess.map((g,i)=>B(`<small>${i+1}</small>${S().sym[g]}`,`dial(${i})`,{c:'sym'})).join('')}</div>${B('Abrir el cofre · 1 acción',"act('chest')",{c:'go',d:!can})}</div>`;
 if(k==='Z'){const V=G.sc==='mina';if(V)h+=`<div class="puz"><h3>Válvulas</h3><div class="dim">Dejen todas en 0. Cada giro suma 1 a esa válvula y a la siguiente.</div><div class="dials">${G.valves.map((x,i)=>B(`${ic('valve','ico spin'+x)}<b>${x}</b>`,`act('valve',${i})`,{c:'valve '+(x?'':'on'),d:!can})).join('')}</div></div>`;
  else{const w=Math.sqrt(G.lens.length);h+=`<div class="puz"><h3>${G.sc==='hosp'?'Lámparas ultravioletas':'Lentes del faro'}</h3><div class="dim">Apaguen todas. Cada toque cambia esa luz y sus vecinas.</div><div class="lens" style="grid-template-columns:repeat(${w},1fr);max-width:${w*66}px">${G.lens.map((x,i)=>B('',`act('lens',${i})`,{c:x?'lit':'off',d:!can})).join('')}</div></div>`}}
 return `<section class="room box">${roomArt(k,'banner')}<h2>${rn(k)} ${B('▶ Oír','oirSala()',{c:'mini'})}</h2><p class="dim">${S().rooms[k][1]}</p>
 ${G.msg?`<div class="msg">${G.msg}</div>`:''}
 ${G.last?`<div class="roll"><div class="dice">${G.last.d.map(die).join('')}</div><div><b class="${G.last.ok?'good':'bad'}">${G.last.ok?'¡Lo lograste!':'No salió. Puedes reintentar.'}</b><div class="dim">${G.last.label}</div></div></div>`:''}
 <div class="news">${G.log[0]}</div>
 ${f.length?`<div class="enemies">${f.map(m=>B(`${monArt(m.t,'mon big')}<b>${mn(m.t)}</b><span>${m.hp} ♥</span><em>Atacar (${p.F} dados)</em>`,`act('hit',${m.id})`,{c:'foe',d:!G.acts})).join('')}</div><div class="dim">Primero hay que vencer o escapar para revisar la sala.</div>`:''}
 <h3>Aquí puedes</h3>${h||'<div class="dim">Ya revisaron todo lo que había. Sigan explorando.</div>'}</section>`}

function bagHtml(){const p=P(),f=foes(),ok=G.acts>0;const got=G.clues.filter(Boolean);
 return `<div class="box"><h3>Mochila del equipo</h3><div class="row">${G.inv.length?G.inv.map(i=>`<span class="chip">${i==='final'?S().finalKey.replace(/^(la|el) /,''):ITEM[i]}</span>`).join(''):'<span class="dim">Vacía</span>'}</div>
 <div class="row" style="margin-top:8px">${has('botiquin')?B('Usar botiquín (+4 salud)',"act('kit')",{d:!ok||p.HP>=p.hp}):''}${has('sal')&&f.some(m=>m.t!=='g')?B('Arrojar sal',"act('salt')",{d:!ok,c:'hot'}):''}${p.i===2?G.pj.map((q,j)=>!q.out&&q.pos===p.pos&&q.HP<q.hp?B('Curar a '+q.n,`act('heal',${j})`,{d:!ok}):'').join(''):''}</div></div>
 <div class="box"><h3>Libreta de pistas</h3>${got.length?got.map((t,i)=>`<p class="clue">${t} ${B('▶ Oír',`oir(${i})`,{c:'mini'})}</p>`).join(''):'<span class="dim">Todavía no hay pistas.</span>'}</div>`}

function overlay(){
 if(G.modal){const m=G.modal;return `<div class="veil"><div class="sheet"><h2>${m.then.label}</h2><div class="dice">${m.d.map(die).join('')}</div><p>No alcanza: hace falta un 5 o un 6.</p>${B(`Usar corazonada (quedan ${P().hunch}) y repetir`,'reroll()',{c:'go'})}${B('Aceptar el resultado','accept()',{c:'ghost'})}</div></div>`}
 if(G.end){const w=G.end==='win';return `<div class="veil"><div class="sheet">${scene(G.sc)}<h2 class="${w?'good':'bad'}">${w?'¡Victoria!':'Derrota'}</h2><p>${w?S().win:G.log[0]}</p>${B('Jugar otra vez','reset()',{c:'go'})}</div></div>`}
 if(G.report){const p=P();return `<div class="veil"><div class="sheet"><h2>Turno del horror</h2><div class="rep">${G.report.filter(t=>!t.startsWith('—')).map(t=>`<p>${t}</p>`).join('')||'<p>Silencio. Demasiado silencio.</p>'}</div><div class="next">${pic(p.i)}<div>Le toca a<b>${p.n}</b></div></div>${B('Continuar','closeReport()',{c:'go'})}</div></div>`}
 if(G.help)return `<div class="veil"><div class="sheet"><h2>${S().t}</h2><p>${S().intro}</p><div class="how">${ic('map')}<p><b>Toca una sala</b> del mapa para ir. Las puertas con candado piden un objeto.</p>${ic('search')}<p>En <b>«Aquí puedes»</b> está lo que hace cada sala.</p>${ic('book')}<p>Las <b>pistas</b> son acertijos que abren el cofre.</p>${ic('next')}<p>Sin acciones, <b>termina el turno</b>.</p></div>${B('Entrar','closeHelp()',{c:'go'})}</div></div>`;
 return ''}

function render(){save();const el=document.getElementById('app');
 if(!G){el.className='';el.innerHTML=setup();return}
 el.className='play';const p=P(),[g1,g2]=goalText(),left=G.max-G.tide;
 el.innerHTML=`<header><div class="clock"><b>${S().timer}</b>${bar(G.tide,G.max,'#e8655a')}<span class="${left<4?'bad':''}">quedan ${left}</span></div>${B(voz?'🗣':'🤫','narrador()',{c:'round'})}${B('📖','manual()',{c:'round'})}${B('?','G.help=true;render()',{c:'round'})}</header>
 <div class="goalbox"><small>Qué hacer ahora</small><b>${g1}</b><span>${g2}</span></div>
 <div class="team">${G.pj.map((q,j)=>`<div class="mate ${j===G.turn?'on':''} ${q.out?'out':''}" style="--c:${COL[q.i]}">${pic(q.i)}<div><b>${q.n}</b><span>♥ ${Math.max(0,q.HP)} · ✺ ${Math.max(0,q.SA)}${q.shock?' · shock':''}</span></div></div>`).join('')}</div>
 <div class="cols"><div class="gm">${mapHtml()}</div><div class="gr">${roomHtml()}</div><div class="gb">${bagHtml()}</div><div class="gl">
 <details class="box"><summary><b>Diario completo</b></summary><div id="log">${G.log.map(t=>`<p>${t}</p>`).join('')}</div></details>
 <p class="row">${soundBtn()}${vozBtn()}${B(G.quit?'Confirmar: borrar partida':'Abandonar partida',G.quit?'reset()':'G.quit=true;render()',{c:'ghost'})}</p></div></div>
 <div class="dock"><div class="turn"><div style="--c:${COL[p.i]}" class="who">${pic(p.i)}<div><b>${p.n}</b><div class="pips">${Array.from({length:nActs(p)},(_,i)=>`<i class="${i<G.acts?'on':''}"></i>`).join('')}<span>★ ${p.hunch}</span></div></div></div>${B('Terminar turno ▸',"act('end')",{c:G.acts<1?'go':'',d:!!G.end})}</div></div>${overlay()}`}
let solo=false;try{solo=localStorage.getItem('puntaceniza.solo')==='1'}catch(e){}
if(solo)pick=[0];
function setSolo(v){solo=v;try{localStorage.setItem('puntaceniza.solo',v?'1':'')}catch(e){}pick=v?[pick[0]??0]:[0,1];render()}
function tog(i){if(solo){pick=[i];return render()}pick=pick.includes(i)?pick.filter(x=>x!==i):[...pick,i];render()}
function reset(){callar();stopAmb();G=null;try{localStorage.removeItem(KEY)}catch(e){}render()}
function boot(d){setTimeout(netBoot,0);G=d&&d.G||null;if(!G)try{G=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(G&&G.v!==4)G=null;render()}
/* ===== paquete épico: cazador, marea, decisiones, poderes, secretos, acertijos, escenas ===== */
const EP={
faro:{hunter:'El Farero',flood:'La marea sube',room:'quedó bajo el agua',against:'el agua',state:'inundada',hit:'El Farero se tambalea en la oscuridad.',
 cine:{intro:['La marea de Punta Ceniza','La hostería del faro lleva tres noches sin contestar la radio. El equipo desembarca bajo la tormenta, y la lancha se va sin esperar. Arriba, la lámpara gira sola. Nadie la encendió.'],
  hunter:['El Farero despierta','Pasos de botas mojadas. Un farol se balancea al fondo del pasillo. No se puede matar lo que ya se ahogó. Escóndanse, atúrdanlo, o corran.'],
  flood:['La marea sube','El mar entra por las rendijas. Las salas inundadas cuestan más de cruzar y de revisar. Cada ronda tienen menos casa.'],
  good:['Amanecer en Punta Ceniza','La lámpara se apaga y el mar se aquieta. En la barca vuelven ustedes, y Nélida, la hija del farero. Ella mira el faro y por primera vez no llora. Lo lograron todos juntos.'],
  dark:['El nuevo farero','La marea retrocede. Pero en el fondo de la mochila, el ídolo sigue tibio. Esa noche, en tierra firme, alguien enciende una lámpara que nadie pidió. El mar aprendió un camino nuevo.'],
  lose:['La marea se cierra','El agua sube por la escalera, escalón por escalón. La última luz que ven no es de un bote. Punta Ceniza tiene nuevos huéspedes.']},
 ev:{survivor:['Alguien detrás del altar','Un sollozo detrás del altar. Es una muchacha envuelta en una manta: Nélida, la hija del farero. «No me dejen acá», susurra. «Él me está buscando».',['Protegerla y llevarla (cuesta el botiquín o 2 de salud)','Dejarla escondida y seguir']],
  voice:['La voz sobre las olas','La ventana se abre sola. Sobre el mar, una figura pálida dice tu nombre con la voz de alguien que perdiste.',['Responderle','Taparse los oídos']],
  diary:['El diario del farero','Sobre la mesa, junto a la estufa, está el diario del farero. Las últimas páginas fueron escritas con mano temblorosa.',['Leerlo hasta el final','Quemarlo en la estufa']],
  idol:['El ídolo verde','Bajo el agua brilla un pequeño ídolo de piedra. Al mirarlo sienten que la suerte está de su lado. Demasiado de su lado.',['Llevárselo','Dejarlo en el agua']]},saved:'Nélida'},
mina:{hunter:'La Veta Madre',flood:'El cerro cede',room:'quedó bajo los escombros',against:'los escombros',state:'derrumbada',hit:'El coloso se detiene, agrietado.',
 cine:{intro:['El hondo de Cerro Mudo','Puna de Jujuy. La mina cerró hace once años, pero anoche volvió a sonar la sirena. Entran a buscar respuestas, y detrás de ustedes el cerro cierra la boca.'],
  hunter:['La Veta Madre despierta','La roca se mueve. Vetas de luz recorren un cuerpo tan alto como la galería. No hay pico que alcance. Escóndanse, atúrdanlo, o corran.'],
  flood:['El cerro cede','Crujen los puntales. Las salas derrumbadas cuestan más de cruzar y de revisar. Cada ronda tienen menos mina.'],
  good:['Sale el sol en la puna','El agua apaga la veta y la sirena calla para siempre. Salen con las manos lastimadas, y con ustedes don Ramón, el sereno, que hace once años que no veía amanecer.'],
  dark:['La veta viaja','Salen al sol. Pero el mineral del altar late dentro de la mochila, al compás de una sirena que solo ustedes escuchan. El cerro no se quedó abajo.'],
  lose:['El cerro se cierra','El polvo apaga la última lámpara. Mañana, a la hora del turno, sonará la sirena. Y serán ustedes quienes contesten.']},
 ev:{survivor:['Alguien entre los cajones','Una tos detrás de los cajones. Es un anciano de poncho cubierto de polvo: don Ramón, el sereno. «Llevo tanto acá», dice. «No me dejen otra vez».',['Ayudarlo y llevarlo (cuesta el botiquín o 2 de salud)','Dejarlo escondido y seguir']],
  voice:['La voz del socavón','Desde lo hondo sube una figura pálida y dice tu nombre con la voz de alguien que perdiste.',['Responderle','Taparse los oídos']],
  diary:['El libro de turnos','Junto a las brasas está el libro de turnos. Las últimas firmas son de hombres que ya habían muerto.',['Leerlo hasta el final','Echarlo a las brasas']],
  idol:['La piedra que late','En el altar de ofrendas late un ídolo de mineral. Al mirarlo sienten que la suerte está de su lado. Demasiado de su lado.',['Llevárselo','Dejarlo en el altar']]},saved:'don Ramón'}};
const SECRETS={idol:['La codicia','Debes salir con el ídolo. Que no sospechen por qué.',p=>G.flags.idol],
 save:['La promesa','Alguien está atrapado aquí. Debe salir con ustedes.',p=>G.flags.saved],
 read:['El archivista','Lo escrito no se quema: que alguien lea el diario hasta el final.',p=>G.flags.read],
 kit:['El orgulloso','No uses ningún botiquín en toda la partida.',p=>!p.usedKit],
 stun:['El cazador','Aturde tú al menos una vez a la criatura que no muere.',p=>p.stunner],
 calm:['La cabeza fría','Termina la partida en pie y con 3 de calma o más.',p=>!p.out&&p.SA>=3]};
const POW=[['Acceso','Entra al sistema y revela el plano completo.'],['Aguantar','No recibes daño hasta tu próximo turno.'],['Aliento','Todos en tu sala recuperan 3 de calma y salen del shock.'],['Destello','Aturde a la criatura desde cualquier sala por 3 rondas.']];
const MORSE={A:'.-',C:'-.-.',E:'.',L:'.-..',M:'--',O:'---',R:'.-.',S:'...',U:'..-',Z:'--..'};
const WORDS=['SOL','MAR','SAL','LUZ','ECO','SOS','ROCA','CAL'];
let secretsOn=true;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const E_=()=>EP[G.sc];
const cineAdd=k=>{if(G.seenCine[k])return;G.seenCine[k]=1;G.cine.push(k)};
const hunter=()=>G.mons.find(m=>m.t==='g');
const near=(a,b)=>a===b||links(a).some(l=>l.to===b&&lockOk(l.lock));
const danger=()=>{const h=G&&hunter();if(!G||G.end)return 0;const p=P();return (h&&!(h.stun>0)&&near(p.pos,h.pos))?2:(p.SA<=2||p.HP<=2||G.max-G.tide<4)?1:0};
function wake(rage){let h=hunter();if(rage)G.rage=true;if(h){h.stun=0;return}
 const busy=G.pj.filter(p=>!p.out).map(p=>p.pos),far=Object.keys(G.seen).filter(k=>!busy.some(b=>near(b,k)));
 G.mons.push({id:G.mid++,t:'g',pos:far.length?far[rnd(far.length)]:'E',hp:99,stun:0});sfx('spawn');log(`${E_().hunter} despierta.`);cineAdd('hunter')}

/* envoltorios sobre las reglas base */
const _spawn=spawn;spawn=(t,pos)=>t==='g'?wake(true):_spawn(t,pos);
const _foes=foes;foes=(pos=P().pos)=>_foes(pos).filter(m=>!(m.stun>0));
const _dice=dice;dice=(p,att)=>Math.max(1,_dice(p,att)-(G.flood[p.pos]?1:0));
const _hurt=hurt;hurt=(p,hp,sa)=>{if(p.shield&&G.tide<=p.shield&&hp){log(`${p.n} aguanta el golpe.`);hp=0}_hurt(p,hp,sa)};
const _enter=enter;enter=k=>{_enter(k);const ev=G.ev[k];if(ev&&!G.flags['ev_'+ev]){G.flags['ev_'+ev]=1;G.choice=ev;log(E_().ev[ev][0]+'.')}};
const _walk=walk;walk=path=>{const p=P();p.hidden=0;_walk(path);if(G.flood[p.pos]&&G.acts>0){G.acts--;log(`Avanzar por ${rn(p.pos)} cuesta una acción más.`)}};
const _apply=apply;apply=(t,ok,h)=>{const p=P();
 if(t.k==='hide'){if(ok){p.hidden=G.tide+1;log(`${p.n} contiene la respiración en la sombra.`)}else log(`${p.n} no encuentra dónde esconderse.`);return}
 if(t.k==='voice'){if(ok){p.hunch++;giveClue(G.code.findIndex((s,i)=>!G.clues[i]));log('La voz era un recuerdo bueno. Les deja una ayuda.')}else{log('La voz no era quien decía.');hurt(p,0,2)}return}
 if(t.k==='hit'){const m=G.mons.find(x=>x.id===t.id);if(m&&m.t==='g'){if(ok){m.stun=2;p.stunner=true;log(E_().hit)}else log('El golpe no le hace nada.');return}}
 _apply(t,ok,h)};
function giveClue(i){if(i<0||G.clues[i])return;G.clues[i]=S().lore[i%4].replace('{n}',i+1).replace('{r}',S().riddle[G.code[i]]);log('PISTA: '+G.clues[i])}
const _acts=acts;acts=room=>_acts(room).map(a=>{
 if(a.id==='radio')return{...a,hint:'Mensaje en morse',ok:()=>{drop('fusible');const w=WORDS[rnd(WORDS.length)];G.morse={w,opts:shuffle([w,...shuffle(WORDS.filter(x=>x!==w&&x.length===w.length||x!==w)).slice(0,2)])};log('El equipo de radio empieza a transmitir en morse.')}};
 if(a.id==='agua')return{...a,hint:'Foto rota',ok:()=>{drop('manivela');G.photo=shuffle([0,1,2,3,4,5,6,7,8]);if(G.photo.every((v,i)=>v===i))G.photo.reverse();G.sel=null;log('El agua baja. En el fondo quedan los pedazos de una fotografía.')}};
 return a});

const _house=house;house=()=>{
 const live=G.pj.filter(p=>!p.out),hid=p=>p.hidden&&p.hidden>G.tide;
 /* el cazador no ataca si está aturdido o si nadie visible está con él */
 const out=G.mons.filter(m=>m.stun>0||(live.some(p=>p.pos===m.pos)&&live.filter(p=>p.pos===m.pos).every(hid)));
 G.mons=G.mons.filter(m=>!out.includes(m));_house();G.mons.push(...out);
 if(G.end)return;
 const h=hunter();
 if(!h&&G.tide>=Math.ceil(G.max*.3))wake();
 else if(h){if(h.stun>0)h.stun--;
  else{const prey=G.pj.filter(p=>!p.out&&!hid(p));if(prey.length&&!prey.some(p=>p.pos===h.pos)&&(G.rage||rnd(3))){
   const path=prey.map(p=>route(h.pos,p.pos)).filter(Boolean).sort((a,b)=>a.length-b.length)[0];
   if(path){h.pos=path[0];const n=G.pj.find(p=>!p.out&&near(p.pos,h.pos));if(n)log(`Se oyen pasos cerca de ${n.n}. ${E_().hunter} está al acecho.`)}}}}
 G.pj.forEach(p=>p.hidden=0);
 const step=Math.max(2,Math.round(G.max/6));
 if(G.tide%step===0){const k=G.order.find(k=>!G.flood[k]);if(k){G.flood[k]=1;sfx('spawn');log(`${E_().flood}: ${G.seen[k]?rn(k):'una sala sin explorar'} ${E_().room}.`);cineAdd('flood')}}
 G.pj.filter(p=>!p.out&&G.flood[p.pos]).forEach(p=>{if(!hits(roll(p.F))){log(`${p.n} lucha contra ${E_().against} y pierde 1 de salud.`);hurt(p,1,0)}});
 check()};

const _start=start;start=()=>{_start();
 const n=G.pj.length;
 Object.assign(G,{flood:{},cine:[],seenCine:{},flags:{},choice:null,morse:null,photo:null,rage:false,used:{},
  order:['S',...shuffle(['K','W','B']),...shuffle(['D','G','C','R']),'V'],
  ev:{[rnd(2)?'C':'G']:'survivor',R:'voice',M:'diary',[rnd(2)?'V':'X']:'idol'},pass:null});
 if(secretsOn&&n>1){const pool=shuffle(Object.keys(SECRETS));G.pj.forEach((p,i)=>p.sec=pool[i]);G.pass={i:0,show:false}}
 G.help=false;cineAdd('intro');render()};

function choose(o){const ev=G.choice,p=P();G.choice=null;const all=G.pj.filter(q=>!q.out);
 if(ev==='survivor'){if(o===0){G.flags.saved=1;if(has('botiquin'))drop('botiquin');else hurt(p,2,0);all.forEach(q=>q.hunch++);log(`${E_().saved} se une al grupo. Todos ganan 1 corazonada.`)}else{G.flags.left=1;log('La dejan atrás. Nadie dice nada durante un rato.');all.forEach(q=>hurt(q,0,q.SA>1?1:0))}}
 else if(ev==='voice'){if(o===0){test('T',{k:'voice',label:'Responder a la voz (Temple)'})}else log('Se tapan los oídos hasta que la voz se cansa.')}
 else if(ev==='diary'){if(o===0){G.flags.read=1;hurt(p,0,p.SA>2?2:1);giveClue(G.code.findIndex((s,i)=>!G.clues[i]));log(`${p.n} lee hasta la última página. Ahora sabe demasiado.`)}else{G.flags.burnt=1;all.forEach(q=>q.SA=Math.min(q.sa,q.SA+2));log('Las páginas arden y el aire se vuelve liviano.')}}
 else{if(o===0){G.flags.idol=1;all.forEach(q=>q.hunch+=2);log('Se llevan el ídolo. Todos ganan 2 corazonadas. Algo lo nota.');wake(true)}else{p.SA=Math.min(p.sa,p.SA+1);log('El ídolo se queda donde estaba.')}}
 after()}
function power(){const p=P(),i=p.i;if(G.used[i])return;
 if(i===0){G.mapped=true;log(`${p.n} consigue el plano completo.`)}
 else if(i===1){p.shield=G.tide+1;log(`${p.n} planta los pies: nada lo mueve esta ronda.`)}
 else if(i===2){G.pj.filter(q=>!q.out&&q.pos===p.pos).forEach(q=>{q.SA=Math.min(q.sa,q.SA+3);q.shock=false});log(`${p.n} devuelve el aliento al grupo.`)}
 else{const h=hunter();if(!h)return;h.stun=3;p.stunner=true;log('Una ráfaga de flashes rompe la oscuridad. '+E_().hit)}
 G.used[i]=1;sfx('win');after()}
function hide(){if(G.acts<1||G.cine.length||G.choice)return;G.acts--;test('S',{k:'hide',label:'Esconderse (Sigilo)'});after()}
function beep(){const u=.11;let t=0;for(const c of G.morse.w){for(const s of MORSE[c]){const d=s==='.'?u:u*3;tone(620,d,'sine',.25,t);t+=d+u}t+=u*3}}
function morse(w){if(G.acts<1)return;G.acts--;if(w===G.morse.w){G.morse=null;sfx('win');giveClue(1)}else{log('Ese no era el mensaje.');hurt(P(),0,1)}after()}
function piece(i){if(!G.photo)return;if(G.sel===null){G.sel=i}else{[G.photo[G.sel],G.photo[i]]=[G.photo[i],G.photo[G.sel]];G.sel=null;sfx('tick');if(G.photo.every((v,k)=>v===k)){G.photo=null;sfx('win');log('La fotografía vuelve a ser una. En el reverso hay algo escrito.');giveClue(2);contar()}}render()}

const _act=act;act=(k,v)=>{if(!G||G.cine.length||G.choice||G.pass)return;
 if(k==='kit'&&has('botiquin'))P().usedKit=true;
 if(k==='salt'&&has('sal')&&foes().some(m=>m.t==='g')){const m=hunter();G.acts--;drop('sal');m.stun=3;P().stunner=true;log('La sal lo detiene. '+E_().hit);return after()}
 _act(k,v)};

const ending=()=>G.end==='lose'?'lose':G.flags.idol?'dark':G.flags.saved?'good':'win';
const cineData=k=>k==='win'?[S().t,S().win+' Pero alguien quedó atrás, y esa parte de la historia no los va a dejar dormir.']:E_().cine[k];
const cineImg=k=>(ART.cine&&ART.cine[G.sc][k==='win'?'good':k])||ART.cover[G.sc];

/* extras de la sala */
const _roomHtml=roomHtml;roomHtml=()=>{const p=P(),h=hunter();let x='';
 if(h&&near(p.pos,h.pos))x+=h.stun>0?`<div class="alert ok">${E_().hunter} está aturdido: ${h.stun} ronda(s).</div>`:`<div class="alert">${p.pos===h.pos?`${E_().hunter} está aquí.`:`${E_().hunter} está en la sala de al lado.`}${p.hidden>G.tide?' Estás escondido.':B('Esconderse · 1 acción','hide()',{c:'mini',d:G.acts<1})}</div>`;
 if(G.flood[p.pos])x+=`<div class="alert water">Sala ${E_().state}: -1 dado y peligro al terminar la ronda.</div>`;
 if(p.pos==='R'&&G.morse)x+=`<div class="puz"><h3>Mensaje en morse</h3><p class="dim">Escuchen y elijan la palabra.</p>${B('▶ Escuchar señal','beep()')}<p class="morse">${[...G.morse.w].map(c=>MORSE[c].replace(/\./g,'•').replace(/-/g,'▬')).join(' &nbsp; ')}</p><p class="dim small">${Object.entries(MORSE).map(([c,m])=>`${c} ${m.replace(/\./g,'•').replace(/-/g,'▬')}`).join(' · ')}</p><div class="three">${G.morse.opts.map(w=>B(w,`morse('${w}')`,{c:'go',d:G.acts<1})).join('')}</div></div>`;
 if(p.pos==='X'&&G.photo)x+=`<div class="puz"><h3>La foto rota</h3><p class="dim">Toquen dos pedazos para cambiarlos de lugar.</p><div class="photo9">${G.photo.map((v,i)=>`<button class="${G.sel===i?'sel':''}" onclick="piece(${i})" style="background-image:url(${ART.cover[G.sc]});background-position:${(v%3)*50}% ${Math.floor(v/3)*50}%"></button>`).join('')}</div></div>`;
 const pw=POW[p.i],off=!!G.used[p.i]||(p.i===3&&!h);
 x+=`<div class="power">${B(`<b>★ ${pw[0]}</b><small>${G.used[p.i]?'Ya usado':pw[1]}</small>`,'power()',{c:'do',d:off})}</div>`;
 return _roomHtml().replace('<h3>Aquí puedes</h3>',x+'<h3>Aquí puedes</h3>')};

const _overlay=overlay;overlay=()=>{
 if(G.pass){const p=G.pj[G.pass.i];return `<div class="veil solid"><div class="sheet">${pic(p.i)}<h2>Pásenle el dispositivo a ${p.n}</h2>${G.pass.show?`<p class="dim">Tu objetivo secreto</p><h3>${SECRETS[p.sec][0]}</h3><p>${SECRETS[p.sec][1]}</p>${B('Ocultar y pasar','nextPass()',{c:'go'})}`:`<p class="dim">Que nadie más mire.</p>${B('Ver mi secreto','showSecret()',{c:'go'})}`}</div></div>`}
 if(G.cine.length){const k=G.cine[0],d=cineData(k);return `<div class="cine"><img src="${cineImg(k)}" alt=""><div class="cine-t"><h2>${d[0]}</h2><p>${d[1]}</p>${B('Continuar ▸','nextCine()',{c:'go'})}</div></div>`}
 if(G.modal)return _overlay();
 if(G.choice){const c=E_().ev[G.choice];return `<div class="cine"><img src="${cineImg(G.choice)}" alt=""><div class="cine-t"><h2>${c[0]}</h2><p>${c[1]}</p>${c[2].map((o,i)=>B(o,`choose(${i})`,{c:i?'ghost':'go'})).join('')}</div></div>`}
 if(G.end){const k=ending(),d=cineData(k);return `<div class="cine"><img src="${cineImg(k)}" alt=""><div class="cine-t"><h2 class="${G.end==='win'?'good':'bad'}">${d[0]}</h2><p>${d[1]}</p>${G.pj.some(p=>p.sec)?`<div class="box">${G.pj.map(p=>`<p>${SECRETS[p.sec][2](p)?'✅':'❌'} <b>${p.n}</b>: ${SECRETS[p.sec][0]}. ${SECRETS[p.sec][1]}</p>`).join('')}</div>`:''}<p class="dim">Rondas jugadas: ${G.tide}. ${G.flags.saved?'Rescataron a '+E_().saved+'.':'Nadie más salió.'}</p>${B('Jugar otra vez','reset()',{c:'go'})}</div></div>`}
 return _overlay()};
function nextPass(){G.pass.i++;G.pass.show=false;if(G.pass.i>=G.pj.length)G.pass=null;render()}
function nextCine(){G.cine.shift();callar();render()}

const _mapHtml=mapHtml;mapHtml=()=>{let h=_mapHtml();
 for(const k in G.flood)h=h.replace(new RegExp(`(<button class="rm [^"]*)(" [^>]*onclick="act\\('go','${k}'\\)")`),'$1 flooded$2');
 return h};
const _setup=setup;setup=()=>_setup().replace('<h2><b class="step">3</b>Dificultad</h2>',`<div class="box">${B(secretsOn?'🤫 Objetivos secretos: sí':'Objetivos secretos: no','secretsOn=!secretsOn;render()',{c:'ghost'})}<div class="dim">Con 2 o más jugadores, cada uno recibe una misión oculta.</div></div><h2><b class="step">3</b>Dificultad</h2>`);
const _goal=goalText;goalText=()=>{if(G.morse)return['Descifren el mensaje',`En: ${rn('R')}.`];if(G.photo)return['Reconstruyan la foto',`En: ${rn('X')}.`];return _goal()};

/* la voz narra cada escena una vez; luces y latidos según el peligro */
let dicho='';
const _render=render;render=()=>{_render();document.body.dataset.d=G?danger():0;if(!G)return;
 const id=G.pass?'':G.cine.length?'c'+G.cine[0]:G.choice?'e'+G.choice:G.end?'f'+ending():'';
 if(id&&id!==dicho){const d=id[0]==='e'?E_().ev[G.choice]:cineData(id.slice(1));setTimeout(()=>{if(voz)decir([d[0]+'.',d[1]])},60)}dicho=id};
let beat=0;
setInterval(()=>{if(!G||mute||G.end)return;const d=danger();beat++;
 if(d&&(d===2||beat%2)){tone(58,.18,'sine',.5);tone(50,.22,'sine',.4,.22)}
 if(beat%3===0){const notes=d===2?[110,116.5,164.8]:d?[110,130.8,164.8]:[110,164.8,220];notes.forEach((f,i)=>tone(f,3.2,'sine',.025+d*.01,i*.12))}},1100);

/* ===== varios dispositivos: el anfitrión lleva la partida, los demás envían sus jugadas ===== */
let NET=null; /* {role:'host'|'guest', code, peer, conns, seats, me, netId, seen, ready} */
const PREFIX='puntaceniza-v1-';
let dial=i=>{G.guess[i]=(G.guess[i]+1)%5;render()};
const closeHelp=()=>{G.help=false;render()};
const showSecret=()=>{G.pass.show=true;render()};
let closeReport=()=>{G.report=null;render()};
const peerOpts=()=>window.PEER_OPTS||{};
let netId='';try{netId=localStorage.getItem('puntaceniza.token')||''}catch(e){}
if(!netId){netId=Math.random().toString(36).slice(2,10);try{localStorage.setItem('puntaceniza.token',netId)}catch(e){}}
const newCode=()=>Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[rnd(23)]).join('');
const saveNet=()=>{try{NET?localStorage.setItem('puntaceniza.net',JSON.stringify({role:NET.role,code:NET.code,seats:NET.seats,name:NET.name,chat:NET.role==='host'?NET.chat:undefined})):localStorage.removeItem('puntaceniza.net')}catch(e){}};
let netMsg='',joinCode='',myName='';

/* --- anfitrión --- */
function hostRoom(code,seats){const prev=NET?.chat||[];NET={chat:prev,role:'host',code:code||newCode(),conns:[],seats:seats||{},me:netId,seen:{},rep:0,repSeen:0,secretSeen:false};netMsg='Creando la sala…';pick=Object.keys(NET.seats).map(Number);
 const peer=NET.peer=new Peer(PREFIX+NET.code,peerOpts());
 peer.on('open',()=>{netMsg='';saveNet();wake_();render()});
 peer.on('connection',c=>{c.on('data',m=>hostGet(c,m));c.on('close',()=>{NET&&(NET.conns=NET.conns.filter(x=>x!==c),render())});c.on('open',()=>{NET.conns.push(c);send(c);c.send({t:'chat',list:NET.chat})})});
 peer.on('error',e=>{if(e.type==='unavailable-id'){peer.destroy();netMsg='Recuperando la sala…';render();setTimeout(()=>NET&&hostRoom(NET.code,NET.seats),4000)}else if(!NET.conns.some(c=>c.open))aviso('Problema de conexión: '+e.type)});
 peer.on('open',()=>aviso(''));
 peer.on('disconnected',()=>reenganchar(peer));render()}
const online=t=>t===netId||NET.conns.some(c=>c.token===t&&c.open&&(!c.hb||Date.now()-c.last<15000));
const seatOf=t=>Object.keys(NET.seats).map(Number).find(i=>NET.seats[i].token===t);
let state=()=>({t:'s',G,scn,dif,secretsOn,pick,seats:NET.seats,online:Object.fromEntries(Object.entries(NET.seats).map(([i,s])=>[i,online(s.token)])),rep:NET.rep});
/* solo se reenvía y redibuja cuando algo cambió de verdad: repetir el mismo estado reiniciaba las presentaciones */
const firma=m=>JSON.stringify(m,(k,v)=>k==='at'||k==='rest'||k==='cine'||k==='report'||k==='help'||k==='fotos'?undefined:v);
function send(c){try{if(!c.open)return;const m=state(),k=fotos.map(f=>(f||'').length+(f||'').slice(-24)).join(),f=firma(m);if(c.fk===k&&c.sig===f)return;if(c.fk!==k){m.fotos=fotos;c.fk=k}c.sig=f;c.send(m)}catch(e){}}
/* reconexión al servidor de salas: una sola pendiente y con pausa, nunca en cadena */
function reenganchar(peer){clearTimeout(peer._re);peer._re=setTimeout(()=>{if(!peer.destroyed&&peer.disconnected)try{peer.reconnect()}catch(e){}},5000)}
const aviso=t=>{if(netMsg!==t){netMsg=t;render()}};
const broadcast=()=>NET.conns.forEach(send);
function takeSeat(t,i,name){const cur=seatOf(t);
 if(G){const old=NET.seats[i];if(G.pj.some(p=>p.i===i)&&(!old||!online(old.token))){if(cur!==undefined)delete NET.seats[cur];NET.seats[i]={token:t,name:old?.name||clean(name)}}return}
 if(NET.seats[i]&&NET.seats[i].token!==t)return;
 if(cur!==undefined){delete NET.seats[cur];fotos[cur]='';pick=pick.filter(x=>x!==cur)}
 if(cur===i){NET.seats[i].name=clean(name);jug[i]=clean(name)}else{NET.seats[i]={token:t,name:clean(name)};if(!pick.includes(i))pick.push(i);jug[i]=clean(name)}saveNet()}
/* quién puede mandar la jugada: el dueño del personaje en turno; si no está, el anfitrión */
function may(t){const i=P().i,s=NET.seats[i];return s&&online(s.token)?s.token===t:t===netId}
const TURN=['act','reroll','accept','choose','power','hide','morse','piece','dial','cause'];
function hostRun(t,fn,a){if(!G||!TURN.includes(fn)||!may(t))return;
 G.cine=[];G.report=null;
 const num=v=>Number.isInteger(v)&&v>=0&&v<64;
 if(fn==='act'){const[k,v]=a;if(!['go','do','hit','kit','salt','heal','chest','lens','valve','end'].includes(k))return;if(k==='go'&&!(v in POS))return;W.act(k,v)}
 else if(fn==='reroll'){if(G.modal&&P().hunch>0){W.reroll()}}
 else if(fn==='accept'){if(G.modal)W.accept()}
 else if(fn==='choose'){if(G.choice&&(a[0]===0||a[0]===1))W.choose(a[0])}
 else if(fn==='cause'){if(G.tree&&!G.end&&[0,1,2].includes(a[0]))W.cause(a[0])}
 else if(fn==='power')W.power();else if(fn==='hide')W.hide();
 else if(fn==='morse'){if(G.morse&&P().pos==='R'&&G.morse.opts.includes(a[0])&&!foes().length)W.morse(a[0])}
 else if(fn==='piece'){if(G.photo&&P().pos==='X'&&num(a[0])&&a[0]<9)W.piece(a[0])}
 else if(fn==='dial'){if(P().pos==='O'&&num(a[0])&&a[0]<G.code.length)W.dial(a[0])}}
function hostGet(c,m){if(!m||typeof m!=='object')return;
 if(m.t==='chat'){if(c.token)hostChat(c.token,m.text,m.name);return}
 if(m.t==='hello'){c.token=String(m.token).slice(0,12);NET.conns.filter(x=>x!==c&&x.token===c.token).forEach(x=>{NET.conns=NET.conns.filter(y=>y!==x);try{x.close()}catch(e){}});c.sig=c.fk=undefined;const i=seatOf(c.token);if(i!==undefined&&!G){jug[i]=NET.seats[i].name}}
 else if(!c.token)return;
 else if(m.t==='seat'){const i=+m.i;if(i>=0&&i<4){takeSeat(c.token,i,m.name)}}
 else if(m.t==='foto'){const i=seatOf(c.token);if(i!==undefined&&typeof m.data==='string'&&m.data.length<200000&&/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(m.data||'data:image/png;base64,'))fotos[i]=m.data}
 else if(m.t==='do')hostRun(c.token,m.fn,Array.isArray(m.a)?m.a:[]);
 render()}

/* --- invitado --- */
function joinRoom(code,name){code=String(code).toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);if(code.length<4){netMsg='Escribe el código de 4 letras.';return render()}
 NET={chat:[],role:'guest',code,name:clean(name),seats:{},online:{},me:netId,seen:{},rep:0,repSeen:0,secretSeen:false,conns:[]};netMsg='Conectando…';render();
 const peer=NET.peer=new Peer(peerOpts());
 let pend=0;const later=ms=>{clearTimeout(pend);pend=setTimeout(link,ms)};
 const link=()=>{if(!NET||NET.peer!==peer||peer.destroyed||NET.conn?.open)return;if(peer.disconnected)return later(3000);
  const old=NET.conn,c=NET.conn=peer.connect(PREFIX+code,{reliable:true});try{old?.close()}catch(e){}
  c.on('open',()=>{if(NET?.conn!==c)return;netMsg='';c.send({t:'hello',token:netId});saveNet();wake_();render()});
  c.on('data',m=>{if(NET?.conn===c)guestGet(m)});c.on('close',()=>{if(!NET||NET.conn!==c)return;aviso('Se cortó la conexión. Reintentando…');later(3000)});
  later(12000)};
 peer.on('open',link);
 peer.on('error',e=>{if(!NET||NET.peer!==peer)return;if(!NET.conn?.open){aviso(e.type==='peer-unavailable'?'No encuentro esa sala. Revisa el código y que el anfitrión tenga el juego abierto.':'Problema de conexión: '+e.type);later(5000)}});
 peer.on('disconnected',()=>reenganchar(peer))}
let lastLog='';
function guestGet(m){if(m?.t==='chat'&&NET){chatIn(m.list);return}if(!m||m.t!=='s'||!NET)return;const sig=firma(m);if(!m.fotos&&sig===NET.sig&&!!G===!!m.G){aviso('');return}NET.sig=sig;const had=!!G,top=G?.log?.[0];
 G=m.G;scn=m.scn;dif=m.dif;secretsOn=m.secretsOn;pick=m.pick;NET.seats=m.seats;NET.online=m.online;NET.rep=m.rep;m.fotos?.forEach((f,i)=>fotos[i]=f||'');
 if(!G){NET.seen={};NET.repSeen=0;NET.secretSeen=false}
 else{if(!had)NET.repSeen=G.tide;const n=G.log.indexOf(top);if(had&&n!==0)G.log.slice(0,n<0?3:n).reverse().forEach(t=>cola.push(t))}
 netMsg='';render();contar()}
const toHost=o=>{try{NET.conn?.open&&NET.conn.send(o)}catch(e){}};

/* --- acciones compartidas --- */
const myIdx=()=>NET.role==='host'?seatOf(netId):Object.keys(NET.seats).map(Number).find(i=>NET.seats[i].token===netId);
const myTurn=()=>{const i=P().i,s=NET.seats[i],on=NET.role==='host'?s&&online(s.token):s&&NET.online[i];return on?s.token===netId:NET.role==='host'};
function claim(i){const name=myName||NET.name||PJ[i].r;if(NET.role==='host'){takeSeat(netId,i,name);render()}else toHost({t:'seat',i,name})}
function wake_(){try{navigator.wakeLock?.request('screen').catch(()=>{})}catch(e){}}
document.addEventListener?.('visibilitychange',()=>{if(NET&&!document.hidden)wake_()});
function leaveNet(){try{NET.peer.destroy()}catch(e){}NET=null;netMsg='';callar();stopAmb();G=null;pick=solo?[0]:[0,1];saveNet();try{localStorage.removeItem(KEY)}catch(e){}render()}

/* envoltorios: el invitado envía, el anfitrión ejecuta y reparte */
function remote(name,fn){return(...a)=>{if(NET?.role==='guest'){toHost({t:'do',fn:name,a});return}if(NET?.role==='host'&&G){if(!myTurn())return;G.cine=[];G.report=null}return fn(...a)}}
const W={act,reroll,accept,choose,power,hide,morse,piece};
act=remote('act',W.act);reroll=remote('reroll',W.reroll);accept=remote('accept',W.accept);choose=remote('choose',W.choose);power=remote('power',W.power);hide=remote('hide',W.hide);morse=remote('morse',W.morse);piece=remote('piece',W.piece);
W.dial=dial;dial=remote('dial',W.dial);
const _house2=house;house=()=>{_house2();if(NET)NET.rep++};
const _start2=start;start=()=>{if(NET){if(NET.role!=='host'||!pick.length)return;pick.sort();NET.rep=0;NET.repSeen=0;NET.seen={};NET.secretSeen=false}_start2();if(NET){G.pass=null;render()}};
const _reset=reset;reset=()=>{if(!NET)return _reset();if(NET.role!=='host')return;callar();stopAmb();G=null;NET.seen={};NET.secretSeen=false;render()};

/* cada dispositivo ve sus propias escenas, su secreto y el resumen del turno */
closeReport=()=>{if(NET){NET.repSeen=NET.rep;NET.repShow=null}else G.report=null;render()};
const _nextCine=nextCine;nextCine=()=>{if(!NET)return _nextCine();NET.seen[G.cine[0]]=1;callar();render()};
const _render2=render;render=()=>{const ae=document.activeElement,fid=ae&&(ae.id==='me'||ae.id==='code')?ae.id:'';
 if(NET&&G){G.cine=Object.keys(G.seenCine||{}).filter(k=>!NET.seen[k]);G.help=false;G.pass=null;
  G.report=null;if(NET.rep>NET.repSeen&&!G.end){const r=[];for(const t of G.log){if(/^— .* —$/.test(t)){break}r.unshift(t)}G.report=r}}
 _render2();if(NET?.role==='host'){broadcast();saveNet()}
 if(NET)decorate();else delete document.body.dataset.wait;chatUi();
 if(fid){const n=document.getElementById(fid);if(n){n.focus();n.setSelectionRange?.(n.value.length,n.value.length)}}};
const _overlay2=overlay;overlay=()=>{if(!NET||!G)return _overlay2();
 const i=myIdx(),p=G.pj.find(q=>q.i===i);
 if(p?.sec&&!NET.secretSeen&&!G.cine.length&&!G.end)return `<div class="veil solid"><div class="sheet">${pic(p.i)}<h2>${p.n}, tu objetivo secreto</h2><h3>${SECRETS[p.sec][0]}</h3><p>${SECRETS[p.sec][1]}</p><p class="dim">Que nadie más mire.</p>${B('Entendido','NET.secretSeen=true;render()',{c:'go'})}</div></div>`;
 let h=_overlay2();
 if(!myTurn()){if(G.modal&&!G.cine.length)return '';if(G.choice&&!G.cine.length)h=h.replace(/<button[\s\S]*?<\/button>/g,'')+'';
  if(G.choice&&!G.cine.length)h=h.replace('</p>',`</p><p class="dim">${P().n} está decidiendo. Discútanlo.</p>`)}
 if(G.end&&NET.role!=='host')h=h.replace(/<button[^>]*reset\(\)[\s\S]*?<\/button>/,'<p class="dim">El anfitrión puede empezar otra partida.</p>');
 return h};
/* en la pantalla del que no juega, los controles quedan apagados */
function decorate(){const el=document.getElementById('app'),mine=!G||myTurn();document.body.dataset.wait=mine?'':'1';
 if(!G||!el.querySelectorAll)return;
 if(!mine)el.querySelectorAll('button[onclick^="act("],button[onclick^="power("],button[onclick^="hide("],button[onclick^="morse("],button[onclick^="piece("],button[onclick^="dial("]').forEach(b=>b.disabled=true);
 const i=myIdx(),p=G.pj.find(q=>q.i===i),bar=el.querySelector('header');
 bar?.insertAdjacentHTML('afterend',`<div class="netbar ${mine?'mine':''}"><span>${mine?'Te toca jugar':'Juega '+P().n}${p?` · eres ${p.n}`:' · estás mirando'} · sala <b>${NET.code}</b></span>${p?.sec?B('Mi secreto','NET.secretSeen=false;render()',{c:'mini'}):''}${!p?G.pj.filter(q=>!(NET.role==='host'?NET.seats[q.i]&&online(NET.seats[q.i].token):NET.online[q.i])).map(q=>B('Ser '+q.n,`claim(${q.i})`,{c:'mini'})).join(''):''}${netMsg?`<em>${netMsg}</em>`:''}</div>`)}

/* sala de espera */
const invite=()=>location.href.split('#')[0].split('?')[0]+'?sala='+NET.code;
function share(){const u=invite();if(navigator.share)navigator.share({title:'Causa Raíz',text:'Entra a mi partida. Código '+NET.code,url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>{netMsg='Enlace copiado.';render()})}
function lobby(){const host=NET.role==='host',mine=myIdx();
 return `<div class="hero">${scene(scn)}<div class="title"><h1>Sala ${NET.code}</h1><p>${S().t}. ${host?'Comparte el código y espera a que elijan su personaje.':'Elige tu personaje y espera al anfitrión.'}</p></div></div>
 ${netMsg?`<div class="alert">${netMsg}</div>`:''}
 ${host?`<p class="row">${B('Compartir enlace','share()',{c:'go'})}</p><p class="dim small">${invite()}</p>`:''}
 <label for="me">Tu nombre</label><input id="me" maxlength="16" value="${clean(myName||NET.name||'')}" oninput="myName=this.value" onchange="myIdx()!==undefined&&claim(myIdx())" placeholder="Escribe tu nombre y elige un rol">
 ${PJ.map((p,i)=>{const s=NET.seats[i],me=mine===i;return `<div class="role ${s?'on':''}" style="--c:${COL[i]}">${B(`${pic(i)}<span><b>${p.r}</b><small>${s?(me?'Eres tú: ':'Elegido por ')+(s.name||'alguien'):p.x}</small></span><em>${me?'✓':s?'●':'+'}</em>`,`claim(${i})`,{c:'pickrole',d:!!s&&!me})}${me?`<div class="row photo"><label class="file">📷 Cámara<input type="file" accept="image/*" capture="user" onchange="upload(${i},this)"></label><label class="file">🖼️ Galería<input type="file" accept="image/*" onchange="upload(${i},this)"></label></div><small>Tu foto la verán los jugadores de la sala.</small><div class="bad" id="e${i}"></div>`:''}</div>`}).join('')}
 ${host?`<h2>Caso</h2>${caseList()}
 <h2>Dificultad</h2><div class="three">${Object.entries(DIF).map(([k,v])=>B(`<b>${v.n}</b><small>${v.max+extra(pick.length||1)} rondas</small>`,`dif='${k}';render()`,{c:'dif '+(dif===k?'on':'')})).join('')}</div>
 <div class="box">${B(secretsOn?'🤫 Objetivos secretos: sí':'Objetivos secretos: no','secretsOn=!secretsOn;render()',{c:'ghost'})}</div>`:''}
 <p class="row">${soundBtn()}${vozBtn()}${B('📖 Manual','manual()',{c:'ghost'})}${B('⚖️ Legal','legal()',{c:'ghost'})}${B('Salir de la sala','leaveNet()',{c:'ghost'})}</p>
 ${host?`<div class="dock">${B(pick.length?`Empezar con ${pick.length} jugador(es) ▸`:'Falta que alguien elija un rol','start()',{c:'go',d:!pick.length})}</div>`:''}`}
const _setup2=setup;setup=()=>{if(NET)return lobby();
 return `<div class="box netjoin">${B('📖 Manual del jugador','manual()',{c:'ghost'})}${B('⚖️ Créditos y aviso legal','legal()',{c:'ghost'})}<h2>Jugar con varios celulares</h2>${netMsg?`<div class="alert">${netMsg}</div>`:''}<div class="row">${B('Crear sala','myName=\'\';hostRoom();scrollTo(0,0)',{c:'go'})}</div><div class="row"><input id="code" maxlength="4" placeholder="Código" value="${joinCode}" oninput="joinCode=this.value.toUpperCase()">${B('Unirme',"joinRoom(joinCode,myName)")}</div><p class="dim small">O sigue abajo para jugar en un solo dispositivo.</p></div>`+_setup2()};
const _keep=keep;keep=(i,v)=>{if(NET?.role==='guest')toHost({t:'foto',data:v});const g=fotos[i];_keep(i,v)};

/* al abrir: enlace de invitación o partida en red anterior */
function netBoot(){if(typeof Peer==='undefined')return;
 const q=new URLSearchParams(location.search||'').get('sala');let s=null;try{s=JSON.parse(localStorage.getItem('puntaceniza.net'))}catch(e){}
 if(q&&!(s?.role==='host'&&s.code===q.toUpperCase())){joinCode=q.toUpperCase().slice(0,4);joinRoom(joinCode,s?.name||'')}
 else if(s?.role==='host'){hostRoom(s.code,s.seats);NET.chat=s.chat||[];for(const i in s.seats)jug[i]=s.seats[i].name;pick=G?G.pj.map(p=>p.i):Object.keys(s.seats).map(Number);if(G)NET.repSeen=NET.rep}
 else if(s?.role==='guest')joinRoom(s.code,s.name)}

function legal(){manual('legal.html?v=18','Créditos y aviso legal')}
function manual(src='manual.html?v=18',title='Manual del jugador'){if(document.getElementById('man'))return;const d=document.createElement('div');d.id='man';
 d.innerHTML='<button onclick="this.parentNode.remove()">✕ Volver al juego</button><iframe src="'+src+'" title="'+title+'"></iframe>';document.body.appendChild(d)}

/* ===== chat de la sala: vive fuera de la pantalla de juego para no perder lo que se está escribiendo ===== */
const QUICK=['¡Ayuda!','Voy para allá','Espérenme','Listo'];
let chatOpen=false,chatSeen=0,chatDraft='',toastT=0;
const chatText=t=>String(t||'').replace(/\s+/g,' ').trim().slice(0,200);
/* el anfitrión numera, firma y reparte: nadie puede escribir con el nombre de otro personaje */
function hostChat(tok,text,name){text=chatText(text);if(!text||NET?.role!=='host')return;
 const i=seatOf(tok),last=NET.chat[NET.chat.length-1];
 const who=i!==undefined?(NET.seats[i].name||PJ[i].r):(tok===netId?'Anfitrión':clean(name)||'Visitante');
 NET.chat=NET.chat.concat({n:(last?.n||0)+1,i:i===undefined?-1:i,from:tok,name:who,text}).slice(-60);
 NET.conns.forEach(c=>{try{c.open&&c.send({t:'chat',list:NET.chat})}catch(e){}});saveNet();chatIn(NET.chat)}
function chatSend(text){text=chatText(text);if(!text||!NET)return false;
 if(NET.role==='host')hostChat(netId,text);
 else{if(!NET.conn?.open){toast('Sin conexión: el mensaje no salió.');return false}toHost({t:'chat',text,name:myName||NET.name})}
 return true}
function chatIn(list){if(!Array.isArray(list)||!NET)return;NET.chat=list;const m=list[list.length-1];
 if(chatOpen)chatSeen=m?.n||0;else if(m&&m.n>chatSeen&&m.from!==netId)toast(m.name+': '+m.text);
 chatUi()}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function toast(t){let n=document.getElementById('toast');if(!n){n=el('div');n.id='toast';n.onclick=()=>chatToggle(true);document.body.appendChild(n)}
 n.textContent=t;clearTimeout(toastT);toastT=setTimeout(()=>n.remove(),3500)}
function chatToggle(on){chatOpen=on;if(on){document.getElementById('toast')?.remove();chatSeen=NET?.chat[NET.chat.length-1]?.n||0}chatUi()}
function chatBuild(){const box=el('div');box.id='chat';
 const head=el('div','ch');head.append(el('b','','Chat de la sala'));const x=el('button','','✕');x.onclick=()=>chatToggle(false);head.append(x);
 const list=el('div','cl');list.id='chatlist';
 const quick=el('div','cq');QUICK.forEach(q=>{const b=el('button','',q);b.onclick=()=>chatSend(q);quick.append(b)});
 const form=el('form','cf'),inp=el('input');inp.id='chatin';inp.maxLength=200;inp.placeholder='Escribe un mensaje';inp.autocomplete='off';inp.enterKeyHint='send';inp.value=chatDraft;inp.oninput=()=>chatDraft=inp.value;
 const ok=el('button','','Enviar');ok.type='submit';form.append(inp,ok);form.onsubmit=e=>{e.preventDefault();if(chatSend(inp.value)){inp.value=chatDraft=''}inp.focus()};
 box.append(head,list,quick,form);document.body.appendChild(box);return box}
function chatUi(){if(!document.body?.appendChild)return;let fab=document.getElementById('fab'),box=document.getElementById('chat');
 if(!NET){fab?.remove();box?.remove();document.getElementById('toast')?.remove();chatOpen=false;chatSeen=0;chatDraft='';return}
 if(!fab){fab=el('button');fab.id='fab';fab.onclick=()=>chatToggle(!chatOpen);document.body.appendChild(fab)}
 const unread=(NET.chat||[]).filter(m=>m.n>chatSeen&&m.from!==netId).length;
 fab.textContent='💬';fab.setAttribute('aria-label','Chat de la sala');if(unread)fab.append(el('em','',String(unread)));
 if(!chatOpen){box?.remove();return}
 box=box||chatBuild();const list=box.querySelector('.cl');list.textContent='';
 if(!NET.chat.length)list.append(el('p','dim','Todavía no hay mensajes. Coordinen aquí.'));
 NET.chat.forEach(m=>{const d=el('div','cm'+(m.from===netId?' own':''));const who=el('b','',m.name+(m.i>=0?' · '+PJ[m.i].r:''));if(m.i>=0)who.style.color=COL[m.i];d.append(who,el('span','',m.text));list.append(d)});
 list.scrollTop=list.scrollHeight}

/* ===== Causa Raíz: casos, expediente, árbol de causas y Caso 3 ===== */
const CASES=['faro','mina','hosp'];

SC.hosp={t:'Paciente Cero',timer:'Brote',intro:'Expediente sin resolver. Patagonia, 2024. Un hospital de la Patagonia quedó aislado en plena noche. El último mensaje decía que el personal de guardia ya no reconocía a nadie. El equipo entra y las puertas se sellan.',
 goal:'purgar la sala de aislamiento',win:'La purga barre la sala. Las alarmas callan. El brote se detuvo.',lose:'El brote rompe el aislamiento y sale a la calle.',finalKey:'la clave de purga',
 rooms:{S:['Guardia','Camillas volcadas. El reloj de la pared quedó detenido.'],K:['Office de enfermería','El café todavía está tibio. Nadie volvió a buscarlo.'],W:['Mantenimiento','Planillas, repuestos y filtros sin desembalar.'],B:['Archivo clínico','Historias clínicas en estantes hasta el techo. Al fondo, una puerta con lector de tarjeta.'],R:['Central de monitoreo','Pantallas apagadas: falta el fusible.'],C:['Capilla','Velas encendidas por alguien que esperaba un milagro.'],D:['Depósito de insumos','Cajas abiertas y una escalera que baja al subsuelo.'],G:['Pasillo vidriado','Del otro lado del vidrio, algo dejó huellas de manos.'],V:['Subsuelo','Las luces fallan y algo gotea.'],M:['Laboratorio','Tubos, microscopios y una campana de seguridad rajada.'],X:['Descontaminación','El agua tapa algo caído en el fondo.'],O:['Dirección','El escritorio del director y un cofre con diales.'],E:['Montacargas','El único camino al área restringida.'],Z:['Aislamiento cero','Una sala sellada con lámparas ultravioletas. Alguien las encendió todas.']},
 sym:['✚','⚗','☣','⏱','✉'],riddle:['lo que todo enfermo espera recibir','donde el líquido cambia de color al calentarse','la advertencia que nadie debe ignorar','lo que se acaba en toda urgencia','lo que se manda y a veces nadie abre'],
 lore:['«Dial {n}: {r}», escribió una enfermera en el margen de una planilla.','El altavoz repite en bucle: «Dial {n}: {r}».','Bajo el agua hay una etiqueta plastificada: «Dial {n}: {r}».','Detrás de una estampita: «Dial {n}: {r}».'],
 mon:{a:'Infectado',s:'Cultivo vivo',g:'El Paciente Cero',p:'Enfermero de guardia'}};

TXT.hosp={sal:'Revisar el carro de limpieza',k1:'Abrir el armario',w1:'Revisar el tablero de herramientas',cafe:'Tomar un café',diario:'Revisar las historias clínicas',radio:'Poner el fusible y encender los monitores',vela:'Buscar junto al altar',reza:'Sentarse un momento',despensa:'Forzar el armario trabado',sacos:'Revisar las cajas',gal:'Sacar la linterna del soporte',mirar:'Mirar a través del vidrio',sot:'Tantear los estantes',map:'Sacar la llave de paso sin hacer ruido',agua:'Desagotar con la llave de paso',esc:'Respirar antes de subir'};

EP.hosp={hunter:'El Paciente Cero',flood:'El brote avanza',room:'quedó contaminada',against:'la contaminación',state:'contaminada',hit:'El Paciente Cero se sacude y retrocede.',saved:'Julián',
 cine:{intro:['Paciente Cero','Las ambulancias están cruzadas en la entrada y no hay nadie al volante. Adentro, una sola ventana con luz. Las puertas se sellan detrás del equipo: protocolo de cuarentena.'],
  hunter:['El Paciente Cero se levanta','Un golpe contra el vidrio. Camina descalzo, con la pulsera de internación todavía puesta. No se lo puede detener. Escóndanse, atúrdanlo, o corran.'],
  flood:['El brote avanza','Las alarmas cambian de tono. Las salas contaminadas cuestan más de cruzar y de revisar. Cada ronda queda menos hospital seguro.'],
  good:['Alta médica','Amanece y llegan los equipos de relevo. Sale el equipo, y con ellos Julián, el camillero, que aguantó tres noches escondido. Esta vez alguien va a leer el informe.'],
  dark:['El segundo paciente','La purga funciona. Pero la muestra sellada sigue en la mochila. En la ruta de regreso, alguien empieza a toser.'],
  lose:['Fuera de control','El aislamiento cede. A lo lejos, las luces del pueblo siguen encendidas. Nadie allí sabe todavía que debe cerrar la puerta.']},
 ev:{survivor:['Alguien bajo una camilla','Un susurro debajo de una camilla. Es Julián, el camillero. «No estoy infectado», jura. «No me dejen acá».',['Protegerlo y llevarlo (cuesta el botiquín o 2 de salud)','Dejarlo escondido y seguir']],
  voice:['La voz del altavoz','El altavoz chasquea y alguien dice tu nombre con la voz de una persona que perdiste.',['Responderle','Taparse los oídos']],
  diary:['El cuaderno de guardia','Sobre el mostrador quedó el cuaderno de guardia. Las últimas líneas se salen del renglón.',['Leerlo hasta el final','Cerrarlo y seguir']],
  idol:['La muestra sellada','En la heladera del laboratorio hay un tubo rotulado «Cero». Quien tenga esa muestra tendrá todas las respuestas. Y algo más.',['Llevársela','Dejarla en la heladera']]}};

/* evidencias (una por pregunta) y árbol: de la consecuencia a la causa raíz. La opción correcta va primero */
const TREE={
faro:{p:'El mar avanza sobre la hostería sin tormenta que lo explique.',
 ev:['Bitácora: «La marea no sigue a la luna. Sube cuando enciendo la lámpara».','Cuaderno de la radio: «Cambié la lente por la piedra que dejó la bajante».','Carta sin enviar: «Si la luz brilla más, ella va a encontrar el camino a casa».','Libro de relevos: la última firma de control tiene dos años. Desde entonces, nadie.'],
 q:[['La lámpara del faro está llamando al mar','Una tormenta lejana empuja el agua','El muelle se rompió'],['El farero cambió la lente por una piedra hallada en la marea baja','Se quemó el motor que hace girar la lámpara','La hostería se quedó sin combustible'],['Quería que su esposa, perdida en el mar, viera la luz y volviera','Quería vender la piedra','Un barco le pidió una señal más fuerte'],['Trabajaba solo y sin relevo: nadie controlaba lo que hacía en el faro','El farero tenía mal carácter','La radio era muy vieja']]},
mina:{p:'La sirena suena de noche en una mina clausurada.',
 ev:['Parte del sereno: «La sirena suena sola desde que la veta volvió a brillar».','Planilla de bombas: las válvulas de inundación figuran cerradas y el nivel, seco.','Memorando: «Drenar el nivel inferior. El mineral vuelve a tener precio».','Informe de clausura, todavía en su sobre cerrado: «No drenar bajo ninguna circunstancia».'],
 q:[['La veta despertó','El viento entra por la bocamina','Alguien juega con la sirena'],['Se cerró el agua que la mantenía dormida','Un temblor partió la roca','Se cortó la electricidad'],['La empresa drenó el nivel para volver a extraer','Los vecinos robaron las bombas','Las válvulas se oxidaron solas'],['Reabrieron sin estudiar por qué se había clausurado la mina','El sereno se quedó dormido','El mineral subió de precio']]},
hosp:{p:'El hospital quedó en cuarentena y el personal ataca a los pacientes.',
 ev:['Parte de guardia: «Enferman en alas distintas. Solo comparten el aire».','Registro del laboratorio: «Campana con filtro saturado. La muestra pasó a la ventilación».','Correo de compras: «El cambio de filtros se pasa al año próximo por presupuesto».','Sistema de mantenimiento: el aviso del filtro figura «cerrado» sin fecha, firma ni repuesto.'],
 q:[['El agente se propaga por la ventilación','Lo transmite el agua de las canillas','Lo trajo la comida de la guardia'],['El filtro de la campana del laboratorio estaba saturado','Un paciente rompió una ventana','El grupo electrógeno falló'],['El cambio de filtros se postergó para ahorrar','El técnico se equivocó de repuesto','El proveedor mandó filtros falsos'],['Los avisos se daban por cerrados sin que nadie verificara el trabajo','El técnico trabajaba de noche','El laboratorio era muy chico']]}};

const evid=()=>TREE[G.sc].ev.filter((_,i)=>i<3?G.clues[i]:has('final'));
const _win=win;win=()=>{if(G.tree){return _win()}G.tree={i:0,bad:0,o:TREE[G.sc].q.map(()=>shuffle([0,1,2]))};log('El peligro cede, pero el caso no está cerrado: falta la causa raíz.')};
function cause(n){const t=G.tree;if(!t||G.end)return;const right=t.o[t.i][n]===0;
 if(!right){t.bad=1;log('Esa respuesta no explica lo que pasó.')}
 t.i++;if(right&&t.i<4)sfx('tick');
 if(t.bad||t.i>=4){G.solved=!t.bad;log(G.solved?'CASO RESUELTO: llegaron a la causa raíz.':'El caso sigue sin resolver: la causa raíz se escapó.');_win();saveProg()}
 render();contar()}
function treeHtml(){const t=G.tree,T=TREE[G.sc],o=t.o[t.i];
 return `<div class="veil solid"><div class="sheet"><h2>Árbol de causas</h2><p class="dim">Si se equivocan en un paso, el caso se reabre. Discútanlo antes de tocar.</p><ol class="arbol"><li>${T.p}</li>${T.q.slice(0,t.i).map(q=>`<li>${q[0]}</li>`).join('')}</ol><h3>¿Por qué?</h3>${o.map((v,n)=>B(T.q[t.i][v],`cause(${n})`,{c:'ghost causa'})).join('')}<details><summary>📂 Expediente (${evid().length} de 4 evidencias)</summary>${evid().map(e=>`<p class="clue">${e}</p>`).join('')||'<p class="dim">No reunieron evidencias.</p>'}</details></div></div>`}

/* progreso y selector de casos */
const PKEY='causaraiz.prog';
let prog={},libre=false;try{prog=JSON.parse(localStorage.getItem(PKEY))||{};libre=localStorage.getItem('causaraiz.libre')==='1'}catch(e){}
function saveProg(){if(G?.end!=='win')return;if(prog[G.sc]!=='r')prog[G.sc]=G.solved?'r':'a';try{localStorage.setItem(PKEY,JSON.stringify(prog))}catch(e){}}
const unlocked=k=>libre||CASES.indexOf(k)===0||!!prog[CASES[CASES.indexOf(k)-1]];
function setLibre(){libre=!libre;try{localStorage.setItem('causaraiz.libre',libre?'1':'')}catch(e){}if(!unlocked(scn))scn='faro';render()}
function caseList(){return `<div class="cases">${CASES.map((k,i)=>{const open=unlocked(k),st=prog[k];return B(`${scene(k)}<span><small>Caso ${i+1}</small>${SC[k].t}<em>${!open?'🔒 Resuelvan el caso anterior':st==='r'?'✅ Resuelto':st==='a'?'↻ Sigue sin resolver':'Sin resolver'}</em></span>`,`scn='${k}';render()`,{c:'story '+(scn===k?'on':''),d:!open})}).join('')}</div>${B(libre?'🔓 Todos los casos abiertos':'🔒 Casos en orden','setLibre()',{c:'ghost'})}`}
function agencyHtml(){return `<div class="hero"><div class="title agency"><small>Unidad de investigación</small><h1>Causa Raíz</h1><p>Casos que nadie pudo resolver. Un equipo formado solo para cerrarlos, reviviéndolos con <b>La Regresión</b>.</p><p><b>Apagar el problema no alcanza. Hay que llegar al origen.</b></p>${B('▶ Ver la introducción','intro()',{c:'go'})}</div></div>`}

/* cada caso usa sus propios objetos */
const ITEM0={...ITEM};
const ITEMX={hosp:{llave:'Tarjeta de acceso',farol:'Linterna sin pilas',aceite:'Pilas',manivela:'Llave de paso',fierro:'Barreta (+1 daño)',sal:'Desinfectante'}};
const TX={hosp:[['La luz del farol','La luz de la linterna'],['Tienen el farol. Falta aceite.','Tienen la linterna. Faltan pilas.'],['Tienen aceite. Falta un farol.','Tienen pilas. Falta una linterna.'],['Necesitan un farol y aceite.','Necesitan una linterna y pilas.'],['aceite para el farol','pilas para la linterna'],['un farol con aceite','una linterna con pilas'],['un farol','una linterna'],['Bajen con el farol','Bajen con la linterna'],['la llave oxidada','la tarjeta de acceso'],['Arrojar sal','Rociar desinfectante'],['La sal disuelve a','El desinfectante disuelve a'],['La sal lo detiene','El desinfectante lo detiene']]};
const tx=s=>(G&&TX[G.sc]||[]).reduce((a,[x,y])=>a.split(x).join(y),s);
const dress=()=>{for(const k in ITEM0)ITEM[k]=ITEM0[k];if(G)Object.assign(ITEM,ITEMX[G.sc]||{})};
const _log=log;log=t=>_log(tx(t));
const _start3=start;start=()=>{if(!NET&&!unlocked(scn))return;G=null;dress();if(scn==='hosp')Object.assign(ITEM,ITEMX.hosp);_start3();G.tree=null;G.solved=false;dress();render()};
const _act3=act;act=(k,v)=>{if(G?.tree)return;dress();_act3(k,v)};
const _overlay3=overlay;overlay=()=>{if(G.tree&&!G.end&&!G.cine.length)return treeHtml();let h=_overlay3();
 if(G.end==='win'&&G.tree)h=h.replace('<p class="dim">Rondas jugadas',`<div class="box verdict"><b>${G.solved?'✅ CASO RESUELTO':'↻ SIGUE SIN RESOLVER'}</b><p>Causa raíz: ${G.solved?TREE[G.sc].q[3][0]+'.':'sigue sin identificarse.'}</p></div><p class="dim">Rondas jugadas`);
 return h};
const _bag=bagHtml;bagHtml=()=>_bag()+`<div class="box"><h3>📂 Expediente</h3><p class="dim">${TREE[G.sc].p}</p>${evid().map(e=>`<p class="clue">${e}</p>`).join('')||'<span class="dim">Las evidencias aparecen con las pistas.</span>'}</div>`;
const _render3=render;render=()=>{dress();if(G)saveProg();_render3();if(!G)return;const el=document.getElementById('app');if(G.tree&&!G.end)el.querySelectorAll?.('.causa').forEach(b=>{if(NET&&!myTurn())b.disabled=true});
 if(TX[G.sc]){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=tx(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t}}};
W.cause=cause;cause=remote('cause',W.cause);
const _setup3=setup;setup=()=>NET?_setup3():agencyHtml()+_setup3();

/* ===== introducción animada: el hilo conductor ===== */
const INTRO=[
 ['Sin resolver',"ART.cover.muro",'Hay expedientes que nadie volvió a abrir. Hechos que se archivaron con más preguntas que respuestas.'],
 ['La unidad',"ART.cover.mina",'Para esos casos, y solo para esos, se formó una unidad. Cuatro personas elegidas una por una, porque lo que a una le falta, a otra le sobra.'],
 ['El informático',"ART.pj[0]",'Ve el patrón que todos pasaron por alto.'],
 ['La agente de campo',"ART.pj[1]",'Entra primero, y no sale sin los demás.'],
 ['La médica forense',"ART.pj[2]",'Escucha lo que los cuerpos todavía dicen, y mantiene al equipo en pie.'],
 ['El periodista',"ART.pj[3]",'Se mueve sin ser visto y llega adonde nadie lo quiere.'],
 ['La Regresión',"ART.cine.mina.voice||ART.cine.mina.intro",'No pueden viajar al pasado, pero sí recordarlo desde adentro. Lo llaman La Regresión. Lo que la mente aguante, ese es el tiempo que tienen para resolver el caso.'],
 ['Causa Raíz',"ART.cine.faro.good||ART.cover.faro",'Apagar el problema no alcanza. Hay que llegar al origen.']];
let introI=-1,introT=0;
const imgOf=e=>{try{return eval(e)||ART.cover.faro}catch(_){return ART.cover.faro}};
/* voz grabada y música original; un solo elemento de cada uno para que el celular los deje sonar tras el primer toque */
const AU={voz:new Audio(),mus:new Audio()};
const play=(el,src,vol,loop)=>{try{el.pause();el.src=src;el.volume=vol;el.loop=!!loop;const r=el.play();r&&r.catch(()=>{})}catch(e){}};
function fade(el,to,ms){clearInterval(el._f);const from=el.volume,t0=Date.now();el._f=setInterval(()=>{const k=Math.min(1,(Date.now()-t0)/ms);try{el.volume=from+(to-from)*k}catch(e){}if(k>=1){clearInterval(el._f);if(!to)el.pause()}},60)}
function intro(){introClose();callar();stopAmb();introI=0;const d=document.createElement('div');d.id='intro';document.body.appendChild(d);
 if(!mute){clearInterval(AU.mus._f);play(AU.mus,'intro-musica.mp3',.4,true)}introShow()}
/* primera visita: hace falta un toque para que el navegador permita el sonido */
function introGate(){if(document.getElementById('intro'))return;const d=document.createElement('div');d.id='intro';d.className='gate';document.body.appendChild(d);
 d.innerHTML=`<img class="kb0" src="${imgOf('ART.cover.muro')}" alt=""><div class="intro-t"><h1 class="marca">Causa Raíz</h1><p>Suban el volumen.</p><div class="row"><button class="go" onclick="intro()">▶ Comenzar</button><button class="ghost" onclick="introClose()">Saltar</button></div></div>`}
function introShow(){const d=document.getElementById('intro');if(!d)return;clearTimeout(introT);const[t,src,txt]=INTRO[introI],last=introI===INTRO.length-1,face=src.startsWith('ART.pj');
 d.className=last?'fin':'';
 const dots=`<div class="intro-d">${INTRO.map((_,i)=>`<i class="${i<=introI?'on':''}"></i>`).join('')}</div>`;
 d.innerHTML=last?`<img class="kb0" src="${imgOf(src)}" alt=""><div class="intro-fin"><small>Unidad de investigación</small><h1 class="marca">Causa<br>Raíz</h1><hr><p>Apagar el problema no alcanza.<br><b>Hay que llegar al origen.</b></p><button class="go" onclick="introClose()">Abrir los expedientes ▸</button></div>`
 :`<img class="${face?'face':'kb'+introI%2}" src="${imgOf(src)}" alt=""><div class="intro-t"><h2>${t}</h2><p>${txt}</p><div class="row"><button class="go" onclick="introNext()">Siguiente ▸</button><button class="ghost" onclick="introClose()">Saltar</button></div>${dots}</div>`;
 AU.voz.onended=null;const espera=Math.max(5000,txt.length*85),seguir=ms=>{if(!last){clearTimeout(introT);introT=setTimeout(introNext,ms)}};
 if(last&&!mute){fade(AU.mus,.12,800);play(AU.voz,'intro-cierre.mp3',.9);setTimeout(()=>{if(introI===INTRO.length-1&&voz){play(AU.mus,'intro-'+INTRO.length+'.mp3',1)}},3200);return}
 if(voz&&!mute){AU.voz.onended=()=>seguir(900);play(AU.voz,`intro-${introI+1}.mp3`,1);seguir(espera+6000)}else seguir(espera)}
function introNext(){if(introI<0||introI>=INTRO.length-1)return;introI++;introShow()}
function introClose(){clearTimeout(introT);AU.voz.onended=null;const d=document.getElementById('intro');if(d){d.remove();AU.voz.pause();AU.mus.paused||fade(AU.mus,0,1200)}introI=-1;try{localStorage.setItem('causaraiz.intro2','1')}catch(e){}}
setTimeout(()=>{let seen;try{seen=localStorage.getItem('causaraiz.intro2')||''}catch(e){seen=1}if(!seen&&!G&&!NET&&!navigator.webdriver&&!/sala=/.test(location.search)){introGate()}},400);
/* ===== Reto: reloj real, tablero de causas, hallazgos por rol, peligro propio de cada caso, hilo común y puntaje ===== */
const SLOTS=[['I','Causa inmediata','¿Qué lo provocó?'],['B1','Causa básica A','¿Por qué pasó eso?'],['R1','Causa de gestión A','¿Qué falló en la organización?'],['B2','Causa básica B','¿Qué más tuvo que pasar?'],['R2','Causa de gestión B','¿Qué falló en la organización?']];
const ROL_DE=['del informático','de la agente de campo','de la médica forense','del periodista'];
const ROL_A=['El informático','La agente de campo','La médica forense','El periodista'];
/* c: hueco del árbol que ocupa (null = pista falsa) · d: recuerdo distorsionado */
const CARDS={
faro:[
{id:'f1',rol:2,room:'X',c:'I',t:'La lámpara llamaba al mar',x:'Las marcas de sal en el farero muestran que el agua subía cada vez que se encendía la lámpara, con cielo despejado.',d:'Las marcas de sal muestran que el agua subió por una tormenta que venía del sur.'},
{id:'f2',rol:0,room:'R',c:'B1',t:'La lente fue reemplazada',x:'El registro de radio confirma que el farero retiró la lente y puso la piedra que dejó la bajante.',d:'El registro de radio dice que el farero solo limpió la lente con un paño.'},
{id:'f3',rol:3,room:'B',c:'R1',t:'Cambios sin autorización',x:'En el faro cualquiera podía modificar el equipo: no había que pedir permiso ni anotar el cambio.',d:'El cambio de lente figura aprobado por el inspector de puertos.'},
{id:'f4',rol:1,room:'G',c:'B2',t:'Un hombre solo y sin relevo',x:'La silla, la cama y los platos son de una sola persona. Hacía guardias seguidas, sin descanso ni compañía.',d:'En el taller hay ropa de dos hombres que se turnaban cada semana.'},
{id:'f5',rol:3,room:'M',c:'R2',t:'Nadie controlaba el faro',x:'El último relevo y la última inspección firmados tienen dos años. La oficina de puertos archivó los avisos.',d:'El último inspector firmó hace una semana y no vio nada raro.'},
{id:'f6',rol:2,room:'C',c:null,t:'La maldición del capellán',x:'Un sermón anotado culpa a una maldición antigua sobre la punta.'},
{id:'f7',rol:1,room:'W',c:null,t:'El muelle roto',x:'Hay tablas arrancadas en el muelle. Parecen rotas por una lancha.'},
{id:'f8',rol:0,room:'K',c:null,t:'El motor de la lámpara',x:'Una factura vieja muestra que el motor giratorio fue reparado el año anterior.'}],
mina:[
{id:'m1',rol:1,room:'X',c:'I',t:'El nivel quedó seco',x:'La marca de agua en la roca está fresca: el nivel inferior se vació y la veta quedó al aire.',d:'La marca de agua indica que el nivel inferior sigue inundado hasta el techo.'},
{id:'m2',rol:0,room:'R',c:'B1',t:'Las bombas trabajaron',x:'El tablero registra cientos de horas de bombeo después de la clausura. Fue un drenaje planificado.',d:'El tablero muestra que las bombas están sin corriente desde la clausura.'},
{id:'m3',rol:3,room:'B',c:'R1',t:'El precio del mineral',x:'Un memorando ordena drenar para volver a extraer. Se priorizó la producción y nadie evaluó el riesgo.',d:'El memorando pide esperar el informe técnico antes de tocar el agua.'},
{id:'m4',rol:2,room:'C',c:'B2',t:'Nadie sabía del peligro',x:'El sereno y los primeros mineros no tenían ninguna marca de protección: entraron sin saber qué había abajo.',d:'Los cuerpos muestran que los mineros entraron preparados y sabían a qué se enfrentaban.'},
{id:'m5',rol:0,room:'M',c:'R2',t:'El informe que no se abrió',x:'El informe de clausura sigue en su sobre cerrado. No había forma de que las lecciones llegaran a quien decidía.',d:'El informe de clausura fue leído y firmado por todo el directorio.'},
{id:'m6',rol:3,room:'K',c:null,t:'Los vecinos y la sirena',x:'Se comenta en el pueblo que unos chicos entraban a tocar la sirena.'},
{id:'m7',rol:1,room:'W',c:null,t:'Un puntal quebrado',x:'Hay un puntal partido en la fragua, viejo y con óxido.'},
{id:'m8',rol:2,room:'G',c:null,t:'Alcohol en el comedor',x:'Quedaron botellas vacías de la última cena del turno.'}],
hosp:[
{id:'h1',rol:2,room:'G',c:'I',t:'El contagio viaja por el aire',x:'Los primeros enfermos estaban en alas distintas y nunca se tocaron. Solo compartían la ventilación.',d:'Todos los primeros enfermos habían comido lo mismo en la guardia.'},
{id:'h2',rol:1,room:'M',c:'B1',t:'Filtro saturado',x:'El filtro de la campana del laboratorio está tapado y vencido. La muestra pasó de largo.',d:'El filtro de la campana es nuevo y está bien colocado.'},
{id:'h3',rol:3,room:'B',c:'R1',t:'Recorte en mantenimiento',x:'Un correo de compras pasa el cambio de filtros al año siguiente por presupuesto, sin analizar qué riesgo quedaba.',d:'El correo de compras confirma que los filtros se cambiaron en fecha.'},
{id:'h4',rol:0,room:'R',c:'B2',t:'Aviso cerrado sin trabajo',x:'El sistema muestra el aviso del filtro como cerrado, sin repuesto, firma ni fecha de ejecución.',d:'El sistema muestra el aviso abierto y con un técnico asignado para mañana.'},
{id:'h5',rol:0,room:'K',c:'R2',t:'Nadie verificaba los cierres',x:'El procedimiento permite que la misma persona cierre su propio aviso. No existe control posterior.',d:'El procedimiento exige una segunda firma, y siempre se cumplió.'},
{id:'h6',rol:3,room:'C',c:null,t:'El paciente de la ruta',x:'Se rumorea que un camionero enfermo llegó esa noche por la ruta.'},
{id:'h7',rol:1,room:'W',c:null,t:'El grupo electrógeno',x:'El grupo electrógeno tuvo un corte breve tres días antes.'},
{id:'h8',rol:2,room:'D',c:null,t:'Guantes en mal estado',x:'Hay una caja de guantes vencidos en el depósito.'}]};
const HECHO={faro:'El mar avanzó sobre la hostería sin tormenta.',mina:'La veta despertó y la mina cobró vidas.',hosp:'El contagio tomó el hospital.'};
/* hilo que une los expedientes */
const HILO={faro:'En el forro de la bitácora hay un sello: un ojo cerrado y las iniciales A. V. Alguien le pagó al farero por la piedra.',mina:'El memorando que ordenó drenar lleva el mismo sello: un ojo cerrado y las iniciales A. V.',hosp:'La muestra «Cero» llegó al hospital en un envío sin remitente, con un sello que ya conocen: el ojo cerrado. A. V.'};
const EPILOGO='Tres épocas, tres desastres y una sola firma. Quien sea A. V. no provocó las fallas: las buscó. Encontró lugares donde nadie controlaba y puso ahí lo que quería despertar. El próximo expediente ya tiene nombre.';
const DESASTRE={faro:['El faro se apaga','Se acabó el tiempo. La lámpara estalla, el faro queda a oscuras y el mar entra sin nada que lo detenga. La Regresión los expulsa de golpe.'],
 mina:['La mina colapsa','Se acabó el tiempo. El cerro cruje entero y las galerías se cierran una detrás de otra. La Regresión los expulsa de golpe.'],
 hosp:['Contagio masivo','Se acabó el tiempo. El aislamiento estalla y el aire lleva el contagio hasta el pueblo. La Regresión los expulsa de golpe.']};
const AVISO={10:'Quedan diez minutos.',5:'Quedan cinco minutos. La Regresión empieza a fallar.',1:'Queda un minuto.'};
const MECA={faro:['🌊 Pleamar y bajamar','La marea cambia cada dos rondas. Con pleamar, el agua tapa el sótano, la cisterna y la despensa: ahí no se puede buscar evidencia.'],
 mina:['💨 El aire se agota','Cada dos rondas se consume aire. Recárguenlo en la bocamina o en la fragua. Sin aire, pierden salud.'],
 hosp:['☣ Contagio oculto','Compartir sala con un infectado puede contagiar sin que se note. La médica forense lo detecta. Se limpia en Descontaminación.']};

/* --- reloj --- */
const DURS=[30,45,60,0];
let durSel=null;try{const v=localStorage.getItem('causaraiz.dur');if(v!==null&&v!=='')durSel=+v}catch(e){}
const tiempos=()=>{try{return JSON.parse(localStorage.getItem('causaraiz.tiempos'))||[]}catch(e){return[]}};
const promedio=()=>{const l=tiempos();return l.length>2?Math.round(l.reduce((a,b)=>a+b,0)/l.length):0};
const sugerido=()=>{const m=promedio();return m?Math.min(90,Math.max(20,Math.ceil(m*1.15/5)*5)):45};
const durActual=()=>durSel??sugerido();
function setDur(v){durSel=v;try{localStorage.setItem('causaraiz.dur',v)}catch(e){}render()}
const restante=()=>{const c=G?.reloj;if(!c)return 0;return Math.max(0,c.rest-(c.on&&!c.pausa?Date.now()-c.at:0))};
const sincroniza=()=>{const c=G?.reloj;if(!c)return;c.rest=restante();c.at=Date.now()};
const mmss=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const manda=()=>!NET||NET.role==='host';
function pausa(){if(!G?.reloj||!manda())return;sincroniza();G.reloj.pausa=!G.reloj.pausa;render()}
function durHtml(){const d=durActual(),m=promedio();
 return `<h2><b class="step">3</b>Tiempo para resolverlo</h2><div class="three dur">${DURS.map(v=>B(v?`<b>${v} min</b><small>${v===sugerido()?'sugerido':v<sugerido()?'exigente':'tranquilo'}</small>`:'<b>Sin reloj</b><small>por rondas</small>',`setDur(${v})`,{c:'dif '+(d===v?'on':'')})).join('')}</div><div class="dim">${m?`Sus partidas duran en promedio ${m} minutos.`:'Cuando terminen tres partidas, el tiempo sugerido sale del promedio de ustedes.'}</div>`}
setInterval(()=>{if(!G||!G.reloj||G.end||G.reloj.pausa)return;
 const c=G.reloj;if(!c.on){if(!G.cine.length&&!G.pass){c.on=true;c.at=Date.now()}return}
 const r=restante(),el=document.getElementById('crono');if(el){el.textContent=mmss(r);el.className=r<3e5?'bad':''}
 if(!manda())return;
 for(const m of [10,5,1])if(r<=m*6e4&&r>0&&!c.av[m]&&G.dur>m){c.av[m]=1;log(AVISO[m]);sfx('spawn');render();contar();return}
 if(r<=0){G.end='lose';G.tiempo=true;G.modal=null;G.choice=null;G.tree=null;log(DESASTRE[G.sc][0]+'.');sfx('spawn');render();contar()}},500);

/* --- partida --- */
const _reto_start=start;start=()=>{_reto_start();if(!G)return;const d=durActual();G.dur=d;G.cards={};G.slots={};G.intentos=0;G.solved=false;G.tiempo=false;G.inicio=Date.now();G.aire={};G.inf={};
 if(d){G.reloj={rest:d*6e4,at:Date.now(),on:false,pausa:false,av:{}};G.max=999}
 G.pj.forEach(p=>{G.aire[p.i]=10;G.inf[p.i]=0});render()};

/* --- hallazgos por rol --- */
const carta=id=>CARDS[G.sc].find(c=>c.id===id),enEquipo=r=>G.pj.some(p=>p.i===r&&!p.out);
const pleamar=()=>G.sc==='faro'&&Math.floor(G.tide/2)%2===1;
const _reto_acts=acts;acts=room=>{const L=_reto_acts(room);if(!G||!G.cards)return L;const p=P();
 for(const c of CARDS[G.sc]){if(c.room!==room)continue;const got=G.cards[c.id];
  const agua=pleamar()&&['V','X','D'].includes(room)?'La marea tapa la sala':'';
  if(!got){const otro=enEquipo(c.rol)&&p.i!==c.rol;
   L.push({id:'ev_'+c.id,label:`🔎 Buscar evidencia ${ROL_DE[c.rol]}`,hint:enEquipo(c.rol)?'Solo ese rol sabe leerla':'Nadie tiene ese rol: cuesta más',...(enEquipo(c.rol)?{}:{test:'A'}),block:agua||(otro?`La tiene que mirar ${ROL_A[c.rol].toLowerCase()}`:''),
    ok:()=>{G.cards[c.id]={por:enEquipo(c.rol)?c.rol:P().i,mal:c.d&&P().SA<=2?1:0};log('Nueva evidencia: '+c.t+'.');if(G.cards[c.id].mal)log('El recuerdo llega borroso.')}})}
  else if(got.mal&&got.por===p.i)L.push({id:'rv_'+c.id+'_'+G.tide,label:'🌀 Volver a recordar: '+c.t,hint:'Con 3 de calma o más',block:agua||(p.SA<3?'Necesitas 3 de calma':''),ok:()=>{G.cards[c.id].mal=0;log('El recuerdo se aclara.')}})}
 if(G.sc==='mina'&&(room==='S'||room==='W')&&(G.aire[p.i]??10)<10)L.push({id:'aire_'+G.tide+'_'+p.i,label:'💨 Recargar aire',hint:'Vuelve a 10',ok:()=>{G.aire[P().i]=10;log(P().n+' recarga aire.')}});
 if(G.sc==='hosp'&&room==='X'&&G.pj.some(q=>q.pos===room&&G.inf[q.i]>0))L.push({id:'lav_'+G.tide+'_'+p.i,label:'🚿 Descontaminarse',hint:'Limpia a todos en la sala',ok:()=>{G.pj.forEach(q=>{if(q.pos==='X')G.inf[q.i]=0});log('El equipo queda descontaminado.')}});
 return L};

/* --- peligro propio de cada caso --- */
const _reto_house=house;house=()=>{_reto_house();if(!G||G.end||!G.cards)return;const vivos=G.pj.filter(p=>!p.out);
 if(G.sc==='faro'&&G.tide%2===0)log(pleamar()?'Sube la pleamar. El agua tapa las salas bajas.':'Baja la marea. Las salas bajas quedan al descubierto.');
 if(G.sc==='mina'&&G.tide%2===0)vivos.forEach(p=>{G.aire[p.i]=Math.max(0,G.aire[p.i]-1);if(G.aire[p.i]===2)log(p.n+' casi no tiene aire.');if(!G.aire[p.i]){log(p.n+' se ahoga sin aire.');hurt(p,1,0)}});
 if(G.sc==='hosp')vivos.forEach(p=>{const cerca=foes(p.pos).length||G.flood[p.pos]||vivos.some(q=>q!==p&&q.pos===p.pos&&G.inf[q.i]>1);
   if(G.inf[p.i]){G.inf[p.i]++;if(G.inf[p.i]>3&&G.tide%2===0){log(p.n+' tose sangre. Está contagiado.');hurt(p,1,0)}}else if(cerca&&rnd(3)===0)G.inf[p.i]=1;
   if(G.inf[p.i]>1&&vivos.some(q=>q.i===2&&q.pos===p.pos))log('La médica forense detecta contagio en '+p.n+'.')});
 check()};
const detecta=p=>G.inf[p.i]>3||(G.inf[p.i]>1&&G.pj.some(q=>q.i===2&&!q.out&&q.pos===p.pos));

/* --- tablero de causas --- */
let verT=false,elegida=null;
const veo=id=>!NET||G.cards[id].por===myIdx()||!enEquipo(G.cards[id].por);
const texto=id=>{const c=carta(id);return G.cards[id].mal?c.d:c.x};
function ponerEn(id,s){if(!G||G.end||!G.cards)return;if(NET?.role==='guest'){toHost({t:'board',op:'poner',id,s});return}
 for(const k in G.slots)if(G.slots[k]===id||k===s)delete G.slots[k];if(s&&G.cards[id])G.slots[s]=id;render()}
function cerrarCaso(){if(!G||G.end||!G.tree)return;if(NET?.role==='guest'){toHost({t:'board',op:'cerrar'});return}
 const bien=SLOTS.filter(([s])=>G.slots[s]&&carta(G.slots[s]).c===s).length;
 /* dos intentos: el primero avisa cuántas están bien */
 if(bien<5&&G.intentos===0){G.intentos=1;G.aviso=`${bien} de 5 en su lugar. Les queda un intento.`;log('El árbol todavía no cierra.');render();contar();return}
 G.solved=bien===5;G.bien=bien;G.tree={fin:1};log(G.solved?'CASO RESUELTO: llegaron a la causa raíz.':'El caso sigue sin resolver: la causa raíz se escapó.');ganar();G.tree=null;saveProg();render();contar()}
function boardHtml(final){const ids=Object.keys(G.cards),libres=ids.filter(id=>!Object.values(G.slots).includes(id)),n=CARDS[G.sc].filter(c=>c.c).length;
 const ficha=(id,en)=>`<div class="ficha ${elegida===id?'on':''}"><button class="ghost" onclick="elegida=elegida==='${id}'?null:'${id}';render()"><b>${carta(id).t}</b></button>${veo(id)?`<p>${texto(id)}</p><button class="mini" onclick="decir([carta('${id}').t+'.',texto('${id}')])">▶ Oír</button>`:`<p class="dim">La tiene ${ROL_A[G.cards[id].por].toLowerCase()}. Pídanle que la lea en voz alta.</p>`}${en?`<button class="mini" onclick="ponerEn('${id}',null)">Quitar</button>`:''}</div>`;
 return `<div class="veil solid"><div class="sheet tablero"><h2>Árbol de causas</h2><p class="dim">Toquen una evidencia y después el hueco donde va. Hay pistas falsas. ${ids.length} evidencias reunidas; el árbol necesita ${n}.</p>${G.aviso&&final?`<div class="alert">${G.aviso}</div>`:''}
 <div class="hecho">${HECHO[G.sc]}</div>${SLOTS.map(([s,nom,q])=>`<div class="hueco h${s[0]}" ><small>${nom} · ${q}</small>${G.slots[s]?ficha(G.slots[s],1):`<button class="ghost" ${elegida?'':'disabled'} onclick="ponerEn(elegida,'${s}');elegida=null">＋ Poner aquí</button>`}</div>`).join('')}
 <h3>Evidencias sueltas</h3>${libres.map(id=>ficha(id)).join('')||'<p class="dim">No queda ninguna suelta.</p>'}
 ${final?B(G.intentos?'Cerrar el caso (último intento)':'Cerrar el caso','cerrarCaso()',{c:'go'}):B('Volver a la partida','verT=false;render()',{c:'go'})}</div></div>`}
const ganar=win;win=()=>{if(G.tree)return;G.tree={final:1};verT=false;G.aviso='';log('El peligro cede, pero el caso no está cerrado: falta la causa raíz.')};
treeHtml=()=>boardHtml(true);

/* --- puntaje, hilo y final --- */
function puntaje(){const pts=(G.solved?500:0)+(G.bien||0)*60+Object.keys(G.cards).length*20+G.pj.filter(p=>!p.out).length*40+(G.reloj?Math.round(restante()/6e4)*8:0)+(G.flags.saved?80:0)-(G.intentos?60:0);
 const r=G.end==='lose'?'Aprendiz':pts>=900?'Investigador de raíz':pts>=650?'Investigador senior':pts>=350?'Investigador':'Aprendiz';return{pts:Math.max(0,pts),r}}
let anotada=0;
function anota(){if(G.end!=='win'||anotada===G.inicio)return;anotada=G.inicio;const m=Math.round(((G.dur?G.dur*6e4-restante():Date.now()-G.inicio))/6e4);
 if(manda()&&m>4&&m<180){try{localStorage.setItem('causaraiz.tiempos',JSON.stringify([...tiempos(),m].slice(-10)))}catch(e){}}
 if(G.solved){try{const h=JSON.parse(localStorage.getItem('causaraiz.hilo'))||{};h[G.sc]=1;localStorage.setItem('causaraiz.hilo',JSON.stringify(h))}catch(e){}}}
const hiloCompleto=()=>{try{const h=JSON.parse(localStorage.getItem('causaraiz.hilo'))||{};return CASES.every(k=>h[k])}catch(e){return false}};
const _reto_ov=overlay;overlay=()=>{if(!G.cards)return _reto_ov();
 if(G.reloj?.pausa&&!G.end)return `<div class="veil solid"><div class="sheet"><h2>⏸ Partida en pausa</h2><p>Quedan ${mmss(restante())}.</p>${manda()?B('Seguir','pausa()',{c:'go'}):'<p class="dim">La reanuda quien creó la sala.</p>'}</div></div>`;
 if(G.end){anota();const s=puntaje(),d=G.tiempo?DESASTRE[G.sc]:cineData(ending()),img=cineImg(G.tiempo?'lose':ending());
  return `<div class="cine"><img src="${img}" alt=""><div class="cine-t"><h2 class="${G.end==='win'?'good':'bad'}">${d[0]}</h2><p>${d[1]}</p>${G.end==='win'?`<div class="box verdict"><b>${G.solved?'✅ CASO RESUELTO':'↻ SIGUE SIN RESOLVER'}</b><p>${G.solved?'Llegaron a las causas de gestión por las dos ramas.':`${G.bien||0} de 5 causas en su lugar.`}</p>${G.solved?`<p class="clue">${HILO[G.sc]}</p>${hiloCompleto()?`<p class="clue">${EPILOGO}</p>`:''}`:''}</div>`:''}<div class="box"><b>${s.r} · ${s.pts} puntos</b>${G.pj.some(p=>p.sec)?G.pj.map(p=>`<p>${SECRETS[p.sec][2](p)?'✅':'❌'} <b>${p.n}</b>: ${SECRETS[p.sec][0]}</p>`).join(''):''}</div>${manda()?B('Jugar otra vez','reset()',{c:'go'}):'<p class="dim">El anfitrión puede empezar otra partida.</p>'}</div></div>`}
 if(verT&&!G.cine.length&&!G.choice&&!G.modal&&!G.pass&&!G.tree)return boardHtml(false);
 return _reto_ov()};

/* --- pantalla --- */
const _reto_bag=bagHtml;bagHtml=()=>{let h=_reto_bag();const i=h.indexOf('<div class="box"><h3>📂 Expediente');if(i>=0)h=h.slice(0,i);if(!G.cards)return h;
 const n=Object.keys(G.cards).length;return h+`<div class="box"><h3>🌳 Árbol de causas</h3><p class="dim">${HECHO[G.sc]} Reúnan evidencias y ordenen las causas.</p>${B(`Abrir el tablero (${n} evidencias)`,'verT=true;render()',{c:'go'})}</div>`};
function estadoHtml(){const [t,x]=MECA[G.sc];let v='';
 if(G.sc==='faro')v=pleamar()?'Ahora: <b>pleamar</b>.':'Ahora: <b>bajamar</b>.';
 if(G.sc==='mina')v=G.pj.map(p=>`${p.n}: <b>${G.aire[p.i]}</b>`).join(' · ');
 if(G.sc==='hosp')v=G.pj.filter(detecta).map(p=>`<b>${p.n}</b> está contagiado`).join(' · ')||'Sin contagios detectados.';
 return `<details class="box meca"><summary><b>${t}</b> · ${v}</summary><p class="dim">${x}</p></details>`}
const _reto_render=render;render=()=>{_reto_render();if(!G||!G.cards)return;const el=document.getElementById('app');if(!el.querySelector)return;
 const clock=el.querySelector('header .clock');
 if(clock&&G.reloj)clock.innerHTML=`<b>Tiempo</b> <span id="crono" class="${restante()<3e5?'bad':''}">${mmss(restante())}</span>${manda()&&!G.end?'<button class="mini" onclick="pausa()">⏸</button>':''}<small class="dim">${S().timer} ${G.tide}</small>`;
 el.querySelector('.goalbox')?.insertAdjacentHTML('afterend',estadoHtml());
 if(NET&&!G.end)el.querySelectorAll('.tablero button[onclick^="cerrarCaso"]').forEach(b=>{if(!manda()&&!myTurn())b.disabled=true})};
const _reto_setup=setup;setup=()=>{let h=_reto_setup();const a=h.indexOf('<h2><b class="step">3</b>'),z=h.indexOf('<div class="box">',a);return a<0||z<0?h:h.slice(0,a)+durHtml()+h.slice(z)};
const _reto_lobby=lobby;lobby=()=>{let h=_reto_lobby();if(NET.role!=='host')return h;const a=h.indexOf('<h2>Dificultad</h2>'),z=h.indexOf('<div class="box">',a);return a<0||z<0?h:h.slice(0,a)+durHtml().replace('<b class="step">3</b>','')+h.slice(z)};

/* --- varios dispositivos --- */
const _reto_state=state;state=()=>{sincroniza();return _reto_state()};
const _reto_guest=guestGet;guestGet=m=>{if(m?.t==='s'&&m.G?.reloj)m.G.reloj.at=Date.now();_reto_guest(m)};
const _reto_host=hostGet;hostGet=(c,m)=>{if(m?.t==='board'){if(!c.token||seatOf(c.token)===undefined||!G||G.end||!G.cards)return;
  if(m.op==='poner'&&G.cards[m.id]&&(m.s===null||SLOTS.some(x=>x[0]===m.s)))ponerEn(m.id,m.s);else if(m.op==='cerrar'&&G.tree&&may(c.token))cerrarCaso();return}_reto_host(c,m)};

/* si la pantalla se redibuja mientras hay una presentación, no vuelve a empezar ni pierde el desplazamiento */
const _quieta=render;render=()=>{const o=document.querySelector?.('#app .cine'),k=o?.querySelector('.cine-t')?.textContent,y=o?.scrollTop;_quieta();
 const n=k&&document.querySelector('#app .cine');if(n&&n.querySelector('.cine-t')?.textContent===k){n.classList.add('quieta');n.scrollTop=y}};

/* ===== caídas: latido entre equipos y barra con botón para cancelar ===== */
const _lat_host=hostGet;hostGet=(c,m)=>{c.last=Date.now();if(m?.t==='ping'){c.hb=true;return}_lat_host(c,m)};
const _lat_guest=guestGet;guestGet=m=>{if(NET){NET.ultimo=Date.now();if(m?.t==='ping'){NET.hb=true;return}}_lat_guest(m)};
let caidaOculta='',confirmar=false,caidaVista='';
const nombreDe=i=>NET.seats[i]?.name||PJ[i].r;
function caidos(){if(!NET||!G)return[];return G.pj.map(p=>p.i).filter(i=>{const s=NET.seats[i];if(!s||s.token===netId)return false;return NET.role==='host'?!online(s.token):NET.online[i]===false})}
const sinAnfitrion=()=>NET?.role==='guest'&&(!NET.conn?.open||(NET.hb&&Date.now()-NET.ultimo>15000));
function cancelarPartida(){confirmar=false;caidaOculta='';if(NET.role==='host'){reset();try{localStorage.removeItem(KEY)}catch(e){}}else{leaveNet();try{history.replaceState(null,'',location.pathname)}catch(e){}}barraCaida()}
function barraCaida(){if(!document.body?.appendChild)return;let n=document.getElementById('caida');
 let txt='',boton='',clave='',ocultable=false;
 if(NET){const host=NET.role==='host',l=caidos();
  if(sinAnfitrion()){txt='Sin conexión con el anfitrión. Reintentando…';boton='Cancelar y salir';clave='anfitrion'}
  else if(l.length&&!G.end){txt=`Se cayó ${l.map(nombreDe).join(' y ')}. ${host?'Podés jugar su turno o cancelar.':'Esperando que vuelva…'}`;boton=host?'Cancelar partida':'Salir de la partida';clave=l.join();ocultable=true}}
 if(!clave){caidaOculta='';confirmar=false}
 if(!clave||clave===caidaOculta){n?.remove();caidaVista='';return}
 const k=clave+txt+confirmar;if(n&&k===caidaVista)return;caidaVista=k;
 if(!n){n=el('div');n.id='caida';n.setAttribute('role','alert');document.body.appendChild(n)}
 n.textContent='';n.append(el('span','',confirmar?'¿Seguro? Se pierde la partida en curso.':txt));
 const fila=el('div');const si=el('button','',confirmar?'Sí, cancelar':boton);si.onclick=()=>{if(confirmar)cancelarPartida();else{confirmar=true;barraCaida()}};fila.append(si);
 if(confirmar||ocultable){const no=el('button','no',confirmar?'No':'Seguir jugando');no.onclick=()=>{if(confirmar)confirmar=false;else caidaOculta=clave;barraCaida()};fila.append(no)}
 n.append(fila)}
const _caida_render=render;render=()=>{_caida_render();barraCaida()};
let caidosAntes='';
setInterval(()=>{if(!NET){barraCaida();return}
 if(NET.role==='host'){NET.conns.forEach(c=>{try{c.open&&c.send({t:'ping'})}catch(e){}});const a=caidos().join();if(a!==caidosAntes){caidosAntes=a;render()}}
 else{toHost({t:'ping'});if(NET.hb&&NET.conn?.open&&Date.now()-NET.ultimo>30000){NET.hb=false;try{NET.conn.close()}catch(e){}}}
 barraCaida()},3000);

window.claude?.hot?.snapshot?.(()=>({G}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
