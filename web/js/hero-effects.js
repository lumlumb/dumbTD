const TIMERS=['regenT','rageT','darkT','songT','hasteT','heatT','guardT','havenT','holyT','undeadT']; // seconds left of each timed effect on a hero
// ---- effects of the second set of jobs ----
TIMERS.push('fateT','wakeT','wallT','wingT','clonesT','vividT','seraT'); // level 100
TIMERS.push('whetT','stealT','hideT','zealT','oblT','veilT','cryT','bloodT','stretchT','passageT','armsT','lightT','agesT','danceT','channelT'); // the level 70 and 80 abilities
TIMERS.push('keraT','holosT','cardT','circleT','partnerT','tangoT','treatT');
TIMERS.push('coverT','litT','broT','poisT','minneT','hyperT','expT','augurT','shroudT','sideT','clapT'); // level 10
const winged=u=>u.wingT>0?u.wing:1; // ONE WINGED ANGEL: more damage, and with it more healing, which goes by damage. Shields that go by health ask for it themselves
const boons=u=>(u.circleT>0?1.15:1)*(u.cardT>0?1.25:1)*(u.partnerT>0?1.2:1)*(treat(u,'DAMAGE UP')?1.25:1)*(u.agesT>0?1.1:1)*(u.cryT>0?u.cry:1)*(u.bloodT>0?u.rush:1)*winged(u)*(u.vividT>0?u.vivid:1)*(u.broT>0?u.bro:1)*(u.augurT>0?u.augur:1);
const tempo=u=>(u.partnerT>0?1.2:1)*(treat(u,'SPEED UP')?1.25:1)*(1+(u.warm||0))*(u.stretchT>0?u.stretch:1)*(u.expT>0?u.exp:1)*(u.clapT>0?u.clap:1)*(u.zealT>0?kitOf(u,'companion').zeal:1)*(u.passives.bloodlust&&u.face&&!u.face.dead?1+kitOf(u,'bloodlust').gain*(1-low(u.face)):1);
const critOf=u=>(u.passives.culling&&u.cullT<=0)||(u.passives.hawkeye&&u.hawkT<=0)?1:u.crit+(treat(u,'CRIT UP')?.25:0)+(u.agesT>0?.1:0)+(u.litT>0?u.lit:0)+(u.tai||0);
const kitOf=(u,id)=>SPELLS[u.hero].find(S=>S.id===id);
// ---- astrologian: the tarot cards ----
// Three from TAROT READER, three more with DECK BUILDER, and the last three with LOADED DECK (level 90). james: who gets a card is random, only STRENGTH always goes to a damage dealer.
// The cards and their numbers are in game/heroes/tarot.py. use(target, base, u): base is the damage of the one who draws, `this` is the card.
const CARD_USE={
  death(f,base,u){burning=true;hurt(f,f.maxhp*this.part,false,u);burning=false},
  lovers(a,base,u){healUp(a,base*this.mult,u)},
  chariot(a,base,u){giveShield(a,base*this.mult,u)},
  devil(f){f.weak=f.weakT>0?Math.max(f.weak,this.more):this.more;f.weakT=Math.max(f.weakT||0,this.t)},
  tower(f,base,u){blast(u,f,this.r,base*this.mult);nova(f,this.r,COMET,.5)},
  hanged(f){stun(f,this.stun)},
  strength(a){a.cardT=this.t},
  moon(f){f.meek=f.meekT>0?Math.min(f.meek,this.less):this.less;f.meekT=Math.max(f.meekT||0,this.t)},
  wheel(a){a.fateT=this.t}};
for(const card of CARDS)card.use=CARD_USE[card.id];
const deckOf=u=>u.passives.loadeddeck?9:u.passives.deck?6:3;
function drawCard(u,base,deck,n=0,but=null){ // deck: how many cards there are. n: how many came before it in the same burst, so they don't cover each other. but: a card to leave out, unless it is the only one of use. Returns what is shown
  const us=units.filter(a=>!a.dead),fs=foes.filter(f=>!f.dead&&f.y>BAR+4),bare=us.filter(a=>worthShield(a,base*CARDS.find(C=>C.id==='chariot').mult)),small=fs.filter(f=>!f.boss),dps=us.filter(a=>['melee','ranged','caster'].includes(jobOf(a)));
  const who=C=>C.id==='death'?small:C.id==='chariot'?bare:C.id==='strength'?dps:C.foe?fs:us,all=CARDS.slice(0,deck).filter(C=>who(C).length),rest=all.filter(C=>C!==but),l=rest.length?rest:all;if(!l.length)return null; // a card that is of no use to anyone isn't drawn
  const C=l[Math.floor(Math.random()*l.length)],to=who(C)[Math.floor(Math.random()*who(C).length)];C.use(to,base,u);
  const shown={type:'tarot',from:{x:u.x,y:u.y},to,card:C,n,life:1.3,max:1.3,real:true};fx.push(shown);popup(C.name,C.c,to.x,to.y-34,{life:1.2});return shown}
function tickTarot(u,dt){if(regroup||!foes.some(f=>!f.dead))return;if((u.tarotT=(u.tarotT??1)-dt)<=0){
  const S=kitOf(u,'tarot'),base=u.dmg*power(u);u.tarotT=S.wait;let last=null;
  for(let i=0;i<S.cards;i++){const c=drawCard(u,base,deckOf(u),0,last&&last.card);if(c&&last&&c.to===last.to){last.dx=-9;c.dx=9}last=c}}} // different cards; side by side if both are for the same one
// ---- pictomancer ----
function drawn(u){const S=u.passives.paper&&kitOf(u,'paper');if(S)for(const k in u.ready)u.ready[k]-=S.cut} // PEN AND PAPER: a drawing is complete
function coat(u,t){if(!u.passives.painter)return;const S=kitOf(u,'painter');if(u.canvas===t)u.coats=Math.min(S.most,u.coats+1);else{u.canvas=t;u.coats=0}} // THE PAINTER: every hit on the same enemy makes the next one stronger
// ---- red mage ----
// Casts S for free: no mana, no cooldown, and nothing that reacts to casting. from = the ally it is copied from, whose damage it uses.
const FROM_AFAR=['bloodwhetting','crystalcover','oblation','lifelink','innermantra','crest','blood','warcry','judgment','shadowbringer','fullreload','fell','passage','light','salted','geirskogul','meditate','jump','dive','star','finale','heal','iron','circle','blackest','litany','brotherhood','design','poison'],NO_COPY=['signs','harpoon','tauntshout','cover','whispers']; // signs picks among the ninja's own abilities
function freeCast(u,S,t,from=u){
  const fs=foes.filter(f=>!f.dead),us=units.filter(a=>!a.dead);if(u.dead||u.leap||!fs.length)return false;
  if(!charged(from,S))return false;
  if(!t||t.dead)t=nearest(u,fs);if(!reaches(u,t,u.range+25))return false;
  const crit=!!S.mult&&((S.heals&&!!u.foretold)||Math.random()<critOf(u)),keep={x:u.x,y:u.y,bird:u.bird,partner:u.partner},copy=from!==u,close=copy&&(from.role==='melee'||!!S.reach)&&!FROM_AFAR.includes(S.id);
  if(copy){
    if(S.id==='shield'||S.id==='heal')S={...S,part:S.part*from.maxhp/u.maxhp}; // these go by the caster's health
    u.bird=from.bird;u.partner=from;u.copying=true; // sends the falconer's falcon, or dances with the dancer
    if(close){const d=dist(u,t)||1,q=(t.r||4)+7;if(d>q){u.x=t.x+(u.x-t.x)/d*q;u.y=t.y+(u.y-t.y)/d*q}}} // sword work happens next to the enemy
  u.given=!copy; // by TWIN CAST: such a GRAND IMPACT is only the blast
  const done=CAST[S.id](u,t,S,from.dmg*power(u)*(S.mult||0)*(crit?CRIT_MULT:1),crit,us,fs),at={x:u.x,y:u.y};
  u.given=false;if(copy)Object.assign(u,keep,{copying:false});
  if(!done)return false;if(S.heals)u.foretold=false;
  if(close&&!u.leap&&dist(at,u)>6){fx.push({type:'dashin',x:u.x,y:u.y,to:at,life:.3,max:.3});u.hop={...at,t:.35,max:.35}} // and she skips back
  popup(S.name,S.c,u.x,u.y-21,{life:1,by:u,name:true});return true}
const shuffled=l=>l.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
function twinCast(u,S,t){soon((u.leap?u.leap.t:0)+.4,()=>{for(const A of shuffled(u.spells.filter(A=>A.id!==S.id&&!A.top)))if(freeCast(u,A,t)){ring(u,10,'#ff8f8f');return}})}
function tickJack(u,dt){ // JACK OF TRADES: a random ability of a random ally. What is of no use right now is passed over
  if((u.jackT=(u.jackT??kitOf(u,'jack').wait)-dt)>0||regroup||u.leap)return;
  const t=nearest(u,foes);u.jackT=.5;if(!t||!reaches(u,t,u.range))return;
  for(const a of shuffled(units.filter(a=>a!==u&&!a.dead)))for(const S of shuffled(a.spells.filter(S=>!S.top&&!NO_COPY.includes(S.id))))if(freeCast(u,S,t,a)){
    u.jackT=kitOf(u,'jack').wait;fx.push({type:'copied',on:u,from:a,c:S.c,life:.6,max:.6});return}}
// Stunned enemies neither move nor attack. Bosses shake it off in a third of the time.
function stun(f,time){f.stunT=Math.max(f.stunT||0,f.boss?time/3:time)}
// ---- dancer ----
// DANCING QUEEN: every buff that a hero of the team gets lasts longer, whoever it comes from. Not the short ones of standing in a place, and not the
// moments of LIVING DEAD, HOLY GUARD and PHOENIX DOWN. u.had: what was left after the last tick; anything else means that the buff was just given.
const BUFFS=['whetT','stealT','regenT','rageT','darkT','songT','hasteT','heatT','guardT','keraT','holosT','cardT','circleT','partnerT','tangoT','treatT','zealT','oblT','veilT','cryT','bloodT','stretchT','passageT','lightT','agesT','danceT','fateT','wingT','litT','broT','poisT','minneT','hyperT','expT','augurT','clapT'];
function prolong(u,dt){const w=units.find(w=>w.passives.queen&&!w.dead),had=u.had||(u.had={});for(const k of BUFFS)if(u[k]>0){if(w&&u[k]>1&&u[k]!==had[k])u[k]+=kitOf(w,'queen').more;had[k]=u[k]-dt}}
function tickDancer(u,dt){
  if(u.passives.warmed){const S=kitOf(u,'warmed');u.warm=Math.min(S.most,(u.warm||0)+S.gain*dt);for(const k in u.ready)u.ready[k]-=u.warm*dt} // back to 0 when a wave starts
  if(u.passives.partner&&((u.nextP=(u.nextP||0)-dt)<=0||!u.partner||u.partner.dead)){ // DANCE PARTNER: a new one every 10 seconds, or as soon as one falls
    const S=kitOf(u,'partner'),l=units.filter(a=>a!==u&&!a.dead),others=l.filter(a=>a!==u.partner),from=others.length?others:l;
    if(u.partner){u.partner.tangoT=0;if(!u.passives.queen||u.partner.dead)u.partner.partnerT=0} // DANCING QUEEN: the last one keeps it a little longer
    u.nextP=S.wait;u.partner=from[Math.floor(Math.random()*from.length)]||null;if(u.partner){u.partner.partnerT=S.wait;u.partner.shelter=S.less;u.partner.tangoT=u.tangoT||0}} // a tango goes on with the new partner
}
// ---- falconer: the bird ----
// It stays over the enemy nearest to its falconer and comes back to the arm when there is none. u.bird.job is what it was sent to do:
// t = the enemy it dives at, or x and y = a place to go; done() runs on arrival.
const TREATS=['DAMAGE UP','SPEED UP','CRIT UP'],treat=(u,k)=>u.treatT>0&&u.treat===k;
const armOf=u=>({x:u.x+5,y:u.y-6});
let pecking=false;
function tickFalcon(u,dt){
  const b=u.bird||(u.bird={...armOf(u),job:null,arm:true,left:false,rest:0}),arm=armOf(u);
  if(u.passives.hawkeye)u.hawkT=(u.hawkT??kitOf(u,'hawkeye').wait)-dt;
  if(b.job&&b.job.t&&b.job.t.dead){const n=nearest(b.job.t,foes);if(n)b.job.t=n;else b.job=null}   // its prey fell: takes the next one
  const over=regroup?null:nearest(u,foes),seen=over&&reaches(u,over,u.range+20)?over:null;
  if(u.passives.whistle&&seen&&!b.job&&(u.whistleT=(u.whistleT??kitOf(u,'whistle').wait/3)-dt)<=0){ // WHISTLE: back to the arm for a treat
    const S=kitOf(u,'whistle');u.whistleT=S.wait;
    b.job={home:true,done(){b.rest=.8;u.treat=TREATS[Math.floor(Math.random()*TREATS.length)];u.treatT=S.time;popup(u.treat,C.gold,u.x,u.y-21,{life:1,by:u,name:true})}}}
  if(b.lift){const c=b.lift;if(c.leap&&c.leap.id==='flyby'&&!c.dead){const q=flyPos(c);b.left=q.x<b.x;b.x=q.x;b.y=q.y-13;b.arm=false;return}b.lift=null} // FLYBY: it carries someone
  if(b.rest>0){b.rest-=dt;b.x=arm.x;b.y=arm.y;return}
  if(b.fast>0)b.fast-=dt;
  if(u.passives.companion&&seen&&!b.job&&dist(b,seen)<22){const S=kitOf(u,'companion');if((b.peckT=(b.peckT??S.every)-dt*(b.fast>0?S.fast:1))<=0){ // ANIMAL COMPANION: the falcon attacks on its own
    const c=Math.random()<u.crit;b.peckT=S.every;pecking=true;hurt(seen,u.dmg*power(u)*S.mult*(c?CRIT_MULT:1),c,u);pecking=false;fx.push({type:'claw',on:{x:seen.x,y:seen.y},n:Math.floor(T*3)%3,c:'#f4d58a',life:.3,max:.3})}}
  const J=b.job,home=J?J.home:!seen;
  const to=home?arm:J?J.t||J:{x:seen.x+Math.cos(T*2)*11,y:seen.y-12+Math.sin(T*4)*3},dx=to.x-b.x,dy=to.y-b.y,d=Math.hypot(dx,dy),st=(J&&!home?J.spd||190:120)*dt;
  if(b.arm&&home&&!J){b.x=arm.x;b.y=arm.y;return}
  b.arm=false;if(Math.abs(dx)>1)b.left=dx<0;
  if(d>st+2){b.x+=dx/d*st;b.y+=dy/d*st;return}
  b.x=to.x;b.y=to.y;if(home)b.arm=true;if(J){b.job=null;J.done(J.t)}
}
const RELOAD=SPELLS[HEROES.findIndex(h=>h.id==='gunbreaker')].find(S=>S.id==='reload').cut;
const SUMMONER=id=>SPELLS[HEROES.findIndex(h=>h.id==='summoner')].find(S=>S.id===id);
const CULL=()=>SPELLS[HEROES.findIndex(h=>h.id==='reaper')].find(S=>S.id==='culling').wait; // CULLING TIME: u.cullT counts down to the next sure crit
function vanish(u,x,y){nova(u,8,SMOKE,.35);u.x=Math.max(5,Math.min(W-5,x));u.y=Math.max(BAR+15,Math.min(VY-8,y));nova(u,8,SMOKE,.35)} // teleports in a puff of smoke
function stalk(u,fs){ // SHADOW STEP: stays on one enemy until it falls, then appears next to the one with the least health
  if(u.focus&&!u.focus.dead&&fs.includes(u.focus))return u.focus;
  // only enemies around the front: never alone into the middle of the army
  const line=Math.min(...units.filter(a=>!a.dead&&a!==u).map(a=>a.y)),seen=fs.filter(f=>f.fought||f.y>Math.min(meetY(),clashed()?line:Infinity)-30);if(!seen.length)return nearest(u,fs);
  const f=u.focus=seen.reduce((m,o)=>o.hp<m.hp?o:m);if(!reaches(u,f,u.range+6))vanish(u,f.x,f.y+(f.r||4)+6);return f}
const lured=f=>nearest(f,zones.filter(z=>!z.dead&&dist(z,f)<(z.log?75:z.taunt||0))); // the ninja's log or the clay golem this enemy goes for, if any
function tickHero(u,dt){
  if(u.passives.culling)u.cullT=(u.cullT??CULL())-dt;
  if(u.passives.warmed||u.passives.partner)tickDancer(u,dt);
  if(HEROES[u.hero].falcon)tickFalcon(u,dt);
  if(u.passives.jack)tickJack(u,dt);
  if(u.passives.tarot)tickTarot(u,dt);
  if(u.passives.party)u.partyT=(u.partyT??kitOf(u,'party').wait)-dt; // PARTY LIKE KARDI is ready at 0
  u.restT-=dt;
  u.mp=Math.min(u.maxmp,u.mp+MP_REGEN*(u.passives.manaflow?1.5:1)*dt);
  if(u.regenT>0)healUp(u,u.regen*dt,u.regenBy);
  if(u.shroudT>0)healUp(u,u.maxhp*kitOf(u,'darkshroud').part*dt);
  prolong(u,dt);for(const k of TIMERS)if(u[k]>0)u[k]-=dt;
  if(u.passageT>0)for(const a of units)if(!a.dead&&dist(a,u)<=u.wings.radius){a.arms=u.wings.less;a.armsT=.25}
  if(u.boost&&!(u.danceT>0)){u.maxhp/=u.boost;u.hp/=u.boost;u.boost=0} // DANCE OF THE AGES is over: the same share of health as before
  if(u.stretchT>0)for(const k in u.ready)u.ready[k]-=dt*(1/(1-u.limber)-1); // DEEP STRETCH: cooldowns pass faster, so that they are that much shorter
  if(u.fateT>0)for(const k in u.ready)u.ready[k]-=dt*(1/(1-CARDS[8].cut)-1); // WHEEL OF FORTUNE
  tickNinety(u,dt);
  if(u.haima)tickHaima(u);
  if(u.hop&&(u.hop.t-=dt)<=0)u.hop=null;
  if(u.passives.fairy&&(u.fairyT=(u.fairyT||0)-dt)<=0){ // the scholar's fairy looks after whoever needs it most
    const a=lowest(units.filter(a=>!a.dead&&a.hp<a.maxhp*.95));if(a){healUp(a,u.dmg*kitOf(u,'fairy').heal,u);fx.push({type:'fairy',x:u.x+9,y:u.y-12,to:a,life:.5,max:.5});u.fairyT=2}else u.fairyT=.3}
}
