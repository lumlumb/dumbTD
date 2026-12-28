// Casts one of u's abilities at t, unless it still rests from the last one. Casters and healers follow their PLAN. Everyone else uses the big
// one first when it is ready, then the others in turn. What is not worth using right now is skipped. Returns true if something was cast.
function cast(u,t,liveU,liveF){
  const us=liveU.filter(a=>!a.dead),fs=liveF.filter(f=>!f.dead);if(t.dead||u.restT>0)return false;
  const lily=S=>u.passives.lily&&!S.lilies&&u.bloom%kitOf(u,'lily').every===kitOf(u,'lily').every-1; // WHITE LILY: this spell is free
  const price=S=>lily(S)||(S.id==='kardion'&&u.passives.rock&&u.kardions%2===1)?0:(S.cost||0)*(u.graced?1-SUMMONER('grace').cut:1),arts=S=>u.arts&&S.id==='shadowbringer', // DARK ARTS
    costs=S=>u.gratis>0||(u.swift>0&&!S.top)?0:price(S),ready=S=>((u.swift>0&&!S.top)||arts(S)||!(u.ready[S.id]>T))&&charged(u,S)&&(!S.top||S.save||Math.abs(T-topAt)>=TOP_GAP);
  const go=S=>{
    const sure=!!S.mult&&!S.hits&&isFifth(u,u.hits+1); // PERFECT FORM. An ability with several hits counts them itself
    const perfect=!!S.mult&&u.perfect>0; // PICTO PERFECT
    const swift=u.swift>0&&!S.top,dark=arts(S),kind=BLADES.includes(S.id)?'sword':'spell',even=u.passives.balance&&u.bal===kind,fresh=u.passives.locked&&!u.met.has(t); // SWIFTCAST, THE BALANCE, LOCKED AND LOADED
    const crit=!!S.mult&&(sure||perfect||even||fresh||u.rageT>0||(S.heals&&!!u.foretold)||(u.passives.tuning&&u.casts%3===2)||Math.random()<critOf(u)),cost=costs(S),gift=!swift&&u.gratis>0&&price(S)>0,flower=lily(S);
    const link=S.mult&&u.linked;if(link)u.leech=link.part; // LIFELINK: this ability hits harder and heals, also when it only lands after a leap
    const seam=u.passives.seamless&&!(u.seamT>0)&&SEAMS.includes(S.id),was=u.passives.reread&&us.map(a=>a.hp+a.shield*1e3+(a.regenT||0));u.seam=seam?kitOf(u,'seamless').amp:1; // SEAMLESS STREAM
    const done=CAST[S.id](u,t,S,u.dmg*power(u)*(S.mult||0)*(link?link.amp:1)*(sure?PERFECT():crit?CRIT_MULT:1),crit,us,fs);u.leech=0;u.seam=1;if(!done)return false;
    if(seam){u.seamT=kitOf(u,'seamless').wait;fx.push({type:'seam',on:u,life:.7,max:.7,real:true})}
    if(S.mult){tally(u,crit);if(fresh){u.met.add(t);fx.push({type:'locked',on:t,life:.5,max:.5,real:true})}if(even)u.bal=null;if(crit&&u.passives.balance)u.bal=kind==='sword'?'spell':'sword'}
    if(u.passives.high)u.high=Math.min(kitOf(u,'high').most,(u.high||0)+1);
    if(was&&!regroup&&!(u.rereadT>0)&&S.id!=='nerd'&&!S.top)reread(u,S,t,us.filter((a,i)=>was[i]!==a.hp+a.shield*1e3+(a.regenT||0)));
    if(S.top){if(!S.save)topAt=T;fx.push({type:'limit',on:u,c:S.c,life:.5,max:.5,real:true})}
    else if(!regroup){if(u.encore===true)again(u,S,t);if(u.clonesT>0)shadows(u,S,t)}
    if(link){u.linked=null;const L=u.leap;if(L){const land=L.land;L.land=()=>{u.leech=link.part;land();u.leech=0}}}
    if(u.passives.chakra&&S.mult&&!S.hits)countHit(u);
    if(crit)calm(u);
    if(!(u.passives.luck&&Math.random()<.25))u.mp-=cost;
    if(perfect)u.perfect--;if(gift&&!S.free)u.gratis--;if(flower)u.lilies++;if(S.lilies)u.lilies=0;else u.bloom++;if(S.needs)u.did={};else u.did[S.id]=true;
    u.casts++;if(S.heals)u.foretold=false;if(swift||dark){if(dark)u.arts=false;else if(!--u.swift)u.swiftT=kitOf(u,'swift').wait}else u.ready[S.id]=T+S.wait;u.castAt=T;u.restT=swift?kitOf(u,'swift').rest:S.quick?S.quick:u.rageT>0||regroup?1.5:S.heals?HEAL_REST:REST;
    if(u.passives.bookworm)for(const o of u.spells)if(o!==S)u.ready[o.id]-=SUMMONER('bookworm').cut;
    if(u.passives.grace)u.graced=true; // from the first cast on: it never adds up
    if(u.passives.darkside){const D=kitOf(u,'darkside');u.darkT=8;for(const a of units)if(!a.dead&&dist(a,u)<=D.radius){a.side=D.less;a.sideT=D.time}}if(u.passives.twincast)twinCast(u,S,t);
    popup(S.name,S.c,u.x,u.y-21,{life:S.top?1.6:1,by:u,name:true});return true};
  const last=u.spells.find(S=>S.top);if(last&&ready(last)&&u.mp>=costs(last)&&(!regroup||last.heals)&&go(last))return true; // the level 100 ability comes before everything else
  const plan=PLAN[HEROES[u.hero].id];
  if(plan){
    const p=plan(u,t,us,fs);t=p.at||t;
    for(const id of p.list){const S=u.spells.find(S=>S.id===id);if(!S||!ready(S)||(regroup&&(!S.heals||S.id==='haven')))continue; // between waves only heals, and none tied to a place
      if(u.mp<costs(S)){if(S.heals||u.mp<S.cost*.6)continue;return false} // nearly enough mana for the right spell: waits for it
      if(go(S))return true}
    return false;
  }
  for(const big of u.spells.filter(S=>S.big&&!S.top).reverse())if(ready(big)&&go(big))return true;
  const list=u.spells.filter(S=>!S.big);
  for(let n=0;n<list.length;n++){const i=(u.next+n)%list.length;if(ready(list[i])&&go(list[i])){u.next=(i+1)%list.length;return true}}
  return false;
}
// What the casters and healers want to do right now: spells in order of preference, and the enemy they are for.
const low=a=>a.hp/a.maxhp,inReach=(u,fs)=>fs.filter(f=>reaches(u,f,u.range)),around=(o,fs,r)=>fs.filter(f=>reaches(o,f,r)).length;
const toughest=(u,t,fs)=>inReach(u,fs).reduce((m,f)=>f.hp>m.hp?f:m,t);
const PLAN={
  mage(u,t,us,fs){ // area spells for groups, big hits for bosses, and nothing on a lone enemy unless there is mana to spare
    const seen=inReach(u,fs),boss=seen.find(f=>f.boss),at=boss||seen.reduce((m,f)=>around(f,fs,26)>around(m,fs,26)?f:m,t),n=around(at,fs,34),list=[];
    if(boss||n>2)list.push('leylines');list.push('peridot');if(boss||n>2)list.push('meteor');
    if(boss||n>1)list.push(...owed(u));
    if(n>2&&!(at.slowT>0))list.push('ice');
    if(boss||seen.some(f=>f.hp>u.dmg*power(u)*5))list.push('thunder');
    if(boss)list.push('fire');
    if(around(at,fs,50)>2)list.push('chain');
    if(n>1||u.mp>=u.maxmp*.8)list.push('fire');
    if(n>1)list.push('chain');
    return{at,list}},
  summoner(u,t,us,fs){ // Titan just before it hurts, Ifrit for bosses and crowds, Garuda for groups, and Carbuncle whenever it is not out
    const seen=inReach(u,fs),boss=seen.find(f=>f.boss),at=boss||seen.reduce((m,f)=>around(f,fs,32)>around(m,fs,32)?f:m,t),list=[];
    const danger=us.filter(a=>worthShield(a,u.dmg*power(u)*SUMMONER('titan').mult)&&fs.some(f=>dist(a,f)<(f.boss?45:26))).length;
    if(danger>1||(danger&&boss))list.push('titan');
    if(boss||seen.length>2)list.push('binge','bahamut');
    if(boss||seen.length>2)list.push('ifrit');
    if(!zones.some(z=>z.id==='carbuncle'&&z.by===u))list.push('carbuncle');
    if(boss||around(at,fs,32)>1)list.push('garuda');
    list.push('ruin');
    return{at,list}},
  whitemage(u,t,us){ // real trouble: Blessing. Two hurt: Cure II. One badly hurt: Cure. One hurt less, or still losing health after that: Regen
    const near=us.filter(a=>dist(u,a)<=u.range).sort((a,b)=>low(a)-low(b)),q=near.length?low(near[0]):1,list=[];
    if(us.some(a=>low(a)<.35)||us.filter(a=>low(a)<.5).length>2)list.push('bless');
    if(q>.35)list.push('misery');if(q>.5&&(u.mp>=u.maxmp*.4||u.bloom%kitOf(u,'lily').every===kitOf(u,'lily').every-1))list.push('aquaveil'); // before it hurts, with mana left to heal
    if(near.filter(a=>low(a)<hurtBelow({below:.8})).length>2&&q>.3)list.push('medica');
    if(near.length>1&&low(near[1])<.65)list.push('cure2');
    list.push(...q<.5?['cure','regen']:['regen','cure'],'cure2');
    return{list}},
  scholar(u,t,us,fs){ // Ward for whoever is badly hurt, else shields first, so that there is less to heal
    const q=low(weakest(us.filter(a=>dist(u,a)<=u.range),u)),list=[];
    if(!u.gratis&&u.mp<u.maxmp*.7)list.push('nerd');
    if(us.some(a=>low(a)<.4)||us.filter(a=>low(a)<.8).length>2)list.push('twintania');
    if(q<.5)list.push('ward');
    if(q>.4&&(u.gratis||u.mp>=u.maxmp*.4))list.push('bookfair');
    if(q>.5&&fs.length>4&&u.mp>=u.maxmp*.4)list.push('expedient');
    list.push('twinward','haven');if(q<hurtBelow({below:.75}))list.push('ward');
    return{list}},
};
PLAN.astrologian=(u,t,us,fs)=>{ // reads the stars first when someone is badly hurt, so that the heal after it is a big one
  const near=us.filter(a=>dist(u,a)<=u.range),q=low(weakest(near,u)),S=u.spells[0],list=[];
  if(u.mp>=42&&(t.boss||us.some(a=>low(a)<.6)||fs.length>5))list.push('cosmo');
  if(q<.55&&!u.foretold&&!(u.ready.signal>T+1)&&u.mp>=S.cost+8)list.push('constellation');
  if(q>.4&&u.mp>=u.maxmp*.5)list.push('graviga');
  if(q>.4)list.push('earthly');
  if(q>.5&&(t.boss||fs.length>4)&&u.mp>=u.maxmp*.4)list.push('divination');
  list.push('signal');
  if(q<.9||u.mp>=u.maxmp*.6)list.push('nocturnal');
  return{at:toughest(u,t,fs),list}};
const holos=u=>(u.holosT>0?u.holos:1)*(u.seam||1); // what HOLOS does to the caster's own healing and shields
PLAN.sage=(u,t,us,fs)=>{ // shields before it hurts; the beam when it hits several or heals someone
  const list=[],rich=u.mp>=u.maxmp*.5;
  if(rich&&(t.boss||fs.length>3))list.push('holos');
  if(us.filter(a=>dist(u,a)<=u.range&&low(a)<hurtBelow({below:.85})&&!(a.regenT>0)).length>1)list.push('physis');
  list.push('haima');if(rich)list.push('panhaima');list.push('kardion');
  if(rich)list.push('prognosis','kera');else if(us.some(a=>low(a)<.6))list.push('prognosis');
  return{list}};
PLAN.pictomancer=(u,t,us,fs)=>{ // the golem for crowds and bosses, Draft for strong enemies, Water Colors when there is a group or someone to heal
  const seen=inReach(u,fs),boss=seen.find(f=>f.boss),at=boss||(u.canvas&&seen.includes(u.canvas)?u.canvas:toughest(u,t,fs)),rich=u.mp>=u.maxmp*.7,list=[];
  if((boss||fs.length>3)&&!zones.some(z=>z.id==='golem'&&z.by===u))list.push('golem');
  if(!(u.perfect>0)&&(boss||seen.length>1)&&u.mp>=u.maxmp*.5)list.push('pictoperfect'); // with mana left for the spells after it
  if(seen.length>2&&!(at.slowT>0)&&!zones.some(z=>z.id==='smudge'))list.push('smudge');
  list.push('agemog');if(boss||seen.length>1)list.push(...owed(u));
  if(boss||at.hp>u.dmg*10||rich)list.push('draft');
  if(boss||seen.length>2||us.filter(a=>low(a)<.7).length>1)list.push('colors');
  if(boss||seen.length>1||rich)list.push('doodle');
  return{at,list}};
PLAN.redmage=(u,t,us,fs)=>{ // the area spells for groups, fire for strong enemies, and little on a lone weak one: every spell brings a second one for free
  const seen=inReach(u,fs),boss=seen.find(f=>f.boss),most=r=>Math.max(...seen.map(f=>around(f,fs,r))),n=most(34),rich=u.mp>=u.maxmp*.8,list=[];
  if((boss||n>1)&&!u.gratis)list.push('impact');
  if(boss||n>2)list.push('deusvault','engarde');
  if(n>2&&!(t.slowT>0))list.push('verblizzard');
  if(boss&&!(boss.burnT>1))list.push('verfire');
  if(boss||seen.some(f=>f.hp>u.dmg*power(u)*6))list.push('verthunder');
  if(boss||seen.some(f=>line(u,f,{len:115,wide:10},fs).hits.length>1))list.push('zslash');
  if(n>1||rich)list.push('verfire');
  return{at:boss||t,list}};
const hurtBelow=S=>regroup?.95:S.below; // the share of health under which an ally gets healed: between waves there is time for smaller wounds
// Between waves the healers go on healing on the way home, with their own spells. Mana and cooldowns recover REGROUP_REST times faster, whatever the game speed, so the speed doesn't change who wins. The next wave does not wait for it.
function tend(u,dt){
  const more=dt*(REGROUP_REST-1);u.restT-=more;u.mp=Math.min(u.maxmp,u.mp+MP_REGEN*more);for(const k in u.ready)u.ready[k]-=more;
  cast(u,u,units,[])}
const crowd=(t,fs)=>!!t.boss||fs.length>=3; // enough of a fight for a big ability
// A leap: up, over and down on t, where land(point) happens; then back to where it started. Nothing can hit a hero in the air.
// where hooked enemies end up: before u, on the side they came from, with room between two of them. reelTo is counted from u, who may walk on
function inFront(u,l){
  const far=f=>18+(f.r||4)*1.5,way=f=>Math.atan2(f.y-u.y,f.x-u.x),turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));let at=l.map(way);
  if(l.length===2){const gap=turn(at[0],at[1]),need=Math.min(2,((l[0].r||4)+(l[1].r||4)+8)*1.2/Math.min(far(l[0]),far(l[1])));if(Math.abs(gap)<need){const mid=at[0]+gap/2,s=gap<0?-1:1;at=[mid-s*need/2,mid+s*need/2]}}
  l.forEach((f,i)=>f.reelTo={x:Math.cos(at[i])*far(f),y:Math.sin(at[i])*far(f)});
}
function leap(u,t,S,land){
  const L=u.leap={t:S.time,max:S.time,at:t,high:S.high,id:S.id};
  L.land=()=>{const p={x:t.x,y:t.y};land(p);u.hop={x:p.x,y:p.y,t:.35,max:.35};if(u.passives.dragonblood)u.hasteT=5};return true;
}
const line=(u,t,S,fs)=>{const d=dist(u,t)||1,dx=(t.x-u.x)/d,dy=(t.y-u.y)/d;return{dx,dy,hits:fs.filter(f=>{const x=f.x-u.x,y=f.y-u.y,along=x*dx+y*dy;return f===t||(along>=0&&along<=S.len+(f.r||4)&&Math.abs(x*dy-y*dx)<=S.wide+(f.r||4)-4)})}}; // enemies in a line from u through t
const isFull=u=>u.rageT>0||(u.maxmp?u.mp>=u.maxmp:T-u.castAt>PATIENCE),ring=(o,r,c)=>fx.push({type:'boom',x:o.x,y:o.y,r,c,life:.35,max:.35});
// area on the ground; with `on` it follows that hero
function addZone(S,at,dmg,crit,by,on=null){zones.push({id:S.id,x:at.x,y:at.y,r:S.r,life:S.life,every:S.every,tick:0,slow:S.slow||0,dmg,on,by});if(crit)popup('CRIT',C.gold,at.x,at.y-12,{life:.4,by:at});return true}
