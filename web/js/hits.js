// ---- the level 90 passives ----
function tickNinety(u,dt){
  const P=u.passives;if(P.divine&&u.divT>0)u.divT-=dt;if(P.reread&&u.rereadT>0)u.rereadT-=dt;if(P.seamless&&u.seamT>0)u.seamT-=dt;
  if(P.high&&u.high){const cut=dt*(1/(1-u.high*kitOf(u,'high').gain)-1);for(const a of units)if(!a.dead)for(const k in a.ready)a.ready[k]-=cut} // PAINTER'S HIGH: for the whole team
  if(P.soothing&&(u.sootheT=(u.sootheT||0)-dt)<=0&&!regroup)soothe(u,kitOf(u,'soothing'));
  if(P.swift&&!(u.swift>0)&&(u.swiftT=(u.swiftT||0)-dt)<=0){u.swift=kitOf(u,'swift').free;fx.push({type:'swift',on:u,life:.8,max:.8,real:true})}}
function soothe(u,S){ // SOOTHING SONG: the closest enemies attack slower for a while
  const l=foes.filter(f=>!f.dead&&dist(f,u)<=S.far).sort((a,b)=>dist(a,u)-dist(b,u)).slice(0,S.most);if(!l.length)return;
  u.sootheT=S.wait;for(const f of l){f.calm=f.boss?S.boss:S.slow;f.calmT=S.time;f.calmBy=u.hero}
  fx.push({type:'soothe',on:u,to:l,life:1,max:1,real:true});popup(S.name,'#a7f070',u.x,u.y-21,{life:1,by:u,name:true})}
function critBy(u,t){ // u has just hit t with a crit
  const P=u.passives;
  if(P.pitch){const cut=kitOf(u,'pitch').cut;for(const a of units)if(!a.dead)for(const k in a.ready)a.ready[k]-=cut;if(!(u.sangT>T)){u.sangT=T+2;fx.push({type:'pitch',on:u,life:.7,max:.7,real:true})}}
  if(P.powder){const S=kitOf(u,'powder'),d=u.dmg*power(u)*S.mult;for(const f of foes)if(f!==t&&!f.dead&&reaches(t,f,S.r))hurt(f,d,false,u);if(fx.filter(f=>f.type==='powder').length<5)fx.push({type:'powder',x:t.x,y:t.y,r:S.r,life:.3,max:.3})}
  if(P.companion){const S=kitOf(u,'companion');if(pecking)u.zealT=S.time;else if(u.bird)u.bird.fast=S.time}
  if(P.swift&&!(u.swift>0))u.swiftT-=kitOf(u,'swift').cut}
function tally(u,crit){if(u.passives.taijutsu)u.tai=crit?0:(u.tai||0)+kitOf(u,'taijutsu').gain} // TAIJUTSU
function sow(t){for(const u of units)if(!u.dead&&u.passives.reapsow){const S=kitOf(u,'reapsow'),at={x:t.x,y:t.y}; // REAP AND SOW: a moment later, so that a chain can be seen
  soon(.25,()=>{if(u.dead)return;blast(u,at,S.r,u.dmg*power(u)*S.mult);if(fx.filter(f=>f.type==='corpse').length<8)fx.push({type:'corpse',...at,r:S.r,life:.45,max:.45})})}}
function phoenix(){ // PHOENIX DOWN: the whole team is down, the white mage too
  const w=units.every(u=>u.dead)&&units.find(u=>u.passives.phoenix&&!u.rose);if(!w)return;w.rose=true;
  for(const u of units){u.dead=false;u.hp=u.maxhp*kitOf(w,'phoenix').part;credit('heal',w,u.hp);u.leap=u.hop=u.push=null;u.holyT=kitOf(w,'phoenix').time}
  popup('PHOENIX DOWN','#ff9d4d',w.x,w.y-21,{life:1.4,by:w,name:true});fx.push({type:'phoenix',x:units.reduce((s,u)=>s+u.x,0)/units.length,y:units.reduce((s,u)=>s+u.y,0)/units.length,on:[...units],life:1.6,max:1.6,real:true})}
// REREAD: the scholar's last spell once more, for allies who got nothing from it the first time if there are any. on: those who did
function reread(u,S,t,on){soon(.6,()=>{
  const fs=foes.filter(f=>!f.dead),us=units.filter(a=>!a.dead),to=t.dead?nearest(u,fs):t;if(u.dead||!to)return;
  for(const l of[us.filter(a=>!on.includes(a)),us]){if(!l.length)continue;const crit=!!S.mult&&Math.random()<critOf(u);
    if(CAST[S.id](u,to,S,u.dmg*power(u)*(S.mult||0)*(crit?CRIT_MULT:1),crit,l,fs)){u.rereadT=kitOf(u,'reread').wait;fx.push({type:'reread',on:u,life:.7,max:.7,real:true});popup(S.name,S.c,u.x,u.y-21,{life:1,by:u,name:true});return}}})}
// HAIMA: as soon as the ally's shield is gone it jumps to another one, up to S.bounces times and never to the same ally twice
function haimaTo(u,H,list){
  const l=list.filter(a=>!a.dead&&!H.seen.has(a)&&a.shield<a.maxhp*H.S.part*.8),near=a=>Math.min(...foes.filter(f=>!f.dead).map(f=>dist(a,f)));if(!l.length)return false;
  const risk=l.filter(a=>near(a)<45),a=lowest(risk.length?risk:l),from=H.on||u;
  H.on=a;H.seen.add(a);giveShield(a,a.maxhp*H.S.part*holos(u),u);fx.push({type:'haima',from:{x:from.x,y:from.y},on:a,life:.7,max:.7,real:true});return true}
function tickHaima(u){const H=u.haima;if(H.on.shield>0&&!H.on.dead)return;if(H.left<=0||!units.some(a=>!a.dead&&!H.seen.has(a))){u.haima=null;return}if(haimaTo(u,H,units))H.left--}
const lowest=list=>list.reduce((m,o)=>!m||o.hp<m.hp?o:m,null); // whom heals and shields go to: the least health in points, not the lowest share (james)
const weakest=(list,u)=>list.reduce((m,o)=>o.hp/o.maxhp<m.hp/m.maxhp?o:m,u);
// Deals d damage to t. by = the hero who did it, for passives that react to it. Returns the damage that got through.
const hitOf=f=>f.dmg*(f.meekT>0?f.meek:1); // what an enemy's hit does right now: less after the warrior's CLEAVE
function hurt(t,d,crit,by){
  if(t.dead||(noDamage&&!t.img)||t.leap||t.holyT>0)return 0;
  const dodge=(t.tangoT>0?.5:0)+(t.danceT>0?t.dodge:0);if(dodge&&Math.random()<dodge){popup('DODGE','#ff8fb3',t.x,t.y-12,{life:.4,by:t});return 0} // TANGO, DANCE OF THE AGES
  if(t.passives&&t.passives.divine&&!(t.divT>0)&&!scorching){t.divT=kitOf(t,'divine').wait;fx.push({type:'divine',on:t,life:.6,max:.6,real:true});return 0} // DIVINE GRACE. Burning ground doesn't use it up
  if(t.coverT>0&&!covering&&!t.coverBy.dead&&!scorching){const S=t.coverS;covering=true;hurt(t.coverBy,d*S.part);covering=false;d*=1-S.part;if(!(t.coverFx>T)){t.coverFx=T+.8;fx.push({type:'covered',from:t.coverBy,on:t,life:.35,max:.35})}} // COVER
  if(crit&&(t.boss||!t.img||fx.filter(f=>f.t==='CRIT').length<MOST_CRITS))popup('CRIT',C.gold,t.x,t.y-12,{life:.4,by:t});
  if(t.weakT>0)d*=t.weak;if(t.preyT>0)d*=t.prey;if(t.looseT>0)d*=t.loose;if(t.doomT>0)d*=t.doom;if(t.stabT>0)d*=t.stab;if(t.frogT>0)d*=t.frog;if(t.markT>0)d*=1+t.marks*t.mark; // BACKSTAB, TOAD JUTSU, SHADOW STEP
  if(by&&t.img){const p=units.find(a=>a.canvas===t&&!a.dead&&a.passives.painter);if(p)d*=1+p.coats*kitOf(p,'painter').gain} // THE PAINTER: for everyone who hits this enemy
  if(by&&by.passives.eyes&&by.face===t)d*=kitOf(by,'eyes').more;
  if(!t.img){if(t.whetT>0)d*=t.whet;if(t.guardT>0)d*=t.guard;if(t.havenT>0)d*=.75;if(t.partnerT>0)d*=t.shelter;if(t.keraT>0)d*=t.kera;if(t.veilT>0)d*=t.veil;if(t.oblT>0)d*=t.obl;if(t.sideT>0)d*=t.side;if(t.armsT>0)d*=t.arms;if(t.lightT>0)d*=t.light;if(t.wallT>0)d*=t.wall;if(t.seraT>0)d*=t.sera;if(t.passives.block&&Math.random()<1/3){d*=.5;if(t.divT>0)t.divT-=kitOf(t,'divine').cut;fx.push({type:'block',x:t.x,y:t.y,life:.3,max:.3})}}
  if(crit&&by&&by.passives.culling&&by.cullT<=0)by.cullT=CULL();
  if(t.armor&&by&&!burning&&d<armorOf(t)){d*=SMALL_HIT;if(fx.filter(f=>f.type==='clink').length<6)fx.push({type:'clink',x:t.x,y:t.y,life:.25,max:.25})}
  if(by&&by.deals)d*=by.deals; // after the armor, so that a hit that got through before still does
  if(t.bomb)t.bomb.sum+=d;
  if(t.shield>0){const a=Math.min(t.shield,d);t.shield-=a;d-=a;if(t.img)credit('dmg',by,a);else{credit('taken',t,a);credit('heal',t.shieldBy,a)}if(t.shield<=0&&t.night){const u=t.night;t.night=null;if(!u.dead){u.arts=true;fx.push({type:'arts',from:{x:t.x,y:t.y},on:u,life:.7,max:.7,real:true})}}} // DARK ARTS
  const got=Math.min(d,t.hp);t.hp-=d;t.hit=.12;if(t.img)credit('dmg',by,got);else credit('taken',t,got);
  if(by&&!by.dead){if(by.passives.bloodthirst)healUp(by,got*.1);if(by.undeadT>0)healUp(by,got*kitOf(by,'undying').steal);if(by.bloodT>0)healUp(by,got*by.blood);if(by.stealT>0)healUp(by,got*by.steal,by.stealBy);if(by.leech)healUp(by,got*by.leech);if(crit&&by.passives.reload)for(const k in by.ready)by.ready[k]-=RELOAD;if(crit)critBy(by,t)}
  if(by&&by.poisT>0&&t.img&&!burning){const S=by.venom;dot(t,'poison',by,t.maxhp*(t.boss?S.boss:S.part),S.last);t.meek=t.meekT>0?Math.min(t.meek,S.meek):S.meek;t.meekT=Math.max(t.meekT||0,S.last);t.meekBy=by.hero} // POISON BLADES
  if(by&&by.passives.shadowstep&&t.img&&!burning){const S=kitOf(by,'shadowstep');t.mark=S.gain;t.marks=Math.min(S.most,(t.marks||0)+1);t.markT=S.time}
  if(t.hp<=0){if(!t.img&&saved(t))return got;t.hp=0;t.dead=true;if(t.bomb)explode(t);if(t.img){drop(t);for(const u of units)if(u.cullT>0)u.cullT--;sow(t)}else phoenix()}
  else if(!t.img&&t.passives)slip(t);
  return got;
}
// armor: hits smaller than this do only SMALL_HIT of their damage: normal attacks of light hitters bounce off, crits, heavy weapons and abilities get through.
// It grows with the round like a hero's damage does with the level. Fire that keeps burning ignores it.
const armorOf=t=>t.armor*(1+UP.dmg*(round-1));let burning=false,scorching=false,covering=false;
function dot(f,kind,by,dps,time){(f.dots=f.dots||{})[kind]={by,dps,t:time}} // damage over time, one of each kind on an enemy: a new one takes the place of the last
// Passives that stop a hero from falling. Each works once a round, SUBSTITUTION once a wave; fighters are made new every round.
function saved(u){
  if(u.pet)return false;
  const say=(t,c)=>popup(t,c,u.x,u.y-21,{life:1,by:u,name:true});
  if(u.undeadT>0||u.wakeT>0){u.hp=1;return true}
  if(!u.spent&&u.passives.holyguard){u.spent=true;u.hp=u.maxhp*.3;credit('heal',u,u.hp);u.holyT=6;say('HOLY GUARD',C.gold);return true}
  if(!u.spent&&u.passives.undying){u.spent=true;u.hp=1;u.undeadT=kitOf(u,'undying').time;say('LIVING DEAD','#8fd694');fx.push({type:'nova',x:u.x,y:u.y,r:20,pal:DARK,life:.4,max:.4,real:true});return true} // hits heal her meanwhile
  if(u.slip!==wave&&u.passives.decoy){u.slip=wave;u.hp=1;const x=u.x,y=u.y,S=kitOf(u,'decoy');
    summon('log',u,S,0);Object.assign(zones[zones.length-1],{x,y,log:true,passives:{},hp:u.maxhp*S.part,maxhp:u.maxhp*S.part,hit:0});vanish(u,x,y+28);say('SUBSTITUTION','#8fa3ff');return true}
  const w=units.find(w=>w!==u&&!w.dead&&w.passives.raise&&!w.spent);
  if(w){w.spent=true;u.hp=u.maxhp*kitOf(w,'raise').part;credit('heal',w,u.hp);say('RAISE','#ffb3c7');fx.push({type:'raise',on:u,life:.9,max:.9,real:true});return true}
  return false;
}
// ways out of trouble (james): when a melee hero gets low, once a wave. u.slip: the last wave it happened in
function slip(u){
  if(u.slip===wave||u.pet||regroup)return;const P=u.passives,S=P.darkshroud?kitOf(u,'darkshroud'):P.elusive?kitOf(u,'elusive'):P.innerpeace?kitOf(u,'innerpeace'):null;if(!S||low(u)>=S.below)return;
  if(S.id==='darkshroud'){u.hideT=u.shroudT=S.time;nova(u,16,DARK,.5)} // enemies look for someone else, see aims in battle.js. The healing is in tickHero
  else if(S.id==='elusive'){
    const h=nearest(u,units.filter(a=>a!==u&&jobOf(a)==='healer')),from={x:u.x,y:u.y};
    u.x=Math.max(8,Math.min(W-8,h?h.x+(from.x<h.x?-12:12):u.x));u.y=Math.min(VY-8,h?h.y:u.y+60);u.hop={...from,t:.6,max:.6,id:'elusive',high:44};giveShield(u,u.maxhp*S.part);fx.push({type:'slam',...from,life:.3,max:.3})}
  else{const l=foes.filter(f=>!f.dead&&f.aim===u&&dist(f,u)<=f.range+(f.r||4)+4);if(!l.length)return;
    for(const f of l){stun(f,S.stun);healUp(u,u.maxhp*S.part)}fx.push({type:'innerpeace',on:u,to:l,life:1,max:1,real:true})}
  u.slip=wave;popup(S.name,{darkshroud:'#b77dff',elusive:'#73eff7',innerpeace:C.gold}[S.id],u.x,u.y-21,{life:1.2,by:u,name:true})}
// everyone within r of a point; the crit counts for the target only
function blast(u,at,r,dmg,crit,t){for(const f of foes)if(!f.dead&&reaches(at,f,r))hurt(f,dmg,crit&&f===t,u)}
const nova=(o,r,pal,life=.6)=>fx.push({type:'nova',x:o.x,y:o.y,r,pal,life,max:life,real:true});
const soon=(t,run)=>zones.push({run,life:t}); // does something after t seconds of the fight; dropped when the wave ends
function explode(f){const b=f.bomb;f.bomb=null;nova(f,b.r,FIRE_PAL,.35);blast(b.by,f,b.r,b.dmg+b.sum*b.part,b.crit,f)}
function calm(u){if(u.passives.hawkeye&&u.hawkT<=0)u.hawkT=kitOf(u,'hawkeye').wait} // HAWKEYE's sure crit is spent
const FIFTH=()=>SPELLS[HEROES.findIndex(h=>h.id==='monk')].find(S=>S.id==='chakra'),PERFECT=()=>FIFTH().crit;
const isFifth=(u,n)=>!!u.passives.chakra&&n%5===0; // PERFECT FORM: hit number n is a sure crit
function countHit(u){ // for the passives that count hits. Returns true when this one is a sure crit
  u.hits++;
  if(u.passives.thirdeye&&u.hits%3===0){ // THIRD EYE: the longest cooldown of the whole team
    let a=null,k=null;for(const o of units)if(!o.dead)for(const S of o.spells)if(o.ready[S.id]>(k?a.ready[k]:T)){a=o;k=S.id}
    if(a){a.ready[k]-=kitOf(u,'thirdeye').cut;if(!(u.sawT>T)){u.sawT=T+2;fx.push({type:'thirdeye',from:u,on:a,life:.6,max:.6,real:true})}}}
  if(u.passives.chakra&&u.hits%3===0){ // shortens one of the cooldowns that are running, picked at random
    const l=u.spells.filter(S=>u.ready[S.id]>T);if(l.length){u.ready[l[Math.floor(Math.random()*l.length)].id]-=SPELLS[u.hero].find(S=>S.id==='chakra').cut;ring(u,9,'#73eff7')}}
  const fifth=isFifth(u,u.hits);if(fifth)healUp(u,u.maxhp*FIFTH().part);return fifth;
}
function attack(u,t){ // a normal attack
  const sure=countHit(u),crit=u.rageT>0||sure||Math.random()<critOf(u),dmg=u.dmg*power(u)*(sure?PERFECT():crit?CRIT_MULT:1);tally(u,crit);if(sure)fx.push({type:'punch',x:t.x,y:t.y,big:true,life:.3,max:.3});
  if(u.clonesT>0){const S=kitOf(u,'chimatsuri');for(let n=0;n<S.clones;n++)soon(.09*(n+1),()=>{hurt(t,dmg*S.share,crit,u);fx.push({type:'claw',on:{x:t.x,y:t.y},n,c:S.c,life:.2,max:.2})})} // CHIMATSURI
  if(u.passives.painter)coat(u,t);
  if(u.passives.hawkeye){if(u.hawkT<=0)calm(u);else u.hawkT-=kitOf(u,'hawkeye').cut}
  if(u.shot){
    const shoot=(x=0)=>shots.push({x:u.x+x,y:u.y-4,t,dmg,crit,by:u,kind:u.shot,splash:u.splash||0,spd:SHOT_SPD[u.shot]||110,dx:0,dy:-1});
    shoot();if(u.passives.doubleshot&&Math.random()<.25)shoot(5);
    if(u.passives.overheat&&!(u.heatT>0)&&u.hits>=12){u.hits=0;u.heatT=3}
  }else{hurt(t,dmg,crit,u);if(u.passives.loaded&&u.hits%3===0){blast(u,t,20,u.dmg*power(u)*.8);fx.push({type:'boom',x:t.x,y:t.y,r:16,c:C.gold,life:.25,max:.25})}}
}
