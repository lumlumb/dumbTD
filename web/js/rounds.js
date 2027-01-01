// ---- rounds: the bosses, enemies, waves, difficulty and copper of every round come from game/ ----
const VY=H-VILL;
// What the bosses of game/bosses.py look like, by round
const BOSS_ART={
  5:sprite({k:C.ink,g:'#38b764',y:C.gold,o:'#7a8a4a',w:'#f4f4f4',b:'#73464c'},OGRE_MAP),
  10:sprite({k:C.ink,g:'#38b764',y:C.gold,w:'#f4f4f4',p:'#8a46b8',r:'#b13e53'},KING_MAP),
  15:sprite({k:C.ink,g:'#38b764',b:'#b13e53',t:'#9a86b8',n:'#beadd6',y:C.gold,w:'#f4f4f4',l:'#73464c'},TROLL_GOBLIN_MAP),
  20:sprite({k:C.ink,g:'#7d9cc4',n:'#a9c1de',h:'#d9dde8',y:C.gold,e:'#e5484d',w:'#f4f4f4',p:'#8a46b8',r:'#b13e53'},TROLL_KING_MAP),
  25:sprite({...ORC_COLORS,g:'#6f8f3a',h:'#b13e53',f:'#566c86',n:'#94b0c2',e:'#ff5a5f'},ORC_RIDER_MAP),
  30:sprite({...ORC_COLORS,g:'#6f8f3a',h:'#c8793c',f:'#8a5a3c',r:'#b13e53',e:'#ff5a5f'},ORC_CHIEFTAIN_MAP),
  35:sprite({...GEAR,b:BONE,e:GLOW,g:'#6f8f3a',w:'#f4f4f4',p:'#4a3a66',r:'#9c3434',y:'#a98a4a'},geared(ORC_NECRO_MAP,24,[SKULL_STAFF,17,1])),
  40:sprite({...GEAR,b:BONE,e:COLD,c:COLD,y:'#d9b45a',p:'#3d4f8f',q:'#2a3563'},geared(LICH_MAP,26,[ICE_STAFF,20,0])),
  45:TWIN_GIANT,
  50:FROST_KING,
  55:CRYSTAL_GOLEM,
  60:ELEMENT_LORD,
  65:MECH,
  70:EMPEROR,
  75:HELL_RIDER,
  80:DEMON_PRINCE,
  85:DARK_PALADIN,
  90:VOID_QUEEN,
  95:WYVERN_FIRE,
  100:ANCIENT,
};
for(const r in BOSSES)BOSSES[r].img=BOSS_ART[r];
BOSSES[95].twin.img=WYVERN_ICE; // the ice one of the pair
// and the enemies of game/enemies.py. Each one that comes gets one of the pictures of its kind
const FOE_IMGS={goblin:GOBIMG, troll:TROLLIMG, orc:ORCIMG, gobarcher:GOB_ARCHERIMG,
  trollspear:TROLL_SPEARIMG, orcarcher:ORC_ARCHERIMG, skeleton:SKELIMG, skelarcher:SKEL_ARCHERIMG,
  ghoul:GHOULIMG, bonemage:BONEMAGEIMG, ghost:GHOSTIMG, wolf:WOLFIMG,
  winterwolf:WINTERWOLFIMG, giant:GIANTIMG, rockgiant:ROCKGIANTIMG, golem:GOLEMIMG,
  sentinel:SENTINELIMG, fireling:FIRELINGIMG, waterling:WATERLINGIMG, windling:WINDLINGIMG,
  trooper:TROOPERIMG, rifleman:RIFLEMANIMG, drone:DRONEIMG, walker:WALKERIMG,
  cannon:CANNONIMG, imp:IMPIMG, hexer:HEXERIMG, hound:HOUNDIMG,
  brute:BRUTEIMG, gargoyle:GARGOYLEIMG, voidling:VOIDLINGIMG, voideye:VOIDEYEIMG,
  fallen:FALLENIMG, voidmage:VOIDMAGEIMG, echo:ECHOIMG, echoshot:ECHO_SHOOTIMG,
  whelp:WHELPIMG, cultist:CULTISTIMG, cultmage:CULTMAGEIMG, wyvern:WYVERNIMG,
  drake:DRAKEIMG, frostarcher:FROST_ARCHERIMG, frostshaman:FROST_SHAMANIMG,
  warmage:WARMAGEIMG, fiendarcher:FIEND_ARCHERIMG, cultarcher:CULT_ARCHERIMG,
  hobgoblin:HOBGOBLINIMG, stonetroll:STONETROLLIMG, ironclad:IRONCLADIMG, bonecolossus:BONECOLOSSUSIMG, mammoth:MAMMOTHIMG,
  colossus:COLOSSUSIMG, juggernaut:JUGGERNAUTIMG, magmabeast:MAGMABEASTIMG, voidhulk:VOIDHULKIMG, dragonturtle:DRAGONTURTLEIMG};
for(const kind in FOES)FOES[kind].imgs=FOE_IMGS[kind];
let fastFwd=false;
let paused=false; // PAUSE was pressed: everything stands still until START
let speed=SPEED; // the speed button: SPEED times one of SPEEDS
let noDamage=false; // admin menu switch
let best=0; // highest round ever cleared
let rerun=false; // auto-battle that plays the same round again after a win (james). Never on without auto
let auto=false,autoT=0; // auto-battle: the next round starts by itself, unless a hero is being dragged
// ROUNDS holds one entry per round, worked out in game/difficulty.py: who comes in each wave (before ARMY), how strong they are, and the copper they pay
const thisRound=()=>ROUNDS[round-1];
const WHO=()=>MAPS[mapAt(round)].who;
const lastWave=()=>thisRound().waves.length; // 1 in the first round of a stage, up to 10 with its boss
const waveFoes=w=>thisRound().waves[w-1];
const foeStats=()=>{const k=thisRound().strength;return{...GOBLIN,hp:Math.round(GOBLIN.hp*k),dmg:Math.round(GOBLIN.dmg*k)}};
const easing=()=>thisRound().easing,dropValue=()=>thisRound().coin;
let regroup=false; // between waves, surviving heroes walk back to their squares
let phase='idle',round=1,wave=0,campHp=VMAX,units=[],foes=[],shots=[],zones=[],fx=[],spawnQ=0,queue=[],change=0,spawnT=0,waveT=0,banner=null,T=0;
const STB={x:W-8-35,y:ZT-15,w:35,h:11},AUB={x:STB.x-4-39,y:STB.y,w:39,h:STB.h}; // START button, and the auto-battle switch left of it
const SPB={...STB,y:STB.y-15},RRB={...AUB,y:SPB.y}; // the row above (james): PAUSE over START, rerun over auto
const SPDB={...STB,y:STB.y+15}; // the speed button, below START (james)
const VOL={x:AUB.x,y:SPDB.y+15,w:STB.x+STB.w-AUB.x,h:STB.h},SFV={...VOL,y:VOL.y+15}; // the volume sliders for the music and the sound effects (james), as wide as two buttons, for fingers
const canStop=()=>!paused&&(phase!=='idle'||auto); // is there anything to stop
const home=k=>k<MAX?{x:spots[k].x+SIZE/2,y:spots[k].y+SIZE/2}:benchSpot(k-MAX);
const isOut=k=>phase!=='idle'&&units.some(u=>u.k===k);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function nearest(from,list){let best=null,bd=1e9;for(const o of list){if(o.dead)continue;const d=dist(from,o);if(d<bd){bd=d;best=o}}return best}
const meetY=()=>BAR+(VY-BAR)*MEET;
const clashed=()=>units.some(u=>u.struck===wave);
// Until the first blow of a wave both sides march at a fixed speed, everyone the same, so that they meet in the middle whoever they are. After it each has its own.
const heroPace=u=>clashed()?HERO_PACE:MARCH.hero/u.spd,foePace=f=>clashed()?FOE_PACE:MARCH.foe/f.spd;
// Heroes set off as soon as a wave starts (james) and go wherever the nearest enemy is, but in order: tanks, then melee, then ranged, casters and healers. The others wait
// until someone in front of them is on the way and past them, and walk up no further than BEHIND that hero. Whoever has nobody in front goes freely,
// and an enemy that got through to someone's own height is always fair game. Leaps and teleports are not walking.
const jobOf=u=>HEROES[u.hero].job,rankOf=u=>({tank:0,melee:1})[jobOf(u)]??2;
// Whom an enemy goes for: the nearest hero, but rather a tank if one is hardly further away. Not for those who float past the tanks or shoot at anyone.
function foeAim(f,list){const n=nearest(f,list);if(!n||f.haunt||f.any||!rankOf(n))return n;const k=nearest(f,list.filter(u=>!rankOf(u)));return k&&dist(f,k)<dist(f,n)+TANK_PULL?k:n}
function chase(u,t,dt){
  const r=rankOf(u),ahead=u.passives.shadowstep?[]:units.filter(a=>!a.dead&&rankOf(a)<r&&!a.passives.shadowstep);
  if(!ahead.length||t.y>u.y-12){u.out=wave;moveTo(u,t.x,t.y,dt,heroPace(u));return}
  const top=Math.min(...ahead.map(rankOf)),front=ahead.filter(a=>rankOf(a)===top),struck=front.some(a=>a.struck===wave);
  const lead=front.reduce((a,b)=>b.y<a.y?b:a),y=Math.max(t.y,Math.min(u.y,lead.y+(r===1&&struck?-6:BEHIND[jobOf(u)]))); // -6: just enough to reach around the tank
  const last=Math.max(...ahead.map(rankOf));if(!struck&&(y>=u.y||!ahead.some(a=>rankOf(a)===last&&a.out===wave))){u.moving=false;return} // not their turn yet
  u.out=wave;moveTo(u,t.x,y,dt,heroPace(u));if(lead.moving)u.moving=true}
function moveTo(o,tx,ty,dt,mul=1){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);if(d<.6){o.x=tx;o.y=ty;o.moving=false;return true}
  const st=Math.min(d,o.spd*mul*(o.expT>0?o.exp:1)*dt);o.x+=dx/d*st;o.y+=dy/d*st;o.moving=true;return false}
const fighter=k=>{const i=grid[k].hero,st=heroStats(i),h=home(k);return{k,hero:i,...st,maxhp:st.hp,maxmp:st.mp,spells:abilities(i),passives:passives(i),next:Math.floor(Math.random()*3),casts:0,bloom:0,hits:0,did:{},lilies:0,gratis:0,met:new Set(),ready:{},restT:Math.random()*4,castAt:T,shield:0,x:h.x,y:h.y,cdT:0,anim:0,hit:0,moving:false,dead:false,face:null,...(passives(i).lily?garden:{})}};
// Shopping works during a round too: a new hero walks out from its square at once, and an upgrade counts at once.
function joinFight(k){if(phase!=='battle'||units.length>=MAX)return false;units.push(fighter(k));return true}
function strengthen(i){for(const u of units)if(u.hero===i){const st=heroStats(i);st.hp*=u.boost||1;Object.assign(u,st,{maxhp:st.hp,maxmp:st.mp,hp:st.hp*u.hp/u.maxhp,mp:u.maxmp?st.mp*u.mp/u.maxmp:0,spells:abilities(i),passives:passives(i)})}} // keeps the share of health and mana it had: no free heal, no revival
function startRound(byAuto=false){
  if(phase!=='idle')return;
  units=[];grid.forEach((sq,k)=>{if(sq.hero!=null)units.push(fighter(k))});
  foes=[];shots=[];zones=[];fx=[];graves=[];fires=[];wave=0;change=0;campHp=VMAX;phase='battle';regroup=false;newMeter();if(!byAuto)shopOpen=mapOpen=false;if(sel<MAX)sel=-1;drag=null;nextWave();
  if(units.length)hush('Round '+round+': defend the camp!');else say('No heroes placed. The '+WHO()+' head straight for the camp!'); // the WAVE banner is enough
}
function nextWave(){regroup=false;for(const u of units){u.warm=0;if(u.encore)u.encore=true}wave++;waveT=0;
  foes=foes.filter(f=>!f.dead);
  // the army lines up in ranks of one kind, in random order; the last rank of a kind can be a short one, and stands in the middle
  const ranks=shuffled(Object.entries(waveFoes(wave)).flatMap(([kind,n])=>{n*=ARMY;const rows=Math.ceil(n/FRONT);return Array.from({length:rows},(_,i)=>({kind,n:Math.floor((n+i)/rows)}))}));
  const lead=ranks.findLastIndex(q=>!FOES[q.kind].shot);ranks.push(...ranks.splice(lead,1)); // the last one comes first: never a rank that shoots
  queue=ranks.flatMap(({kind,n},rank)=>Array.from({length:n},(_,i)=>({kind,rank,x:W/2+(i-(n-1)/2)*Math.min(30,(W-30)/n)})));spawnQ=queue.length; // spawnQ: how many are still to come
  spawnT=.6;banner={t:'WAVE '+wave,life:1.1};
  const B=BOSSES[round];if(B&&wave===lastWave())spawnBoss(B)} // the top bar says that it is a boss round, see bossNote()
// How much stronger the boss of this round is than its round: more for every level the team is short of the round's (game/difficulty.py)
function bossPower(){const{boss=1,low=1}=thisRound(),n=units.length;return n?boss*low**Math.max(0,round-units.reduce((s,u)=>s+level(u.hero),0)/n):boss}
function spawnBoss(B){if(B.twin){const{twin,...A}=B;spawnBoss(A);spawnBoss({...A,...twin});foes.slice(-2).forEach((f,i)=>{f.twin=true;f.x=W/2+(i?55:-55)});return}
  const st=foeStats(),more=bossPower(),hp=st.hp*B.hp*more;foes.push({hp,maxhp:hp,dmg:st.dmg*B.dmg*more,cd:B.cd||1.3,range:B.range,spd:B.spd,r:B.r,x:W/2,y:BAR-12,cdT:1,hit:0,dead:false,img:B.img,boss:B.name,down:B.down,drop:B.drop,shot:B.shot,splash:B.splash,volley:B.volley,any:B.any,knock:B.knock,armor:B.armor,burns:B.burns,breath:B.breath,fly:B.fly,shield:hp*(B.guarded||0),acts:B.acts,actT:{...B.acts}})}
function spawnRank(){const{rank}=queue[spawnQ-1];while(spawnQ>0&&queue[spawnQ-1].rank===rank){const q=queue[--spawnQ];spawnFoe(q.kind,q.x)}}
function spawnFoe(kind,x=16+Math.random()*(W-32)){const st=foeStats(),{imgs,...K}=FOES[kind];
  Object.assign(st,K,{hp:st.hp*K.hp*ARMY_HP,dmg:st.dmg*K.dmg*ARMY_DMG*easing()});if(K.guarded)st.shield=st.hp*K.guarded;
  foes.push({kind,r:4,gap:5.5,...st,maxhp:st.hp,x:x+Math.random()*4-2,y:BAR-6-Math.random()*5,cdT:Math.random()*.5,hit:0,dead:false,img:imgs[Math.floor(Math.random()*imgs.length)]})}
