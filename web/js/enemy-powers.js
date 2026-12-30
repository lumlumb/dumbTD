// ---- shooting enemies and the spells of the undead ----
const holdY=()=>meetY()-60; // enemies that shoot march on to here before they stop, so fights stay in the middle of the field
const mayShoot=(f,d)=>!f.shot||f.fought||f.y>=holdY()||d<30;
function foeShoot(f,t,liveU){
  const near=liveU.filter(u=>!u.dead&&reaches(f,u,f.range)),pool=f.any&&near.length&&!t.pet?shuffled(near):[t];
  for(const u of pool.slice(0,f.volley||1))shots.push({foe:true,x:f.x,y:f.y-4,t:u,dmg:hitOf(f),kind:f.shot,splash:f.splash||0,knock:f.knock,burns:f.burns,from:f,spd:FOE_SHOTS[f.shot],dx:0,dy:1})}
function foeShotLands(sh){
  if(sh.splash){for(const u of units)if(u!==sh.t&&!u.dead&&dist(u,sh.t)<=sh.splash)hurt(u,sh.dmg*.5);fx.push({type:'boom',x:sh.t.x,y:sh.t.y,r:sh.splash,c:sh.kind==='boulder'?'#c9b9a0':HEX[1],life:.25,max:.25})}
  hurt(sh.t,sh.dmg);if(sh.knock)shove(sh.t,sh.from,sh.knock);if(sh.burns)scorch(sh.t,sh.dmg*.25)}
// A hit that knocks a hero back: they slide away from whoever hit them, tanks half as far, and then can't be pushed again for a moment, so an army of giants
// doesn't carry them off. They never land behind the squares.
function shove(u,from,far){if(u.dead||u.pet||u.hero==null||u.leap||u.holyT>0||noDamage||u.steadyT>T)return;
  const d=dist(u,from)||1,n=rankOf(u)?far:far/2;u.steadyT=T+STEADY;u.push={dx:(u.x-from.x)/d,dy:(u.y-from.y)/d,left:n};fx.push({type:'dust',x:u.x,y:u.y+5,life:.35,max:.35})}
function slide(u,dt){const p=u.push,n=Math.min(p.left,SLIDE*dt);u.x=Math.max(5,Math.min(W-5,u.x+p.dx*n));u.y=Math.max(BAR+15,Math.min(VY-20,u.y+p.dy*n));u.moving=false;if((p.left-=n)<=0)u.push=null}
// Burning ground: hurts whoever stands in it every half second (once, however many fires overlap) and goes out by itself.
let fires=[];
function scorch(at,dmg,r=11,pal=FIRE_PAL){const o=fires.find(o=>!o.hole&&dist(o,at)<9);if(o){o.life=o.max;o.dmg=Math.max(o.dmg,dmg);o.r=Math.max(o.r,r);return} // it was burning already
  if(fires.length>=MOST_FIRES)fires.shift();fires.push({x:at.x,y:at.y+4,r,dmg,pal,life:FIRE_LIFE,max:FIRE_LIFE})}
let fireT=0;function burnGround(dt){
  fires=fires.filter(o=>(o.life-=dt)>0);
  for(const o of fires)if(o.pull)for(const u of units){const d=dist(o,u);if(u.dead||u.leap||u.holyT>0||noDamage||d>o.r||d<6)continue;const n=Math.min(d,o.pull*dt*(rankOf(u)?1:.5));u.x+=(o.x-u.x)/d*n;u.y+=(o.y-u.y)/d*n} // a black hole
  if((fireT-=dt)>0)return;fireT=FIRE_TICK;
  for(const u of units){if(u.dead||u.leap)continue;const d=Math.max(0,...fires.filter(o=>dist(o,u)<=o.r).map(o=>o.dmg));if(d){scorching=true;hurt(u,d);scorching=false}}}
function drawFires(){for(const o of fires){const f=Math.min(1,o.life/.8,(o.max-o.life)/.2),n=Math.round(o.r*1.1),x=Math.round(o.x),y=Math.round(o.y);
  if(o.hole){for(let i=0;i<70;i++){const p=1-(T*.7+rnd2(i))%1,a=rnd2(i+50)*6.283+T*3+(1-p)*5;spot(x+Math.cos(a)*p*o.r*f,y+Math.sin(a)*p*o.r*.75*f,p<.4?3:2,['#c58aff','#7a4fc0','#ff8ff0',WH][i%4])}
    const q=Math.round(13*f);for(let j=-q;j<=q;j++){const w=Math.round(Math.sqrt(q*q-j*j)*1.2);rect(x-w-2,y+Math.round(j*.8),w*2+4,1,'#ff8ff0')}for(let j=-q;j<=q;j++){const w=Math.round(Math.sqrt(q*q-j*j)*1.2);rect(x-w,y+Math.round(j*.8),w*2,1,'#0b0718')}continue}
  ctx.globalAlpha=.45*f;for(let j=-3;j<=3;j++){const w=Math.round(o.r*f*Math.sqrt(1-j*j/14));rect(x-w,y+j,w*2,1,o.pal[3])}ctx.globalAlpha=1;
  for(let i=0;i<n;i++){const p=(T*1.4+rnd2(i+x))%1,q=(rnd2(i*3+y)-.5)*2*o.r*f*.9;spot(x+q,y+(rnd2(i+7)-.5)*5-p*8*f,p<.4?3:2,o.pal[p<.3?1:p<.65?2:3])}}}
// graves: heaps of bones left by the skeletons of this round, the newest last. Whoever is raised drops no copper and leaves no bones, so nobody rises twice.
let graves=[];
function raiseFoe(kind,x,y){spawnFoe(kind,x);Object.assign(foes[foes.length-1],{x:Math.max(8,Math.min(W-8,x)),y:Math.max(BAR+10,Math.min(VY-20,y)),drop:0,raised:true,bones:false,born:.8});nova({x,y},9,HEX,.4)}
const raisedNow=()=>foes.filter(f=>f.raised&&!f.dead).length;
// What the caster bosses do besides shooting. Returns false when there is nothing to do yet: it tries again a moment later.
const ACTS={
  raise(f){ // the necromancer calls skeletons out of the ground around him
    const n=Math.min(6,MOST_RAISED-raisedNow());if(n<=0)return false;
    for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2;raiseFoe('skeleton',f.x+Math.cos(a)*34,f.y+Math.sin(a)*22)}
    popup('RAISE DEAD',GLOW,f.x,f.y-22,{life:1,by:f,name:true});return true},
  rise(f){ // the lich wakes the skeletons that fell in this round, right where they lie
    const n=Math.min(8,MOST_RAISED-raisedNow(),graves.length);if(n<=0)return false;
    for(const g of graves.splice(-n))raiseFoe(g.kind,g.x,g.y);
    popup('RISE AGAIN',GLOW,f.x,f.y-22,{life:1,by:f,name:true});return true},
  chill(f,liveU){ // the lich: ice gathers under a hero and bursts a moment later
    const l=liveU.filter(u=>!u.dead&&reaches(f,u,f.range+20));if(!l.length)return false;
    const u=l[Math.floor(Math.random()*l.length)],at={x:u.x,y:u.y},R=30;fx.push({type:'chill',...at,r:R,life:1.2,max:1.2});
    soon(1.2,()=>{nova(at,R,COMET,.5);for(const a of units)if(!a.dead&&dist(a,at)<=R)hurt(a,hitOf(f)*1.6)});
    popup('GRAVE FROST',COLD,f.x,f.y-22,{life:1,by:f,name:true});return true},
  pound(f,liveU){ // the two-headed giant: both fists on the ground, everyone around him flies back
    const l=liveU.filter(u=>!u.dead&&dist(u,f)<=58);if(!l.length)return false;
    for(const u of l){hurt(u,hitOf(f)*1.5);shove(u,f,30)}
    fx.push({type:'quake',x:f.x,y:f.y+12,r:58,c:['#e9dcc0','#8d6a4c'],life:.5,max:.5});shout(f,'GROUND POUND','#e9dcc0');return true},
  avalanche(f,liveU){return bombard(f,liveU,{n:4,r:24,mult:1,knock:14,c:[COLD,WH],pal:COMET,name:'AVALANCHE'})}, // the giant king: ice comes down on several heroes
  howl(f){return call(f,['wolf','wolf','winterwolf'],6,'CALL OF THE PACK',COLD)},
  shards(f,liveU){return bombard(f,liveU,{n:5,r:20,mult:.9,c:['#e08aff','#ffe0ff'],pal:['#ffe0ff','#e08aff','#a84fd8','#4a4168'],name:'CRYSTAL RAIN'})}, // the crystal golem
  skin(f){if(!worthShield(f,f.maxhp*.08))return false;giveShield(f,f.maxhp*.08);nova(f,26,['#ffe0ff','#e08aff','#a84fd8','#4a4168'],.6);shout(f,'CRYSTAL SKIN','#e08aff');return true},
  elements(f,liveU){ // the elemental lord goes through fire, wind, ice and earth in turn
    const n=f.turn||0,near=liveU.filter(u=>!u.dead&&dist(u,f)<=120);if(!near.length)return false;
    const done=[()=>bombard(f,liveU,{n:4,r:22,mult:1.3,c:['#ff7a3d',C.gold],pal:FIRE_PAL,name:'FIRE'}),
      ()=>{for(const u of near){hurt(u,hitOf(f)*.6);shove(u,{x:u.x,y:u.y-1},34)}fx.push({type:'gale',x:f.x,y:f.y,life:.7,max:.7,real:true});shout(f,'WIND','#8fdccb');return true},
      ()=>ACTS.chill(f,liveU),
      ()=>{giveShield(f,f.maxhp*.06);nova(f,28,CLAY,.6);shout(f,'EARTH','#d9a066');return true}][n%4]();
    if(done)f.turn=n+1;return done},
  rockets(f,liveU){return bombard(f,liveU,{n:6,r:20,mult:1.4,wait:1.1,knock:8,c:['#ff5a5f',C.gold],pal:FIRE_PAL,name:'ROCKET BARRAGE'})}, // the mech
  lightning(f,liveU){ // the emperor: a bolt that jumps from hero to hero
    const l=shuffled(liveU.filter(u=>!u.dead&&reaches(f,u,120))).slice(0,5);if(!l.length)return false;
    fx.push({type:'bolt',pts:[{x:f.x+18,y:f.y-14},...l.map(u=>({x:u.x,y:u.y}))],c:'#e08aff',life:.45,max:.45,real:true});
    for(const u of l)hurt(u,hitOf(f)*1.5);shout(f,'THUNDER LAW','#e08aff');return true},
  arms(f){return call(f,['trooper','rifleman'],6,'TO ARMS',C.gold)},
  barrier(f){if(!worthShield(f,f.maxhp*.07))return false;giveShield(f,f.maxhp*.07);nova(f,30,['#ffe0ff','#e08aff','#8a46b8','#4a4168'],.6);shout(f,'BARRIER','#e08aff');return true},
  ride(f,liveU){ // the hellhound rider charges through to the hero furthest away and leaves a burning track
    const l=liveU.filter(u=>!u.dead&&dist(u,f)<150);if(!l.length)return false;
    const t=l.reduce((a,b)=>dist(b,f)>dist(a,f)?b:a),d=dist(t,f)||1;f.dash={dx:(t.x-f.x)/d,dy:(t.y-f.y)/d,left:d+14,met:new Set(),lay:0};shout(f,'HELL RIDE','#ff7a3d');return true},
  hellfire(f,liveU){return bombard(f,liveU,{n:5,r:22,mult:1,burn:true,c:['#ff5a3d',C.gold],pal:FIRE_PAL,name:'HELLFIRE'})},
  legion(f){return call(f,['imp','imp','hound'],7,'LEGION','#ff7a3d')},
  souls(f,liveU){ // the demon prince drinks the life of three heroes
    const l=shuffled(liveU.filter(u=>!u.dead&&reaches(f,u,100))).slice(0,3);if(!l.length)return false;
    for(const u of l){hurt(u,hitOf(f)*.9);fx.push({type:'drain',x:u.x,y:u.y,to:{x:f.x,y:f.y},life:.7,max:.7})}
    healUp(f,f.maxhp*.008*l.length);shout(f,'SOUL DRAIN','#ff6b81');return true},
  verdict(f,liveU){return bombard(f,liveU,{n:4,r:22,mult:1.2,knock:10,c:['#c58aff','#f0d080'],pal:['#f0e2ff','#c58aff','#7a4fc0','#241f3c'],name:'DARK VERDICT'})}, // the corrupted paladin
  blessing(f){ // he still protects those around him, only it is the wrong side now
    const l=foes.filter(o=>!o.dead&&dist(o,f)<=95&&worthShield(o,o.maxhp*(o===f?.06:.35)));if(l.length<4&&!l.includes(f))return false;
    for(const o of l){giveShield(o,o.maxhp*(o===f?.06:.35))}nova(f,60,['#fff3c4','#f0d080','#b8923f','#5a2a7c'],.6);shout(f,'FALLEN BLESSING','#f0d080');return true},
  hole(f,liveU){ // the void queen opens a hole where most heroes stand; it drags everyone in
    const l=liveU.filter(u=>!u.dead&&reaches(f,u,130));if(!l.length)return false;const near=u=>l.filter(o=>dist(o,u)<60).length,t=l.reduce((a,b)=>near(b)>near(a)?b:a);
    fires.push({hole:true,x:t.x,y:t.y,r:62,pull:34,dmg:hitOf(f)*.28,life:3.2,max:3.2});shout(f,'BLACK HOLE','#c58aff');return true},
  brood(f){return call(f,['voidling'],7,'BROOD','#ff8ff0')},
  blink(f,liveU){ // she steps through the void to another place
    if(!f.fought)return false;const u=liveU.filter(u=>!u.dead)[0];if(!u)return false;const PAL=['#ffe0ff','#ff8ff0','#7a4fc0','#130e2c'];nova(f,24,PAL,.4);
    f.x=60+Math.random()*(W-120);f.y=Math.max(BAR+45,Math.min(meetY()+10,f.y-20+Math.random()*50));nova(f,24,PAL,.4);return true},
  dive(f,liveU){ // a wyvern dives through the heroes
    const l=liveU.filter(u=>!u.dead&&dist(u,f)<150);if(!l.length)return false;
    const t=l[Math.floor(Math.random()*l.length)],d=dist(t,f)||1;f.dash={dx:(t.x-f.x)/d,dy:(t.y-f.y)/d,left:d+10,met:new Set(),lay:f.burns?0:1e9};shout(f,'DIVE','#ff9d4d');return true},
  gust(f,liveU){const l=liveU.filter(u=>!u.dead&&dist(u,f)<=95);if(!l.length)return false;
    for(const u of l){hurt(u,hitOf(f)*.5);shove(u,f,26)}fx.push({type:'gale',x:f.x,y:f.y,life:.6,max:.6,real:true});shout(f,'GUST','#d8f5ee');return true},
  fury(f){ // the second wyvern when the first has fallen, the ancient dragon at half its health
    if(f.mad||(f.twin?foes.some(o=>o!==f&&o.twin&&!o.dead):f.hp>f.maxhp*.5))return false;
    f.mad=true;f.cd*=.7;nova(f,f.r+16,FIRE_PAL,.7);shout(f,'FURY','#ff5a5f');return true},
  inferno(f,liveU){ // the ancient dragon draws breath, and a moment later everything in front of him burns
    const l=liveU.filter(u=>!u.dead&&dist(u,f)<=170);if(!l.length)return false;
    const cone=t=>{const d=dist(t,f)||1;return{x:f.x,y:f.y,dx:(t.x-f.x)/d,dy:(t.y-f.y)/d,len:180,wide:.2}},n=t=>{const c=cone(t);return l.filter(u=>inCone(c,u)).length},t=l.reduce((a,b)=>n(b)>n(a)?b:a),c=cone(t);
    fx.push({type:'aim',...c,life:1.3,max:1.3});soon(1.3,()=>{if(f.dead)return;fx.push({type:'breath',...c,big:true,life:.8,max:.8,real:true});
      for(const u of units)if(!u.dead&&inCone(c,u))hurt(u,hitOf(f)*1.9);for(let i=40;i<c.len;i+=26){const x=c.x+c.dx*i,y=c.y+c.dy*i;if(x>4&&x<W-4&&y<VY-14&&y>BAR+10)scorch({x,y},hitOf(f)*.25,13)}});
    shout(f,'INFERNO','#ff7a3d');return true},
  skyfire(f,liveU){return bombard(f,liveU,{n:6,r:22,mult:1.1,burn:true,far:170,c:['#ff7a3d','#fff0a8'],pal:FIRE_PAL,name:'FALLING SKY'})},
  wingbeat(f,liveU){const l=liveU.filter(u=>!u.dead&&dist(u,f)<=130);if(!l.length)return false;
    for(const u of l){hurt(u,hitOf(f)*.7);shove(u,{x:u.x*.5+f.x*.5,y:f.y-30},40)}fx.push({type:'gale',x:f.x,y:f.y,life:.8,max:.8,real:true});shout(f,'WINGBEAT','#e8e0dc');return true},
  hatch(f){return call(f,['whelp'],6,'THE BROOD WAKES','#ff9d4d')},
};
const shout=(f,t,c)=>popup(t,c,f.x,f.y-(f.img.height>>1)-8,{life:1,by:f,name:true});
function call(f,kinds,n,name,c){ // helpers climb out of the ground around the boss
  n=Math.min(n,MOST_RAISED-raisedNow());if(n<=0)return false;
  for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2;raiseFoe(kinds[i%kinds.length],f.x+Math.cos(a)*40,f.y+Math.sin(a)*24)}
  shout(f,name,c);return true}
function bombard(f,liveU,S){ // n heroes in reach get a warning circle under their feet; S.wait seconds later it hits everyone who is still inside
  const l=shuffled(liveU.filter(u=>!u.dead&&reaches(f,u,S.far||110))).slice(0,S.n),wait=S.wait||1.2;if(!l.length)return false;
  for(const u of l){const at={x:u.x,y:u.y};fx.push({type:'mark',...at,r:S.r,c:S.c,life:wait,max:wait});
    soon(wait,()=>{nova(at,S.r,S.pal,.5);for(const a of units)if(!a.dead&&dist(a,at)<=S.r){hurt(a,hitOf(f)*S.mult);if(S.knock)shove(a,at,S.knock)}if(S.burn)scorch(at,hitOf(f)*.3,S.r*.75,S.pal)})}
  shout(f,S.name,S.c[0]);return true}
const inCone=(c,u)=>{const x=u.x-c.x,y=u.y-c.y,a=x*c.dx+y*c.dy;return a>0&&a<=c.len&&Math.abs(x*c.dy-y*c.dx)<=8+a*c.wide};
function breathe(f,t){ // a dragon's fire: everyone in the cone towards its target
  const d=dist(t,f)||1,c={x:f.x,y:f.y,dx:(t.x-f.x)/d,dy:(t.y-f.y)/d,len:f.breath,wide:.25};hurt(t,hitOf(f));
  for(const u of units)if(u!==t&&!u.dead&&inCone(c,u))hurt(u,hitOf(f)*.7);fx.push({type:'breath',...c,big:!!f.boss,life:.45,max:.45})}
function act(f,dt,liveU){if(f.y<BAR+40)return;for(const k in f.acts)if((f.actT[k]-=dt)<=0)f.actT[k]=ACTS[k](f,liveU)?f.acts[k]:.5}
// A shield takes damage before health does. It has no timer: it stays until it is broken or the round ends. A new one tops up the old one
// instead of adding to it, so the bigger of the two counts. by: the hero whose heal or shield it is, for the meter. worthShield: enough of it is gone for a new shield of size v.
const giveShield=(a,v,by=a)=>{v*=(a.boost||1)*(a.minneT>0?a.minne:1);if(v>a.shield){a.shield=v;a.shieldBy=by}},worthShield=(a,v)=>a.shield<v*.5;
const bulwark=u=>{const p=(u.copying?u.partner:u).passives.bulwark;return p?kitOf(u.copying?u.partner:u,'bulwark').amp:1}; // STRONG WARDS: the scholar's own shields, copied ones too
const healUp=(a,v,by=a)=>{const had=a.hp;a.hp=Math.min(a.maxhp,a.hp+v*(a.minneT>0?a.minne:1));if(!a.img)credit('heal',by,a.hp-had)}; // NATURE'S MINNE
// what the timed effects and passives do to a hero's damage and speed
const power=u=>(u.passives.lastrage?1+kitOf(u,'lastrage').gain*(1-u.hp/u.maxhp):1)*(u.darkT>0?1.2:1)*(u.songT>0?1.25:1)*boons(u);
const haste=u=>(u.hasteT>0?1.5:1)*((u.heatT>0?2:1)+(u.hyperT>0?u.hyper:0))*(u.rageT>0?1.3:1)*tempo(u);
