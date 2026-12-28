function drawShopButton(){
  const b=SB,open=shopOpen;
  rr(b.x,b.y,b.w,b.h,C.ink);rr(b.x+1,b.y+1,b.w-2,b.h-2,open?C.gold:C.stone);rr(b.x+2,b.y+2,b.w-4,b.h-4,C.night);
  text('SHOP',b.x+8,b.y+6,open?C.gold:C.mist);
}
// name on a shop card, centred; a two-word name takes two lines
function cardName(t,r,c){const l=t.split(' ');l.forEach((w,j)=>text(w,r.x+((r.w-tw(w))>>1),r.y+(l.length>1?19:22)+j*6,c))}
function drawShop(){
  if(!shopOpen)return;
  const P=PANEL;rr(P.x,P.y,P.w,P.h,C.ink);rr(P.x+1,P.y+1,P.w-2,P.h-2,C.stone);rr(P.x+2,P.y+2,P.w-4,P.h-4,C.night);
  JOBS.forEach((J,j)=>{
    const r=slotRect(j,0),n=J.label.length;
    if(j)rect(P.x+PAD,r.y-2,P.w-PAD*2,1,C.slate);
    J.label.forEach((w,l)=>text(w,P.x+PAD,r.y+((CH-n*7+2)>>1)+l*7,C.mist));
    if(!inJob(j).length){rr(r.x,r.y,r.w,r.h,C.dot);rr(r.x+1,r.y+1,r.w-2,r.h-2,C.night);text('?',r.x+((r.w-5)>>1),r.y+9,C.stone,2);text('SOON',r.x+((r.w-15)>>1),r.y+27,C.mist)}
  });
  HEROES.forEach((h,i)=>{
    const r=cardRect(i),own=owned[i],full=own&&ups[i]>=MAX_UPS,pr=own?upPrice(i):price(i),ok=full||copper>=pr,out=grid.some(q=>q.hero===i),dim=out?'#a8967a':C.stone; // dim: text of what you can't afford yet
    rr(r.x,r.y,r.w,r.h,own?(ok?'#38b764':'#2c5a4a'):ok?C.stone:C.dot);rr(r.x+1,r.y+1,r.w-2,r.h-2,C.slate); // green: already on the team
    if(out){rr(r.x,r.y,r.w,r.h,C.gold);rr(r.x+1,r.y+1,r.w-2,r.h-2,'#4a3f35');text('OUT',r.x+r.w-15,r.y+11,C.gold)} // gold: out on a square, not resting at the camp
    drawHero(i,r.x+(own?3:(r.w-14)>>1),r.y+3);if(own){const t='LV'+level(i);text(t,r.x+r.w-3-tw(t),r.y+3,'#a7f070')}
    cardName(h.tag,r,ok?WH:dim);
    const y=r.y+33;
    if(full)text('MAX',r.x+((r.w-11)>>1),y-1,C.gold);
    else{const k=own?'UP':pr?'NEW':'',kw=k?tw(k)+3:0,w=kw+(pr?priceTagW(pr):tw('FREE')),x=r.x+((r.w-w)>>1); // says what the price is for: recruiting a NEW hero, or the next level (UP) of one you have
      if(k)text(k,x,y-1,!ok?dim:own?'#a7f070':C.mist);
      if(pr)priceTag(pr,x+kw,y-1,ok?C.gold:dim);else text('FREE',x,y-1,C.gold)}
  });
}
// The hero's card: stats and abilities. Shown for the shop card being pointed at (mouse) or tapped once (touch),
// and for the target: the hero that was clicked in battle, on a square or at the camp. A click on it again, on the card or on empty ground closes it.
let tip=-1; // HEROES index of the shop card, or -1
let target=-1; // HEROES index of the clicked hero, or -1
const TIP={y:PANEL.y,w:PANEL.x-4,end:ZT-18,left:2,right:W-2-(PANEL.x-4)}; // next to the shop, above the squares and their buttons
let tipLeft=true; // which side the target's card is on: the one away from the hero at the time of the click. With the shop open it is always the left
function aimAt(i,x){target=i===target?-1:i;tipLeft=x>=W/2} // x: where the hero was clicked
const shown=()=>drag&&drag.moved||gift?-1:shopOpen&&tip>=0?tip:target>=0&&owned[target]?target:-1; // whose card is open, or -1
function tipLayout(i){ // where the card is, what it shows, and how tall that makes it
  const stats=[['HP',s=>s.hp],['MP',s=>s.mp||0],['DAMAGE',s=>s.dmg*(s.deals||1)],['AGILITY',s=>s.agi],['ATK SPEED',s=>1/s.cd,2,'/S'],['CRIT',s=>s.crit*100,1,'%']].filter(([k])=>k!=='MP'||STATS[i].mp);
  const kit=SPELLS[i],row=7,tall=g=>30+stats.length*row+kit.length*(g+row)+2,gap=[9,8,7].find(g=>TIP.y+tall(g)<=TIP.end)||7;
  return{stats,kit,top:30+stats.length*row,gap,row,x:shopOpen||tipLeft?TIP.left:TIP.right,y:TIP.y,w:TIP.w,h:tall(gap)}}
const onCard=p=>shown()>=0&&inR(p,tipLayout(shown()));
function drawTip(){ // the stats, then the whole kit with the level that unlocks each part
  const i=shown();if(i<0)return;
  const n=ups[i],st=heroStats(i,n),up=owned[i]&&n<MAX_UPS?heroStats(i,n+1):null; // owned heroes also show what the next level adds
  const{stats,kit,top,gap,row,x,y,w,h}=tipLayout(i),lv=owned[i]?n+1:0,l=x+5,r=x+w-5;
  rr(x,y,w,h,C.ink);rr(x+1,y+1,w-2,h-2,C.gold);rr(x+2,y+2,w-4,h-4,C.night);
  text(HEROES[i].name.toUpperCase()+(lv?' LEVEL '+lv+'/'+MAX_LEVEL:''),l,y+6,C.gold);
  const pr=lv?upPrice(i):price(i),buy=!lv?(pr?'RECRUIT FOR '+moneyWords(pr).toUpperCase():'RECRUIT FOR FREE'):up?'NEXT LEVEL FOR '+moneyWords(pr).toUpperCase():'TOP LEVEL';text(buy,l,y+14,lv?'#a7f070':C.mist);rect(l,y+21,w-10,1,C.slate);
  const num=(v,d=1)=>String(+v.toFixed(d));
  stats.forEach(([k,f,d,unit=''],j)=>{const ty=y+25+j*row,t=num(f(st),d)+unit;text(k,l,ty,C.mist);text(t,r-30-tw(t),ty,WH);
    if(up){const g='+'+num(f(up)-f(st),d);text(g,r-tw(g),ty,'#a7f070')}});
  rect(l,y+top-4,w-10,1,C.slate);
  kit.forEach((S,j)=>{const ty=y+top+j*(gap+row),has=lv>=UNLOCK[j],t=S.passive?(tw(S.name)<70?'PASSIVE':''):(S.cost?S.cost+'MP ':'')+S.wait+'S',lt=String(UNLOCK[j]); // no room for the word next to a very long name
    text(lt,l,ty,has?'#a7f070':C.stone);text(S.name,l+14,ty,has?S.c:C.stone);text(t,r-tw(t),ty,has?C.mist:C.stone);
    slimText(S.info,l,ty+row,has?WH:C.stone)}); // always one line: tests/test_game.py checks the length
}
function drawTarget(){ // a gold ring at the feet of the clicked hero while it fights
  if(target<0||phase==='idle')return;
  const u=units.find(u=>u.hero===target&&!u.dead);if(!u||u.leap||u.hop)return;
  const x=Math.round(u.x),y=Math.round(u.y)+5;
  rect(x-6,y-1,12,1,C.gold);rect(x-8,y,2,3,C.gold);rect(x+6,y,2,3,C.gold);rect(x-6,y+3,12,1,C.gold);
}
