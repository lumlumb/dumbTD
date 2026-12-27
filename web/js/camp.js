// ---- the camp: heroes beyond the 8 on the squares rest around the campfire, and swap in and out ----
// Drag a hero between the squares and the camp or around the campfire, tap one at the camp and then a square, or use the quick way:
// tap a hero twice, or tap it and press the button left of the squares (quickMove). This works at any time: during a round
// whoever is fighting finishes it, and the new line-up starts with the next one. So auto-battle never locks anyone out.
const CAMP={x:0,y:H-VILL-4,w:W,h:VILL+4}; // everything below the squares: a hero dropped anywhere here rests
// The 20 places to rest, two rows on both sides of the fire, clear of the chocobos. In the order they fill up on their own: from the fire
// outwards, leaving every other place open for as long as there is room. A resting hero keeps its place (q.seat) until the player moves it.
const SEATS=[0,2,4,1,3].flatMap(i=>[[26,10],[16.5,27]].flatMap(([x,up])=>[1,-1].map(d=>({x:Math.round(FIRE.x+d*(x+i*19)),y:H-up}))));
const seatFree=s=>!bench.some(q=>q.seat===s);
const nextSeat=()=>Math.max(0,SEATS.findIndex((_,s)=>seatFree(s)));
const seatOf=q=>q.seat??=nextSeat();
const benchSpot=n=>SEATS[bench[n]?seatOf(bench[n]):nextSeat()]; // past the last one: where the next hero to rest will stand
const nearSeat=(p,q)=>{let b=-1,d=1e9;SEATS.forEach((o,s)=>{const x=dist(o,p);if(x<d&&(seatFree(s)||q.seat===s)){d=x;b=s}});return b}; // the free place nearest to p for q; its own counts as free
const benchAt=p=>{ // place of the resting hero under p, or -1
  let k=-1,d=13;bench.forEach((_,n)=>{const q=dist(benchSpot(n),p);if(q<d){d=q;k=MAX+n}});return k};
function movePlace(from,to,p=FIRE){ // to: a square, a hero at the camp to swap with, or CAMP to rest at the free place nearest to p
  const q=at(from),i=q.hero;
  if(from>=MAX&&(to===CAMP||to>=MAX)){ // only around the campfire: nobody comes or goes
    if(to===CAMP)q.seat=nearSeat(p,q);else{const o=at(to);[q.seat,o.seat]=[seatOf(o),seatOf(q)]}
    sel=-1;info();return}
  if(to===CAMP){grid[from]={hero:null};q.seat=nearSeat(p,q);bench.push(q)}
  else if(from>=MAX&&isEmpty(to)){bench.splice(from-MAX,1);grid[to]=q;delete q.seat}
  else{const o=at(to),[out,inn]=from>=MAX?[o,q]:to>=MAX?[q,o]:[];if(out){out.seat=seatOf(inn);delete inn.seat} // whoever comes to rest takes the other's place
    for(const[k,v]of[[from,o],[to,q]])if(k<MAX)grid[k]=v;else bench[k-MAX]=v}
  for(const u of units)u.k=placeOf(u.hero); // fighters walk home to their new place
  if(!isEmpty(pick))pick=-1;
  const camp=placeOf(i)>=MAX,n=HEROES[i].name,later=phase==='battle'?' after this round.':'.';
  sel=camp?-1:placeOf(i);
  if(camp)say(n+' rests at the camp'+later);
  else if(from>=MAX)say(n+' goes in'+later);
  else info();
}
const QB=()=>{ // the button left of the squares for the chosen hero, or null
  const q=at(sel);if(!q||q.hero==null||drag&&drag.moved||sel>=MAX&&!ranked.some(isEmpty))return null;
  const t=sel<MAX?'REST':'SEND IN',w=tw(t)+16;return{x:spots[0].x-8-w,y:spots[0].y+9,w,h:STB.h,t}}; // beside the lower row, where no name plate covers it
function quickMove(k){ // from a square to the next free place at the camp, or from the camp to an empty square
  if(k<MAX)movePlace(k,CAMP,SEATS[nextSeat()]);
  else if(ranked.some(isEmpty))movePlace(k,dest());
  else say('All squares are taken. Tap one to swap.')}
function removeHero(k){const q=at(k);owned[q.hero]=false;ups[q.hero]=0;if(k<MAX)grid[k]={hero:null};else bench.splice(k-MAX,1);sel=-1;boughtAny=owned.some(Boolean)} // admin menu only: in the game nobody ever loses a hero
function drawBench(){
  const moving=drag&&drag.moved;
  bench.map((q,n)=>({q,n,...benchSpot(n)})).sort((a,b)=>a.y-b.y).forEach(({q,n,x,y})=>{ // those further back first
    const k=MAX+n,o=moving&&k===drag.from&&hover!==k&&at(hover);
    rect(x-6,y+5,12,2,map().shade);
    if(k===sel||k===hover){const c=k===sel?C.gold:C.mist;rect(x-8,y+6,16,2,C.ink);rect(x-7,y+6,14,1,c)}
    if(moving&&k===drag.from){if(o&&o.hero!=null)ghost(o.hero,x-SIZE/2,y-SIZE/2-2,.6)} // it is being dragged: shows who comes here if the drop is a swap
    else ghost(q.hero,x-SIZE/2,y-SIZE/2-2,isOut(k)?.35:1); // faint: still finishing the round
  });
}
function drawCamp(){ // while a hero is dragged: show the free places, and for one from a square outline the camp and say what a drop there does
  if(!drag||!drag.moved)return;
  if(inR(drag,CAMP)&&(hover<0||hover===drag.from)){const to=nearSeat(drag,at(drag.from));
    SEATS.forEach((o,s)=>{if(s===to){rect(o.x-8,o.y+6,16,2,C.ink);rect(o.x-7,o.y+6,14,1,C.gold)}else if(seatFree(s))rect(o.x-2,o.y+6,4,1,C.mist)})}
  if(drag.from>=MAX)return;
  const over=inR(drag,CAMP),c=over?C.gold:C.mist,b=CAMP;
  for(let x=0;x<W;x+=over?1:6){const w=over?1:3;rect(x,b.y,w,1,c);rect(x,H-1,w,1,c)}
  for(let y=b.y;y<H;y+=over?1:6){const h=over?1:3;rect(0,y,1,h,c);rect(W-1,y,1,h,c)}
  const t='REST',w=tw(t)+8,x=over?Math.max(2,Math.min(W-w-2,Math.round(drag.x-w/2))):(W-w)>>1,y=over?Math.round(drag.y)-SIZE/2-14:b.y+2; // at rest it sits just above the campfire
  rr(x,y,w,11,C.ink);rr(x+1,y+1,w-2,9,c);rr(x+2,y+2,w-4,7,C.night);text(t,x+4,y+3,c);
}
