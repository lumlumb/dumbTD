// ---- offline earnings: copper for the time the game was closed or hidden. Placeholder numbers ----
// Every AWAY_ROUND of time away pays what the enemies of the highest cleared round drop (bosses not counted), up to AWAY_MAX of time.
// A full AWAY_MAX is worth about 3 levels for each of eight heroes who keep up with the rounds, at any stage: it pays 120 copper times the round, and a level for all eight costs 40 times their level.
let gift=null; // the welcome-back summary on screen, until it is tapped
function roundPay(r){return ROUNDS[Math.max(1,r)-1].copper}
function welcome(ms){
  if(!grid.some(q=>q.hero!=null))return; // nobody on the squares to earn anything
  const v=Math.floor(roundPay(best)*Math.min(ms,AWAY_MAX)/AWAY_ROUND);if(v<1)return;
  copper+=v;gift={v,ms};say(paidBack?PAID_BACK():'You earned '+moneyWords(v)+'.');save();
}
const GIFT={x:(W-150)>>1,y:166,w:150,h:62};
function drawGift(){
  if(!gift)return;
  const b=GIFT,m=Math.floor(gift.ms/60e3),d=Math.floor(m/1440),h=Math.floor(m/60)%24,mid=(t,y,c,z=1)=>text(t,(W-tw(t)*z)>>1,y,c,z);
  rr(b.x,b.y,b.w,b.h,C.ink);rr(b.x+1,b.y+1,b.w-2,b.h-2,C.gold);rr(b.x+2,b.y+2,b.w-4,b.h-4,C.night);
  mid('WELCOME BACK',b.y+8,C.gold,2);
  mid('AWAY '+(d?d+'D ':'')+(h?h+'H ':'')+m%60+'M'+(gift.ms>AWAY_MAX?' - PAID FOR '+AWAY_MAX/3600e3+'H':''),b.y+25,C.mist);
  gainCoins(gift.v,(W-gainW(gift.v,2))>>1,b.y+35,2);
  mid('TAP TO CLOSE',b.y+51,C.stone);
}
