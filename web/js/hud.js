// The boss message: gold in the round before a boss, red in the boss's own round, nothing in the others, nor while the same round is played over and over
const bossTag=r=>BOSSES[r].tag==='BOSS'?'STAGE BOSS':BOSSES[r].tag;
const bossNote=()=>BOSSES[round]?bossTag(round)+' ROUND':BOSSES[round+1]&&!rerun?bossTag(round+1)+' NEXT ROUND':'';
const MID=126; // the middle of the wave and boss texts: halfway between the round number and five coins, not the middle of the bar
function drawHud(){
  rect(0,0,W,BAR,'#000');
  text('ROUND '+round+'/'+MAX_ROUND,6,6,C.mist);
  const note=bossNote();if(note)text(note,6,16,BOSSES[round]?'#e5484d':C.gold); // under the round text: the camp's health bar was there; camp health still counts, it is just not shown
  const bosses=foes.filter(f=>f.boss&&!f.dead),boss=bosses[0],pair=foes.filter(f=>f.twin),sum=(l,k)=>l.reduce((n,f)=>n+(f[k]||0),0),part=boss&&(boss.twin?sum(bosses.filter(f=>f.twin),'hp')/sum(pair,'maxhp'):boss.hp/boss.maxhp); // a pair shares one bar
  if(boss){const bw=96,bx=MID-(bw>>1);text(boss.boss,MID-(tw(boss.boss)>>1),12,'#e5484d');rect(bx,19,bw,5,C.slate);rect(bx+1,20,Math.max(1,Math.round((bw-2)*part)),3,'#e5484d');if(boss.shield>0)rect(bx+1,20,Math.max(1,Math.min(bw-2,Math.round((bw-2)*boss.shield/boss.maxhp))),1,'#ffe14d')} // a boss's shield: a yellow line on its bar
  if(phase==='battle'){const t='WAVE '+wave+'/'+lastWave();text(t,MID-(tw(t)>>1),4,C.mist);if(fastFwd&&Math.floor(T*3)%2)text('X'+Math.max(FAST,speed)/SPEED,MID+(tw(t)>>1)+5,4,C.gold)}
}
// The buttons above the squares and the banner are drawn before the fighters, so nobody is ever hidden behind them
function drawLabels(){
  const button=(b,t,edge,c)=>{rr(b.x,b.y,b.w,b.h,C.ink);rr(b.x+1,b.y+1,b.w-2,b.h-2,edge);rr(b.x+2,b.y+2,b.w-4,b.h-4,C.night);text(t,b.x+((b.w-tw(t))>>1),b.y+3,c)};
  const go=paused||(phase==='idle'&&!(auto&&grid.some(q=>q.hero!=null))),stop=canStop(),q=QB(); // on AUTO the next round starts by itself: that counts as fighting too
  button(STB,go?'START':'FIGHT',go?'#38b764':C.gold,go?'#a7f070':C.gold);
  button(SPB,'PAUSE',stop?'#e5484d':C.slate,stop?'#ff8a8a':C.stone);
  button(AUB,auto?'AUTO ON':'AUTO OFF',auto?C.gold:C.stone,auto?C.gold:C.mist);
  button(SPDB,'X'+speed/SPEED,speed!==SPEED?C.gold:C.stone,speed!==SPEED?C.gold:C.mist);
  button(SFB,'SFX '+(sfx?'ON':'OFF'),sfx?C.gold:C.stone,sfx?C.gold:C.mist);
  drawSlider();
  button(RRB,'RERUN '+(rerun?'ON':'OFF'),rerun?C.gold:C.stone,rerun?C.gold:C.mist);
  if(q)button(q,q.t,C.gold,C.gold);
}
// ---- the message on the field: what the game has to say, large, in the middle ----
// say() shows a text for a few seconds; hush() is for what the field shows anyway. Both also go to the hidden line #msg, for screen readers.
let told=null; // {t,until}
const hush=t=>{msg.textContent=t;told=null};
const say=t=>{msg.textContent=t;told={t:t.toUpperCase(),until:performance.now()+Math.max(3000,1500+t.length*60)}};
const newcomer=()=>!owned.some(Boolean)&&!shopOpen&&!mapOpen; // nobody recruited yet: the way to the shop is pointed out until it is open
function wrap(t,most){const lines=[''];for(const w of t.split(' ')){const l=lines.length-1,s=lines[l]?lines[l]+' '+w:w;if(s.length<=most)lines[l]=s;else lines.push(w)}return lines}
function drawNote(){ // before the fighters, like the banner: nobody is hidden behind it
  if(told&&performance.now()>told.until)told=null;
  const t=told?told.t:paused?'PAUSED. PRESS START.':newcomer()&&phase==='idle'?'RECRUIT A HERO IN THE SHOP':'';if(!t||gift)return;
  const panel=shopOpen||mapOpen,x0=panel||shown()>=0?PANEL.x:6,w=W-6-x0; // beside an open hero card, below the open shop or map
  let z=2,lines=wrap(t,Math.floor((w+z)/(4*z)));if(lines.length>(panel?2:3)){z=1;lines=wrap(t,Math.floor((w+z)/(4*z)))}
  const old=halo;halo=true;
  lines.forEach((l,i)=>text(l,x0+((w-tw(l)*z)>>1),(panel?PANEL.y+PANEL.h+2:172)+i*(5*z+2),told?WH:C.gold,z)); // 172: right below the banner
  halo=old;
}
function drawShopArrow(){ // a large arrow that bobs under the SHOP button
  if(!newcomer())return;
  const cx=SB.x+(SB.w>>1),y=BAR+5+Math.floor(performance.now()/250)%4;
  const arrow=(g,c)=>{for(let i=0;i<9;i++)rect(cx-i-g,y+i-g,i*2+1+g*2,1+g*2,c);rect(cx-3-g,y+9-g,7+g*2,13+g*2,c)};
  arrow(1,C.ink);arrow(0,C.gold);
}
function drawBanner(){
  if(banner){const z=2,t=banner.t,w=tw(t)*z,x=(W-w)>>1,y=banner.low?270:146; // the emptiest places: 146 is between the two sides as a wave starts, low is behind the team once it has reached a boss
    rr(x-6,y-6,w+12,10*z+2,C.ink);rr(x-5,y-5,w+10,10*z,C.night);
    text(t,x,y,banner.win===false?'#e5484d':banner.win?'#a7f070':C.gold,z)}
}
