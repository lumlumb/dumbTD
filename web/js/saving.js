// ---- saving ----
// The save goes to this browser (localStorage) every few seconds. On the claude.ai page it is also kept in the page's own
// database, private to each player, so it follows them to other devices. Under Flask there is only the browser copy.
// A save names heroes by id and holds plain values, so new heroes, new prices or a new order don't break old saves.
// If a later version needs a different shape, raise SAVE_V and convert the older ones in load().
const SAVE_KEY='pixel-defense-save',SAVE_V=1,SID=Math.random().toString(36).slice(2); // SID: this open page
let seen=Date.now(); // last moment the game was running here; hidden pages stand still
let mark=0,playedFor=0,elsewhere=false; // mark: how recent the save we continued from is. playedFor: time played here since then. elsewhere: another open page took over the game
const state=()=>({v:SAVE_V,sid:SID,at:seen,cols:COLS,cap:MAX_ROUND,copper,round,best,auto,rerun,fast:speed/SPEED,ups:Object.fromEntries(HEROES.map((h,i)=>[h.id,ups[i]])),
  squares:[...grid,...bench].map((q,k)=>({k,who:q.hero==null?null:HEROES[q.hero].id,paid:q.paid||0,...(k>=MAX&&{seat:seatOf(q)})}))}); // k from MAX up: resting at the camp, at SEATS[seat]
const whole=(v,min,max=Infinity)=>Number.isFinite(v)?Math.min(max,Math.max(min,Math.floor(v))):min;
let paidBack=0; // copper the last load() gave back for squares and units that are no longer in the game
const PAID_BACK=()=>'The game changed: '+moneyWords(paidBack)+' back.';
function load(d){ // puts a save into the game; anything missing or unknown falls back to something harmless
  if(!d||!Array.isArray(d.squares))return false;
  grid=noOne();bench=[];pick=-1;owned=HEROES.map(()=>false);copper=whole(d.copper,0);
  ups=HEROES.map(h=>whole(d.ups&&d.ups[h.id],0,MAX_UPS));
  // Older saves come from a grid 11 or 12 wide (no cols means 12) with 3 free squares and more for sale at 25, 50, 75... copper.
  // Every square bought there is paid back, and each hero goes to the free square nearest to where it stood, front rows staying in front.
  // Whoever finds no free square rests at the camp.
  const cols=whole(d.cols,0)||12,all=d.squares.filter(Boolean);
  const place=q=>{const k=whole(q.k,0);if(cols===COLS&&(k>=MAX||isEmpty(k)))return k;
    const c=(k%cols+.5)*COLS/cols-.5,r=Math.min(ROWS-1,Math.floor(k/cols)),far=a=>Math.hypot(a%COLS-c,Math.floor(a/COLS)-r);
    return ranked.filter(isEmpty).sort((a,b)=>far(a)-far(b))[0]??MAX};
  paidBack=0;if(cols>=11)for(let n=1;n<=all.length-3;n++)paidBack+=25*n;
  for(const q of all){
    const i=HEROES.findIndex(o=>o.id===q.who),paid=whole(q.paid,0);
    if(i>=0&&!owned[i]){const o={hero:i,paid},to=place(q);if(to>=MAX&&SEATS[q.seat]&&seatFree(q.seat))o.seat=q.seat;settle(o,to);owned[i]=true}
    else if(q.who!=null)paidBack+=paid; // no longer in the game, like the basic units older saves can hold: everything paid for it comes back
  }
  copper+=paidBack;
  ups=ups.map((n,i)=>owned[i]?n:0);boughtAny=owned.some(Boolean);
  best=whole(d.best,0,MAX_ROUND);round=whole(d.round,1,MAX_ROUND);if(round===(whole(d.cap,0)||20)&&best===round&&round<MAX_ROUND)round++; // it had beaten the last round there was (saves without a cap are from when that was 20): go on to the new ones
  seen=mark=whole(d.at,0);playedFor=0;gift=null;
  phase='idle';regroup=false;units=[];foes=[];shots=[];zones=[];fx=[];banner=null;campHp=VMAX;sel=-1;drag=null;setAuto(!!d.auto);rerun=auto&&!!d.rerun;setSpeed(SPEED*(SPEEDS.includes(d.fast)?d.fast:1));
  say(paidBack?PAID_BACK():'Welcome back. Round '+round+' is ready.');return true;
}
function readLocal(){try{return JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){return null}}
function save(){if(elsewhere)return;try{localStorage.setItem(SAVE_KEY,JSON.stringify(state()))}catch(e){blocked=true}pushOnline()}
let blocked=false; // this browser refuses to store anything
const newer=d=>d&&d.sid!==SID&&d.at>mark; // saved by another open page after the point we continued from
let online=null,onlineOk=false,pushing=false,pushedAt=0,pulledAt=0,pushed=''; // online: the player's document in the page's database, or null. onlineOk: it has been read, so writing can't bury a newer save
async function pushOnline(now=false){
  if(!onlineOk||pushing||elsewhere||(!now&&Date.now()-pushedAt<30000))return;
  const d=state(),same=JSON.stringify({...d,at:0});if(!now&&same===pushed)return;
  pushing=true;pushedAt=Date.now();try{await online.set(d);pushed=same}catch(e){}pushing=false; // on failure the browser copy still holds, and the next save tries again
}
async function pullOnline(){ // picks up a newer save from another device, then allows writing
  if(!online)return;onlineOk=false;pulledAt=Date.now();
  try{const s=await online.get();if(s.metadata&&s.metadata.fromCache)return;
    const d=s.exists?s.data():null;if(newer(d)&&!(playedFor>60000&&worth()>=worthOf(d))){load(d);clockIn()} // read late, after playing here for a while: keep whichever is further along
    onlineOk=true;pushOnline(true)}catch(e){}
}
const worthOf=d=>whole(d.copper,0)+(d.squares||[]).reduce((n,q)=>n+whole(q.paid,0),0),worth=()=>worthOf(state());
function resume(){ // the page is looked at again: continue from the latest save, wherever it was made
  const d=readLocal();if(newer(d))load(d);elsewhere=false;onlineOk=false;clockIn();save();return pullOnline(); // the database is read again before anything is written to it
}
const leave=()=>{if(elsewhere)return;save();pushOnline(true);mark=seen;playedFor=0};
document.addEventListener('visibilitychange',()=>document.hidden?leave():resume());
addEventListener('pagehide',leave);
const taken=d=>{if(newer(d)&&!document.hidden)elsewhere=true};
addEventListener('storage',e=>{if(e.key===SAVE_KEY)taken(readLocal())});
setInterval(()=>{if(document.hidden)return;save();if(online&&!onlineOk&&!elsewhere&&Date.now()-pulledAt>30000)pullOnline()},5000);
function drawElsewhere(){
  if(!elsewhere)return;ctx.globalAlpha=.75;rect(0,BAR,W,H-BAR,C.ink);ctx.globalAlpha=1;
  ['PLAYING IN ANOTHER WINDOW','TAP TO PLAY HERE'].forEach((t,i)=>text(t,(W-tw(t))>>1,190+i*12,i?C.gold:C.mist));
}
function clockIn(){if(elsewhere)return;const now=Date.now(),gap=now-seen;seen=now;if(gap<1000)playedFor+=Math.max(0,gap);else if(gap>=AWAY_MIN)welcome(gap)}
