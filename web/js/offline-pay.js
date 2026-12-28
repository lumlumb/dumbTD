// ---- offline earnings: money for the time the game was closed or hidden. ----
// Time away pays, once for every `away` milliseconds of ROUNDS, what the enemies of the round after the highest cleared one drop (bosses not counted), up to
// AWAY_MAX of time. That is the round the team is working on, so its coins are the ones the next levels cost.
let gift=null; // the welcome-back summary on screen, until it is tapped
const awayRound=()=>ROUNDS[Math.min(best,MAX_ROUND-1)];
function welcome(ms){
  if(!grid.some(q=>q.hero!=null))return; // nobody on the squares to earn anything
  const{copper:pay,unit,away}=awayRound(),v=Math.floor(pay/unit*Math.min(ms,AWAY_MAX)/away)*unit;if(v<1)return;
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
