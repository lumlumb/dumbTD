const HEAP=inkless(['..bb.....','.bbbb.b..','.bebe..bb','bbbb.bb..','.b.b....b']);
function inkless(rows){return sprite({b:'#bdb49c',e:C.ink},rows)} // bones on the ground: no outline, so they don't look like someone standing there
function drawBattle(){
  if(phase==='battle')for(const g of graves)ctx.drawImage(HEAP,Math.round(g.x)-4,Math.round(g.y)+3);
  if(phase==='battle')drawFires();
  {const l=fx.find(f=>f.type==='limit');const dark=l?.4*Math.sin(Math.min(1,(1-l.life/l.max)*1.4)*Math.PI):0;if(dark>.01){ctx.globalAlpha=dark;rect(0,BAR,W,VY-BAR,C.ink);ctx.globalAlpha=1}} // a level 100 ability: the field goes dark for a moment. A globalAlpha below 0 would be ignored and paint it solid
  for(const z of zones)drawZone(z,false);
  for(const f of foes.filter(f=>!f.dead).sort((a,b)=>a.y-b.y)){const x=Math.round(f.x),y=Math.round(f.y),w=f.img.width,h=f.img.height,hw=w>>1,hh=h>>1;rect(x-hw+2,y+hh-1,w-4,2,map().shade);
    if(f.frogT>0){const m=f.boss?2:1,j=Math.round(Math.abs(Math.sin(T*5+f.x))*4)*m,I=FROG_IMG;ctx.drawImage(I,x-Math.round(I.width*m/2),y+hh-I.height*m-j,I.width*m,I.height*m)}
    else if(f.born>0){const up=Math.max(1,Math.round(h*(1-f.born/.8)));ctx.drawImage(f.img,0,0,w,up,x-hw,y+hh-up,w,up)}
    else if(f.haunt){ctx.globalAlpha=f.fly?1:.8;ctx.drawImage(f.img,x-hw,y-hh+Math.round(Math.sin(T*3+f.maxhp+x*.05)*1.5));ctx.globalAlpha=1}
    else ctx.drawImage(f.img,x-hw,y-hh+(f.fly?Math.round(Math.sin(T*3+f.maxhp+x*.05)*1.5):0));
    if(f.preyT>0){const a=y-hh-3;rect(x-3,a,7,1,'#c9f0ff');rect(x-1,a-1,3,3,'#c9f0ff');rect(x,a,1,1,C.ink)} // marked by the falcon: an eye
    if(f.stunT>0)for(let i=0;i<3;i++){const q=T*5+i*2.094;spot(x+Math.cos(q)*(hw-1),y-hh+Math.sin(q)*2,i?2:3,i?C.gold:WH)} // stunned: stars go round its head
    if(units.some(u=>u.passives.eyes&&!u.dead&&u.face===f)){const b=y-hh-7;rect(x-4,b,9,5,C.ink);rect(x-3,b+1,7,3,'#ffcd75');rect(x,b+1,1,3,'#b13e53');rect(x-3,b+1,1,1,C.ink);rect(x+3,b+1,1,1,C.ink);rect(x-3,b+3,1,1,C.ink);rect(x+3,b+3,1,1,C.ink)} // EYES OF THE DRAGON: the weak spot
    if(f.markT>0)for(let i=0;i<f.marks;i++)rect(x-7+i*3,y+hh+5,2,2,'#8fa3ff'); // SHADOW STEP: one for each mark
    if(f.stabT>0){rect(x-hw-3,y+1,4,1,'#e5484d');rect(x-hw-1,y-1,1,5,'#e5484d')} // BACKSTAB: an open wound
    if(f.looseT>0){const a=x+hw-1,b=y+hh-6;rect(a,b,5,5,C.ink);rect(a+1,b+1,3,3,'#ff9d4d');rect(a+(Math.floor(T*4)%2?1:2),b+2,2,1,C.ink)} // DISMANTLE: a loose bolt
    if(f.weakT>0){rect(x+hw,y-hh,3,1,'#b77dff');rect(x+hw+1,y-hh-2,1,4,'#b77dff')} // takes more damage: small purple arrow pointing down
    if(f.calmT>0)note(x+hw+1,y-hh+(Math.floor(T*3)%2),'#a7f070'); // SOOTHING SONG
    if(f.meekT>0){rect(x-hw-3,y-hh,3,1,'#ff9d4d');rect(x-hw-2,y-hh-2,1,4,'#ff9d4d')} // deals less: an orange one on the other side
    for(const u of units)if(u.canvas===f&&u.coats>0&&!u.dead)for(let i=0;i<u.coats;i++)spot(x-6+i*3,y+hh+3,2,PAINT[i%4]) // THE PAINTER: one dab of paint for each coat
    if(f.burnT>0)for(let i=0;i<4;i++){const p=(T*1.6+i/4)%1;rect(x-5+i*3,Math.round(y+hh-3-p*9),2,p<.5?3:2,p<.4?C.gold:p<.7?'#ff7a3d':'#b13e53')} // on fire
    drawMarks(f,x,y,hw,hh);
    if(f.bomb){rect(x-2,y-2,5,5,C.ink);rect(x-1,y-1,3,3,Math.floor(T*(f.bomb.t<1?12:4))%2?'#ff5a5f':'#8a1c2b');rect(x+2,y-4,1,2,C.gold)}
    if(f.slowT>0){rect(x-hw+1,y+hh-2,3,2,'#c9f0ff');rect(x+hw-3,y+hh-2,3,2,'#c9f0ff')}} // slowed: ice at the feet
  for(const u of units)if(!u.dead){
    if(u.leap||u.hop){drawLeap(u);continue}
    let ox=0,oy=0;
    if(u.moving)oy=Math.floor(T*8)%2?-1:0;                                       // walk bob
    if(u.anim>0&&u.face){const d=dist(u,u.face)||1;ox=Math.round((u.face.x-u.x)/d*2);oy+=Math.round((u.face.y-u.y)/d*2)} // attack lunge
    const x=Math.round(u.x),y=Math.round(u.y);rect(x-5,y+5,10,2,map().shade);
    if(u.clonesT>0){ctx.globalAlpha=.7;for(let n=0;n<3;n++){const c=cloneAt(u,n);ctx.drawImage(NINJA_SHADE,Math.round(c.x)-9+ox,Math.round(c.y)-11+oy)}ctx.globalAlpha=1} // CHIMATSURI
    drawAura(u,x,y,false);if(!(u.hit>0&&Math.floor(T*40)%2)){if(u.undeadT>0)ctx.drawImage(ZOMBIE_IMG,x-9+ox,y-11+oy);else drawHero(u.hero,x-7+ox,y-9+oy,!!u.bird&&!u.bird.arm)}          // blink when hit
    if(u.shield>0)for(let a=0;a<16;a++)rect(Math.round(u.x+Math.cos(a/8*Math.PI)*10),Math.round(u.y-2+Math.sin(a/8*Math.PI)*10),1,1,C.gold); // shield bubble
    drawAura(u,x,y,true);
  }
  for(const u of units)if(!u.dead&&u.regenT>0)for(let i=0;i<3;i++){const p=(T*.8+i/3)%1;rect(Math.round(u.x)-6+i*6,Math.round(u.y+4-p*14),1,2,'#73eff7')} // regen: small sparks rising
  for(const z of zones)drawZone(z,true);
  for(const u of units)if(!u.dead&&u.bird&&!u.bird.arm)drawFalcon(u.bird);
  for(const sh of shots){const x=Math.round(sh.x),y=Math.round(sh.y);
    if(sh.foe)FOE_ART[sh.kind](sh,x,y);
    else if(SHOT_ART[sh.kind])SHOT_ART[sh.kind](sh,x,y);
    else if(sh.kind==='bullet'){for(let i=0;i<4;i++)rect(Math.round(sh.x-sh.dx*i),Math.round(sh.y-sh.dy*i),i?1:2,i?1:2,i?'#ff9d4d':WH)}
    else if(sh.kind==='drill'){for(let i=0;i<8;i++){const q=Math.round(Math.sin(i*1.6+T*60)*2);rect(Math.round(sh.x-sh.dx*i-sh.dy*q),Math.round(sh.y-sh.dy*i+sh.dx*q),2,2,i<2?WH:i%2?STEEL:'#73eff7')}}
    else if(sh.kind==='rune'){rect(x-2,y-2,4,4,'#2c7a5b');rect(x-1,y-1,2,2,'#c8fff0');rect(Math.round(x-sh.dx*4),Math.round(y-sh.dy*4),2,2,'#4fc3a8')}
    else if(sh.kind==='arrow'){for(let i=0;i<4;i++)rect(Math.round(sh.x-sh.dx*i),Math.round(sh.y-sh.dy*i),1,1,i?'#c8793c':WH)}
    else if(sh.kind==='fire'){rect(x-3,y-3,6,6,'#b13e53');rect(x-2,y-2,4,4,'#ff9d4d');rect(x-1,y-1,2,2,C.gold)}
    else if(sh.kind==='light'){rect(x-1,y-2,2,4,C.gold);rect(x-2,y-1,4,2,C.gold);rect(x-1,y-1,2,2,WH)}
    else if(sh.kind==='focus'){for(let i=0;i<9;i++)rect(Math.round(sh.x-sh.dx*i),Math.round(sh.y-sh.dy*i),2,2,i<2?WH:sh.c)}
    else{rect(x-2,y-2,4,4,C.ink);rect(x-1,y-1,2,2,'#73eff7')}}
  for(const f of fx){const k=1-f.life/f.max;
    if(f.type==='pop')continue; // drawn last, over the other effects
    if(HERO_FX[f.type]){HERO_FX[f.type](f,k);continue}
    if(f.type==='boom'){const r=Math.round(4+k*f.r);for(let a=0;a<12;a++)rect(Math.round(f.x+Math.cos(a/12*6.283)*r),Math.round(f.y+Math.sin(a/12*6.283)*r),f.c?2:1,f.c?2:1,f.c||'#73eff7')}
    else if(f.type==='heal'){for(const[a,b]of[[-7,0],[0,-6],[6,1]]){const x=Math.round(f.x)+a,y=Math.round(f.y-4-k*10)+b;rect(x-2,y,5,1,'#a7f070');rect(x,y-2,1,5,'#a7f070')}}
    else if(f.type==='bolt'){for(let i=1;i<f.pts.length;i++){const a=f.pts[i-1],b=f.pts[i],m=Math.max(2,Math.ceil(dist(a,b)/5)),flick=Math.floor(k*5);let px=a.x,py=a.y;
      for(let j=1;j<=m;j++){const w=j<m?(rnd2(i*31+j+flick*7)-.5)*9:0,qx=a.x+(b.x-a.x)*j/m+w,qy=a.y+(b.y-a.y)*j/m+w,l=Math.ceil(Math.hypot(qx-px,qy-py));for(let e=0;e<=l;e++)rect(Math.round(px+(qx-px)*e/(l||1)),Math.round(py+(qy-py)*e/(l||1)),e%2?1:2,1,e%3?f.c:WH);px=qx;py=qy}}}
    else if(f.type==='drain'){for(let i=0;i<8;i++){const p=Math.min(1,Math.max(0,k*1.6-i*.07)),w=Math.sin(p*Math.PI)*(i%2?7:-7),d=dist(f,f.to)||1,x=f.x+(f.to.x-f.x)*p+(f.to.y-f.y)/d*w,y=f.y+(f.to.y-f.y)*p-(f.to.x-f.x)/d*w;if(p<1)rect(Math.round(x)-1,Math.round(y)-1,i%3?2:3,i%3?2:3,(f.pal||['#e5484d','#ff6b81'])[i%3?0:1])}}
    else if(f.type==='dark'){const n=f.len*Math.min(1,k*3);for(let i=9;i<n;i+=2){const w=Math.max(0,Math.round(6*Math.sin(i/f.len*Math.PI)*(1-k)));for(let q=-w;q<=w;q+=2)rect(Math.round(f.x+f.dx*i-f.dy*q),Math.round(f.y+f.dy*i+f.dx*q),2,2,Math.abs(q)>=w-1?'#8a1c2b':Math.abs(q)<2?'#f0e2ff':'#7a3fb8')}}
    else if(f.type==='slash'){for(let i=0;i<=14*Math.min(1,k*2);i++){const a=f.a-1.4+i*.2;for(const q of[f.r-2,f.r])rect(Math.round(f.x+Math.cos(a)*q),Math.round(f.y+Math.sin(a)*q),2,2,WH)}}
    else if(f.type==='slam'){const r=Math.round(3+k*9);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])for(let i=0;i<3;i++)rect(Math.round(f.x)+a*(r-i),Math.round(f.y)+b*(r-i),2,2,'#e5484d')}
    else rect(Math.round(f.x)-2,f.y,4,2,'#e5484d')}
  drawPops();drawBars();
}
