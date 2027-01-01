// ---- pop-up words: ability names, coins and CRIT ----
// Each one takes the free place nearest to where it belongs, so they never overlap. They all rise at the same speed, which keeps them apart.
const RISE=7,POP_H=7,MOST_CRITS=3,COIN_REACH=60; // against an army: at most so many CRITs at once, and coins this close together share one pop-up
const popW=f=>(f.v?gainW(f.v):tw(f.t))+2,apart=(a,b)=>a.x+popW(a)<b.x||b.x+popW(b)<a.x||a.y+POP_H<b.y||b.y+POP_H<a.y;
const popY=f=>f.y0-RISE*(f.max-f.life);
// name: an ability name, which matters more than CRIT and takes its place. by: whoever it belongs to; a new one replaces their old one, but a name stays up for at least .7 seconds
function popup(t,c,x,y,{life,by=null,name=false,v=0}){
  const p={type:'pop',t,c,v,life,max:life,by,name,x:0,y:0,y0:0},w=popW(p),top=BAR+2+Math.ceil(RISE*life);
  const fresh=f=>f.type==='pop'&&f.by===by&&f.name&&f.max-f.life<.7;
  if(name&&fx.some(f=>fresh(f)&&f.t===t))return; // cast again so soon: the name is still up
  if(name&&by)abilitySound(t,by);
  if(by)fx=fx.filter(f=>f.type!=='pop'||f.by!==by||f.name!==name||fresh(f));
  const busy=fx.filter(f=>f.type==='pop'&&!(name&&!f.name&&!f.v)).map(f=>({...f,y:popY(f)})),alive=[...units,...foes].filter(o=>!o.dead);
  let best=null,least=Infinity;const far=name?90:30;
  for(let dy=-far;dy<=far;dy+=2)for(let dx=-far;dx<=far;dx+=6){
    let cost=Math.abs(dx)+Math.abs(dy)*(dy>0?1.3:1);if(cost>=least)continue;
    const q={...p,x:Math.round(Math.max(2,Math.min(W-2-w,x-w/2+dx))),y:Math.round(Math.max(top,y+dy))};
    if(!busy.every(b=>apart(q,b)))continue;
    for(const o of alive)if(q.x<o.x+7&&q.x+w>o.x-7&&q.y<o.y+5&&q.y+POP_H>o.y-16)cost+=o.img?8:30; // rather not in front of anyone
    if(cost<least){least=cost;best=q}
  }
  if(!best)return; // too crowded
  best.y0=best.y;if(name)fx=fx.filter(f=>f.type!=='pop'||f.name||f.v||apart(best,{...f,y:popY(f)}));
  fx.push(best);
}
function coinPopup(v,x,y){ // coins dropped close together at about the same time are added up in one pop-up
  const f=fx.find(f=>f.type==='pop'&&f.v&&f.max-f.life<.5&&Math.hypot(f.x+popW(f)/2-x,popY(f)-y)<COIN_REACH);
  if(f){fx=fx.filter(o=>o!==f);v+=f.v;x=f.x+popW(f)/2;y=popY(f)}
  popup('+'+v,TIERS[0].h,x,y,{life:1,v});
}
function drawPops(){
  for(const f of fx)if(f.type==='pop'){const y=Math.round(popY(f));ctx.globalAlpha=.7;rect(f.x,y,popW(f),POP_H,C.ink);ctx.globalAlpha=1; // dark backing: readable on any ground
    if(f.v)gainCoins(f.v,f.x+1,y+1);else text(f.t,f.x+1,y+1,f.c)}
}
const reaches=(u,f,range)=>dist(u,f)<=range+(f.r||4)-4;
