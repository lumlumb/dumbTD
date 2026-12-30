// Who is this? Pointing at a hero shows its name, job and level, wherever it stands; on a touch screen, tapping it does for a few seconds.
let aim=null; // {x,y} of the mouse, or {hero,until} after a tap
const fighterAt=(p,far=11)=>phase==='idle'?null:nearest(p,units.filter(u=>!u.leap&&!u.hop&&dist(u,p)<far));
const heroAt=p=>{if(overShop(p))return null;const u=fighterAt(p);if(u)return u.hero;const q=at(placeAt(p));return q?q.hero:null}; // a HEROES index, or null
function drawName(){
  if(!aim||drag&&drag.moved||gift||!aim.until&&onCard(aim))return;
  const i=aim.until?(performance.now()<aim.until?aim.hero:null):heroAt(aim);if(i==null||!owned[i]||i===shown())return;
  const k=placeOf(i),u=phase==='idle'?null:units.find(u=>u.hero===i&&!u.dead),o=u&&(aim.until||dist(u,aim)<11)?u:home(k); // the fighter, or its empty place while it is away
  const h=HEROES[i],a=h.name.toUpperCase(),b=h.job.toUpperCase()+' - LEVEL '+level(i),w=Math.max(tw(a),tw(b))+10;
  const x=Math.max(2,Math.min(W-w-2,Math.round(o.x-w/2))),y=Math.max(BAR+2,Math.round(o.y)-35);
  rr(x,y,w,21,C.ink);rr(x+1,y+1,w-2,19,C.stone);rr(x+2,y+2,w-4,17,C.night);
  text(a,x+((w-tw(a))>>1),y+5,C.gold);text(b,x+((w-tw(b))>>1),y+12,C.mist);
}
// Enlarges the finished picture by whole steps; the browser then shrinks it to the size fit() chose, so every dot looks equally big at any size.
function zoom(k){if(cv.width!==W*k){cv.width=W*k;cv.height=H*k}show()}
function show(){view.imageSmoothingEnabled=false;view.drawImage(field,0,0,cv.width,cv.height)}
let last=performance.now();
function frame(now=performance.now()){
  const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;clockIn();if(!paused&&!elsewhere)for(let i=0;i<speed;i++)update(dt);
  drawMeter(now);drawMap(dt);
  spots.forEach((_,k)=>drawSpot(k));drawBench();drawMark();drawLabels();drawBanner();drawNote();drawTarget();drawBattle();drawName();drawShop();drawStages();drawHud();drawMoney();drawShopButton();drawShopArrow();drawMapButton();drawTip();drawCamp();drawGift();drawElsewhere();
  if(drag&&drag.moved){const sl=at(drag.from),to=spots[hover];drawSquare(to?to.x:Math.round(drag.x-SIZE/2),to?to.y-1:Math.round(drag.y-SIZE/2),C.gold,sl&&sl.hero)}
  show();requestAnimationFrame(frame);
}
frame();
