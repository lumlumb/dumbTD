// The boss message: gold in the round before a boss, red in the boss's own round, nothing in the others
const bossTag=r=>BOSSES[r].tag==='BOSS'?'STAGE BOSS':BOSSES[r].tag;
const bossNote=()=>BOSSES[round]?bossTag(round)+' ROUND':BOSSES[round+1]?bossTag(round+1)+' NEXT ROUND':'';
const MID=126; // the middle of the wave and boss texts: halfway between the round number and five coins, not the middle of the bar
function drawHud(){
  rect(0,0,W,BAR,'#000');
  text('ROUND '+round+'/'+MAX_ROUND,6,6,C.mist);
  const note=bossNote();if(note)text(note,6,16,BOSSES[round]?'#e5484d':C.gold); // under the round text: the camp's health bar was there; camp health still counts, it is just not shown
  const bosses=foes.filter(f=>f.boss&&!f.dead),boss=bosses[0],pair=foes.filter(f=>f.twin),sum=(l,k)=>l.reduce((n,f)=>n+(f[k]||0),0),part=boss&&(boss.twin?sum(bosses.filter(f=>f.twin),'hp')/sum(pair,'maxhp'):boss.hp/boss.maxhp); // a pair shares one bar
  if(boss){const bw=96,bx=MID-(bw>>1);text(boss.boss,MID-(tw(boss.boss)>>1),12,'#e5484d');rect(bx,19,bw,5,C.slate);rect(bx+1,20,Math.max(1,Math.round((bw-2)*part)),3,'#e5484d');if(boss.shield>0)rect(bx+1,20,Math.max(1,Math.min(bw-2,Math.round((bw-2)*boss.shield/boss.maxhp))),1,'#ffe14d')} // a boss's shield: a yellow line on its bar
  if(phase==='battle'){const t='WAVE '+wave+'/'+lastWave();text(t,MID-(tw(t)>>1),4,C.mist);if(fastFwd&&Math.floor(T*3)%2)text('X'+Math.max(FAST,speed),MID+(tw(t)>>1)+5,4,C.gold)}
}
// The buttons above the squares and the banner are drawn before the fighters, so nobody is ever hidden behind them
function drawLabels(){
  halo=map().light;
  if(paused||speed!==SPEED){const t=paused?'PAUSED':'SPEED X'+speed;text(t,W-tw(t)-6,ZT-24,C.gold)}
  halo=false;
  const b=STB,on=phase==='idle';
  rr(b.x,b.y,b.w,b.h,C.ink);rr(b.x+1,b.y+1,b.w-2,b.h-2,on?'#38b764':C.slate);rr(b.x+2,b.y+2,b.w-4,b.h-4,C.night);
  text(on?'START':'FIGHT',b.x+8,b.y+3,on?'#a7f070':C.stone);
  const q=QB();if(q){rr(q.x,q.y,q.w,q.h,C.ink);rr(q.x+1,q.y+1,q.w-2,q.h-2,C.gold);rr(q.x+2,q.y+2,q.w-4,q.h-4,C.night);text(q.t,q.x+8,q.y+3,C.gold)}
  const a=AUB,t=auto?'AUTO ON':'AUTO OFF';
  rr(a.x,a.y,a.w,a.h,C.ink);rr(a.x+1,a.y+1,a.w-2,a.h-2,auto?C.gold:C.stone);rr(a.x+2,a.y+2,a.w-4,a.h-4,C.night);
  text(t,a.x+((a.w-tw(t))>>1),a.y+3,auto?C.gold:C.mist);
}
function drawBanner(){
  if(banner){const z=2,t=banner.t,w=tw(t)*z,x=(W-w)>>1,y=banner.low?270:146; // the emptiest places: 146 is between the two sides as a wave starts, low is behind the team once it has reached a boss
    rr(x-6,y-6,w+12,10*z+2,C.ink);rr(x-5,y-5,w+10,10*z,C.night);
    text(t,x,y,banner.win===false?'#e5484d':banner.win?'#a7f070':C.gold,z)}
}
