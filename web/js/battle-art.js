function drawFalcon(b){ // seen from the side; the wings beat faster on a mission
  const x=Math.round(b.x),y=Math.round(b.y),m=b.left?-1:1,up=Math.floor(T*(b.job?16:7))%2,R=(a,c,w,h,k)=>rect(m>0?x+a:x-a-w+1,y+c,w,h,k);if(y<BAR+7)return;
  R(-5,-2,12,5,C.ink);R(-2,up?-6:-2,6,up?6:8,C.ink);R(-4,-1,8,3,'#a87b50');R(-4,0,2,2,'#6b4d35');R(0,1,4,1,'#f4ead2');R(3,-1,2,2,'#f4ead2');R(4,-1,1,1,C.ink);R(5,0,1,1,C.gold);
  if(up)R(-1,-5,4,4,'#8a6a4a');else R(-1,1,4,4,'#8a6a4a');R(-1,up?-5:4,4,1,'#6b4d35')}
// The shots of enemies: always with a dark edge and red, green or ice blue, so they stand out from the heroes' own
const FOE_ART={
  arrow(s){for(let i=0;i<7;i++)spot(s.x-s.dx*i,s.y-s.dy*i,3,C.ink);for(let i=0;i<7;i++)spot(s.x-s.dx*i,s.y-s.dy*i,1,i<2?WH:i>4?'#ff5a5f':'#d9a066')},
  icearrow(s){for(let i=0;i<9;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<3?4:3,C.ink);for(let i=0;i<9;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<3?2:1,i<1?WH:i<4?COLD:i>6?'#41a6f6':'#dcefff')},
  firearrow(s){for(let i=0;i<9;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<4?4:3,C.ink);for(let i=0;i<9;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<4?2:1,i<1?'#fff0a8':i<4?'#ff7a3d':'#d9a066');spot(s.x-s.dx*2+Math.sin(T*25)*2,s.y-s.dy*2-2,1,C.gold)},
  iceball(s,x,y){spot(x,y,8,C.ink);spot(x,y,6,'#41a6f6');spot(x,y,4,COLD);spot(x-1,y-1,2,WH);for(let i=1;i<5;i++)spot(s.x-s.dx*i*4+Math.sin(T*18+i*2)*2,s.y-s.dy*i*4,i<3?2:1,i%2?WH:COLD)},
  spear(s){for(let i=0;i<13;i++)spot(s.x-s.dx*i,s.y-s.dy*i,3,C.ink);for(let i=0;i<13;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<3?2:1,i<3?WH:i===4?'#ff5a5f':'#d9a066')},
  hex(s,x,y){spot(x,y,6,C.ink);spot(x,y,4,HEX[2]);spot(x,y,2,HEX[0]);for(let i=1;i<4;i++)spot(s.x-s.dx*i*4+Math.sin(T*20+i),s.y-s.dy*i*4,2,HEX[i%2+1])},
  ember(s,x,y){spot(x,y,7,C.ink);spot(x,y,5,'#c2362b');spot(x,y,3,'#ff9d4d');for(let i=1;i<5;i++)spot(s.x-s.dx*i*3+Math.sin(T*25+i)*1.5,s.y-s.dy*i*3,3-(i>>1),i%2?'#ff7a3d':C.gold)},
  beam(s){for(let i=0;i<11;i++)spot(s.x-s.dx*i,s.y-s.dy*i,4,C.ink);for(let i=0;i<11;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<8?2:1,i<4?WH:'#5ff0d8')},
  slug(s){for(let i=0;i<8;i++)spot(s.x-s.dx*i,s.y-s.dy*i,3,C.ink);for(let i=0;i<8;i++)spot(s.x-s.dx*i,s.y-s.dy*i,1,i<3?WH:'#ff7a3d')},
  plasma(s,x,y){spot(x,y,7,C.ink);spot(x,y,5,'#8a46b8');spot(x,y,3,'#e08aff');spot(x,y,1,WH);for(let i=1;i<4;i++)spot(s.x-s.dx*i*4,s.y-s.dy*i*4+Math.sin(T*30+i)*2,2,'#e08aff')},
  shell(s,x,y){const h=Math.min(46,dist(s,s.t)*.5);rect(x-2,y+1,5,2,map().shade);spot(x,y-h,7,C.ink);spot(x,y-h,5,'#6b7488');rect(x-2,Math.round(y-h)-2,2,2,'#c2c3c7');for(let i=1;i<4;i++)spot(x-s.dx*i*3,y-h+i*3,3,i%2?'#8a7f86':'#ff9d4d')},
  voidorb(s,x,y){spot(x,y,8,C.ink);spot(x,y,6,'#7a4fc0');spot(x,y,4,'#130e2c');spot(x-1,y-1,2,'#ff8ff0');for(let i=0;i<3;i++){const a=T*14+i*2.094;spot(x+Math.cos(a)*5,y+Math.sin(a)*5,1,'#c58aff')}},
  boulder(s,x,y){spot(x,y,9,C.ink);spot(x,y,7,'#7d8794');rect(x-3,y-3,4,3,'#a9b3c1');rect(x+1,y+1,2,2,'#5b6472');spot(x,y+9,3,'#5f7a9c')},
  frost(s){for(let i=0;i<8;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<5?4:3,C.ink);for(let i=0;i<8;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<5?2:1,i<2?WH:i<5?COLD:'#41a6f6')},
};
const SHOT_ART={ // how their shots look
  paint(s,x,y){const c=PAINT[s.by.hits%4];spot(x,y,6,C.ink);spot(x,y,4,c);spot(x-1,y-1,2,WH);for(let i=1;i<4;i++)spot(x-s.dx*i*4,y-s.dy*i*4,2,PAINT[i])},
  laser(s,x,y){for(let i=0;i<7;i++)spot(s.x-s.dx*i,s.y-s.dy*i,i<4?2:1,i<2?WH:'#73eff7')},
  star(s,x,y){rect(x-3,y,7,1,'#bfe3ff');rect(x,y-3,1,7,'#bfe3ff');spot(x+1,y+1,3,C.gold)},
  duo(s,x,y){spot(x,y,4,C.ink);rect(x-1,y-1,1,2,'#e5484d');rect(x,y-1,1,2,WH)},
  ring(s,x,y){ringAt(x,y,3,C.ink);ringAt(x,y,2,C.gold)},
  quarrel(s,x,y){const n=s.big?9:6;for(let i=0;i<n;i++)rect(Math.round(s.x-s.dx*i),Math.round(s.y-s.dy*i),i&&!s.big?1:2,i&&!s.big?1:2,i<2?STEEL:i>n-3?'#e5484d':'#c8793c')},
  gem(s,x,y){rect(x-1,y-3,2,6,'#73eff7');rect(x-2,y-2,4,4,'#73eff7');rect(x-1,y-2,1,2,WH);rect(Math.round(x-s.dx*5),Math.round(y-s.dy*5),2,2,'#ff4d6d')},
  shuriken(s,x,y){const a=Math.floor(T*20)%2;spot(x,y,a?7:5,C.ink);if(a){rect(x-3,y,7,1,WH);rect(x,y-3,1,7,WH)}else for(const d of[-2,-1,1,2]){rect(x+d,y+d,1,1,WH);rect(x+d,y-d,1,1,WH)}rect(x,y,1,1,DSTEEL)},
};
function note(x,y,c){rect(x-1,y-6,5,8,C.ink);rect(x,y,2,2,c);rect(x+1,y-5,1,5,c);rect(x+2,y-5,2,2,c)}
function drawLeap(u){ // in the air (leap), or skipping back afterwards (hop)
  if(u.leap&&u.leap.id==='dragonsong')return; // drawn with the dragon
  if(u.leap&&u.leap.id==='flyby'){const p=flyPos(u),x=Math.round(p.x),y=Math.round(p.y);rect(x-4,y+12,8,2,map().shade);
    for(let i=7;i>0;i--){const L={...u.leap,t:Math.min(u.leap.max,u.leap.t+i*.09)},q=flyPos({leap:L});ctx.globalAlpha=1-i/8;spot(q.x,q.y,6-(i>>1),i%2?'#f4d58a':'#c8793c')}ctx.globalAlpha=1;drawHero(u.hero,x-7,y-7,true);return}
  const L=u.leap||u.hop,k=1-L.t/L.max;let x,y,h;
  if(u.leap){const s=Math.min(1,Math.max(0,(k-.3)/.45)),e=s*s*(3-2*s);x=u.x+(L.at.x-u.x)*e;y=u.y+(L.at.y-u.y)*e;h=L.high*Math.min(1,Math.sin(Math.min(1,k/.5)*1.571),(1-k)/.3)}
  else{x=L.x+(u.x-L.x)*k;y=L.y+(u.y-L.y)*k;h=Math.sin(k*3.1416)*(L.high||16)}
  x=Math.round(x);y=Math.round(y);h=Math.round(h);const w=Math.max(2,5-(h>>5));rect(x-w,y+5,w*2,2,map().shade);
  const down=u.leap&&k>.7,pal=L.id==='star'?COMET:L.id==='dive'?FIRE_PAL:null,dash=L.id==='finale'||L.id==='engarde'||L.id==='fell'||L.id==='deusvault';
  if(pal&&down)for(let i=16;i>0;i--)if(y-h-i*4>BAR)spot(x+Math.sin(i*2+T*40)*2,y-h-i*4,Math.max(2,(L.id==='star'?15:10)-i),pal[Math.min(3,i>>2)]);
  if(dash&&u.leap)for(let i=1;i<9;i++){const e=i*.05,q=Math.min(1,Math.max(0,(k-e-.3)/.45));spot(u.x+(L.at.x-u.x)*q+Math.sin(i+T*30)*3,u.y+(L.at.y-u.y)*q-h,i<4?4:2,L.id==='finale'?ROSE[i%4]:i%2?'#e5484d':WH)} // a trail of ribbons
  if(!pal&&!dash&&u.leap)for(let i=1;i<7;i++)if(y-h+(down?-i*3:i*3)>BAR)rect(x-3+i%3*3,y-h+(down?-i*3-6:i*3+4),1,3,'#73eff7');
  if(y-h-9<BAR)return; // higher than the field
  if(pal&&down){spot(x,y-h,18,pal[2]);spot(x,y-h,15,pal[1])}
  if(L.id==='elusive'){ctx.save();ctx.translate(x,Math.max(BAR+9,y-h-2));ctx.rotate((L.x<u.x?-1:1)*Math.floor(k*8)*Math.PI/4);drawHero(u.hero,-7,-7);ctx.restore();return} // a backflip, high over everyone
  if(L.id==='fell'&&u.leap&&k>.25){ctx.save();ctx.translate(x,y-h-2);ctx.rotate((L.at.x<u.x?-1:1)*Math.floor(Math.min(1,(k-.25)/.7)*8)*Math.PI/2);drawHero(u.hero,-7,-7);ctx.restore();return} // two flips in the air
  if(L.id==='deusvault'){
    if(u.leap){if(k>.28&&k<.8){const d=dist(u,L.at)||1,dx=(L.at.x-u.x)/d,dy=(L.at.y-u.y)/d;for(let i=0;i<20;i+=2){const w=i<14?3:2;spot(x+dx*(6+i),y-h-2+dy*(6+i),w+1,'#e5484d')}for(let i=0;i<22;i++)spot(x+dx*(6+i),y-h-2+dy*(6+i),1,WH);
      for(const s of[-1,1])for(let i=0;i<8;i++)spot(x+dx*(22-i*3)-dy*s*i*1.4,y-h-2+dy*(22-i*3)+dx*s*i*1.4,i<4?2:1,i%2?'#ffb3c6':'#ff5a7a')}} // the point of the rapier, pushing the air aside
    else{const f=Math.round(Math.sin(k*3.1416)*24);ctx.save();ctx.translate(x,Math.max(BAR+9,y-f-2));ctx.rotate((L.x<u.x?1:-1)*Math.floor(k*8)*Math.PI/2);drawHero(u.hero,-7,-7);ctx.restore();return}} // the flip back
  drawHero(u.hero,x-7,y-9-h);
}
function drawAura(u,x,y,front){ // signs of a hero's timed effects, behind (front=false) and in front of the hero
  const rise=(n,c,h,sp=1.4)=>{for(let i=0;i<n;i++){const p=(T*sp+i/n+rnd2(i))%1;rect(x-7+Math.round(i*14/n),Math.round(y+5-p*h),p<.5?2:1,3,c[i%c.length])}};
  if(!front&&u.passageT>0){const s=Math.min(1,(u.wings.time-u.passageT)*1.5,u.passageT*2),b=Math.round(Math.sin(T*2)*2); // PASSAGE OF ARMS: wings, and how far they protect
    for(const[g,c]of[[1,C.ink],[0,WH]])for(const d of[-1,1])for(let i=9;i>=0;i--){const X=x+d*Math.round((4+i*2.2)*s),Y=y-3-Math.round((Math.sqrt(i)*5.5+(i>5?b:0))*s),l=Math.round((i<8?9+i*1.5:26-i*2)*s); // feathers hang from a rising arm, the longest near the tip
      rect(X-1-g,Y-g,3+g*2,l+g*2,g?c:i%2?WH:'#cfdcf7');if(!g){rect(X-1,Y,3,3,'#fff3c4');rect(X-1,Y,3,1,C.gold)}}
    for(let i=0;i<40;i++){const q=i/40*6.283+T*.2;spot(x+Math.cos(q)*u.wings.radius,y+Math.sin(q)*u.wings.radius,1,i%2?C.gold:'#fff3c4')}}
  if(!front&&u.wingT>0){ // ONE WINGED ANGEL: a single black wing, on her right shoulder
    const s=Math.min(1,(kitOf(u,'onewinged').time-u.wingT)*2+.15,u.wingT*2),b=Math.round(Math.sin(T*2.4)*2);
    for(const g of[1,0])for(let i=10;i>=0;i--){const X=x+Math.round((3+i*2.3)*s),Y=y-3-Math.round((Math.sqrt(i)*6+(i>4?b:0))*s),l=Math.round((i<8?9+i*1.7:30-i*2)*s);
      rect(X-1-g,Y-g,3+g*2,l+g*2,g?C.ink:i%2?'#2a2140':'#43356b');if(!g){rect(X-1,Y,3,2,'#7a5fc0');rect(X,Y+l-2,1,2,'#b77dff')}}
    for(let i=0;i<5;i++){const p=(T*.4+i/5)%1;rect(Math.round(x+6+rnd2(i)*22+Math.sin(T*2+i)*3),Math.round(y-14+p*28),1,3,i%2?'#7a5fc0':'#43356b')}} // feathers drift down
  if(!front){if(u.rageT>0)rise(8,['#ff5a5f','#ff9d4d','#b13e53'],20,2);if(u.undeadT>0)rise(9,['#8fbf6a','#4a6b34','#c6e58a'],20,1.2);else if(u.darkT>0)rise(4,['#5b2a8c','#7a3fb8'],15);if(u.hasteT>0)rise(4,['#41a6f6','#73eff7'],16,2);return}
  if(u.partnerT>0){const b=Math.floor(T*3)%2;rect(x+7,y-11-b,5,4,C.ink);rect(x+8,y-12-b,1,1,C.ink);rect(x+8,y-10-b,3,1,'#ff6f91');rect(x+8,y-11-b,1,1,'#ff8fb3');rect(x+10,y-11-b,1,1,'#ff8fb3');rect(x+9,y-9-b,1,1,'#ff6f91')} // a small heart: the dance partner
  if(u.armsT>0&&!(u.passageT>0))for(const d of[-1,1])rect(x+d*8-(d>0?0:2),y-9,3,1,'#fff3c4'),rect(x+d*8,y-8,1,2,WH); // little wings: under PASSAGE OF ARMS
  if(u.sideT>0)for(let i=0;i<4;i++){const q=T*1.6+i*1.571;spot(x+Math.cos(q)*10,y+5+Math.sin(q)*3,2,i%2?'#5b2a8c':'#b77dff')} // DARKSIDE
  if(u.lightT>0){rect(x-9,y+2,3,3,'#8fe3ff');rect(x-8,y+1,1,5,'#8fe3ff');rect(x-8,y+3,1,1,WH)}
  if(u.cryT>0){const b=y-14-Math.floor(T*4)%2;rect(x-11,b,5,5,C.ink);rect(x-10,b+1,3,3,'#ff5a5f');rect(x-9,b,1,1,C.gold)} // a small red mark: WAR CRY
  if(u.linked)for(let i=0;i<8;i++){const q=i*.785+T*5;spot(x+Math.cos(q)*10,y-2+Math.sin(q)*9,i%2?2:3,i%2?'#41a6f6':'#ff6b81')} // LIFELINK waits for the next ability
  if(u.stretchT>0)for(const d of[-1,1])for(let i=0;i<6;i++)spot(x+d*(10+Math.sin(T*5+i*.8)*2),y+4-i*3,i%3?1:2,d>0?'#ff6f91':C.gold);
  if(u.wakeT>0)for(let i=0;i<10;i++){const p=(T*1.2+rnd2(i))%1;spot(x-9+i*2,y+7-p*(i%2?18:8),p<.5?3:2,i%2?'#ff9d4d':'#d9a066')} // LAND WAKER
  if(u.fateT>0)for(let i=0;i<4;i++){const q=T*4+i*1.571;spot(x-9+Math.cos(q)*3,y+6+Math.sin(q)*3,2,i%2?'#7ed957':C.gold)} // WHEEL OF FORTUNE
  if(u.vividT>0)for(let i=0;i<6;i++){const q=T*2.5+i*1.047;spot(x+Math.cos(q)*11,y+6+Math.sin(q)*4,2,PAINT[i%4])} // PAINTED WORLD
  if(u.seraT>0)for(const d of[-1,1])for(let i=0;i<4;i++)rect(x+d*(8+i)-(d<0?1:0),y-7+i*2,2,2,i%2?'#c8fff0':WH);
  if(u.encore){spot(x+8,y+7,5,C.ink);for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])spot(x+8+a,y+7+b,1,'#ff6f91');spot(x+8,y+7,1,C.gold)} // CRIMSON LOTUS: the next ability happens twice
  if(u.passives.divine&&!(u.divT>0))for(let i=0;i<8;i++){const q=i*.785-T;spot(x+Math.cos(q)*12,y-3+Math.sin(q)*13,i%2?1:2,i%2?C.gold:'#fff3c4')} // DIVINE GRACE is ready
  if(u.arts)rise(6,['#e5484d','#8a1c2b','#ff5a7a'],18,2); // DARK ARTS: the next SHADOWBRINGER is free
  if(u.tai>.07)rise(Math.min(7,Math.round(u.tai/.04)),['#73eff7','#41a6f6'],8+Math.min(10,u.tai*40),2); // TAIJUTSU builds up
  if(u.swift>0)for(let i=0;i<u.swift;i++){const q=T*4+i*2.094;spot(x+Math.cos(q)*12,y-4+Math.sin(q)*6,4,'#5b2a8c');spot(x+Math.cos(q)*12,y-4+Math.sin(q)*6,2,WH)} // SWIFTCAST: a light for each free spell
  if(u.bal){const b=y-15-Math.floor(T*3)%2;rect(x+7,b,5,5,C.ink);rect(x+8,b+1,3,3,u.bal==='sword'?'#e5484d':'#73c7ff')} // THE BALANCE: red, a sword ability will crit. Blue, a spell
  if(u.high)for(let i=0;i<u.high;i++)spot(x-6+i*3,y+13,2,PAINT[i%4]); // PAINTER'S HIGH
  if(u.zealT>0)rise(3,['#f4d58a','#c8793c'],14,2);
  if(u.passives.seamless&&!(u.seamT>0))for(const d of[-1,1])for(let i=0;i<5;i++)spot(x+d*(9+Math.sin(T*3+i)*1.5),y+5-i*3,1,i%2?'#7fe3f5':WH); // SEAMLESS STREAM is ready
  if(u.oblT>0){const b=y-1+Math.floor(T*2)%2;rect(x-12,b,5,5,C.ink);rect(x-11,b+4,3,2,C.ink);rect(x-11,b+1,3,3,'#8d5fd6');rect(x-10,b+4,1,1,'#8d5fd6');rect(x-10,b+1,1,3,'#e5484d')} // a small dark shield: OBLATION
  if(u.veilT>0)for(let i=0;i<14;i++){const q=i/14*6.283+T*1.6;spot(x+Math.cos(q)*11,y-3+Math.sin(q)*11+Math.sin(T*4+i)*1.2,i%4?1:2,i%3?'#73c7ff':WH)} // AQUAVEIL: a thin film of water
  if(u.perfect>0)for(let i=0;i<u.perfect;i++){const q=T*1.8+i*6.283/u.perfect,X=Math.round(x+Math.cos(q)*12),Y=Math.round(y-7+Math.sin(q)*4);rect(X-2,Y-1,5,3,C.ink);rect(X-1,Y-2,3,5,C.ink);rect(X-1,Y,3,1,C.gold);rect(X,Y-1,1,3,C.gold)} // PICTO PERFECT: a star for each spell left
  auraTen(u,x,y,rise);
  if(u.stealT>0)rise(4,['#e5484d','#ff9d4d'],15,2); // BLOODWHETTING
  if(u.whetT>0){const b=y-2+Math.floor(T*2)%2;rect(x+8,b,5,5,C.ink);rect(x+9,b+4,3,2,C.ink);rect(x+9,b+1,3,3,'#e5484d');rect(x+10,b+4,1,1,'#e5484d');rect(x+9,b+1,1,2,'#ffb3b3')} // a small red shield: takes less damage
  if(u.hideT>0&&!(u.shroudT>0))for(let i=0;i<6;i++){const q=T*1.5+i*1.047,X=Math.round(x+Math.cos(q)*12),Y=Math.round(y-3+Math.sin(q)*10);rect(X-1,Y-2,3,5,C.ink);rect(X,Y-2,1,5,'#8fe3ff');rect(X-1,Y-1,3,2,'#4fb4e8');rect(X,Y-1,1,1,WH)} // CRYSTAL COVER: crystals circle whoever the enemies leave alone
  if(u.bloodT>0)rise(5,['#e5484d','#8a1c2b','#ff6b81'],16,2);
  if(u.agesT>0)note(x-12,y-5+(Math.floor(T*4+1)%2),'#ff8fd8');
  if(u.danceT>0)for(let i=0;i<8;i++){const q=i/8*3.1416+T*4;spot(x+Math.cos(q)*9,y+5+Math.sin(q)*3,i%3?1:2,i%2?C.gold:'#ff8fb3')}
  if(u.channelT>0)for(let i=0;i<7;i++){const q=T*3+i*.8976;spot(x+Math.cos(q)*13,y-3+Math.sin(q)*8,4,C.ink);spot(x+Math.cos(q)*13,y-3+Math.sin(q)*8,2,i%2?'#73eff7':C.gold)}
  if(u.gratis>0)for(let i=0;i<u.gratis;i++){const q=T*2+i*3.1416;rect(Math.round(x+Math.cos(q)*11)-1,Math.round(y-6+Math.sin(q)*4),3,4,'#fff3dc');rect(Math.round(x+Math.cos(q)*11),Math.round(y-5+Math.sin(q)*4),1,2,'#41a6f6')} // one page for each free spell
  for(const S of u.spells||[]){if(S.needs)S.needs.forEach((id,i)=>{rect(x-6+i*4,y+8,4,3,C.ink);rect(x-5+i*4,y+9,2,1,u.did[id]?S.c:C.slate)});if(S.lilies)for(let i=0;i<S.lilies;i++){rect(x-6+i*4,y+8,4,3,C.ink);rect(x-5+i*4,y+9,2,1,i<u.lilies?S.c:C.slate)}} // how close PERIDOT, MOG OF THE AGES or AFFLATUS MISERY is
  if(u.keraT>0)for(const d of[-1,1])rect(x+d*8,y-4,1,7,'#a7f070');
  if(u.holosT>0)rise(3,[C.gold,'#fff3c4'],17,1.6);
  if(u.passives.party&&u.partyT<=0){const b=y-14+Math.floor(T*4)%2;for(let i=-1;i<2;i++)rect(x+i*4-1,b-(i?0:2),2,2,'#7fe3f5')} // the next KARDION is for everyone
  if(u.cardT>0)rise(3,['#e5484d',C.gold],15,2);
  if(u.foretold){const b=y-15+Math.floor(T*4)%2;rect(x-2,b,5,1,C.gold);rect(x,b-2,1,5,C.gold);rect(x,b,1,1,WH)} // the stars are read: a sure crit is waiting
  if(u.tangoT>0)for(let i=0;i<10;i++){const q=i/10*6.283+T*5;spot(x+Math.cos(q)*10,y+3+Math.sin(q)*4,i%3?1:2,i%2?'#ff6f91':'#ffb3c6')}
  if(u.treatT>0)rise(3,u.treat==='DAMAGE UP'?['#ff5a5f']:u.treat==='SPEED UP'?['#73eff7']:[C.gold],14,2);
  if(u.warm>.25)rise(u.warm>.45?4:2,['#ff8fb3',C.gold],15,2);
  if(u.circleT>0)for(let i=0;i<8;i++){const q=i/8*6.283-T;spot(x+Math.cos(q)*8,y+6+Math.sin(q)*3,i%2?2:1,i%2?'#3fd6a0':'#c9ffe9')}
  if(u.passives.culling&&u.cullT<=0)rise(4,['#3fd6a0','#c9ffe9'],18,2);
  if(u.songT>0)note(x+8,y-5+(Math.floor(T*4)%2),C.gold);
  if(u.passives.chakra)for(let i=0;i<3;i++){const a=T*2+i*2.094;spot(x+Math.cos(a)*10,y-3+Math.sin(a)*5,i<u.hits%3?3:2,i<u.hits%3?'#73eff7':'#3b5dc9')} // three orbs: how close CHAKRA is
  if(u.heatT>0)rise(3,['#ff9d4d','#c2c3c7'],14,2);
  if(u.guardT>0)for(const d of[-9,7]){rect(x+d,y-5,3,8,C.ink);rect(x+d+(d<0?0:1),y-4,2,6,STEEL)}
  if(u.holyT>0)for(let a=0;a<20;a++){const q=a/20*6.283+T*2;rect(Math.round(x+Math.cos(q)*11),Math.round(y-2+Math.sin(q)*11),a%2?1:2,a%2?1:2,a%2?C.gold:WH)}
  if(u.passives.fairy&&!zones.some(z=>z.id==='twintania'&&z.by===u)){const a=T*2,fx=Math.round(x+Math.cos(a)*10),fy=Math.round(y-9+Math.sin(a*1.7)*3),f=Math.floor(T*10)%2;rect(fx-2,fy-1-f,2,2,'#c8fff0');rect(fx+2,fy-1-f,2,2,'#c8fff0');rect(fx,fy-1,2,4,'#4fc3a8');rect(fx,fy-1,2,1,C.gold)}
}
function drawHaven(z,over){ // a dome of light: allies inside are safer
  const r=z.r,x=Math.round(z.x),y=Math.round(z.y);
  if(!over){for(let a=0;a<48;a++)spot(x+Math.cos(a/48*6.283)*r,y+Math.sin(a/48*6.283)*r,a%4?1:2,a%4?'#41a6f6':'#c8fff0');for(let a=0;a<16;a++)spot(x+Math.cos(a/16*6.283+T*.4)*r*.6,y+Math.sin(a/16*6.283+T*.4)*r*.6,1,'#73eff7');return}
  for(let i=0;i<8;i++){const p=(T*.6+i/8)%1,a=rnd2(i+3)*6.283,q=rnd2(i+20)*r*.9;spot(x+Math.cos(a)*q,y+Math.sin(a)*q-p*14,1,'#c8fff0')}
}
