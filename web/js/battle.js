function headHome(){ // the fight is over: the field is cleared and everyone walks back
  foes=[];shots=[];zones=[];fires=[];phase='return';{const u=units.find(u=>u.passives.lily);if(u)garden={bloom:u.bloom,lilies:u.lilies}}
  for(const u of units){if(u.dead){const h=home(u.k);u.dead=false;u.x=h.x;u.y=h.y}u.hp=u.maxhp;u.mp=u.maxmp;u.shield=0;u.anim=0;u.hit=0;u.face=null;u.leap=null;u.push=null;u.focus=null;u.bird=null;u.partner=null;u.foretold=false;u.canvas=null;for(const k of TIMERS)u[k]=0}
}
// A lost round starts its stage over (james), and one that is lost right there the stage before: a team that is far too weak finds rounds it can win.
const stageStart=r=>{const first=q=>MAPS[mapAt(q)].from;return Math.max(1,first(r)<r?first(r):first(r-1))};
function endRound(win){
  headHome();
  banner=win?{t:'ROUND CLEAR',life:1.8,win}:{t:'REGROUP',life:1.8};
  if(win)best=Math.max(best,round);
  const s=mapAt(round);if(win&&rerun&&round===lastOf(s)){say('Stage '+(s+1)+' beaten! It starts again.');round=MAPS[s].from}
  else if(win&&round>=MAX_ROUND){banner={t:'VICTORY',life:2.2,win:true};say('You beat round '+MAX_ROUND+', the last one there is. You can play it again.')}
  else if(win){hush('Round '+round+' cleared! Heroes are heading home.');round++}
  else if(round>1){round=stageStart(round);say('Fell back to round '+round+'. You keep everything.')} // no way to lose: only the round number moves
  else say('Fell back. Round 1 again, nothing is lost.');
}
const walksHome=z=>z.pet&&!z.log&&!z.stays&&!z.by.dead; // summoned helpers go home with their hero between waves, everything else in zones stays behind
function update(dt){
  // all heroes down: run the rest of the round at FAST speed so it ends quickly
  // FAST is the total speed, not a factor on top of the game speed
  const real=dt/speed; // time as the player feels it
  fastFwd=phase==='battle'&&!regroup&&!units.some(u=>!u.dead);if(fastFwd)dt*=Math.max(1,FAST/speed);
  if(phase!=='battle'||regroup)dt=real; // only the fighting is sped up: walking home is already FAST, and the pause between rounds leaves time to move heroes
  T+=dt;if(banner&&(banner.life-=real)<=0)banner=null;
  fx=fx.filter(f=>(f.life-=f.type==='pop'||f.real?real:dt)>0); // words and the big level 50 effects stay up equally long at any game speed
  if(phase==='battle')for(const u of units)if(!u.dead)tickHero(u,dt);
  if(phase==='battle'&&regroup){
    let all=true;for(const u of units)if(!u.dead){u.anim=0;u.hit=0;u.face=null;u.leap=null;const h=home(u.k);if(!moveTo(u,h.x,h.y,dt,FAST))all=false}
    for(const u of units)if(!u.dead&&jobOf(u)==='healer')tend(u,dt);
    zones=zones.filter(walksHome); // heroes can still start something with a delay on the way: it is dropped, like at the end of the wave
    for(const z of zones){z.x=z.by.x+z.side;z.y=z.by.y} // the summoned helpers walk along
    if(all&&(waveT+=dt)>.5)nextWave();
  }else if(phase==='battle'){
    if(spawnQ>0&&(spawnT-=dt)<=0){spawnRank();spawnT=RANK_GAP}
    const liveU=units.filter(u=>!u.dead),liveF=foes.filter(f=>!f.dead);
    for(const u of liveU){
      if(u.leap){if((u.leap.t-=dt)<=0){const L=u.leap;u.leap=null;L.land()}continue}
      if(u.push)slide(u,dt); // knocked back: still fights on
      u.cdT-=dt*haste(u);u.anim=Math.max(0,u.anim-dt);u.hit=Math.max(0,u.hit-dt);
      if(u.channelT>0){u.moving=false;continue} // MEDITATE
      const t=u.passives.shadowstep?stalk(u,liveF):nearest(u,liveF);if(!t){u.moving=false;continue}
      if(dist(u,t)<=u.range+(t.r||4)-4){u.moving=false;u.face=t;
        if(u.cdT<=0){u.cdT=u.cd;u.anim=.16;u.struck=wave;if(cast(u,t,liveU,liveF))continue;attack(u,t)}}
      else chase(u,t,dt);
      u.x=Math.max(5,Math.min(W-5,u.x));u.y=Math.max(BAR+15,u.y);
    }
    const seen=liveU.filter(u=>!(u.hideT>0)),aims=seen.length?seen:liveU; // CRYSTAL COVER: enemies pick someone else, if there is anyone
    for(const f of liveF){
      if(f.tauntT>0)f.tauntT-=dt;f.weakT=Math.max(0,(f.weakT||0)-dt);f.meekT=Math.max(0,(f.meekT||0)-dt);f.slowT=Math.max(0,(f.slowT||0)-dt);f.calmT=Math.max(0,(f.calmT||0)-dt);const fdt=f.slowT>0?dt*f.slow:dt,adt=f.calmT>0?fdt*f.calm:fdt; // slowed enemies move and attack slower, calmed ones (SOOTHING SONG) only attack slower
      f.cdT-=adt;f.hit=Math.max(0,f.hit-dt);
      if(f.reel){const u=f.reel,to={x:u.x+f.reelTo.x,y:u.y+f.reelTo.y},d=dist(to,f);if(u.dead||d<2){const H=f.reelHit;f.reel=null;if(!u.dead)hurt(f,H.dmg,H.crit,u);if(!f.dead)stun(f,H.stun);if(f.dead)continue}else{const n=Math.min(d,360*dt);f.x+=(to.x-f.x)/d*n;f.y+=(to.y-f.y)/d*n;f.cdT+=adt;continue}} // HARPOON
      if(f.frogT>0){f.frogT-=dt;f.cdT+=adt;continue} // a frog only hops on the spot
      if(f.stunT>0){f.stunT-=dt;f.cdT+=adt;continue}
      if(f.born>0){f.born-=fdt;continue} // still climbing out of the ground
      if(f.dash){ // a boss charging through
        const D=f.dash,n=Math.min(D.left,280*fdt);f.x=Math.max(8,Math.min(W-8,f.x+D.dx*n));f.y=Math.max(BAR+12,Math.min(VY-14,f.y+D.dy*n));
        for(const u of liveU)if(!D.met.has(u)&&dist(u,f)<16){D.met.add(u);hurt(u,hitOf(f)*1.6);shove(u,f,16)}
        if((D.lay-=n)<=0){D.lay=14;scorch(f,hitOf(f)*.3)}if((D.left-=n)<=0)f.dash=null;continue}
      if(f.acts)act(f,fdt,liveU);
      const t=f.aim=(f.tauntT>0&&!f.taunter.dead&&f.taunter)||lured(f)||(f.haunt&&nearest(f,aims.filter(u=>rankOf(u))))||foeAim(f,aims);
      if(t){const d=dist(f,t);if(d<=f.range+(f.r||4)-4&&mayShoot(f,d)){if(f.cdT<=0){f.cdT=f.cd;f.fought=true;if(f.shot)foeShoot(f,t,aims);else{if(f.breath)breathe(f,t);else hurt(t,hitOf(f));if(f.burns)scorch(t,hitOf(f)*.25);if(f.knock)shove(t,f,f.knock)}}}else moveTo(f,d<CHARGE||f.y>t.y-20?t.x:f.x,t.y,fdt,foePace(f))}
      else if(f.y<VY-3)moveTo(f,f.x,VY-3,fdt,foePace(f));
      else if(f.cdT<=0){f.cdT=f.cd;if(!noDamage)campHp=Math.max(0,campHp-hitOf(f));fx.push({type:'hit',x:f.x,y:VY+2,life:.2,max:.2})}
    }
    sep(liveU);sep(liveF);updateZones(dt);burnGround(dt);
    shots=shots.filter(sh=>{
      if(sh.foe&&stasisT>T)return true; // ASTRAL STASIS: their shots hang in the air
      if(sh.free){const st=sh.spd*dt;sh.x+=sh.dx*st;sh.y+=sh.dy*st;const f=foes.find(f=>!f.dead&&dist(sh,f)<=(f.r||4)+2);if(f){hurt(f,sh.dmg,sh.crit,sh.by);return false}return(sh.free-=st)>0} // scatter arrows fly straight
      const t=sh.t;if(t.dead)return false;const d=dist(sh,t),st=sh.spd*dt;
      if(d<=st+1.5){if(sh.foe){foeShotLands(sh);return false}
        if(sh.splash){for(const f of foes)if(!f.dead&&dist(f,t)<=sh.splash+(f.r||4)-4&&f!==t)hurt(f,sh.dmg,false,sh.by);hurt(t,sh.dmg,sh.crit,sh.by);fx.push({type:'boom',x:t.x,y:t.y,r:sh.splash,c:sh.c||'',life:.25,max:.25})}else hurt(t,sh.dmg,sh.crit,sh.by);if(sh.then)sh.then(t);return false}
      sh.dx=(t.x-sh.x)/d;sh.dy=(t.y-sh.y)/d;sh.x+=sh.dx*st;sh.y+=sh.dy*st;return true});
    if(campHp<=0)endRound(false);
    else if(spawnQ===0&&foes.every(f=>f.dead)){if(wave>=lastWave())endRound(true);else{regroup=true;waveT=0;fires=[];shots=[];zones.filter(z=>z.id==='earthly').forEach(starBurst);zones=zones.filter(walksHome)}} // the ninja's log and the dancer's chakram stay behind
  }else if(phase==='return'){
    let all=true;for(const u of units){const h=home(u.k);if(!moveTo(u,h.x,h.y,dt,FAST))all=false}
    if(all&&!banner){phase='idle';units=[];campHp=VMAX;(auto?hush:say)('Round '+round+' ready. Press START when you are.')}
  }else if(auto&&!drag&&grid.some(q=>q.hero!=null)){if((autoT+=dt)>1){autoT=0;startRound(true)}}
}
