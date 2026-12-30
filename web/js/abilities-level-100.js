// ---- the level 100 abilities ----
let topAt=-99,stasisT=0;const TOP_GAP=3; // seconds between two of the team's level 100 abilities, so that each can be seen. Those that save lives don't wait
const onField=()=>foes.filter(f=>!f.dead&&f.y>BAR-4),army=(t,fs)=>t.boss||fs.length>=6||fs.some(f=>f.boss);
const trouble=(us,fs)=>!us.some(a=>a.wakeT>0||a.wallT>0)&&(us.some(a=>low(a)<.25)||us.filter(a=>low(a)<.5).length>=Math.max(2,us.length/3))&&fs.some(f=>us.some(a=>dist(a,f)<50)); // and nobody else is saving the team already
const ignite=(f,u,burn,time)=>{f.burnT=time;f.burn=burn;f.burnBy=u};
// CRIMSON LOTUS: the hero's next ability happens a second time. If there is no use for that, it stays for the one after. u.encore: true, or 'soon' until it has happened
function again(u,S,t){u.encore='soon';const run=()=>{
  if(u.dead)return;if(u.leap||u.hop||u.channelT>0){soon(.2,run);return}
  const fs=foes.filter(f=>!f.dead),to=t.dead?nearest(u,fs):t;if(!to||!reaches(u,to,u.range+60)){u.encore=true;return}
  const crit=!!S.mult&&Math.random()<critOf(u);u.echo=u.once=true;const ok=CAST[S.id](u,to,S,u.dmg*power(u)*(S.mult||0)*(crit?CRIT_MULT:1),crit,units.filter(a=>!a.dead),fs);u.echo=u.once=false;
  u.encore=!ok;if(ok){fx.push({type:'encore',on:u,life:.7,max:.7,real:true});popup(S.name,S.c,u.x,u.y-21,{life:1,by:u,name:true})}};soon(.6,run)}
// CHIMATSURI: the clones do his abilities too. Each one is the ninja himself standing somewhere else, so whatever moves him moves only the clone
const cloneAt=(u,n)=>({x:u.x+[-15,15,0][n],y:u.y+[5,5,15][n]});
function shadows(u,S,t){const K=kitOf(u,'chimatsuri');if(!S.mult&&S.id!=='signs')return;for(let n=0;n<K.clones;n++)soon(.2+n*.18,()=>{
  const fs=foes.filter(f=>!f.dead),to=t.dead?nearest(u,fs):t;if(u.dead||!to)return;const c=Object.assign(Object.create(u),cloneAt(u,n),{weaving:true}),crit=Math.random()<critOf(u);
  CAST[S.id](c,to,S,u.dmg*power(u)*(S.mult||0)*(crit?CRIT_MULT:1)*K.share,crit,units.filter(a=>!a.dead),fs)})}
const ridePos=(u,q)=>{ // DRAGONSONG DIVE: up to the top, down the field in wide curves, and back
  const P=e=>({x:W/2+Math.sin(e*7.4-1.2)*W*.33,y:BAR+34+e*(VY-BAR-84)}),mix=(a,b,e)=>({x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e});
  return q<.18?mix(u,P(0),q/.18):q>.86?mix(P(1),u,(q-.86)/.14):P((q-.18)/.68)};
Object.assign(CAST,{
  landwaker(u,t,S,dmg,crit,us,fs){if(!trouble(us,fs))return false;for(const a of us)a.wakeT=S.time;fx.push({type:'landwaker',on:u,life:1.2,max:1.2,real:true});return true},
  bastion(u,t,S,dmg,crit,us,fs){if(!trouble(us,fs))return false;for(const a of us){a.wall=S.less;a.wallT=S.time}fx.push({type:'bastion',on:us,life:S.time,max:S.time});return true},
  onewinged(u,t,S,dmg,crit,us,fs){ // hers alone
    if(!army(t,fs))return false;u.wing=S.more;u.wingT=S.time;fx.push({type:'onewinged',on:u,life:1,max:1,real:true});return true},
  gunmetal(u,t,S,dmg,crit,us,fs){ // row by row from the camp to the top; everyone is hit once
    if(!army(t,fs))return false;const met=new Set(),step=(VY-BAR)/S.rows;for(const a of us){giveShield(a,a.maxhp*S.part,u);ring(a,12,S.c)}
    for(let n=0;n<S.rows;n++)soon(.2+n*S.every,()=>{const y=VY-step*(n+.5);fx.push({type:'march',y,n,life:.5,max:.5});for(const f of onField())if(!met.has(f)&&f.y>=y-step/2){met.add(f);hurt(f,dmg,crit&&f===t,u)}});return true},
  dragonsong(u,t,S,dmg,crit,us,fs){
    if(!army(t,fs))return false;const part=u.leech||0;u.leap={t:S.time,max:S.time,id:S.id,at:{x:u.x,y:u.y},high:0,land(){}};
    zones.push({id:'ride',pet:true,stays:true,by:u,S,dmg,crit,part,met:new Set(),x:u.x,y:u.y,from:{x:u.x,y:u.y},life:S.time});return true},
  finalheaven(u,t,S,dmg,crit,us,fs){ // stands his ground: the biggest enemy in reach
    t=inReach(u,fs).find(f=>f.boss)||toughest(u,t,fs);if(!t.boss&&(!army(t,fs)||fs.filter(f=>behind(u,t,S,f)).length<3))return false;
    const d=dist(u,t)||1,dx=(t.x-u.x)/d,dy=(t.y-u.y)/d,part=u.leech||0;u.face=t;u.channelT=.6;fx.push({type:'windup',on:u,life:.4,max:.4});
    soon(.4,()=>{if(u.dead)return;const l=onField().filter(f=>f!==t&&behind(u,t,S,f));fx.push({type:'heaven',x:t.x,y:t.y,dx,dy,len:S.len,wide:S.wide,life:1,max:1,real:true});
      u.leech=part;hurt(t,dmg,crit,u);for(const f of l)hurt(f,dmg*S.share,false,u);u.leech=0});return true},
  theend(u,t,S,dmg,crit,us,fs){ // one sweep over the whole field, and whoever is weak after it is gone. Not bosses
    if(!army(t,fs)||(!t.boss&&fs.filter(f=>!f.boss&&low(f)<.5).length<3))return false;fx.push({type:'theend',on:u,life:1.1,max:1.1,real:true});
    soon(.6,()=>{if(u.dead)return;for(const f of onField()){hurt(f,dmg,crit&&f===t,u);if(!f.dead&&!f.boss&&low(f)<S.below){f.bomb=null;f.shield=0;hurt(f,f.maxhp*50,false,u);fx.push({type:'reaped',x:f.x,y:f.y,life:.7,max:.7,real:true})}}});return true},
  chimatsuri(u,t,S,dmg,crit,us,fs){if(!army(t,fs))return false;u.clonesT=S.time;for(let n=0;n<S.clones;n++)nova(cloneAt(u,n),9,SMOKE,.5);return true},
  sagittarius(u,t,S,dmg,crit,us,fs){
    t=fs.find(f=>f.boss&&reaches(u,f,S.len))||bestLine(u,t,S,fs);if(!army(t,fs)||(line(u,t,S,fs).hits.length<3&&!t.boss))return false;
    u.face=t;const{dx,dy}=line(u,t,S,fs),x=u.x,y=u.y-4,wait=.5,spd=520;fx.push({type:'sagittarius',x,y,dx,dy,len:S.len,wide:S.wide,wait,spd,life:wait+S.len/spd,max:wait+S.len/spd});
    soon(wait,()=>{if(u.dead)return;const at={x:x+dx*50,y:y+dy*50};for(const f of line({x,y},at,S,onField()).hits)soon(dist({x,y},f)/spd,()=>hurt(f,dmg,crit&&f===t,u))});return true},
  satellite(u,t,S,dmg,crit,us,fs){if(!army(t,fs))return false;zones.push({id:'satellite',pet:true,stays:true,by:u,S,dmg,x:t.x,y:t.y,r:S.r,tick:.5,life:S.time});return true},
  lotus(u,t,S,dmg,crit,us,fs){if(!army(t,fs)||us.filter(a=>!a.encore).length*2<us.length)return false;for(const a of us)a.encore=true;fx.push({type:'lotusbloom',on:u,to:us,life:1.3,max:1.3,real:true});return true},
  skyhunt(u,t,S,dmg,crit,us,fs){
    if(!army(t,fs))return false;const l=onField().flatMap(f=>Array(f.boss?S.boss:1).fill(f)),max=2.2;let i=0;
    fx.push({type:'flock',list:l.map(f=>({f,at:.35+(i++/l.length)*1.4,side:i%2?1:-1})),max,life:max});i=0;
    for(const f of l)soon(.35+(i++/l.length)*1.4,()=>{if(!f.dead)hurt(f,dmg,crit&&f===t,u)});return true},
  starfall(u,t,S,dmg,crit,us,fs){
    if(!army(t,fs))return false;for(let n=0;n<S.hits;n++)soon(.2+n*S.every,()=>{const l=onField();if(u.dead||!l.length)return;const b=l.find(f=>f.boss),f=b&&n%3===0?b:l[Math.floor(Math.random()*l.length)],at={x:f.x,y:f.y};
      fx.push({type:'falling',...at,life:.45,max:.45});soon(.45,()=>{blast(u,at,S.r,dmg,crit&&n===0,f);nova(at,S.r,FIRE_PAL,.45)})});return true},
  firebird(u,t,S,dmg,crit,us,fs){if(!army(t,fs))return false;zones.push({id:'firebird',pet:true,stays:true,by:u,S,dmg,x:u.x,y:u.y-20,tick:.6,beat:0,life:S.time});return true},
  scourge(u,t,S,dmg,crit,us,fs){if(!army(t,fs))return false;zones.push({id:'scourge',pet:true,stays:true,by:u,S,dmg,x:W/2,y:VY/2,tick:.3,n:0,life:S.time+.2});return true},
  chromatic(u,t,S,dmg,crit,us,fs){if(!army(t,fs))return false;for(const f of onField())stun(f,S.stun);for(const a of us){a.vivid=S.more;a.vividT=S.time}fx.push({type:'chromatic',life:1.8,max:1.8,real:true});return true},
  pulse(u,t,S,dmg,crit,us){ // the only spell for those who have fallen
    const gone=units.filter(a=>a.dead);if(!gone.length&&(regroup||!(us.filter(a=>low(a)<.4).length>=Math.max(2,us.length/3))))return false;
    for(const a of gone){a.dead=false;a.hp=0;a.leap=a.hop=a.push=null}for(const a of units){const b=a.hp;a.hp=Math.min(a.maxhp,a.hp+a.maxhp*S.part);credit('heal',u,a.hp-b); // the fallen start from nothing
      fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8})}
    fx.push({type:'pulse',on:u,to:gone,life:1.4,max:1.4,real:true});return true},
  seraph(u,t,S,dmg,crit,us,fs){if(!army(t,fs)&&!us.some(a=>low(a)<.4))return false;for(const a of us)giveShield(a,a.maxhp*S.part,u);zones.push({id:'seraph',pet:true,stays:true,by:u,S,x:u.x,y:u.y-20,life:S.time});return true},
  stasis(u,t,S,dmg,crit,us,fs){if(!army(t,fs)||!fs.some(f=>us.some(a=>dist(a,f)<50)))return false;for(const f of onField())stun(f,S.time);stasisT=T+S.time;fx.push({type:'stasis',life:S.time,max:S.time});return true},
  techne(u,t,S,dmg,crit,us,fs){
    if(!army(t,fs))return false;const l=onField();for(const a of us)giveShield(a,a.maxhp*S.part*holos(u),u);fx.push({type:'techne',on:u,to:l.map(f=>({x:f.x,y:f.y})),us,life:1.1,max:1.1,real:true});soon(.3,()=>{for(const f of l)hurt(f,dmg,crit&&f===t,u)});return true},
});
const behind=(u,t,S,f)=>{const d=dist(u,t)||1,dx=(t.x-u.x)/d,dy=(t.y-u.y)/d,x=f.x-t.x,y=f.y-t.y,along=x*dx+y*dy;return f!==t&&along>-6&&along<S.len&&Math.abs(x*dy-y*dx)<14+S.wide*along/S.len}; // f stands in the widening wave behind t
// FULL RELOAD and TUNING TIME, once everything big has been used. The ability's own cooldown stays, so it can't bring itself back
function refresh(u,t,S,fs){
  const o=u.spells.filter(A=>A.id!==S.id&&!A.top),used=o.filter(A=>u.ready[A.id]>T+4);
  if(!crowd(t,fs)||used.length<2||(!u.copying&&o.some(A=>A.big&&!used.includes(A))))return false;
  u.ready=Object.fromEntries(Object.entries(u.ready).filter(([k])=>k===S.id||u.spells.some(A=>A.top&&A.id===k)));return true}
function flyPos(u){const L=u.leap,P=L.path,q=(1-L.t/L.max)*(P.length-1),i=Math.max(0,Math.min(P.length-2,Math.floor(q))),e=Math.min(1,q-i),a=P[i],b=P[i+1];return{x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e-4-Math.sin(e*3.1416)*9}} // where FLYBY is right now: it dips down at each enemy
// SPECIAL SUMMON: each of these comes twice. A second storm goes to another group, two Titans make a shield twice as big, Ifrit breathes a second time
for(const id of['carbuncle','garuda','titan','ifrit','bahamut']){const one=CAST[id];CAST[id]=(u,t,S,dmg,crit,us,fs)=>{
  const two=!u.once&&!!(u.copying?u.partner:u).passives.special;if(!one(u,t,S,id==='titan'&&two?dmg*2:dmg,crit,us,fs))return false;if(!two)return true;
  if(id==='titan')fx.push({type:'titan',x:u.x+26,y:u.y+2,life:1.1,max:1.1,real:true});
  else if(id==='ifrit')soon(.8,()=>{const l=foes.filter(f=>!f.dead),to=t.dead?nearest(u,l):t;if(!u.dead&&to)one(u,to,S,dmg,crit,units.filter(a=>!a.dead),l)});
  else if(id==='garuda'){const far=inReach(u,fs).filter(f=>dist(f,t)>S.r);one(u,far.length?far.reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m):t,S,dmg,crit,us,fs)}
  else one(u,t,S,dmg,crit,us,fs);
  return true}}
const bestLine=(u,t,S,fs)=>{let at=t,n=-1;for(const f of fs)if(f===t||reaches(u,f,S.len)){const h=line(u,f,S,fs).hits,v=h.length+(h.some(o=>o.boss)?4:0);if(v>n){n=v;at=f}}return at}; // the enemy to aim at so that a line hits the most
