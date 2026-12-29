// ---- shop: toggled by the button at the right end of the top bar, opens downward; rows are categories ----
let copper=START_COPPER,shopOpen=false; // all money is stored as copper; 1000 of a tier = 1 of the next
function coin(t,x,y){const T=TIERS[t];rect(x+1,y,3,5,C.ink);rect(x,y+1,5,3,C.ink);rect(x+1,y+1,3,3,T.c);rect(x+1,y+1,1,1,T.h)}
function split(v){const out=[];for(let t=0;t<TIERS.length;t++){const d=t<TIERS.length-1?v%1000:v;out.push(d);v=Math.floor(v/1000)}return out}
// Amounts in tiers, such as 2 silver 100 copper for 2100: the highest three that aren't zero. Use these wherever an amount can pass 999.
const tiersOf=v=>{const parts=split(v),out=[];for(let t=TIERS.length-1;t>=0;t--)if(parts[t])out.push([t,parts[t]]);return out.length?out.slice(0,3):[[0,0]]};
const moneyWords=v=>tiersOf(v).map(([t,n])=>n+' '+TIERS[t].n.toLowerCase()).join(' ');
function gainCoins(v,x,y,z=1,draw=true){ // coins and numbers in one line, with a + in front; returns the width
  const x0=x;tiersOf(v).forEach(([t,n],i)=>{const s=(i?'':'+')+n;if(i)x+=2+z*2;if(draw){coin(t,x,y+(z-1)*2);text(s,x+3+z*3,y,TIERS[t].h,z)}x+=3+z*3+tw(s)*z});return x-x0}
function priceTag(v,x,y,c){const[t,n]=tiersOf(v)[0];coin(t,x,y);text(String(n),x+6,y,c)} // a shop price: always one kind of coin
const priceTagW=v=>6+tw(String(tiersOf(v)[0][1]));
const gainW=(v,z=1)=>gainCoins(v,0,0,z,false);
function drawMoney(){ // one line in the top bar, just left of the MAP button (james): every coin from the highest you have down to copper, highest first
  const parts=split(copper),top=Math.max(0,parts.findLastIndex(n=>n>0)),cell=20; // cell: a coin, three digits and a gap
  for(let t=top;t>=0;t--){const s=String(parts[t]),x=MB.x-3-cell*(t+1)-Math.max(0,tw(s)-11);coin(t,x,11);text(s,x+6,11,TIERS[t].h)} // a very long number, only possible for the highest coin, grows to the left
}
// Heroes start at level 1; rebuying one raises its level for the price in game/economy.py. The cap is MAX_LEVEL in game/rules.py.
// ups[i] counts the levels bought, so level = ups + 1. Saves hold ups, which keeps the strength of heroes from before levels.
const MAX_UPS=MAX_LEVEL-1,price=i=>HERO_STEP*owned.filter(Boolean).length,upPrice=i=>LEVEL_PRICES[ups[i]],level=i=>ups[i]+1; // the first hero is free, see game/economy.py
const ZT=Math.min(...spots.map(c=>c.y))-8;
const SB={x:W-6-31,y:5,w:31,h:17};
const CW=43,CH=39,CG=3,PAD=5,LABELW=35; // one row per job: its name on the left, its heroes to the right, A to Z (the order of HEROES itself never matters here)
const inJob=j=>HEROES.flatMap((h,i)=>h.job===JOBS[j].id?[i]:[]).sort((a,b)=>HEROES[a].name.localeCompare(HEROES[b].name)),SHOP_COLS=Math.max(...JOBS.map((_,j)=>inJob(j).length));
const PANEL={y:BAR+4,w:LABELW+SHOP_COLS*(CW+CG)-CG+PAD*2,h:JOBS.length*(CH+CG)-CG+PAD*2};PANEL.x=W-6-PANEL.w;
const slotRect=(row,col)=>({x:PANEL.x+PAD+LABELW+col*(CW+CG),y:PANEL.y+PAD+row*(CH+CG),w:CW,h:CH});
const cardRect=i=>{const row=JOBS.findIndex(j=>j.id===HEROES[i].job);return slotRect(row,inJob(row).indexOf(i))}; // i is a HEROES index
const soonAt=p=>shopOpen?JOBS.findIndex((_,j)=>!inJob(j).length&&inR(p,slotRect(j,0))):-1; // the SOON card of a job without heroes
const inR=(p,r)=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h;
const cardAt=p=>shopOpen?HEROES.findIndex((_,i)=>inR(p,cardRect(i))):-1;
const onButton=(p,b)=>inR(p,{x:b.x-2,y:b.y-(b.y<STB.y?6:2),w:b.w+4,h:b.h+(b.y===STB.y?4:8)}); // START, PAUSE and the auto switches: a bit larger than they look, for fingers, up to the row next to them
const overShop=p=>(shopOpen||mapOpen)&&inR(p,PANEL); // the open shop or map is in the way
const uiAt=p=>inR(p,SB)||inR(p,MB)||reached(stageAt(p))||(QB()&&!overShop(p)&&inR(p,QB()))||[STB,SPB,AUB,RRB,SPDB,MUB].some(b=>onButton(p,b))||cardAt(p)>=0;
const tw=t=>t.length*4-1;
function uiClick(p){
  const q=QB();if(q&&!overShop(p)&&inR(p,{x:q.x-4,y:q.y-4,w:q.w+8,h:q.h+6})){quickMove(sel);return true}
  if(inR(p,SB)){shopOpen=!shopOpen;mapOpen=false;return true}
  if(inR(p,MB)){mapOpen=!mapOpen;shopOpen=false;return true}
  if(onButton(p,STB)){setPaused(false);startRound();return true} // goes on with a stopped fight, or starts the next one
  if(onButton(p,SPB)){if(canStop())setPaused(true);return true}
  const s=stageAt(p);if(s>=0){goToStage(s);return true}
  const i=cardAt(p);if(i>=0){buyHero(i);return true}
  if(onButton(p,AUB)){setAuto(!auto);return true}
  if(onButton(p,SPDB)){nextSpeed();return true}
  if(onButton(p,MUB)){setMuted(!muted);return true}
  if(onButton(p,RRB)){setRerun(!rerun);return true}
  const j=soonAt(p);if(j>=0){say('The first '+JOBS[j].id+' hero is coming soon.');return true}
  return overShop(p);
}
function buyHero(i){
  const h=HEROES[i],c=price(i),first=!boughtAny;
  if(owned[i]){upgradeHero(i);return}
  if(copper<c){say('Not enough money: the '+h.name+' costs '+moneyWords(c)+'.');return}
  const k=dest();
  copper-=c;owned[i]=true;boughtAny=true;settle({hero:i,paid:c},k);sel=k;pick=-1;info();
  if(k>=MAX)say(h.name+' is at the camp. Tap a square to swap.');else if(phase==='battle')say(h.name+(joinFight(k)?' joins the fight!':' goes in after this round.'));
  if(first)say(h.name+' recruited. From now on heroes cost money.');
}
function upgradeHero(i){
  const n=HEROES[i].name,c=upPrice(i);
  if(ups[i]>=MAX_UPS){say(n+' is at the top level, '+MAX_LEVEL+'.');return}
  if(copper<c){say('The next level for the '+n+' costs '+moneyWords(c)+'.');return}
  copper-=c;ups[i]++;strengthen(i);const q=at(placeOf(i));q.paid=(q.paid||0)+c;const S=SPELLS[i][UNLOCK.indexOf(level(i))];say(n+(S?' level '+level(i)+' learned '+S.name.toLowerCase()+'!':' is now level '+level(i)+'. '+(ups[i]<MAX_UPS?'Next: '+moneyWords(upPrice(i))+'.':'That is the most.')));
}
