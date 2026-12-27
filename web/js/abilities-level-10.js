// ---- the level 10 abilities (james) ----
const taunt=(f,u,time)=>{f.taunter=u;f.tauntT=time}; // whom it attacks for a while, whoever else is close. See the enemies in battle.js
const threat=(a,fs)=>Math.min(...fs.map(f=>dist(a,f))); // how close the nearest enemy is
const calls=(u,S,us,key,val)=>{for(const a of us){a[key]=val;a[key+'T']=S.time}fx.push({type:S.id,on:u,to:us,r:S.r||0,life:.9,max:.9,real:true});return true}; // a buff for all of us
Object.assign(CAST,{
  tauntshout(u,t,S,dmg,crit,us,fs){ // for enemies who are after someone else, and not when he is about to fall
    const l=fs.filter(f=>reaches(u,f,S.r)),n=l.filter(f=>f.aim&&f.aim!==u);if(low(u)<.35||!(n.length>1||n.some(f=>f.boss)))return false;
    for(const f of l)taunt(f,u,S.time);fx.push({type:'tauntshout',on:u,to:l,r:S.r,life:.8,max:.8,real:true});return true},
  cover(u,t,S,dmg,crit,us,fs){ // for the ally with the least health among those with an enemy close by
    if(low(u)<.4)return false;const a=lowest(us.filter(a=>a!==u&&threat(a,fs)<45));if(!a)return false;
    a.coverBy=u;a.coverS=S;a.coverT=S.time;fx.push({type:'cover',from:u,on:a,life:.8,max:.8,real:true});return true},
  whispers(u,t,S,dmg,crit,us,fs){
    const l=fs.filter(f=>f.aim&&f.aim!==u&&reaches(u,f,S.far)).sort((a,b)=>dist(u,a)-dist(u,b)).slice(0,S.most);if(low(u)<.25||!l.length||(l.length<2&&!l[0].boss&&!isFull(u)))return false;
    for(const f of l){taunt(f,u,S.time);f.meek=f.meekT>0?Math.min(f.meek,S.meek):S.meek;f.meekT=Math.max(f.meekT||0,S.time);f.meekBy=u.hero}
    fx.push({type:'whispers',on:u,to:l,life:.9,max:.9,real:true});return true},
  litany(u,t,S,dmg,crit,us,fs){return crowd(t,fs)&&calls(u,S,us,'lit',S.more)},
  brotherhood(u,t,S,dmg,crit,us,fs){return crowd(t,fs)&&calls(u,S,us.filter(a=>dist(a,u)<=S.r),'bro',S.more)},
  design(u,t,S,dmg,crit,us,fs){ // on the biggest group in reach that has no mark yet
    const free=fs.filter(f=>!(f.doomT>0)),near=free.filter(f=>reaches(u,f,u.range+30)),count=f=>around(f,free,S.r);if(!near.length)return false;
    const at=near.find(f=>f.boss)||near.reduce((m,f)=>count(f)>count(m)?f:m);if(!at.boss&&count(at)<3&&!isFull(u))return false;
    const l=fs.filter(f=>reaches(at,f,S.r));for(const f of l){f.doom=S.more;f.doomT=S.time}
    fx.push({type:'design',x:at.x,y:at.y,r:S.r,life:.9,max:.9,real:true});return true},
  poison(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs))return false;u.venom=S;u.poisT=S.time;fx.push({type:'poison',on:u,life:.7,max:.7,real:true});return true}, // what a hit does then is in hurt()
  minne(u,t,S,dmg,crit,us,fs){
    const a=lowest(us.filter(a=>!(a.minneT>0)&&low(a)<.9&&threat(a,fs)<60));if(!a)return false;
    a.minne=S.more;a.minneT=S.time;fx.push({type:'minne',from:{x:u.x,y:u.y},on:a,life:.8,max:.8,real:true});return true},
  hyper(u,t,S,dmg,crit,us,fs){if(!crowd(t,fs))return false;u.hyper=S.more;u.hyperT=S.time;fx.push({type:'hyper',on:u,life:.7,max:.7,real:true});return true},
  waltz(u,t,S,dmg,crit,us){
    const l=us.filter(a=>dist(a,u)<=S.r),need=l.filter(a=>low(a)<.8);if(need.length<2&&!need.some(a=>low(a)<.5))return false;
    for(const a of l)if(isHurt(a)){healUp(a,a.maxhp*S.part);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8})}
    fx.push({type:'waltz',on:u,r:S.r,life:.9,max:.9,real:true});return true},
  rend(u,t,S,dmg,crit,us,fs){
    if(!u.bird||u.bird.job||u.bird.rest>0)return false;t=toughest(u,t,fs);
    u.bird.job={t,done(f){hurt(f,dmg,crit,u);if(!f.dead)dot(f,'bleed',u,dmg,S.time);for(let n=0;n<3;n++)fx.push({type:'claw',on:{x:f.x+n*4-4,y:f.y},n:0,c:S.c,life:.4,max:.4})}};return true},
  thunder(u,t,S,dmg,crit,us,fs){ // on the strongest who isn't shocked yet
    const l=inReach(u,fs).filter(f=>!(f.dots&&f.dots.shock)),at=l.find(f=>f.boss)||l.reduce((m,f)=>!m||f.hp>m.hp?f:m,null);if(!at)return false;
    strike(at,S.c);hurt(at,dmg,crit,u);if(!at.dead)dot(at,'shock',u,dmg/S.mult*S.shock,S.time);return true},
  ruin(u,t,S,dmg,crit,us,fs){shots.push({x:u.x,y:u.y-4,t:toughest(u,t,fs),dmg,crit,by:u,kind:'ruin',spd:190,dx:0,dy:-1});return true},
  verthunder(u,t,S,dmg,crit,us,fs){t=toughest(u,t,fs);strike(t,S.c);hurt(t,dmg,crit,u);return true},
  smudge(u,t,S,dmg,crit,us,fs){return addZone(S,t,0,false,u)},
  medica(u,t,S,dmg,crit,us){
    const l=us.filter(a=>dist(u,a)<=u.range&&isHurt(a));if(!l.length)return false;
    for(const a of l){healUp(a,dmg);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8})}fx.push({type:'medica',on:u,to:l,life:.9,max:.9,real:true});return true},
  physis(u,t,S,dmg,crit,us){ // for those without another healing effect: the two would not add up
    const l=us.filter(a=>dist(u,a)<=u.range&&isHurt(a)&&!(a.regenT>0));if(!l.length)return false;
    for(const a of l){a.regen=dmg*holos(u);a.regenT=S.time}fx.push({type:'physis',on:u,to:l,life:.9,max:.9,real:true});return true},
  expedient(u,t,S,dmg,crit,us){return calls(u,S,us,'exp',S.more)},
  divination(u,t,S,dmg,crit,us){return calls(u,S,us,'augur',S.more)},
});
const strike=(t,c)=>fx.push({type:'bolt',x:t.x,y:t.y-90,pts:[{x:t.x+6,y:Math.max(BAR+1,t.y-90)},{x:t.x-4,y:Math.max(BAR+2,t.y-45)},{x:t.x,y:t.y}],c,life:.35,max:.35},{type:'nova',x:t.x,y:t.y,r:9,pal:[WH,c,'#5b2a8c'],life:.3,max:.3}); // lightning out of the sky
