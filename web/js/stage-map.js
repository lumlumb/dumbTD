// ---- the map: every stage that was reached can be picked again. Toggled by the button left of SHOP, opens in the shop's place ----
// Going back takes nothing away: best (the highest round ever beaten) stays, so the newest stage always goes on where the player got to.
let mapOpen=false;
const MB={x:SB.x-3-27,y:SB.y,w:27,h:SB.h},MAP_COLS=2,MAP_W=Math.floor((PANEL.w-PAD*2-CG)/MAP_COLS); // whole pixels, or the text blurs
const stageRect=s=>({x:PANEL.x+PAD+s%MAP_COLS*(MAP_W+CG),y:PANEL.y+PAD+Math.floor(s/MAP_COLS)*(CH+CG),w:MAP_W,h:CH}); // s is a MAPS index
const stageAt=p=>mapOpen?MAPS.findIndex((_,s)=>inR(p,stageRect(s))):-1;
const lastOf=s=>s+1<MAPS.length?MAPS[s+1].from-1:MAX_ROUND,beaten=s=>best>=lastOf(s),reached=s=>s>=0&&best>=MAPS[s].from-1;
const entry=s=>beaten(s)?MAPS[s].from:best+1; // the round a stage starts with: its first one, or where the player got to in the newest stage
function goToStage(s){
  if(!reached(s)){say('Beat round '+(MAPS[s].from-1)+' to unlock stage '+(s+1)+'.');return}
  mapOpen=false;round=entry(s);autoT=0;setPaused(false);
  if(phase==='battle')headHome(); // the round being fought is given up; what it paid so far stays
  banner={t:'STAGE '+(s+1),life:1.8};say('Off to stage '+(s+1)+', round '+round+'.');
}
function drawMapButton(){
  const b=MB;rr(b.x,b.y,b.w,b.h,C.ink);rr(b.x+1,b.y+1,b.w-2,b.h-2,mapOpen?C.gold:C.stone);rr(b.x+2,b.y+2,b.w-4,b.h-4,C.night);
  text('MAP',b.x+8,b.y+6,mapOpen?C.gold:C.mist);
}
function drawStages(){
  if(!mapOpen)return;
  const P=PANEL,now=mapAt(round),over=aim&&!aim.until?stageAt(aim):-1;rr(P.x,P.y,P.w,P.h,C.ink);rr(P.x+1,P.y+1,P.w-2,P.h-2,C.stone);rr(P.x+2,P.y+2,P.w-4,P.h-4,C.night);
  MAPS.forEach((M,s)=>{
    const r=stageRect(s),open=reached(s),here=s===now,x=r.x+37,pw=30,ph=r.h-6;
    rr(r.x,r.y,r.w,r.h,here?C.gold:!open?C.dot:s===over?C.mist:beaten(s)?'#38b764':C.stone);rr(r.x+1,r.y+1,r.w-2,r.h-2,here?'#4a3f35':open?C.slate:C.night);
    rect(r.x+3,r.y+3,pw,ph,C.ink);
    if(open)ctx.drawImage(M.img,0,s?BAR:H-ph*2,pw*2,ph*2,r.x+3,r.y+3,pw,ph); // a corner of its map at half size: top left, or the tent for the first one, which is bare up there
    else text('?',r.x+3+((pw-5)>>1),r.y+3+((ph-10)>>1),C.stone,2);
    text('STAGE '+(s+1),x,r.y+4,open?C.gold:C.stone);
    if(open)text(M.name.toUpperCase(),x,r.y+12,WH);
    text(open?'ROUND '+entry(s):'ROUNDS '+M.from+'-'+lastOf(s),x,r.y+(open?20:12),open?C.mist:C.stone);
    text(here?'YOU ARE HERE':!open?'LOCKED':beaten(s)?'BEATEN':'NEWEST',x,r.y+(open?29:20),here?C.gold:!open?C.stone:beaten(s)?'#a7f070':C.mist);
  });
}
