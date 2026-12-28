// ---- what the level 10 abilities look like ----
const fade=(k,from=.6)=>{ctx.globalAlpha=k>from?(1-k)/(1-from):1};
const circle=(x,y,r,n,c,big=2,spin=0,flat=1)=>{for(let i=0;i<n;i++){const a=i/n*6.283+spin;spot(x+Math.cos(a)*r,y+Math.sin(a)*r*flat,i%4?1:big,c[i%c.length])}};
const plus=(x,y,c)=>{rect(Math.round(x)-1,Math.round(y),3,1,c);rect(Math.round(x),Math.round(y)-1,1,3,c)};
const ripples=(o,k,c,r=44)=>{for(let j=0;j<3;j++){const q=Math.min(1,k*1.8-j*.18);if(q>0)circle(o.x,o.y,q*r,Math.round(20+q*40),c,2,k*2+j,.8)}}; // rings that open around the caster
const rain=(l,k,draw)=>{for(const a of l)if(!a.dead)for(let i=0;i<5;i++){const p=(k*1.6+i/5)%1;draw(a.x-8+i*4,a.y+5-p*20,i)}}; // something rises over everyone it is for
const streak=(a,b,k,c,lift=10)=>{for(let i=0;i<9;i++){const e=Math.min(1,k*1.8)-i*.05;if(e>0&&e<1)spot(a.x+(b.x-a.x)*e,a.y-4+(b.y-a.y)*e-Math.sin(e*3.1416)*lift,i<2?4:i<5?3:2,i?c[i%c.length]:WH)}};
Object.assign(HERO_FX,{
  crystals(f,k){ // shards burst out of the cut and hang in the air for a moment
    const q=1-(1-k)**3;ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let i=0;i<12;i++){const a=i/12*6.283+rnd2(i)*.4,r=f.r*q*(.65+rnd2(i+12)*.4),x=Math.round(f.x+Math.cos(a)*r),y=Math.round(f.y+Math.sin(a)*r);rect(x-1,y-3,3,6,C.ink);rect(x,y-3,1,6,'#8fe3ff');rect(x-1,y-1,3,2,i%3?'#4fb4e8':C.gold);rect(x,y-1,1,1,WH)}ctx.globalAlpha=1},
  harpoon(f,k){ // a barbed head on a chain, that follows the enemy back
    const a=f.from,b=f.on,d=dist(a,b)||1,q=Math.min(1,k*5),n=d*q,dx=(b.x-a.x)/d,dy=(b.y-a.y)/d;fade(k,.8);for(let i=6;i<n;i+=3){spot(a.x+dx*i,a.y-3+dy*i,3,C.ink);spot(a.x+dx*i,a.y-3+dy*i,i%2?2:1,i%2?'#8b9bb4':'#c9f0ff')}
    for(let i=0;i<7;i++){const x=a.x+dx*(n-i),y=a.y-3+dy*(n-i),w=i<4?i:1;for(let e=-w;e<=w;e++)spot(x-dy*e,y+dx*e,2,i<2?WH:'#73c7ff')}ctx.globalAlpha=1},
  innerpeace(f,k){ // a calm golden lotus opens, and rings of light go through the attackers
    const o=f.on;fade(k);for(let i=0;i<8;i++){const a=i/8*6.283+k,r=18*Math.min(1,k*4);for(let j=4;j<r;j+=2)spot(o.x+Math.cos(a)*j,o.y+4+Math.sin(a)*j*.6,j>r-5?2:3,i%2?'#fff3c4':C.gold)}ripples(o,k,['#73eff7','#fff3c4'],36);for(const t of f.to)if(!t.dead)circle(t.x,t.y-12,5,8,[C.gold,WH],2,k*8,.4);ctx.globalAlpha=1},
  soothe(f,k){if(f.on.dead)return;ripples(f.on,k,['#a7f070','#c9f7b0'],40);for(const t of f.to)if(!t.dead)streak(f.on,t,k,['#a7f070','#73eff7',WH],6)}, // SOOTHING SONG
  tauntshout(f,k){const o=f.on;fade(k);ripples(o,k,['#ff9d4d','#e5484d',C.gold],f.r);for(const t of f.to)if(!t.dead){const y=Math.round(t.y)-16-(k<.2?Math.round(k*20):4);rect(t.x-1,y-1,4,9,C.ink);rect(t.x,y,2,4,'#ff5a5f');rect(t.x,y+5,2,2,'#ff5a5f')}ctx.globalAlpha=1},
  cover(f,k){ // a golden shield flies over and stands before the ally
    const o=f.on;if(o.dead)return;streak(f.from,o,k*1.2,[C.gold,'#fff3c4']);if(k<.45)return;fade(k);const g=Math.min(1,(k-.45)*6),x=Math.round(o.x),y=Math.round(o.y)-3;
    for(const[m,c]of[[2,C.ink],[1,C.gold],[-1,'#3b5dc9']])for(let j=-11-m;j<=12+m;j++){const w=Math.round((j<0?9+m:(9+m)*Math.sqrt(Math.max(0,1-(j/(12.5+m))**2)))*g);if(w>0)rect(x-w,y+j,w*2+1,1,c)}
    rect(x-1,y-7,3,15,'#fff3c4');rect(x-6,y-3,13,3,'#fff3c4');ctx.globalAlpha=1},
  covered(f,k){if(!f.from.dead&&!f.on.dead)streak(f.on,f.from,k,[C.gold,'#fff3c4'],4)},
  whispers(f,k){ // dark hands of smoke reach for the enemies and pull their eyes to her
    const o=f.on;fade(k);for(const t of f.to){if(t.dead)continue;const d=dist(o,t)||1,n=Math.max(6,Math.round(d/3));for(let i=0;i<n*Math.min(1,k*2.5);i++){const e=i/n,w=Math.sin(e*9+T*8)*4*Math.sin(e*3.1416);spot(o.x+(t.x-o.x)*e-(t.y-o.y)/d*w,o.y-3+(t.y-o.y)*e+(t.x-o.x)/d*w,i%3?2:3,i%2?'#5b2a8c':'#b77dff')}
      if(k>.35)for(const q of[-3,2]){rect(t.x+q-1,t.y-12,3,3,C.ink);rect(t.x+q,t.y-11,1,1,'#e5484d')}}ctx.globalAlpha=1},
  litany(f,k){fade(k);ripples(f.on,k,['#41a6f6','#73eff7',WH]);rain(f.to,k,(x,y,i)=>{rect(x,y,1,5,i%2?'#41a6f6':WH);rect(x-1,y+1,3,1,'#73eff7')});ctx.globalAlpha=1}, // small lances
  brotherhood(f,k){fade(k);ripples(f.on,k,[C.gold,'#ff9d4d'],f.r||60);for(const a of f.to)if(!a.dead&&a!==f.on)streak(f.on,a,k,[C.gold,'#ff9d4d'],6);ctx.globalAlpha=1},
  design(f,k){ // a scythe of shadow sweeps around the group
    fade(k);circle(f.x,f.y,f.r,44,['#b77dff','#5b2a8c'],3,-k*3,.85);const a=-2.4+k*7;for(let i=0;i<20;i++){const q=a-i*.09,w=Math.max(1,6-(i>>2));for(let j=0;j<w;j+=2)spot(f.x+Math.cos(q)*(f.r-j),f.y+Math.sin(q)*(f.r-j)*.85,2,i<5?WH:i%2?'#b77dff':'#8d5fd6')}ctx.globalAlpha=1},
  poison(f,k){const o=f.on;fade(k);for(let i=0;i<16;i++){const p=(k*1.4+rnd2(i))%1,s=i%3?2:3;spot(o.x-10+rnd2(i+20)*20,o.y+8-p*24,s+1,C.ink);spot(o.x-10+rnd2(i+20)*20,o.y+8-p*24,s,i%2?'#a7f070':'#38b764')}ctx.globalAlpha=1},
  minne(f,k){if(f.on.dead)return;streak(f.from,f.on,k,['#a7f070','#38b764',C.gold],14);if(k>.4){fade(k);circle(f.on.x,f.on.y-2,14,16,['#a7f070','#38b764'],3,k*4);ctx.globalAlpha=1}},
  hyper(f,k){const o=f.on;fade(k);for(let i=0;i<14;i++){const a=i/14*6.283,r=6+k*18;for(let j=0;j<4;j++)spot(o.x+Math.cos(a)*(r-j*2),o.y-2+Math.sin(a)*(r-j*2),j?1:2,j?'#ff9d4d':C.gold)}ctx.globalAlpha=1},
  waltz(f,k){ // petals turn around the dancer in a wide circle
    const o=f.on;fade(k);for(let i=0;i<30;i++){const a=i/30*6.283+k*4,r=f.r*Math.min(1,k*2)*(.5+(i%3)*.25);rect(Math.round(o.x+Math.cos(a)*r)-1,Math.round(o.y+Math.sin(a)*r*.75),i%2?3:2,2,i%3?'#ff8fb3':'#ffd1e0')}ctx.globalAlpha=1},
  medica(f,k){fade(k);ripples(f.on,k,['#a7f070','#fff3c4',WH],60);rain(f.to,k,(x,y,i)=>plus(x,y,i%2?'#a7f070':WH));ctx.globalAlpha=1},
  physis(f,k){fade(k);ripples(f.on,k,['#7fe3f5','#a7f070'],60);rain(f.to,k,(x,y,i)=>rect(x,y,2,3,i%2?'#7fe3f5':'#a7f070'));ctx.globalAlpha=1},
  expedient(f,k){fade(k);rain(f.to,k,(x,y,i)=>rect(x,y,1,6,i%2?'#73eff7':WH));ripples(f.on,k,['#73eff7',WH],50);ctx.globalAlpha=1},
  divination(f,k){ // a wheel of stars turns over the astrologian, and one star goes to everyone
    const o=f.on;fade(k);const r=20*Math.min(1,k*4);circle(o.x,o.y-6,r,36,['#5f86ea'],2,k*2);circle(o.x,o.y-6,r*.6,24,['#a89bff'],2,-k*3);for(let i=0;i<12;i++){const a=i/12*6.283+k*2;plus(o.x+Math.cos(a)*r,o.y-6+Math.sin(a)*r,i%3?C.gold:WH)}for(const a of f.to)if(!a.dead&&a!==o)streak(o,a,k,[C.gold,'#fff3c4'],16);ctx.globalAlpha=1},
});
SHOT_ART.ruin=(sh,x,y)=>{for(let i=5;i>=0;i--)spot(sh.x-sh.dx*i*2,sh.y-sh.dy*i*2,i>3?2:i?4:5,i>3?'#5b2a8c':i?'#b77dff':WH)};
function drawPuddle(z){ // SMUDGE: spilled paint of every color
  const g=Math.min(1,(6-z.life)*4+.2,z.life*2);for(const[m,l]of[[2,[C.ink]],[0,PAINT]]){ctx.globalAlpha=m?.35:.6;for(let b=0;b<9;b++){const a=b*2.4,q=b?z.r*.55*g:0,R=(z.r*(b?.42:.5)+rnd2(b)*4)*g+m,X=z.x+Math.cos(a)*q,Y=z.y+Math.sin(a)*q*.75;for(let j=-Math.round(R*.75);j<=R*.75;j+=2){const w=Math.round(Math.sqrt(Math.max(0,R*R-(j/.75)**2)));rect(Math.round(X)-w,Math.round(Y)+j,w*2,2,l[b%l.length])}}}ctx.globalAlpha=1;
  for(let i=0;i<8;i++){const p=(T*.7+rnd2(i))%1;spot(z.x+(rnd2(i+9)-.5)*z.r*1.3,z.y+(rnd2(i+30)-.5)*z.r,p<.5?2:1,WH)}}
function drawMarks(f,x,y,hw,hh){ // what the level 10 abilities left on an enemy
  if(f.tauntT>0){rect(x-1,y-hh-8,3,6,C.ink);rect(x,y-hh-7,1,2,'#ff5a5f');rect(x,y-hh-4,1,1,'#ff5a5f')} // taunted: a red exclamation mark
  if(f.doomT>0){const a=x-hw-5,b=y+hh-6;rect(a,b,5,5,C.ink);rect(a+1,b+1,3,1,'#b77dff');rect(a+3,b+1,1,3,'#b77dff');rect(a+1,b+3,1,1,WH)} // DEATH'S DESIGN: a small scythe
  const D=f.dots;if(!D)return;
  if(D.poison)for(let i=0;i<3;i++){const p=(T*1.3+i/3)%1;rect(x-4+i*4,Math.round(y+hh-2-p*10),2,2,i%2?'#38b764':'#a7f070')}
  if(D.bleed)for(let i=0;i<3;i++){const p=(T*1.7+i/3)%1;rect(x-3+i*3,Math.round(y-2+p*9),1,2,i%2?'#e5484d':'#8a1c2b')}
  if(D.shock&&Math.floor(T*10)%3===0)for(let i=0;i<4;i++)spot(x+(rnd2(i+Math.floor(T*10))-.5)*hw*2.4,y+(rnd2(i+9+Math.floor(T*10))-.5)*hh*2.2,2,i%2?'#ffe14d':WH)}
function auraTen(u,x,y,rise){ // what they do to a hero
  if(u.shroudT>0)for(let i=0;i<16;i++){const p=(T*.8+rnd2(i))%1,q=rnd2(i+20)*6.283+T;spot(x+Math.cos(q)*(6+p*8),y+5-p*20,p<.6?4:2,i%3?'#1a1030':i%2?'#5b2a8c':'#3a2a5c')} // ENSHROUD: wrapped in darkness
  if(u.coverT>0&&u.coverBy&&!u.coverBy.dead){const b=y-3;rect(x-13,b,5,6,C.ink);rect(x-12,b+1,3,3,C.gold);rect(x-11,b+4,1,1,C.gold);rect(x-11,b+1,1,3,'#fff3c4')}
  if(u.clapT>0)rise(3,['#73eff7','#fff3c4'],15,2.2); // THUNDER CLAP
  if(u.broT>0)rise(2,[C.gold,'#ff9d4d'],13,1.8);
  if(u.litT>0)for(const d of[-1,1])rect(x+d*10,y-8+Math.floor(T*3)%2,1,6,d>0?'#41a6f6':'#73eff7');
  if(u.augurT>0){const q=T*1.6;plus(x+Math.cos(q)*11,y-6+Math.sin(q)*5,C.gold)}
  if(u.poisT>0)rise(4,['#a7f070','#38b764'],14,1.8);
  if(u.hyperT>0)rise(5,['#ff9d4d',C.gold,'#ff5a5f'],14,2.6);
  if(u.minneT>0)for(let i=0;i<5;i++){const q=T*2+i*1.257;spot(x+Math.cos(q)*11,y+4+Math.sin(q)*4,2,i%2?'#a7f070':'#38b764')}
  if(u.expT>0&&u.moving)for(let i=0;i<3;i++)rect(x-5+i*4,y+9+(Math.floor(T*12+i)%3),1,4,'#73eff7')}
