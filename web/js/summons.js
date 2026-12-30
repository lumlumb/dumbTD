function starBurst(z){ // EARTHLY STAR goes off: heals the allies and hurts the enemies inside
  for(const a of units)if(!a.dead&&dist(a,z)<=z.r&&isHurt(a)){healUp(a,z.dmg,z.by);fx.push({type:'heal',x:a.x,y:a.y,life:.8,max:.8})}
  blast(z.by,z,z.r,z.dmg);nova(z,z.r,STARRY,.9)}
// Summoned helpers of the big abilities. They can't be hit, they last S.time seconds and leave if their hero falls. side: which side of the hero they walk on.
const sideOf=(id,u,l)=>l[zones.filter(z=>z.id===id&&z.by===u).length%l.length]; // the next free side for one more of the same kind
function summon(id,u,S,side,dmg=0){zones.push({id,pet:true,by:u,S,dmg,side,x:u.x+side,y:u.y,life:S.time,cdT:.4,hits:0,anim:0,face:null});return true}
function petFight(z,dt,{spd,range,cd},hit,list=foes){ // walks to the nearest enemy and attacks it
  z.anim=Math.max(0,z.anim-dt);z.cdT-=dt;const t=nearest(z,list);if(!t)return;
  if(reaches(z,t,range)){z.moving=false;z.face=t;if(z.cdT<=0){z.cdT=cd;z.anim=.16;z.hits++;hit(t)}}else moveTo(Object.assign(z,{spd}),t.x,t.y,dt);
}
const SHADOW_AHEAD=6; // how many pixels the Dark Knight's shadow may stand before the foremost hero of the front line
const PETS={
  shadow:{ // the Dark Knight's double: heavy cuts, and a dark slash every third
    update(z,dt){const u=z.by,d=u.dmg*power(u);
      // james: it stays with the front line, wherever that is, and doesn't run ahead of it. With nobody to hit there it waits at her side
      const top=Math.min(...units.filter(a=>!a.dead&&(a===u||(rankOf(a)<2&&!a.passives.shadowstep))).map(a=>a.y))-SHADOW_AHEAD,near=foes.filter(f=>!f.dead&&f.y>top-13-(f.r||4));
      if(!near.length){z.anim=Math.max(0,z.anim-dt);z.cdT-=dt;moveTo(Object.assign(z,{spd:u.spd*1.4}),u.x+z.side,Math.max(top,u.y),dt);return}
      petFight(z,dt,{spd:u.spd*1.4,range:13,cd:.9},t=>{
      if(z.hits%3)hurt(t,d,false,u);
      else{const{dx,dy,hits}=line(z,t,{len:70,wide:7},foes.filter(f=>!f.dead));hits.forEach(f=>hurt(f,d*2,false,u));fx.push({type:'dark',x:z.x,y:z.y,dx,dy,len:70,life:.4,max:.4})}},near);z.y=Math.max(z.y,Math.min(top,z.y+u.spd*1.4*dt))},
    draw(z){const o=z.anim>0&&z.face?Math.sign(z.face.x-z.x)*2:0,x=Math.round(z.x)+o,y=Math.round(z.y)+(z.moving&&Math.floor(T*8)%2?-1:0);
      for(let i=0;i<6;i++){const p=(T*1.3+i/6)%1;rect(x-7+i*3,Math.round(y+5-p*16),2,2,i%2?'#5b2a8c':'#8a1c2b')}
      ctx.globalAlpha=Math.min(1,z.life);ctx.drawImage(SHADOW_IMG,x-9,y-11);ctx.globalAlpha=1}},
  robot:{
    update(z,dt){const u=z.by;petFight(z,dt,{spd:34,range:13,cd:.8},t=>{hurt(t,u.dmg*power(u)*z.S.hit,false,u);fx.push({type:'boom',x:t.x,y:t.y,r:8,c:C.gold,life:.2,max:.2})})},
    end(z){blast(z.by,z,z.S.r,z.dmg);nova(z,z.S.r,GUN,.7)},
    draw(z){const x=Math.round(z.x)+(z.anim>0&&z.face?Math.sign(z.face.x-z.x)*2:0),y=Math.round(z.y)+(z.moving&&Math.floor(T*8)%2?-1:0);rect(x-7,y+8,14,2,map().shade);
      if(z.life<2&&Math.floor(T*10)%2){rect(x-8,y-11,17,1,'#ff5a5f');rect(x-8,y+9,17,1,'#ff5a5f')} // about to blow up
      ctx.drawImage(ROBOT_IMG,x-7,y-9)}},
  twintania:{ // SUMMON SERAPHIM of the scholar
    update(z,dt){const u=z.by;z.x+=(u.x+z.side-z.x)*Math.min(1,dt*6);z.y+=(u.y-26-z.y)*Math.min(1,dt*6);if((z.cdT-=dt)>0)return;z.cdT=2;
      const l=units.filter(a=>!a.dead).sort((a,b)=>a.hp-b.hp),n=z.S.most; // by points of health, not by share
      for(const a of l.slice(-n)){giveShield(a,z.dmg*bulwark(u),u);fx.push({type:'fairydust',x:z.x,y:z.y,to:a,c:'#ffe9a8',life:.6,max:.6})}
      for(const a of l.filter(isHurt).slice(0,n)){healUp(a,z.dmg*z.S.heal,u);fx.push({type:'fairydust',x:z.x,y:z.y,to:a,c:'#a7f070',life:.6,max:.6})}},
    draw(z){const x=Math.round(z.x),y=Math.round(z.y+Math.sin(T*3)*2);ctx.globalAlpha=Math.min(1,z.life,(z.S.time-z.life)*3+.2);
      for(let i=0;i<14;i++){const p=(T*.5+i/14)%1;spot(x+Math.sin(i*2.4+T)*(6+p*9),y+6+p*14,p<.5?2:1,i%2?'#ffe9a8':WH)} // light falls from her wings
      ctx.drawImage(SERAPH_IMG[Math.floor(T*3)%2],x-17,y-16);ctx.globalAlpha=1}},
};
Object.assign(PETS,{
  chakram:{ // the dancer's: flies to the group, spins there, and returns
    update(z,dt){
      if(z.n>0&&!z.there){if(moveTo(Object.assign(z,{spd:170}),z.to.x,z.to.y,dt))z.there=true;return}
      if(z.n>0){if((z.tick-=dt)<=0){z.tick=z.S.every;z.n--;blast(z.by,z,z.S.r,z.dmg)}return}
      if(moveTo(z,z.by.x,z.by.y-4,dt))z.life=0},
    draw(z){const r=z.there&&z.n>0?z.S.r-3:5;for(let b=0;b<3;b++)for(let i=0;i<(r>5?12:4);i++){const a=T*14+b*2.094-i*.13;spot(z.x+Math.cos(a)*r,z.y+Math.sin(a)*r,i<3?3:2,i<3?WH:i<7?C.gold:'#c8793c')}ringAt(z.x,z.y,5,C.ink);ringAt(z.x,z.y,4,C.gold);ringAt(z.x,z.y,3,'#ff8fb3')}},
  carbuncle:{ // stays with the summoner until an enemy is far enough down the field, like the heroes do
    update(z,dt){const u=z.by,list=foes.filter(f=>!f.dead&&(f.fought||f.y>meetY()-30));
      if(!list.length){z.moving=!moveTo(Object.assign(z,{spd:45}),u.x+z.side,u.y+3,dt);return}
      petFight(z,dt,{spd:45,range:11,cd:1},t=>{const c=Math.random()<critOf(u);hurt(t,u.dmg*power(u)*z.S.mult*(c?CRIT_MULT:1),c,u);fx.push({type:'gems',x:t.x,y:t.y,life:.3,max:.3})},list)},
    end(z){fx.push({type:'gems',x:z.x,y:z.y,life:.4,max:.4})},
    draw(z){const j=z.anim>0?3:0,x=Math.round(z.x),y=Math.round(z.y)-j+(z.moving&&Math.floor(T*10)%2?-1:0);rect(x-5,Math.round(z.y)+5,10,2,map().shade);
      ctx.globalAlpha=Math.min(1,z.life*2);ctx.drawImage(CARBUNCLE_IMG[z.face&&z.face.x<z.x?1:0],x-6,y-6);ctx.globalAlpha=1;if(Math.floor(T*3)%3===0)rect(x+(z.face&&z.face.x<z.x?-4:4),y-3,1,1,WH)}},
  golem:{ // the pictomancer's: big, slow, and everyone nearby wants to hit it
    update(z,dt){
      if(z.dead){z.life=0;return}z.hit=Math.max(0,z.hit-dt);if(z.born>0){z.born-=dt;return}
      const u=z.by,list=foes.filter(f=>!f.dead&&(f.fought||f.y>meetY()-30));if(!list.length){z.moving=false;return}
      petFight(z,dt,{spd:30,range:16,cd:1.2},t=>{blast(u,t,14,z.dmg*2.5);fx.push({type:'slam',x:t.x,y:t.y,life:.3,max:.3})},list)},
    end(z){nova(z,16,CLAY,.6)},
    draw(z){const w=GOLEM_IMG.width,h=GOLEM_IMG.height,x=Math.round(z.x)+(z.anim>0&&z.face?Math.sign(z.face.x-z.x)*3:0),y=Math.round(z.y)+(z.moving&&Math.floor(T*6)%2?-1:0),up=z.born>0?Math.max(1,Math.round(h*(1-z.born/.8))):h;
      rect(x-11,y+9,22,3,map().shade);if(!(z.hit>0&&Math.floor(T*40)%2)){if(z.life<3)ctx.globalAlpha=.6+.4*Math.sin(T*12);ctx.drawImage(GOLEM_IMG,0,h-up,w,up,x-(w>>1),y+11-up,w,up);ctx.globalAlpha=1}
      rect(x-11,y-17,22,3,C.ink);rect(x-10,y-16,Math.max(0,Math.floor(20*z.hp/z.maxhp)),1,'#d9a066')}},
  chainsaw:{ // the machinist's: bites into one enemy, then jumps to the next. With nobody else around it goes for the same one again
    update(z,dt){
      if(z.t.dead||z.n<=0){
        const l=foes.filter(f=>!f.dead&&reaches(z,f,130)),fresh=l.filter(f=>!z.seen.includes(f)),t=nearest(z,fresh.length?fresh:l);
        if(--z.left<=0||!t){z.life=0;return}z.t=t;z.seen.push(t);z.n=z.S.hits;z.tick=0;z.there=false}
      const t=z.t;if(!z.there){if(moveTo(Object.assign(z,{spd:190}),t.x,t.y-2,dt))z.there=true;return}
      z.x=t.x;z.y=t.y-2;if((z.tick-=dt)<=0){z.tick=z.S.every;z.n--;hurt(t,z.dmg,false,z.by);fx.push({type:'sparks',x:t.x,y:t.y,life:.3,max:.3})}},
    draw(z){const x=Math.round(z.x)+(z.there?Math.floor(T*40)%2:0),y=Math.round(z.y);for(let i=0;i<12;i++){const a=i/12*6.283+T*22;spot(x+Math.cos(a)*8,y+Math.sin(a)*8,3,C.ink)}for(let j=-6;j<=6;j++){const w=Math.round(Math.sqrt(42-j*j));rect(x-w,y+j,w*2+1,1,'#94b0c2')}
      for(let i=0;i<12;i++){const a=i/12*6.283+T*22;spot(x+Math.cos(a)*7,y+Math.sin(a)*7,2,i%2?WH:'#c2c3c7')}spot(x,y,6,C.ink);spot(x,y,4,'#ff9d4d');spot(x,y,2,C.gold)}},
  bahamut:{behind:true, // the summoner's proto dragon: flies to the biggest group, cleaves everyone in front of him, and leaves with a cleave all around
    update(z,dt){const u=z.by,t=PETS.bahamut.aim(z);z.anim=Math.max(0,z.anim-dt);z.cdT-=dt;
      if(!t){moveTo(Object.assign(z,{spd:70}),u.x,u.y-28,dt);return}
      const x=t.x+z.side,y=t.y+(z.side?26:30);if(Math.hypot(x-z.x,y-z.y)>6)moveTo(Object.assign(z,{spd:70}),x,y,dt); // side: a second one from BINGE READ flies next to the first
      if(z.cdT>0||dist(z,t)>z.S.reach-8)return;z.cdT=z.S.every;z.anim=.5;PETS.bahamut.cleave(z,t,z.S.reach,z.S.mult)},
    aim(z){const l=foes.filter(f=>!f.dead&&reaches(z.by,f,z.by.range+30)&&(f.fought||f.y>meetY()-30));return l.length?l.find(f=>f.boss)||l.reduce((m,f)=>around(f,l,30)>around(m,l,30)?f:m):null},
    cleave(z,t,r,mult,all=false){const u=z.by,d=dist(z,t)||1,c=Math.random()<critOf(u),dmg=u.dmg*power(u)*mult*(c?CRIT_MULT:1);
      for(const f of foes)if(!f.dead&&reaches(z,f,r)&&(all||f===t||((f.x-z.x)*(t.x-z.x)+(f.y-z.y)*(t.y-z.y))/d>=-6))hurt(f,dmg,c&&f===t,u);
      fx.push({type:'dragoncleave',x:z.x,y:z.y,a:Math.atan2(t.y-z.y,t.x-z.x),r,all,life:all?.9:.5,max:all?.9:.5,real:true})},
    end(z){const t=nearest(z,foes);if(t)PETS.bahamut.cleave(z,t,z.S.wide,z.S.last,true)},
    draw(z){const I=BAHAMUT_IMG[Math.floor(T*1.4)%2],x=Math.round(z.x),y=Math.max(BAR+(I.height>>1)+1,Math.round(z.y+Math.sin(T*1.5)*2));ctx.globalAlpha=Math.min(1,z.life,(z.S.time-z.life)*2+.2);
      ctx.drawImage(I,x-(I.width>>1),y-(I.height>>1));ctx.globalAlpha=1}},
  log:{ // the ninja's decoy: enemies nearby go for it until it breaks
    update(z){if(z.dead)z.life=0},
    end(z){nova(z,9,SMOKE,.4)},
    draw(z){const x=Math.round(z.x)+(z.hit>0?1:0),y=Math.round(z.y);z.hit=Math.max(0,z.hit-.016);rect(x-5,y+5,10,2,map().shade);rect(x-5,y-9,10,15,C.ink);rect(x-4,y-8,8,13,'#8d5a3b');rect(x-4,y-8,2,13,'#b57b58');rect(x+1,y-4,1,7,WOOD);rect(x-4,y-8,8,3,'#e8c79a');rect(x-2,y-7,4,1,'#b57b58');rect(x+4,y-3,3,2,C.ink);rect(x+4,y-3,2,1,'#5fae3f');rect(x-4,y-1,8,1,'#ef5d4a')}},
});
Object.assign(PETS,{ // the level 100 abilities that stay for a while
  ride:{ // the dragoon on a dragon: everything it passes over burns
    update(z){const u=z.by;if(!u.leap||u.leap.id!=='dragonsong'){z.life=0;return}const p=ridePos(z.from,1-u.leap.t/u.leap.max);z.left=p.x<z.x;z.x=p.x;z.y=p.y;
      for(const f of onField())if(!z.met.has(f)&&reaches(z,f,z.S.r)){z.met.add(f);u.leech=z.part;hurt(f,z.dmg,z.crit&&f.boss,u);u.leech=0;ignite(f,u,u.dmg*power(u)*z.S.burn,z.S.fire)}},
    draw(z){const I=WYVERN_ICE,x=Math.round(z.x),y=Math.round(z.y),q=1-z.life/z.S.time;
      for(let i=0;i<46;i++){const p=ridePos(z.from,Math.max(.1,q-.012*(i%16))),h=Math.sin(T*9+i)*4;spot(p.x+(rnd2(i)-.5)*66,p.y+20+rnd2(i+30)*16+h,i%16<5?5:i%16<10?3:2,FIRE_PAL[i%16<4?1:i%16<9?2:3])}
      for(let i=0;i<20;i++){const p=(T*2.4+i/20)%1;spot(x+(rnd2(i)-.5)*(8+p*40),y+14+p*30,p<.5?5:3,FIRE_PAL[p<.25?0:p<.5?1:p<.8?2:3])}
      ctx.drawImage(I,x-(I.width>>1),y-(I.height>>1));drawHero(z.by.hero,x-7,y-(I.height>>1)-3)}},
  satellite:{ // the machinist's: goes for a boss, else for the thickest group
    update(z,dt){const l=onField();if(!l.length)return;const t=l.find(f=>f.boss)||(z.t&&!z.t.dead&&dist(z,z.t)>4?z.t:l.reduce((m,f)=>around(f,l,26)-dist(z,f)/40>around(m,l,26)-dist(z,m)/40?f:m));z.t=t;
      moveTo(Object.assign(z,{spd:75}),t.x,t.y,dt);if((z.tick-=dt)<=0){z.tick+=z.S.every;blast(z.by,z,z.S.r,z.dmg)}},
    draw(z){const x=Math.round(z.x),y=Math.round(z.y),g=Math.min(1,(z.S.time-z.life)*3,z.life*3),w=Math.max(1,Math.round((9+Math.sin(T*30)*1.5)*g));
      for(let i=0;i<36;i++){const a=i/36*6.283+T*3;spot(x+Math.cos(a)*z.r*g,y+Math.sin(a)*z.r*.7*g,i%3?2:3,i%3?'#41a6f6':WH)}
      ctx.globalAlpha=.45;rect(x-w-3,BAR,w*2+7,y-BAR,'#41a6f6');ctx.globalAlpha=.85;rect(x-w,BAR,w*2+1,y-BAR+2,'#73eff7');ctx.globalAlpha=1;rect(x-(w>>1),BAR,(w>>1)*2+1,y-BAR+3,WH);
      for(let i=0;i<14;i++){const p=(T*3+rnd2(i))%1,a=rnd2(i+9)*6.283;spot(x+Math.cos(a)*p*22,y+Math.sin(a)*p*14-p*8,p<.5?3:2,i%2?'#ff9d4d':C.gold)}}},
  firebird:{behind:true, // the summoner's Phoenix: every beat of its wings burns all enemies and heals all allies
    update(z,dt){const u=z.by,us=units.filter(a=>!a.dead),n=us.length||1,x=us.reduce((s,a)=>s+a.x,0)/n,y=us.reduce((s,a)=>s+a.y,0)/n-46;moveTo(Object.assign(z,{spd:90}),x,Math.max(BAR+40,y),dt);z.beat=Math.max(0,z.beat-dt);
      if((z.tick-=dt)<=0){z.tick+=z.S.every;z.beat=.7;for(const f of onField()){hurt(f,z.dmg,false,u);if(!f.dead)ignite(f,u,u.dmg*power(u)*z.S.burn,z.S.every+.5)}for(const a of us)healUp(a,a.maxhp*z.S.part,u)}},
    draw(z){const s=Math.min(1,(z.S.time-z.life)*2.5,z.life*2);if(z.beat>0){const r=(1-z.beat/.7)*190;for(let i=0;i<64;i++){const a=i/64*6.283;spot(z.x+Math.cos(a)*r,z.y+Math.sin(a)*r*.8,i%2?3:2,FIRE_PAL[1+i%3])}for(const a of units)if(!a.dead)for(let i=0;i<4;i++)spot(a.x-6+i*4,a.y+6-(1-z.beat/.7)*22-i%2*4,2,i%2?'#ffcd75':'#fff3c4')}
      drawFirebird(z.x,Math.max(BAR+52,z.y)+Math.sin(T*2)*2,s*1.9,Math.sin(T*6)*5+(z.beat>0?6:0));for(let i=0;i<12;i++){const p=(T*.8+rnd2(i))%1;spot(z.x+(rnd2(i+20)-.5)*135,z.y+p*70,p<.5?2:1,FIRE_PAL[1+i%3])}}},
  scourge:{ // the red mage's storm: fire, ice, fire, ice, on everyone
    update(z,dt){if((z.tick-=dt)>0)return;z.tick+=z.S.every;const u=z.by,cold=z.n++%2;z.hits=onField().slice(0,24).map(f=>({x:f.x,y:f.y}));z.cold=cold;z.at=T;
      for(const f of onField()){hurt(f,z.dmg,false,u);if(f.dead)continue;if(cold){f.slow=z.S.slow;f.slowT=1.5}else ignite(f,u,u.dmg*power(u)*z.S.burn,1.5)}},
    draw(z){const e=(T-z.at)/z.S.every;for(let i=0;i<44;i++){const p=(T*(1.1+rnd2(i)*.5)+rnd2(i+7))%1,x=(rnd2(i+13)*W+p*70)%W,y=BAR+p*(VY-BAR);if(i%2)for(let q=0;q<3;q++)spot(x-q*2,y-q*4,q?2:3,q?'#ff7a3d':C.gold);else{rect(Math.round(x),Math.round(y)-3,1,7,'#c9f0ff');rect(Math.round(x)-2,Math.round(y),5,1,WH)}}
      if(e<1&&z.hits)for(const h of z.hits){const g=Math.round(Math.sin(e*3.1416)*24);for(let i=-2;i<=2;i++){const q=Math.round(g*(1-Math.abs(i)*.28));if(q>0)rect(Math.round(h.x+i*3)-1,Math.round(h.y+6-q),3,q,z.cold?i%2?'#73eff7':WH:i%2?'#ff7a3d':C.gold)}}}},
  seraph:{ // SUMMON TITANIA of the scholar, the fae queen: whoever is alive is under her wings
    update(z,dt){const u=z.by,us=units.filter(a=>!a.dead),n=us.length||1,x=us.reduce((s,a)=>s+a.x,0)/n,y=us.reduce((s,a)=>s+a.y,0)/n-50;moveTo(Object.assign(z,{spd:90}),x,Math.max(BAR+34,y),dt);for(const a of us){a.sera=z.S.less;a.seraT=.25;healUp(a,a.maxhp*z.S.heal*dt,u)}},
    draw(z){const I=QUEEN_IMG[Math.floor(T*4)%2],g=Math.min(1,(z.S.time-z.life)*3,z.life*3),w=Math.round(I.width*2*g),h=Math.round(I.height*2*g),x=Math.round(z.x),y=Math.round(z.y+Math.sin(T*2)*3);if(w<2)return;
      for(let i=0;i<26;i++){const a=i/26*6.283+T;spot(x+Math.cos(a)*44*g,y+Math.sin(a)*38*g,i%3?1:2,i%3?'#ff9be0':WH)}const soft=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;ctx.drawImage(I,x-(w>>1),y-(h>>1),w,h);ctx.imageSmoothingEnabled=soft;
      for(let i=0;i<16;i++){const p=(T*.5+rnd2(i))%1;rect(Math.round(x+(rnd2(i+5)-.5)*130+Math.sin(p*8+i)*4),Math.round(y-8+p*66),2,i%2?2:1,i%3?'#ffd6f5':'#c8fff0')}}},
});
function drawFirebird(x,y,s,b){ // wings of flame, a long tail and a small head; s = size, b = how far the wings are up
  for(const[g,c]of[[4,'#b13e53'],[2,'#ff7a3d'],[0,'#ffcd75'],[-2,'#fff3c4']]){
    for(const d of[-1,1])for(let i=0;i<38;i+=1.5){const h=(9.5-i*.2+g+(i>24?Math.sin(i*2+T*12)*2:0))*s;if(h>0)rect(Math.round(x+d*i*s),Math.round(y-Math.sin(i/38*2.6)*(13+b)*s-h/2),Math.ceil(1.5*s),Math.round(h),c)}
    for(let i=0;i<26;i+=1.5)spot(x+Math.sin(i*.35+T*6)*i*.16,y+4+i*s,Math.max(1,Math.round((7+g-i*.22)*s)),c);spot(x,y-9*s,Math.max(1,Math.round((7+g)*s)),c)}
  rect(Math.round(x)-1,Math.round(y-10*s),3,2,C.ink)}
function updateZones(dt){
  const now=zones;zones=[]; // what goes off now can add new ones
  const keep=now.filter(z=>{
    if(z.run){if((z.life-=dt)>0)return true;z.run();return false}
    if(z.pet){if(z.by.dead)return false;PETS[z.id].update(z,dt);if((z.life-=dt)>0)return true;if(PETS[z.id].end)PETS[z.id].end(z);return false}
    if(z.id==='haven'){for(const u of units)if(!u.dead&&dist(u,z)<=z.r){u.havenT=.25;healUp(u,z.heal*dt,z.by)}return(z.life-=dt)>0}
    if(z.id==='leylines'){const u=z.by;if(u.dead)return false;
      if(!u.leap){if(dist(u,z)>z.r-6&&foes.some(f=>!f.dead&&reaches(z,f,u.range-6)))moveTo(u,z.x,z.y,dt,HERO_PACE*1.5); // back in, if enemies are in reach from there
        if(dist(u,z)<=z.r)for(const k in u.ready)u.ready[k]-=dt*(1/(1-z.S.cut)-1)}
      return(z.life-=dt)>0}
    if(z.id==='earthly'){if((z.life-=dt)>0)return true;starBurst(z);return false}
    if(z.on){if(z.on.dead)return false;z.x=z.on.x;z.y=z.on.y}
    if(z.meek)for(const f of foes)if(!f.dead&&reaches(z,f,z.r)){f.meek=f.meekT>0?Math.min(f.meek,z.meek):z.meek;f.meekT=Math.max(f.meekT||0,.3);f.meekBy=z.by.hero}
    if(z.pull)for(const f of foes){const d=dist(f,z);if(!f.dead&&d<z.pull&&d>7){const st=Math.min(d-7,(f.boss?z.id==='graviga'?0:8:38)*dt);f.x+=(z.x-f.x)/d*st;f.y+=(z.y-f.y)/d*st}} // SALTED EARTH drags everyone to its middle, bosses only a little. GRAVIGA leaves them where they are
    const over=foes.filter(f=>!f.dead&&reaches(z,f,z.r));
    if(z.slow)over.forEach(f=>{f.slow=z.slow;f.slowT=Math.max(f.slowT||0,.25)});
    for(z.tick-=dt;z.tick<=0&&z.life>1e-6;z.tick+=z.every,z.life-=z.every)over.forEach(f=>hurt(f,z.dmg,false,z.by));
    return z.life>1e-6||z.tick>0});
  zones=[...keep,...zones];
  for(const f of foes)if(!f.dead){
    if(f.preyT>0)f.preyT-=dt;
    if(f.looseT>0)f.looseT-=dt;
    if(f.doomT>0)f.doomT-=dt;
    if(f.stabT>0)f.stabT-=dt;if(f.markT>0&&(f.markT-=dt)<=0)f.marks=0;
    for(const k in f.dots){const d=f.dots[k];if((d.t-=dt)<=0){delete f.dots[k];continue}burning=true;hurt(f,d.dps*dt,false,d.by);burning=false;f.hit=0;if(f.dead)break}
    if(f.dead)continue;
    if(f.burnT>0){f.burnT-=dt;burning=true;hurt(f,f.burn*dt,false,f.burnBy);burning=false;f.hit=0;if(f.dead)continue}
    if(f.bomb&&(f.bomb.t-=dt)<=0)explode(f)}
}
function drop(f){
  const unit=thisRound().unit;let v; // the coin of this round: only whole ones drop
  if(f.boss)v=Math.round(f.drop*thisRound().copper/unit)*unit+(thisRound().prize||0); // prize: some of the next coin, where the next stage starts one
  else{change+=f.drop*dropValue()/ARMY/unit;const n=Math.floor(change+1e-6);change-=n;v=n*unit} // change: the part of a coin that is left over goes into the next drop
  if(f.bones){graves.push({x:f.x,y:f.y,kind:f.kind});if(graves.length>MOST_GRAVES)graves.shift()}
  if(f.boss)banner={t:f.twin&&foes.some(o=>o.twin&&!o.dead)?'ONE DOWN':(f.down||f.boss.split(' ').pop())+' DOWN',life:1.2,win:true,low:true};if(v){copper+=v;coinPopup(v,f.x,f.y-8)}}
function sep(list){for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const a=list[i],b=list[j];if(a.haunt!==b.haunt)continue; // ghosts float through the others
  const d=dist(a,b);  const m=(a.gap||a.r||4)+(b.gap||b.r||4);if(d<m&&d>0){const push=(m-d)/2,nx=(a.x-b.x)/d,ny=(a.y-b.y)/d;a.x+=nx*push;a.y+=ny*push;b.x-=nx*push;b.y-=ny*push}else if(d===0){a.x+=.5}}}
