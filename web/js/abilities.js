// One function per ability id: does it and returns true, or returns false when it is not worth casting now. us and fs are the living heroes and enemies.
// Group attacks wait for two or more enemies, or a boss, but not longer than PATIENCE seconds.
const CAST={
  bloodwhetting(u,t,S,dmg,crit,us,fs){ // for the allies with the least health among those with an enemy close by, and for the warrior too
    const near=a=>Math.min(...fs.map(f=>dist(a,f))),l=us.filter(a=>a!==u&&near(a)<45);if(!l.length&&near(u)>=45)return false;
    const to=l.sort((a,b)=>a.hp-b.hp||near(a)-near(b)).slice(0,S.most);if(!to.length)to.push(u);
    for(const a of to){a.whet=S.less;a.whetT=S.time;fx.push({type:'bloodwhetting',from:u,on:a,life:.8,max:.8,real:true})}
    for(const o of new Set([u,...to])){o.steal=S.steal;o.stealT=S.time;o.stealBy=u}return true},
  cleave(u,t,S,dmg,crit,us,fs){ // whoever it hits does less damage for a while
    const d=dist(u,t)||1,hits=fs.filter(f=>reaches(u,f,S.reach)&&(f===t||(f.x-u.x)*(t.x-u.x)/d+(f.y-u.y)*(t.y-u.y)/d>=0));
    if(hits.length<2&&!t.boss&&!isFull(u))return false;
    hits.forEach(f=>{f.meek=S.meek;f.meekT=S.time;hurt(f,dmg,crit&&f===t,u)});fx.push({type:'slash',x:u.x,y:u.y,a:Math.atan2(t.y-u.y,t.x-u.x),r:S.reach,life:.25,max:.25});return true},
  whirl(u,t,S,dmg,crit,us,fs){return(isFull(u)||!!t.boss||fs.filter(f=>reaches(u,f,S.r)).length>=2)&&addZone(S,u,dmg,crit,u,u.copying?null:u)}, // a copied one stays where it began
  shield(u,t,S,dmg,crit,us,fs){ // only when someone nearby who lacks a good shield has an enemy close
    const near=us.filter(a=>dist(a,u)<=S.radius);
    if(!near.some(a=>worthShield(a,u.maxhp*S.part)&&fs.some(f=>dist(a,f)<30)))return false;
    near.forEach(a=>giveShield(a,u.maxhp*S.part,u));ring(u,S.radius,S.c);return true},
  heal(u,t,S,dmg,crit,us){
    const a=lowest(us.filter(a=>low(a)<S.below));if(!a)return false;
    healUp(a,u.maxhp*S.part,u);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8});return true},
  cure(u,t,S,dmg,crit,us){ // the crit doubles the heal
    const need=us.filter(a=>dist(u,a)<=u.range&&low(a)<hurtBelow(S)&&(low(a)<.35||a.maxhp-a.hp>=dmg*.5));if(!need.length)return false; // not for a scratch
    const a=lowest(need);
    healUp(a,dmg,u);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8});return true},
  regen(u,t,S,dmg,crit,us){ // the ally with the least health of those who are hurt and don't have it yet
    const need=us.filter(a=>dist(u,a)<=u.range&&!(a.regenT>0)&&low(a)<hurtBelow(S)&&(low(a)<.35||a.maxhp-a.hp>=dmg*S.time*.3));if(!need.length)return false;
    const a=lowest(need);a.regen=dmg;a.regenT=S.time;a.regenBy=u;ring(a,12,S.c);return true},
  cure2(u,t,S,dmg,crit,us){ // for two who both need it, or when one is about to fall
    const two=us.filter(a=>dist(u,a)<=u.range&&isHurt(a)).sort((a,b)=>a.hp-b.hp).slice(0,2);
    if(!two.length||(low(two[0])>=.35&&!(two.length>1&&two.every(a=>low(a)<hurtBelow(S)&&a.maxhp-a.hp>=dmg*.35))))return false;
    for(const a of two){healUp(a,dmg,u);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8});ring(a,12,S.c)}return true},
  holy(u,t,S,dmg,crit){return addZone(S,u,dmg,crit,u)},
  rain(u,t,S,dmg,crit,us,fs){return(isFull(u)||!!t.boss||fs.filter(f=>dist(f,t)<=S.r).length>=2)&&addZone(S,t,dmg,crit,u)},
  focus(u,t,S,dmg,crit,us,fs){t=toughest(u,t,fs);shots.push({x:u.x,y:u.y-4,t,dmg,crit,by:u,kind:'focus',c:S.c,spd:260,dx:0,dy:-1});return true},
  spread(u,t,S,dmg,crit,us,fs){
    if(!isFull(u)&&!t.boss&&fs.filter(f=>reaches(u,f,u.range)).length<2)return false;
    for(let i=0;i<S.arrows;i++){const a=Math.atan2(t.y-u.y,t.x-u.x)+(i-(S.arrows-1)/2)*S.spread;shots.push({x:u.x,y:u.y-4,free:u.range+15,dmg,crit,by:u,kind:'arrow',spd:170,dx:Math.cos(a),dy:Math.sin(a)})}return true},
  fire(u,t,S,dmg,crit){shots.push({x:u.x,y:u.y-4,t,dmg,crit,by:u,kind:'fire',c:S.c,splash:S.splash,spd:110,dx:0,dy:-1});return true},
  chain(u,t,S,dmg,crit,us,fs){
    const pts=[{x:u.x+5,y:u.y-8}],hit=[];
    for(let o=t;o&&hit.length<=S.jumps;){hit.push(o);pts.push({x:o.x,y:o.y});const near=fs.filter(f=>!hit.includes(f)&&reaches(o,f,S.jump));o=nearest(o,near)}
    hit.forEach((f,i)=>hurt(f,dmg*S.fade**i,crit&&!i,u));fx.push({type:'bolt',x:u.x,y:u.y,pts,c:S.c,life:.3,max:.3});return true},
  ice(u,t,S,dmg,crit){return addZone(S,t,dmg,crit,u)},
  blackest(u,t,S,dmg,crit,us,fs){ // for the allies with the least health among those with an enemy close by, herself included
    const near=a=>Math.min(...fs.map(f=>dist(a,f))),l=us.filter(a=>near(a)<45);if(!l.length)return false;
    const v=a=>a.maxhp*S.part*winged(u),on=l.filter(a=>worthShield(a,v(a))).sort((a,b)=>a.hp-b.hp||near(a)-near(b)).slice(0,S.most);if(!on.length)return false;
    for(const a of on){giveShield(a,v(a),u);if(u.passives.darkarts)a.night=u;fx.push({type:'blackest',on:a,life:.9,max:.9,real:true})}return true},
  drain(u,t,S,dmg,crit){ // saved for when she is hurt, but not for too long
    if(u.hp>=u.maxhp*.9&&!isFull(u))return false;
    const got=Math.min(dmg*(u.deals||1),t.hp);hurt(t,dmg,crit,u);healUp(u,got*S.part);fx.push({type:'drain',x:t.x,y:t.y,to:u,life:.6,max:.6});return true},
  oblation(u,t,S,dmg,crit,us,fs){ // for those in most danger, herself included: the least health among those with an enemy close by
    const near=a=>Math.min(...fs.map(f=>dist(a,f))),l=us.filter(a=>!(a.oblT>0)&&near(a)<45).sort((a,b)=>a.hp-b.hp||near(a)-near(b)).slice(0,S.most);if(!l.length)return false;
    for(const a of l){a.obl=S.less;a.oblT=S.time;fx.push({type:'oblation',from:{x:u.x,y:u.y},on:a,life:.9,max:.9,real:true})}return true},
  // ---- the big level 50 abilities ----
  beast(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;
    u.rageT=S.time;u.ready={};blast(u,u,S.r,dmg,crit,t);nova(u,S.r,RAGE);return true},
  blades(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;const at={x:t.x,y:t.y};
    fx.push({type:'swords',...at,r:S.r,life:.8,max:.8,real:true});
    soon(.6,()=>{blast(u,at,S.r,dmg,crit,t);for(const a of units)if(!a.dead&&isHurt(a)){healUp(a,a.maxhp*S.part,u);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8})}});return true},
  song(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;
    us.forEach(a=>{a.songT=S.time});fx.push({type:'song',on:u,life:1,max:1,real:true});return true},
  meteor(u,t,S,dmg,crit,us,fs){
    if(!t.boss&&fs.filter(f=>reaches(t,f,S.r)).length<3)return false;const at={x:t.x,y:t.y};
    fx.push({type:'meteor',...at,r:S.r,life:1.2,max:1.2});soon(1.2,()=>{blast(u,at,S.r,dmg,crit,t);nova(at,S.r,FIRE_PAL,.8)});return true},
  shadow(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;
    blast(u,u,S.r,dmg,crit,t);nova(u,S.r,DARK,.8);summon('shadow',u,S,-12);return true},
  bless(u,t,S,dmg,crit,us){ // for an emergency: someone is badly hurt
    const a=weakest(us,u);if(a.hp/a.maxhp>=S.below)return false;
    us.forEach(o=>{healUp(o,o.maxhp*(o===a?S.main:S.part),u);fx.push({type:'petals',on:o,main:o===a,life:1,max:1,real:true})});return true},
  star(u,t,S,dmg,crit,us,fs){
    return crowd(t,fs)&&leap(u,t,S,p=>{blast(u,p,S.r,dmg,crit,t);nova(p,S.r,COMET,.8)})},
  barrel(u,t,S,dmg,crit,us,fs){
    if(!t.boss&&fs.filter(f=>reaches(u,f,S.r)).length<3)return false;
    const at=u.copying?{x:u.x,y:u.y}:u;blast(u,at,S.r,dmg,crit,t);nova(at,S.r*.7,GUN,.5);soon(.7,()=>{if(u.dead)return;blast(u,at,S.r,dmg,crit,t);nova(at,S.r,GUN,.7)});return true},
  robot(u,t,S,dmg,crit,us,fs){return crowd(t,fs)&&summon('robot',u,S,12,dmg)},
  twintania(u,t,S,dmg,crit,us,fs){return crowd(t,fs)&&us.some(a=>a.hp<a.maxhp*.9)&&summon('twintania',u,S,14,dmg)},
  // ---- dragoon ----
  jump(u,t,S,dmg,crit){return leap(u,t,S,p=>{const near=foes.filter(f=>f!==t&&!f.dead&&reaches(p,f,S.r));hurt(t,dmg,crit,u);for(const f of near)hurt(f,dmg*S.share,false,u);fx.push({type:'slam',...p,life:.3,max:.3});nova(p,S.r,COMET,.35)})},
  harpoon(u,t,S,dmg,crit,us,fs){ // the furthest ones the chains can reach, a boss before anyone else
    const l=fs.filter(f=>f.y>BAR+6&&!f.reel&&reaches(u,f,S.len)).sort((a,b)=>!!b.boss-!!a.boss||dist(u,b)-dist(u,a)),at=l[0];if(!at||(!at.boss&&dist(u,at)<30&&!isFull(u)))return false;
    const hooked=l.slice(0,S.most),passed=new Set();u.face=at;
    for(const h of hooked){for(const f of line(u,h,{len:dist(u,h),wide:S.wide},fs).hits)if(!hooked.includes(f))passed.add(f);fx.push({type:'harpoon',from:u,on:h,life:.7,max:.7})}
    for(const h of hooked){if(h.boss)hurt(h,dmg,crit,u);else{h.reel=u;h.reelHit={dmg,crit,stun:S.stun}}}inFront(u,hooked.filter(h=>h.reel)); // the hit comes when they arrive, or it would kill them before they move
    for(const f of passed)hurt(f,dmg*S.share,false,u);return true},
  dive(u,t,S,dmg,crit,us,fs){
    return(isFull(u)||!!t.boss||fs.filter(f=>reaches(t,f,S.r)).length>=2)&&leap(u,t,S,p=>{blast(u,p,S.r,dmg,crit,t);nova(p,S.r,FIRE_PAL,.35)})},
  // ---- monk ----
  palm(u,t,S,dmg,crit){
    const d=dist(u,t)||1;hurt(t,dmg,crit,u);fx.push({type:'palm',x:t.x,y:t.y,dx:(t.x-u.x)/d,dy:(t.y-u.y)/d,life:.55,max:.55});return true},
  flurry(u,t,S,dmg,crit){ // every punch counts as a hit and can crit on its own
    if(crit)dmg/=CRIT_MULT;
    for(let n=0;n<S.hits;n++)soon(n*.12,()=>{if(u.dead||t.dead)return;const sure=countHit(u),c=sure||Math.random()<critOf(u);u.anim=.1;u.face=t;hurt(t,dmg*(sure?PERFECT():c?CRIT_MULT:1),c,u);fx.push({type:'punch',x:t.x+(rnd2(n+T)-.5)*12,y:t.y+(rnd2(n*3+T)-.5)*12,big:c,life:.25,max:.25})});return true},
  mantra(u,t,S,dmg,crit,us,fs){
    if(!isFull(u)&&!t.boss&&fs.filter(f=>reaches(u,f,S.r)).length<2)return false;
    blast(u,u,S.r,dmg,crit,t);for(const a of units)if(!a.dead&&dist(a,u)<=S.radius){a.clap=S.faster;a.clapT=S.time}
    fx.push({type:'mantra',on:u.copying?{x:u.x,y:u.y}:u,r:S.r,life:.8,max:.8});return true},
  dragonkick(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;
    const d=dist(u,t)||1,dx=(t.x-u.x)/d,dy=(t.y-u.y)/d,at={x:t.x,y:t.y},near=fs.filter(f=>reaches(at,f,S.r));
    for(const f of near){hurt(f,f===t?dmg:dmg*S.rest,crit&&f===t,u);if(!f.dead){const p=f.boss?S.push/4:S.push;f.x=Math.max(5,Math.min(W-5,f.x+dx*p));f.y=Math.max(BAR-6,Math.min(VY-3,f.y+dy*p))}}
    fx.push({type:'dragonkick',...at,dx,dy,life:.8,max:.8,real:true});nova(at,S.r,FIRE_PAL,.5);return true},
  // ---- gunbreaker ----
  burst(u,t,S,dmg,crit,us){ // the crystals that fly off cover the allies around him
    const at={x:t.x,y:t.y},r=S.r+(t.r||4)-4;blast(u,t,S.r,dmg,crit,t);for(const a of us)if(dist(a,u)<=S.radius){giveShield(a,u.maxhp*S.part,u);ring(a,9,S.c)}
    fx.push({type:'claw',on:at,n:0,c:WH,life:.25,max:.25},{type:'crystals',...at,r,life:.7,max:.7,real:true});return true},
  crystalcover(u,t,S,dmg,crit,us){ // a healing shot for the hurt ally with the least health. Enemies leave them alone for a while, see seen in battle.js
    const a=lowest(us.filter(a=>low(a)<S.below));if(!a)return false;
    healUp(a,a.maxhp*S.part,u);if(a!==u)a.hideT=S.time; // he does not hide himself: that would send everyone to the others
    fx.push({type:'crystalcover',from:{x:u.x,y:u.y-4},on:a,life:.8,max:.8,real:true});return true},
  fang(u,t,S,dmg,crit){ // three cuts, each stronger than the last. Those around the target get a share of each
    [1,1.4,1.9].forEach((m,n)=>soon(n*.2,()=>{if(u.dead||t.dead)return;for(const f of foes)if(f!==t&&!f.dead&&reaches(t,f,S.r))hurt(f,dmg*m*S.splash,false,u);hurt(t,dmg*m,crit&&n===2,u);
      fx.push({type:'claw',on:t,n,c:S.c,life:.3,max:.3},{type:'boom',x:t.x,y:t.y,r:S.r,c:S.c,life:.2,max:.2})}));return true},
  iron(u,t,S,dmg,crit,us){if(u.hp>=u.maxhp*S.below)return false; // the ally with the least health gets a share of it
    u.guard=S.guard;u.guardT=S.time;u.regen=u.maxhp*S.part;u.regenT=S.time;u.regenBy=u;ring(u,14,S.c);
    const a=lowest(us.filter(a=>a!==u&&isHurt(a)));if(a){a.guard=1-(1-S.guard)*S.share;a.guardT=S.time;a.regen=Math.max(a.regenT>0?a.regen:0,a.maxhp*S.part*S.share);a.regenT=S.time;a.regenBy=u;ring(a,14,S.c)}return true},
  // ---- machinist ----
  drill(u,t,S,dmg,crit,us,fs){t=toughest(u,t,fs);shots.push({x:u.x,y:u.y-4,t,dmg,crit,by:u,kind:'drill',spd:230,dx:0,dy:-1});return true},
  scatter(u,t,S,dmg,crit,us,fs){
    const d=dist(u,t)||1,dx=(t.x-u.x)/d,dy=(t.y-u.y)/d,hits=fs.filter(f=>{const q=dist(u,f)||1;return reaches(u,f,S.reach)&&((f.x-u.x)*dx+(f.y-u.y)*dy)/q>.75});
    if(!hits.length)return false;
    hits.forEach(f=>{hurt(f,dmg,crit&&f===t,u);if(!f.boss&&!f.dead){const q=dist(u,f)||1;f.x=Math.max(5,Math.min(W-5,f.x+(f.x-u.x)/q*S.push));f.y=Math.max(BAR-6,Math.min(VY-3,f.y+(f.y-u.y)/q*S.push))}});
    fx.push({type:'cone',x:u.x,y:u.y-3,a:Math.atan2(dy,dx),r:S.reach,life:.3,max:.3});return true},
  bomb(u,t,S,dmg,crit){if(t.bomb||(!t.boss&&t.hp<dmg&&!isFull(u)))return false;t.bomb={t:S.time,by:u,dmg,crit,sum:0,part:S.part,r:S.r};return true},
  // ---- scholar ----
  ward(u,t,S,dmg,crit,us){
    const v=dmg*bulwark(u),need=us.filter(a=>dist(u,a)<=u.range&&low(a)<hurtBelow(S)&&(worthShield(a,v)||low(a)<.35||a.maxhp-a.hp>=dmg*S.heal*.5));if(!need.length)return false; // with a good shield only for real wounds
    const a=lowest(need);healUp(a,dmg*S.heal,u);giveShield(a,v,u);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8});return true},
  twinward(u,t,S,dmg,crit,us,fs){ // the two with the least health among those with an enemy close by
    const v=dmg*bulwark(u),near=a=>Math.min(...fs.map(f=>dist(a,f))),two=us.filter(a=>dist(u,a)<=u.range&&near(a)<45).sort((a,b)=>a.hp-b.hp||near(a)-near(b)).slice(0,2);
    if(!two.some(a=>worthShield(a,v)))return false;
    for(const a of two){giveShield(a,v,u);fx.push({type:'kardion',on:a,life:.7,max:.7,real:true})}return true},
  haven(u,t,S,dmg,crit,us){
    const a=lowest(us.filter(a=>low(a)<S.below));if(!a||us.filter(o=>dist(o,a)<=S.r).length<2||zones.some(z=>z.id==='haven'))return false;
    zones.push({id:'haven',x:a.x,y:a.y,r:S.r,life:S.life,heal:dmg,by:u});return true},
};
Object.assign(CAST,{
  // ---- reaper ----
  slice(u,t,S,dmg,crit,us,fs){
    const d=dist(u,t)||1,hits=fs.filter(f=>reaches(u,f,S.reach)&&(f===t||(f.x-u.x)*(t.x-u.x)/d+(f.y-u.y)*(t.y-u.y)/d>=0));
    if(hits.length<2&&!t.boss&&!isFull(u)&&!u.echo)return false;
    hits.forEach(f=>hurt(f,dmg,crit&&f===t,u));fx.push({type:'reap',x:u.x,y:u.y,r:S.reach,a:Math.atan2(t.y-u.y,t.x-u.x)-1.6,life:.35,max:.35});return true},
  souldrain(u,t,S,dmg,crit){
    if(u.hp>=u.maxhp*.9&&!t.boss&&!isFull(u)&&!u.echo)return false;
    healUp(u,hurt(t,dmg,crit,u)*S.part);fx.push({type:'drain',x:t.x,y:t.y,to:u,pal:['#3fd6a0','#c9ffe9'],life:.6,max:.6});return true},
  circle(u,t,S,dmg,crit,us){
    const near=us.filter(a=>dist(a,u)<=S.radius);if(!u.echo&&(near.length<2||u.circleT>0))return false;
    near.forEach(a=>{a.circleT=Math.max(0,a.circleT||0)+S.time});fx.push({type:'circle',on:u,r:S.radius,life:.9,max:.9,real:true});return true}, // a second time (CRIMSON LOTUS) makes it last twice as long
  communio(u,t,S,dmg,crit,us,fs){
    if(!u.echo&&!t.boss&&fs.filter(f=>reaches(t,f,S.r)).length<3)return false;
    blast(u,t,S.r,dmg,crit,t);nova(t,S.r,SOUL,.8);fx.push({type:'reap',x:t.x,y:t.y,r:S.r,a:0,big:true,life:.8,max:.8,real:true});return true},
  // ---- summoner ----
  carbuncle(u,t,S){fx.push({type:'glyph',x:u.x+13,y:u.y+3,r:9,c:S.c,life:.6,max:.6,real:true});return summon('carbuncle',u,S,sideOf('carbuncle',u,[13,-13,26,-26]))},
  garuda(u,t,S,dmg,crit){fx.push({type:'glyph',x:t.x,y:t.y,r:S.r*.6,c:S.c,life:.6,max:.6,real:true});return addZone(S,t,dmg,crit,u)},
  titan(u,t,S,dmg,crit,us,fs){ // for the two with the least health, first of all those with an enemy close by
    const safe=a=>!fs.some(f=>dist(a,f)<45);[...us].sort((a,b)=>safe(a)-safe(b)||a.hp-b.hp).slice(0,S.most).forEach(a=>{giveShield(a,dmg,u);fx.push({type:'rocks',on:a,life:.7,max:.7,real:true})});
    fx.push({type:'titan',x:u.x-26,y:u.y+2,life:1.1,max:1.1,real:true});return true},
  ifrit(u,t,S,dmg,crit,us,fs){
    t=inReach(u,fs).find(f=>f.boss)||toughest(u,t,fs);u.face=t;const len=dist(u,t),{dx,dy,hits}=line(u,t,{len,wide:S.wide},fs);
    for(const f of hits){f.burnT=S.time;f.burn=u.dmg*power(u)*S.burn;f.burnBy=u;hurt(f,f===t?dmg:dmg*S.share,crit&&f===t,u)}
    const x=u.x-(dx<0?-22:22),y=u.y-8,far=Math.hypot(t.x-x,t.y-y)||1;fx.push({type:'ifrit',x,y,dx:(t.x-x)/far,dy:(t.y-y)/far,len:far,life:1,max:1,real:true});return true},
  // ---- ninja ----
  shuriken(u,t,S,dmg,crit,us,fs){
    if(!u.weaving&&!isFull(u)&&!t.boss&&fs.filter(f=>reaches(u,f,S.far)).length<2)return false;
    for(let i=0;i<S.stars;i++){const a=Math.atan2(t.y-u.y,t.x-u.x)+(i-(S.stars-1)/2)*S.spread;shots.push({x:u.x,y:u.y-4,free:S.far,dmg,crit,by:u,kind:'shuriken',spd:190,dx:Math.cos(a),dy:Math.sin(a)})}return true},
  backstab(u,t,S,dmg,crit,us,fs){vanish(u,t.x+(t.x-u.x>0?1:-1)*3,t.y-(t.r||4)-6);hurt(t,dmg,crit,u);for(const f of fs)if(!f.dead&&dist(f,t)<=S.r){f.stab=S.more;f.stabT=S.time}ring(t,S.r,S.c);fx.push({type:'claw',on:{x:t.x,y:t.y},n:0,c:S.c,life:.35,max:.35});return true},
  signs(u,t,S){
    const know=u.spells.filter(A=>A!==S&&!A.top);fx.push({type:'signs',on:u,life:.7,max:.7,real:true});
    for(let n=0;n<S.most&&know.length;n++){const A=know.splice(Math.floor(Math.random()*know.length),1)[0];soon(.3+n*S.gap,()=>{const fs=foes.filter(f=>!f.dead),to=t.dead?nearest(u,fs):t;if(u.dead||!to)return;const crit=Math.random()<critOf(u);if(A.mult)tally(u,crit);
      u.weaving=true;CAST[A.id](u,to,A,u.dmg*power(u)*(A.mult||0)*(crit?CRIT_MULT:1),crit,units.filter(a=>!a.dead),fs);u.weaving=false;popup(A.name,A.c,u.x,u.y-21,{life:1,by:u,name:true})})}return true},
  fatal(u,t,S,dmg,crit,us,fs){ // goes to the enemy nearby with the most health, so it is not spent on someone nearly dead
    t=fs.filter(f=>f===t||reaches(u,f,S.far)).reduce((m,f)=>f.hp>m.hp?f:m,t);if(!reaches(u,t,u.range+6))vanish(u,t.x,t.y+(t.r||4)+6);u.face=t;
    for(let n=0;t&&n<=S.jumps;n++){
      const used=(t.hp+(t.shield||0))/(u.deals||1),p=t;hurt(p,dmg,crit&&!n,u);fx.push({type:'fatal',x:p.x,y:p.y,life:.8,max:.8,real:true});dmg-=used;if(!p.dead||dmg<=0)break;
      const near=fs.filter(f=>!f.dead&&reaches(p,f,S.r));t=near.length?near.reduce((m,f)=>f.hp>m.hp?f:m):null}
    return true},
  // ---- dancer ----
  chakram(u,t,S,dmg,crit,us,fs){ // flies out, spins in the middle of a group, and comes back to her hand
    t=inReach(u,fs).reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m,t);if(around(t,fs,S.r)<2&&!t.boss&&!isFull(u))return false;
    zones.push({id:'chakram',pet:true,stays:true,by:u,S,dmg,x:u.x,y:u.y-4,to:{x:t.x,y:t.y},n:S.hits,tick:0,life:12});if(crit)popup('CRIT',C.gold,t.x,t.y-12,{life:.4,by:t});return true},
  flashy(u,t,S,dmg,crit,us,fs){
    const cone=o=>{const a=Math.atan2(o.y-u.y,o.x-u.x);return fs.filter(f=>{const d=Math.atan2(f.y-u.y,f.x-u.x)-a;return reaches(u,f,S.len)&&Math.cos(d)>=Math.cos(S.wide)})},fresh=l=>l.filter(f=>!(f.stunT>0)).length;
    t=fs.filter(f=>reaches(u,f,S.len)).reduce((m,f)=>fresh(cone(f))>fresh(cone(m))?f:m,t);const hits=cone(t);
    if(!hits.length||(fresh(hits)<2&&!hits.some(f=>f.boss&&!(f.stunT>0))))return false;
    hits.forEach(f=>stun(f,S.time));u.face=t;fx.push({type:'flashy',x:u.x,y:u.y-3,a:Math.atan2(t.y-u.y,t.x-u.x),wide:S.wide,r:S.len,on:u,life:.9,max:.9,real:true});return true},
  tango(u,t,S,dmg,crit,us,fs){
    const p=u.partner&&!u.partner.dead?u.partner:null;if(!p||!fs.some(f=>dist(f,p)<35||dist(f,u)<35))return false; // only when one of the two is in danger
    u.tangoT=p.tangoT=S.time;fx.push({type:'tango',on:u,to:p,life:.9,max:.9,real:true});return true},
  finale(u,t,S,dmg,crit,us,fs){
    const seen=fs.filter(f=>f===t||reaches(u,f,S.far));t=seen.reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m,t);if(around(t,fs,S.r)<3&&!seen.some(f=>f.boss))return false;
    if(around(t,fs,S.r)<3)t=seen.find(f=>f.boss);
    return leap(u,t,S,p=>{blast(u,p,S.r,dmg,crit,t);nova(p,S.r,ROSE,.8);fx.push({type:'ribbons',on:p,r:S.r,life:.9,max:.9,real:true})})},
  // ---- falconer ----
  twin(u,t,S,dmg,crit,us,fs){
    if(!u.bird||u.bird.job||u.bird.rest>0)return false;t=toughest(u,t,fs);
    shots.push({x:u.x,y:u.y-4,t,dmg,crit,by:u,kind:'quarrel',big:true,spd:SHOT_SPD.quarrel,dx:0,dy:-1});
    u.bird.job={t,done(f){hurt(f,dmg,crit,u);fx.push({type:'claw',on:{x:f.x,y:f.y},n:0,c:'#f4ead2',life:.35,max:.35})}};return true},
  scout(u,t,S,dmg,crit,us,fs){
    if(!u.bird||u.bird.job||u.bird.rest>0||!(t.boss||fs.filter(f=>!(f.preyT>0)).length>2||isFull(u)))return false;
    const back=fs.reduce((m,f)=>f.y<m.y?f:m),b=u.bird;
    b.job={x:back.x,y:Math.max(BAR+12,back.y-12),done(){for(const f of foes)if(!f.dead){f.preyT=S.time;f.prey=S.more;ring(f,8,S.c)}ring(b,30,S.c)}};return true},
  screech(u,t,S,dmg,crit,us,fs){
    const b=u.bird;if(!b||b.job||b.arm||b.rest>0)return false;const near=fs.filter(f=>reaches(b,f,S.r));
    if(near.filter(f=>!(f.stunT>0)).length<2&&!near.some(f=>f.boss&&!(f.stunT>0)))return false;
    near.forEach(f=>stun(f,S.time));fx.push({type:'screech',x:b.x,y:b.y,r:S.r,life:.8,max:.8,real:true});return true},
  armbow(u,t,S,dmg,crit,us,fs){ // charges, then shoots through the line with the most enemies in it
    if(!crowd(t,fs))return false;
    u.cdT=S.charge+.3;fx.push({type:'charge',on:u,life:S.charge,max:S.charge});
    soon(S.charge,()=>{const l=foes.filter(f=>!f.dead);if(u.dead||!l.length)return;
      let at=nearest(u,l),n=0;for(const f of l){const h=line(u,f,S,l).hits,v=h.length+(h.some(o=>o.boss)?3:0);if(reaches(u,f,S.len)&&v>n){n=v;at=f}}
      const{dx,dy,hits}=line(u,at,S,l);u.face=at;u.anim=.16;hits.forEach(f=>hurt(f,dmg,crit&&f===at,u));fx.push({type:'armbow',x:u.x,y:u.y-3,dx,dy,len:S.len,wide:S.wide,life:.8,max:.8,real:true})});return true},
  // ---- astrologian ----
  signal(u,t,S,dmg,crit,us){
    const a=lowest(us.filter(a=>dist(u,a)<=u.range&&low(a)<hurtBelow(S)));if(!a)return false;
    for(const o of us)if(dist(a,o)<=S.r&&isHurt(o)){healUp(o,dmg,u);fx.push({type:'heal',x:o.x,y:o.y,life:.8,max:.8})}
    if(crit)popup('CRIT',C.gold,a.x,a.y-12,{life:.5,by:a});fx.push({type:'signal',on:a,r:S.r,crit,life:.8,max:.8,real:true});return true},
  constellation(u,t,S,dmg,crit,us){if(u.foretold||!us.some(a=>low(a)<.95))return false;u.foretold=true;fx.push({type:'constellation',on:u,life:.9,max:.9,real:true});return true},
  nocturnal(u,t,S,dmg,crit,us,fs){
    if(!fs.length)return false;t=inReach(u,fs).reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m,t);if(around(t,fs,S.r)<2&&!t.boss&&!isFull(u))return false;
    let sum=0;for(const f of fs)if(reaches(t,f,S.r))sum+=hurt(f,dmg,crit&&f===t,u);
    for(const a of us)if(dist(a,u)<=S.radius&&isHurt(a)){healUp(a,sum/(u.deals||1)*S.part,u);fx.push({type:'moonlight',x:t.x,y:t.y,to:a,life:.7,max:.7,real:true})}
    fx.push({type:'night',x:t.x,y:t.y,r:S.r,life:.9,max:.9,real:true});return true},
  cosmo(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;const deck=deckOf(u.copying?u.partner:u); // a copy uses the deck it is copied from
    for(let n=0;n<S.cards;n++)soon(n*S.every,()=>{if(!u.dead)drawCard(u,dmg,deck,n)});fx.push({type:'cosmos',on:u,life:1.6,max:1.6,real:true});return true},
  // ---- sage ----
  kardion(u,t,S,dmg,crit,us,fs){ // for whoever is in danger and has no shield; for everyone when PARTY LIKE KARDI is ready
    const v=dmg*holos(u),need=us.filter(a=>dist(u,a)<=u.range&&worthShield(a,v)&&fs.some(f=>dist(a,f)<(f.boss?45:30)));if(!need.length)return false;
    const a=lowest(need),all=!!u.passives.party&&u.partyT<=0;if(all)u.partyT=kitOf(u,'party').wait;u.kardions=(u.kardions||0)+1;
    for(const o of all?us:[a]){giveShield(o,v,u);fx.push({type:'kardion',on:o,life:.7,max:.7,real:true})}
    if(all)popup('PARTY',C.gold,u.x,u.y-30,{life:1,by:u});return true},
  kera(u,t,S,dmg,crit,us,fs){
    if(us.every(a=>a.keraT>0)||!fs.some(f=>us.some(a=>dist(a,f)<40)))return false;
    us.forEach(a=>{a.keraT=S.time;a.kera=S.less;fx.push({type:'kera',on:a,life:.7,max:.7,real:true})});return true},
  prognosis(u,t,S,dmg,crit,us,fs){ // aimed where it does the most: enemies hit and wounded allies healed
    const L=fs.filter(f=>reaches(u,f,S.len)).map(f=>{const l=line(u,f,S,fs),al=us.filter(a=>{const x=a.x-u.x,y=a.y-u.y,q=x*l.dx+y*l.dy;return a===u||(q>=0&&q<=S.len&&Math.abs(x*l.dy-y*l.dx)<=S.wide+4)});return{...l,f,al,v:l.hits.length+(l.hits.some(h=>h.boss)?1:0)+al.filter(a=>low(a)<.85).length*1.5}});
    if(!L.length)return false;const b=L.reduce((m,l)=>l.v>m.v?l:m);if(b.v<2&&!isFull(u))return false;
    u.face=b.f;b.hits.forEach(f=>hurt(f,dmg,crit&&f===b.f,u));b.al.filter(isHurt).forEach(a=>{healUp(a,dmg*S.heal*holos(u),u);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8})});
    fx.push({type:'prognosis',x:u.x,y:u.y-4,dx:b.dx,dy:b.dy,len:S.len,r:S.wide,life:.7,max:.7,real:true});return true},
  holos(u,t,S,dmg,crit,us,fs){if(u.holosT>0||!(crowd(t,fs)||us.some(a=>low(a)<.6)))return false;u.holosT=S.time;u.holos=S.amp;fx.push({type:'holos',on:u,life:1.1,max:1.1,real:true});return true},
  // ---- pictomancer: each drawing takes a moment, then does its work ----
  doodle(u,t,S,dmg,crit){
    const A=DOODLES[Math.floor(Math.random()*DOODLES.length)];fx.push({type:'drawing',to:t,x:t.x,y:t.y,img:A.img,n:0,r:A.area?S.r:0,c:A.c,life:1.1,max:1.1,real:true});
    soon(1.5,()=>{if(u.dead)return;drawn(u);const at=t.dead?nearest(t,foes):t;if(!at)return;coat(u,at);if(A.area)blast(u,at,S.r,dmg*S.area,crit,at);else hurt(at,dmg,crit,u)});return true},
  draft(u,t,S,dmg,crit){
    S.steps.forEach((m,n)=>{const to={now:t};soon(n*1.4,()=>{if(u.dead)return;if(to.now.dead)to.now=nearest(to.now,foes);if(!to.now)return;const f=to.now;fx.push({type:'drawing',to:f,x:f.x,y:f.y,img:DRAFTS[n],n,draft:true,r:0,c:'#a89bff',life:1.1,max:1.1,real:true});
      soon(1.4,()=>{if(u.dead)return;drawn(u);const at=f.dead?nearest(f,foes):f;if(!at)return;coat(u,at);hurt(at,dmg*m,crit&&n===2,u)})})});return true},
  colors(u,t,S,dmg,crit){
    for(let n=0;n<3;n++){const c=Math.floor(Math.random()*3);soon(n*1.2+.2,()=>{
      if(u.dead)return;const at=t.dead?nearest(t,foes):t,fs=foes.filter(f=>!f.dead),l=units.filter(a=>!a.dead);if(!at)return;drawn(u);
      if(c===0){coat(u,at);hurt(at,dmg*.7,crit,u);at.burnT=S.time;at.burn=dmg/S.mult*S.burn;at.burnBy=u;fx.push({type:'wash',from:{x:u.x,y:u.y},to:at,c:['#e5484d','#ff9d4d'],life:.9,max:.9,real:true})}
      else if(c===1){const a=l[Math.floor(Math.random()*l.length)];healUp(a,dmg*S.heal,u);fx.push({type:'wash',from:{x:u.x,y:u.y},to:a,c:['#2f7fe0','#8fe3ff'],life:.9,max:.9,real:true},{type:'heal',x:a.x,y:a.y,life:.8,max:.8})}
      else{let to=at;for(const f of inReach(u,fs))if(line(u,f,S,fs).hits.length>line(u,to,S,fs).hits.length)to=f;const{dx,dy,hits}=line(u,to,S,fs);hits.forEach(f=>hurt(f,dmg,crit&&f===to,u));fx.push({type:'stroke',x:u.x,y:u.y-3,dx,dy,len:S.len,r:S.wide,life:.9,max:.9,real:true})}})}return true},
  golem(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs)||zones.some(z=>z.id==='golem'&&z.by===u))return false;const d=dist(u,t)||1,hp=u.maxhp*S.hp;
    summon('golem',u,S,14,dmg);Object.assign(zones[zones.length-1],{x:u.x+(t.x-u.x)/d*Math.min(40,d*.6),y:u.y+(t.y-u.y)/d*Math.min(40,d*.6),hp,maxhp:hp,taunt:S.taunt,passives:{},shield:0,hit:0,born:.8});drawn(u);return true},
  // ---- red mage ----
  verfire(u,t,S,dmg,crit,us,fs){
    const cold=inReach(u,fs).filter(f=>!(f.burnT>1));if(cold.length)t=cold.reduce((m,f)=>f.hp>m.hp?f:m);
    shots.push({x:u.x,y:u.y-4,t,dmg,crit,by:u,kind:'fire',spd:130,dx:0,dy:-1,then(f){f.burnT=S.time;f.burn=dmg/S.mult*S.burn;f.burnBy=u}});return true},
  zslash(u,t,S,dmg,crit,us,fs){ // aimed where it cuts the most enemies; each is hit as the Z gets there
    for(const f of inReach(u,fs))if(line(u,f,S,fs).hits.length>line(u,t,S,fs).hits.length)t=f;
    const{dx,dy,hits}=line(u,t,S,fs),from={x:u.x,y:u.y},time=.5;
    hits.forEach(f=>soon(time*Math.min(1,dist(from,f)/S.len),()=>hurt(f,dmg,crit&&f===t,u)));fx.push({type:'zslash',...from,dx,dy,len:S.len,r:S.wide,life:time,max:time});return true},
  verblizzard(u,t,S,dmg,crit,us,fs){
    t=inReach(u,fs).reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m,t);
    for(const f of fs)if(reaches(t,f,S.r)){f.slow=S.slow;f.slowT=S.time}
    blast(u,t,S.r,dmg,crit,t);nova(t,S.r,FROST,.6);fx.push({type:'spikes',x:t.x,y:t.y,r:S.r,life:.7,max:.7,real:true});return true},
  engarde(u,t,S,dmg,crit,us,fs){
    t=inReach(u,fs).reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m,t);
    return leap(u,t,S,p=>{blast(u,p,S.r,dmg,crit,t);fx.push({type:'engarde',...p,r:S.r,life:.8,max:.8,real:true})})},
});
Object.assign(CAST,{ // ---- the level 70 abilities ----
  fell(u,t,S,dmg,crit,us,fs){return crowd(t,fs)&&leap(u,t,S,p=>{blast(u,p,S.r,dmg,crit,t);for(const f of foes)if(!f.dead&&reaches(p,f,S.r))stun(f,S.stun);fx.push({type:'fell',...p,r:S.r,life:.8,max:.8,real:true})})},
  passage(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs)||us.filter(a=>dist(a,u)<=S.radius).length<2)return false;
    u.wings=S;u.passageT=S.time;fx.push({type:'feathers',on:u,r:S.radius,life:1,max:1,real:true});return true},
  salted(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs))return false;addZone(S,t,dmg,crit,u);Object.assign(zones[zones.length-1],{pull:S.pull,meek:S.meek});nova(t,S.r,DARK,.5);return true},
  light(u,t,S,dmg,crit,us,fs){
    const near=us.filter(a=>dist(a,u)<=S.radius);if(!crowd(t,fs)||(near.length<2&&us.length>1))return false;
    for(const a of near){a.light=S.less;a.lightT=S.time;giveShield(a,a.maxhp*S.part,u)}fx.push({type:'heartlight',on:u,r:S.radius,life:.9,max:.9,real:true});return true},
  geirskogul(u,t,S,dmg,crit,us,fs){
    t=bestLine(u,t,S,fs);const{dx,dy,hits}=line(u,t,S,fs);if(hits.length<3&&!hits.some(f=>f.boss))return false;
    u.face=t;hits.forEach(f=>hurt(f,dmg,crit&&f===t,u));fx.push({type:'geirskogul',x:u.x,y:u.y-3,dx,dy,len:S.len,wide:S.wide,life:.8,max:.8,real:true});return true},
  meditate(u,t,S,dmg,crit,us,fs){ // sits still while the clones do the dashing. Every clone counts as a hit and can crit on its own
    if(!crowd(t,fs))return false;if(crit)dmg/=CRIT_MULT;if(!u.copying)u.channelT=S.hits*S.every;
    for(let n=0;n<S.hits;n++)soon(n*S.every+.2,()=>{const l=foes.filter(f=>!f.dead&&reaches(u,f,S.far));if(u.dead||!l.length)return;
      const boss=l.find(f=>f.boss),f=boss&&n%2===0?boss:l[Math.floor(Math.random()*l.length)],sure=countHit(u),c=sure||Math.random()<critOf(u);
      fx.push({type:'clone',x:u.x,y:u.y,to:{x:f.x,y:f.y},big:c,life:.45,max:.45,real:true});hurt(f,dmg*(sure?PERFECT():c?CRIT_MULT:1),c,u)});
    return true},
  execute(u,t,S,dmg,crit,us,fs){ // on whoever loses the most health to it. A boss is worth waiting for until it is weakened
    const at=f=>dmg*(1+S.more*(1-low(f))),l=fs.filter(f=>f===t||reaches(u,f,S.far)),boss=l.find(f=>f.boss),free=u.echo||u.copying||u.weaving;
    t=boss||l.reduce((m,f)=>Math.min(f.hp,at(f))>Math.min(m.hp,at(m))?f:m,t);
    if(!free&&(boss?low(boss)>.6:!crowd(t,fs)))return false;
    u.face=t;hurt(t,at(t),crit,u);fx.push({type:'execute',x:t.x,y:t.y,life:.8,max:.8,real:true});return true},
  toad(u,t,S,dmg,crit,us,fs){
    const near=fs.filter(f=>reaches(u,f,S.r)&&!(f.frogT>0));if(!near.length||(near.length<3&&!near.some(f=>f.boss)&&!u.weaving&&!u.copying))return false;
    for(const f of near){hurt(f,dmg,crit&&f===t,u);if(!f.dead){f.frogT=f.boss?S.time/3:S.time;f.frog=S.more}}nova(u,S.r,FROGGY,.6);return true},
  agesong(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs))return false;for(const a of us)a.agesT=S.time;fx.push({type:'ages',on:u,life:1.1,max:1.1,real:true});return true},
  chainsaw(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;t=toughest(u,t,fs);zones.push({id:'chainsaw',pet:true,stays:true,by:u,S,dmg,x:u.x,y:u.y-4,t,left:S.targets,n:S.hits,tick:0,seen:[t],life:30});return true},
  agedance(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;
    for(const a of us){if(!a.boost){a.boost=S.more;a.maxhp*=S.more;a.hp*=S.more;a.shield*=S.more}a.dodge=S.dodge;a.danceT=S.time}
    fx.push({type:'ribbons',on:u,r:40,life:.9,max:.9,real:true},{type:'agedance',on:u,life:1.1,max:1.1,real:true});return true},
  hawkshot(u,t,S,dmg,crit,us,fs){ // the falcon itself is the arrow: each enemy is hit as it flies through
    const b=u.bird;if(!b||b.job||b.rest>0||!crowd(t,fs))return false;t=bestLine(u,t,S,fs);const{dx,dy,hits}=line(u,t,S,fs),spd=420,from={x:u.x,y:u.y};
    let far=S.len;if(dy<0)far=Math.min(far,(u.y-BAR-14)/-dy);if(dx)far=Math.min(far,((dx>0?W-6:6)-u.x)/dx);
    b.x=u.x;b.y=u.y-4;b.arm=false;b.job={x:u.x+dx*far,y:u.y-4+dy*far,spd,done(){}};u.face=t;
    hits.forEach(f=>soon(dist(from,f)/spd,()=>hurt(f,dmg,crit&&f===t,u)));fx.push({type:'hawkshot',x:u.x,y:u.y-4,dx,dy,len:far,wide:S.wide,life:.8,max:.8,real:true});return true},
  peridot(u,t,S,dmg,crit,us,fs){
    t=inReach(u,fs).find(f=>f.boss)||toughest(u,t,fs);if(!t.boss&&t.hp<dmg*.25&&!isFull(u)&&!u.copying)return false;
    fx.push({type:'peridot',on:t,life:1,max:1,real:true});soon(.6,()=>hurt(t,dmg,crit,u));return true},
  bahamut(u,t,S){fx.push({type:'glyph',x:u.x,y:u.y-4,r:24,c:S.c,life:.8,max:.8,real:true});return summon('bahamut',u,S,sideOf('bahamut',u,[0,22,-22,10]))},
  impact(u,t,S,dmg,crit,us,fs){
    t=inReach(u,fs).reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m,t);blast(u,t,S.r,dmg,crit,t);if(!u.given)u.gratis=S.free;
    fx.push({type:'impact',x:t.x,y:t.y,r:S.r,life:.8,max:.8,real:true});return true},
  agemog(u,t,S,dmg,crit,us,fs){
    t=inReach(u,fs).find(f=>f.boss)||bestLine(u,t,S,fs);const{dx,dy,hits}=line(u,t,S,fs);if(hits.length<2&&!t.boss&&!isFull(u))return false;
    u.face=t;coat(u,t);drawn(u);hits.forEach(f=>hurt(f,dmg,crit&&f===t,u));fx.push({type:'mog',x:u.x,y:u.y-6,dx,dy,len:S.len,wide:S.wide,life:1.1,max:1.1,real:true});return true},
  misery(u,t,S,dmg,crit,us,fs){
    const seen=inReach(u,fs);if(!seen.length)return false;t=seen.find(f=>f.boss)||seen.reduce((m,f)=>around(f,fs,S.r)>around(m,fs,S.r)?f:m,seen[0]);const near=fs.filter(f=>reaches(t,f,S.r));
    for(const f of near)hurt(f,f===t?dmg:dmg*S.share,crit&&f===t,u);fx.push({type:'misery',x:t.x,y:t.y,r:S.r,life:1,max:1,real:true});return true},
  nerd(u,t,S){u.gratis=S.free;fx.push({type:'book',on:u,life:1.1,max:1.1,real:true});return true},
  earthly(u,t,S,dmg,crit,us,fs){ // between the target and the ally closest to it, so that both sides stand in it
    const a=nearest(t,us);if(!crowd(t,fs)||dist(a,t)>40||zones.some(z=>z.id==='earthly'&&z.by===u))return false;
    zones.push({id:'earthly',x:(a.x+t.x)/2,y:(a.y+t.y)/2,r:S.r,life:S.life,max:S.life,dmg,by:u});return true},
  haima(u,t,S,dmg,crit,us,fs){
    if(u.haima||!fs.some(f=>us.some(a=>dist(a,f)<45)))return false;const H={S,left:S.bounces,seen:new Set(),on:null};
    if(!haimaTo(u,H,us.filter(a=>dist(u,a)<=u.range+20)))return false;u.haima=H;return true},
});
Object.assign(CAST,{ // ---- the level 80 abilities ----
  warcry(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs))return false;for(const a of us){a.cry=S.more;a.cryT=S.time}fx.push({type:'warcry',on:u,life:.9,max:.9,real:true});return true},
  judgment(u,t,S,dmg,crit,us,fs){ // on whoever nearby has the most health
    if(!crowd(t,fs))return false;t=fs.filter(f=>f===t||reaches(u,f,45)).reduce((m,f)=>(f.boss?1e9:0)+f.hp>(m.boss?1e9:0)+m.hp?f:m,t);
    fx.push({type:'judgment',on:t,x:t.x,y:t.y,life:1,max:1,real:true});soon(.6,()=>hurt(t,dmg,crit,u));return true},
  shadowbringer(u,t,S,dmg,crit,us,fs){
    t=bestLine(u,t,S,fs);const{dx,dy,hits}=line(u,t,S,fs);if(hits.length<3&&!hits.some(f=>f.boss))return false;
    u.face=t;hits.forEach(f=>hurt(f,dmg,crit&&f===t,u));fx.push({type:'shadowbringer',x:u.x,y:u.y-2,dx,dy,len:S.len,wide:S.wide,life:.9,max:.9,real:true});return true},
  lifelink(u,t,S,dmg,crit,us,fs){ // kept for a big ability that is ready right after it
    if(u.linked||!crowd(t,fs)||(!u.copying&&!u.spells.some(A=>A.big&&A.id!==S.id&&!(u.ready[A.id]>T))))return false;
    u.linked=S;fx.push({type:'lifelink',on:u,life:.8,max:.8,real:true});return true},
  innermantra(u,t,S,dmg,crit,us){ // for the monk, and half as much for those around him
    const near=us.filter(a=>a!==u&&dist(a,u)<=S.radius);if(low(u)>=S.below&&near.filter(a=>low(a)<S.below).length<2)return false;
    healUp(u,u.maxhp*S.part);giveShield(u,u.maxhp*S.part);for(const a of near){healUp(a,a.maxhp*S.part*S.share,u);giveShield(a,a.maxhp*S.part*S.share,u);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8});ring(a,12,S.c)}
    fx.push({type:'lotus',on:u,life:1,max:1,real:true},{type:'heal',x:u.x,y:u.y,life:.8,max:.8});return true},
  crest(u,t,S,dmg,crit,us,fs){
    if(!worthShield(u,u.maxhp*S.part)||!fs.some(f=>dist(u,f)<45))return false;
    giveShield(u,u.maxhp*S.part);fx.push({type:'crest',on:u,life:1,max:1,real:true});return true},
  blood(u,t,S,dmg,crit,us,fs){
    if(low(u)>S.below||!crowd(t,fs))return false;u.blood=S.part;u.rush=S.more;u.bloodT=S.time;fx.push({type:'bloodmoon',on:u,life:.8,max:.8,real:true});return true},
  graviga(u,t,S,dmg,crit,us,fs){ // where it gathers the most enemies
    const n=f=>fs.filter(o=>!o.boss&&dist(o,f)<S.pull).length;t=inReach(u,fs).reduce((m,f)=>n(f)>n(m)?f:m,t);if(n(t)<4)return false;
    zones.push({id:'graviga',x:t.x,y:t.y,r:S.r,pull:S.pull,life:S.life,max:S.life,every:S.every,tick:S.every,slow:0,dmg,on:null,by:u});return true},
  aquaveil(u,t,S,dmg,crit,us,fs){ // for the one with the least health of those in the fight who have neither the veil nor a good shield
    const l=us.filter(a=>dist(u,a)<=u.range+20&&!(a.veilT>0)&&worthShield(a,a.maxhp*S.part)&&fs.some(f=>dist(a,f)<45));if(!l.length)return false;
    const a=lowest(l);giveShield(a,a.maxhp*S.part,u);a.veil=S.less;a.veilT=S.time;fx.push({type:'aquaveil',on:a,life:1,max:1,real:true});return true},
  bookfair(u,t,S,dmg,crit,us,fs){ // once the team has enough to wait for
    let n=0;for(const a of us)for(const k in a.ready)if(k!==S.id&&a.ready[k]>T+S.cut)n++;if(!crowd(t,fs)||n<us.length)return false;
    for(const a of us)for(const k in a.ready)if(k!==S.id)a.ready[k]-=S.cut;
    fx.push({type:'bookfair',on:u,to:us.filter(a=>a!==u),life:1.2,max:1.2,real:true});return true},
  panhaima(u,t,S,dmg,crit,us,fs){ // tops up, so it is for when most have little or no shield left
    const v=a=>a.maxhp*S.part*holos(u);if(!fs.some(f=>us.some(a=>dist(a,f)<45))||us.filter(a=>worthShield(a,v(a))).length*2<us.length)return false;
    for(const a of us){giveShield(a,v(a),u);fx.push({type:'panhaima',from:{x:u.x,y:u.y},on:a,life:.9,max:.9,real:true})}return true},
  leylines(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs)||zones.some(z=>z.id==='leylines'&&z.by===u))return false;zones.push({id:'leylines',by:u,S,x:u.x,y:u.y,r:S.r,life:S.time});return true},
  binge(u,t,S,dmg,crit,us,fs){ // three different ones, whatever their own cooldowns say. Each rolls its own crit
    if(!crowd(t,fs))return false;const once=u.once,l=shuffled(SPELLS[HEROES.findIndex(h=>h.id==='summoner')].filter(A=>A.name.startsWith('SUMMON ')&&!A.passive&&!A.top)).slice(0,S.picks),base=dmg/(crit?CRIT_MULT:1);
    fx.push({type:'binge',on:u,c:l.map(A=>A.c),life:1.1,max:1.1,real:true});
    l.forEach((A,n)=>soon(.2+n*.5,()=>{const fs=foes.filter(f=>!f.dead),to=t.dead?nearest(u,fs):t;if(u.dead||!to)return;const c=Math.random()<critOf(u);u.once=once;
      CAST[A.id](u,to,A,base*(A.mult||0)*(c?CRIT_MULT:1),c,units.filter(a=>!a.dead),fs);u.once=false;popup(A.name,A.c,u.x,u.y-21,{life:1,by:u,name:true})}));return true},
  deusvault(u,t,S,dmg,crit,us,fs){ // through everyone on the way to the healthiest enemy, and back with a flip
    if(!crowd(t,fs))return false;t=fs.filter(f=>f===t||reaches(u,f,S.far)).reduce((m,f)=>(f.boss?1e9:0)+f.hp>(m.boss?1e9:0)+m.hp?f:m,t);u.face=t;
    const len=dist(u,t),from={x:u.x,y:u.y};for(const f of line(u,t,{len,wide:S.wide},fs).hits)if(f!==t)soon(S.time*(.3+.45*Math.min(1,dist(from,f)/(len||1))),()=>hurt(f,dmg*S.share,false,u));
    leap(u,t,S,p=>{blast(u,p,S.r,dmg,crit,t);fx.push({type:'deus',x:p.x,y:p.y,r:S.r,life:.9,max:.9,real:true})});
    const L=u.leap,land=L.land;L.land=()=>{land();Object.assign(u.hop,{id:S.id,t:.7,max:.7})};return true},
  pictoperfect(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs)||u.perfect>0)return false;u.perfect=S.free;fx.push({type:'framed',on:u,life:1,max:1,real:true});return true},
  fullreload(u,t,S,dmg,crit,us,fs){if(!refresh(u,t,S,fs))return false;fx.push({type:'reload',on:u,life:.9,max:.9,real:true});return true},
  tuningtime(u,t,S,dmg,crit,us,fs){if(!refresh(u,t,S,fs))return false;fx.push({type:'tuned',on:u,life:1,max:1,real:true});return true},
  dismantle(u,t,S,dmg,crit,us,fs){
    if(!crowd(t,fs))return false;t=inReach(u,fs).find(f=>f.boss)||toughest(u,t,fs);if(t.looseT>0)return false;
    t.loose=S.more;t.looseT=S.time;u.face=t;fx.push({type:'dismantle',on:t,life:.9,max:.9,real:true});return true},
  stretch(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs))return false;u.stretch=S.more;u.limber=S.cut;u.stretchT=S.time;fx.push({type:'stretch',on:u,life:.9,max:.9,real:true});return true},
  flyby(u,t,S,dmg,crit,us,fs){ // from enemy to enemy, and back to where he stood. Nothing can hit him in the air
    const b=u.bird;if(!b||b.job||b.rest>0||b.lift||!crowd(t,fs))return false;
    const pool=fs.filter(f=>f===t||reaches(u,f,S.far)),stops=[];let l=[...pool],at=u;
    for(let n=0;n<S.hits;n++){if(!l.length){stops.push(stops[n%pool.length]);continue}at=nearest(at,l);l=l.filter(o=>o!==at);stops.push(at)} // everyone once, then the same round again
    const path=[{x:u.x,y:u.y},...stops.map((f,n)=>({x:f.x+(n%2?5:-5),y:f.y})),{x:u.x,y:u.y}],step=S.time/(path.length-1);
    u.leap={t:S.time,max:S.time,id:S.id,path,at:path[1],land(){}};b.lift=u;b.arm=false;
    stops.forEach((f,n)=>soon((n+1)*step,()=>{if(u.dead)return;const p=path[n+1],to=f.dead?nearest(p,foes):f;if(!to||dist(p,to)>40)return;blast(u,to,S.r,dmg,crit&&n===0,to);fx.push({type:'claw',on:{x:to.x,y:to.y},n:n%3,c:S.c,life:.35,max:.35,real:true})}));return true},
});
