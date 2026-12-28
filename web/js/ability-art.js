const LV={rain:'#a7f070',holy:'#ffcd75',ice:'#73eff7'};
// steady pseudo-random 0..1 for effect pixels
const rnd2=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
function drawGraviga(z,over){ // a black sphere with a violet rim; streaks of light fall into it from as far as it pulls
  const g=Math.min(1,(z.max-z.life)*3,z.life*3),R=9*g+Math.sin(T*9)*.6,x=z.x,y=z.y-3;
  if(!over){for(let i=0;i<44;i++){const a=i/44*6.283-T*.7;spot(x+Math.cos(a)*z.r*g,y+Math.sin(a)*z.r*g,i%4?1:2,i%4?'#5b4aa8':'#a89bff')}
    for(let i=0;i<30;i++){const p=(T*.9+rnd2(i))%1,q=(1-p*p)*z.pull*.85*g,a=rnd2(i+60)*6.283+p*1.6;for(let j=0;j<4;j++){const e=q+j*2.5;spot(x+Math.cos(a-j*.05)*e,y+Math.sin(a-j*.05)*e,p>.6?2:1,j?'#5b4aa8':i%3?'#a89bff':WH)}}return}
  for(let j=-Math.round(R)-2;j<=R+2;j++)for(const[k,c]of[[2,'#a89bff'],[1,'#5b2a8c'],[-1,'#0b0716']]){const w=(R+k)**2-j*j;if(w>0)rect(Math.round(x-Math.sqrt(w)),Math.round(y+j),Math.round(Math.sqrt(w)*2),1,c)}
  for(let b=0;b<2;b++)for(let i=0;i<16;i++){const a=T*7+b*3.1416-i*.13;spot(x+Math.cos(a)*(R+7),y+Math.sin(a)*(R+7)*.4,i<3?4:i<9?3:2,i<3?WH:i<9?'#c9b8ff':'#7a5fd6')} // a ring turns around it
}
function drawLeylines(z,over){ // a violet circle with a turning star of six points; light runs along the lines and rises from them
  const age=z.S.time-z.life,g=Math.min(1,age*1.2),r=z.r*g,a0=T*.35,P=i=>[z.x+Math.cos(a0+i*1.0472)*r,z.y+Math.sin(a0+i*1.0472)*r];if(z.life<2&&Math.floor(T*6)%2)return;
  if(!over){for(let i=0;i<44;i++){const a=i/44*6.283;spot(z.x+Math.cos(a)*(r+3),z.y+Math.sin(a)*(r+3),3,'#2a1747')}for(let i=0;i<44;i++){const a=i/44*6.283-T*.5;spot(z.x+Math.cos(a)*(r+3),z.y+Math.sin(a)*(r+3),i%11?1:3,i%11?'#b77dff':'#f0e2ff')}
    for(let i=0;i<40;i++){const a=i/40*6.283;spot(z.x+Math.cos(a)*r,z.y+Math.sin(a)*r,1,'#8d5fd6')}
    for(let i=0;i<6;i++){const[x,y]=P(i),[X,Y]=P(i+2),n=Math.max(2,Math.round(r*1.2));for(let q=0;q<n;q++){const e=q/n,lit=Math.abs((T*.9+i/6)%1-e)<.12;spot(x+(X-x)*e,y+(Y-y)*e,lit?2:1,lit?WH:i%2?'#73eff7':'#b77dff')}}
    for(let i=0;i<6;i++){const[x,y]=P(i);spot(x,y,4,C.ink);spot(x,y,2,'#f0e2ff')}return}
  for(let i=0;i<10;i++){const p=(T*1.1+rnd2(i))%1,a=rnd2(i+Math.floor(T*1.1+rnd2(i))*7)*6.283;rect(Math.round(z.x+Math.cos(a)*r),Math.round(z.y+Math.sin(a)*r-p*22),1,p<.5?4:2,i%2?'#b77dff':'#73eff7')}
  if(age<1.6)for(let i=0;i<14;i++){const a=i/14*6.283,h=Math.round(34*Math.sin(Math.min(1,age/1.6)*3.1416));rect(Math.round(z.x+Math.cos(a)*r),Math.round(z.y+Math.sin(a)*r)-h,2,h,i%2?'#8d5fd6':'#d8b3ff')}
}
function drawZone(z,over){ // ground part under the fighters, falling part over them
  if(z.run)return;
  if(z.pet){if(over!==!!PETS[z.id].behind)PETS[z.id].draw(z);return} // behind: so big that the fighters are drawn over it
  if(z.id==='haven'){drawHaven(z,over);return}
  if(z.id==='garuda'){drawStorm(z,over);return}
  if(z.id==='salted'){drawSalt(z,over);return}
  if(z.id==='earthly'){drawStar(z,over);return}
  if(z.id==='leylines'){drawLeylines(z,over);return}
  if(z.id==='smudge'){if(!over)drawPuddle(z);return}
  if(z.id==='graviga'){drawGraviga(z,over);return}
  const n=Math.round(z.r*.9);
  if(z.id==='whirl'){if(over)for(let b=0;b<2;b++)for(let i=0;i<9;i++){const a=T*16+b*Math.PI-i*.13,q=z.r-(i>>2);rect(Math.round(z.x+Math.cos(a)*q),Math.round(z.y+Math.sin(a)*q),i<5?2:1,2,i<4?WH:STEEL)}return}
  if(!over){if(map().light)for(let a=0;a<40;a++)rect(Math.round(z.x+Math.cos(a/20*Math.PI)*z.r),Math.round(z.y+Math.sin(a/20*Math.PI)*z.r),2,2,'#4a3626'); // pale ground: a dark shadow behind each dot
    for(let a=0;a<40;a++)rect(Math.round(z.x+Math.cos(a/20*Math.PI)*z.r),Math.round(z.y+Math.sin(a/20*Math.PI)*z.r),1,1,LV[z.id]);
    for(let i=0;i<n;i++){const a=rnd2(i)*6.283,q=Math.sqrt(rnd2(i+50))*z.r,on=Math.sin(T*5+i)>0;rect(Math.round(z.x+Math.cos(a)*q),Math.round(z.y+Math.sin(a)*q),2,1,z.id==='holy'?(on?'#ffcd75':'#8f6f3a'):z.id==='ice'?(on?'#94b0c2':'#41617f'):'#3f6b46')}
    if(z.id==='holy'){const x=Math.round(z.x),y=Math.round(z.y);rect(x-1,y-12,2,24,'#8f6f3a');rect(x-8,y-5,16,2,'#8f6f3a')}return}
  if(z.id==='holy')return;
  for(let i=0;i<12;i++){const p=T*(z.id==='rain'?2.6:1.2)+rnd2(i+9),k=p%1,j=i+Math.floor(p)*13,a=rnd2(j)*6.283,q=Math.sqrt(rnd2(j+50))*z.r,x=Math.round(z.x+Math.cos(a)*q),y=Math.round(z.y+Math.sin(a)*q-(1-k)*28);
    if(y<BAR)continue;
    if(z.id==='rain'){rect(x,y-4,1,4,'#c8793c');rect(x,y,1,1,WH)}else rect(x+Math.round(Math.sin(p*6)*2),y,i%3?1:2,i%3?1:2,'#e6fdff')}
}
// ---- pictures and effects of the heroes' abilities ----
const dots=(p,m)=>sprite({k:C.ink,...p},m);
const ROBOT_IMG=dots({b:'#c79a6b',d:'#8d5a3b',s:STEEL,g:C.gold,e:'#73eff7',w:WH},['......kgk......','......kkk......','....kkkkkkk....','...kbbbbbbbk...','...kbekbekbk...','...kbbbbbbbk...','.kkkkkkkkkkkkk.','kssskbbbbbksssk','kssskbgggbkssk.','kwsk.bgegb.kswk','kssk.bgggb.kssk','kssk.kdddk.kssk','kkkk.kdddk.kkkk','....kkkkkkk....','...kssk.kssk...','...kssk.kssk...','..ksssk.ksssk..','..kkkkk.kkkkk..']);
// SUMMON SERAPHIM: a halo and six feathered wings, folded or spread
const SERAPH_IMG=[true,false].map(up=>painted(35,31,({R,M})=>{const f='#dfe9ff',g='#ffe9a8';
  const wing=(x,y,n,lift)=>{for(let i=0;i<n;i++){const h=Math.max(2,Math.round(7-i*5/n)),v=y-Math.round(i*lift);M(x-i,v,1,h,i%3===2?f:WH);if(i>n-3)M(x-i,v+h-1,1,1,g)}};
  wing(14,9,12,up?.55:.2);wing(13,14,13,up?.1:-.15);wing(14,18,9,up?-.45:-.7);
  R(14,1,7,1,C.gold);R(13,2,1,1,C.gold);R(21,2,1,1,C.gold);R(14,3,7,1,C.gold); // halo
  R(15,6,5,6,SK);R(14,5,7,2,'#f2c14e');R(14,7,1,6,'#f2c14e');R(20,7,1,6,'#f2c14e');R(16,8,1,2);R(18,8,1,2);
  R(15,12,5,5,WH);R(14,17,7,5,WH);R(13,22,9,4,f);R(13,26,9,1,C.gold);R(15,16,5,1,C.gold);R(17,12,1,4,g);R(13,13,1,4,SK);R(21,13,1,4,SK)},35));
// SUMMON TITANIA, the fae queen: a crown, long silver hair, a violet gown and four butterfly wings. up: the wings are raised, or half closed
const QUEEN_IMG=[true,false].map(up=>painted(31,29,({R,M,O})=>{const w='#c8fff0',p='#ff9be0',d='#8a5fd6',h='#e6ecff';
  const wing=(x,y,a,b)=>{M(x+1,y,a-2,1,w);M(x,y+1,a,b-2,w);M(x+1,y+b-1,a-2,1,w);M(x+2,y+2,a-4,b-4,p);M(x+3,y+3,Math.max(1,a-6),Math.max(1,b-6),WH)};
  if(up){wing(1,3,11,9);wing(4,13,8,8)}else{wing(5,5,8,9);wing(6,15,6,7)}
  R(13,6,5,6,SK);R(12,5,7,2,h);R(12,7,1,9,h);R(18,7,1,9,h);R(14,8,1,2);R(16,8,1,2); // face and hair
  R(12,4,7,1,C.gold);R(12,2,1,2,C.gold);R(15,1,1,3,C.gold);R(18,2,1,2,C.gold);R(15,4,1,1,p); // crown
  R(13,12,5,4,d);R(14,12,3,1,p);R(12,16,7,3,d);R(11,19,9,4,d);R(11,22,9,1,C.gold);R(15,13,1,9,'#c9a8ff');R(11,13,1,3,SK);R(19,13,1,3,SK);
  R(21,8,1,12,C.gold);R(20,6,3,3,'#73eff7');R(21,7,1,1,WH)},31)); // her staff
const PALM_IMG=dots({w:WH,b:'#73eff7'},['....kkkk....','..kkwkwkkk..','..kwkwkwkwk.','..kwkwkwkwk.','..kwkwkwkwk.','kkkwwwwwwwk.','kwkwwwwwwwk.','kwwwwwbbwwk.','.kwwwbbbbwk.','..kwwwbbwwk.','...kwwwwwk..','....kbbbk...','....kkkkk...']);
const LONG_IMG=dots({g:C.gold,o:'#ff9d4d',r:'#b13e53',w:WH,e:'#ff5a5f'},['.kk..........kk.','kwwk........kwwk','.kwwk.kkkk.kwwk.','..kwkkggggkkwk..','.kkkggggggggkkk.','kookggggggggkook','kokgkkggggkkgkok','.kkgkekggkekgkk.','..kggggggggggk..','..kogggoogggok..','...kogggggggk...','...kokggggkok...','....kwkwwkwk....','....krrrrrrk....','.....kkkkkk.....']);
const SHADOW_IMG=(()=>{ // the Dark Knight as a silhouette: ink and violet, with a wine red glow in her long hair and burning eyes
  const c=document.createElement('canvas');c.width=c.height=18;const g=c.getContext('2d'),P=(x,y,w,h,k)=>{g.fillStyle=k===HAIR||k===SHINE?(k===SHINE?'#7a1f4e':'#3d1238'):k==='#ff5a5f'?k:k===C.ink?'#0b0716':k==='#c2c3c7'?'#8d5fd6':k==='#8a8f9e'?'#5b2a8c':'#2a1747';g.fillRect(x+2,y+2,w,h)};
  HEROES.find(h=>h.id==='darkknight').draw(P,(x,y,w,h,k)=>{P(x-1,y-1,w+2,h+2,C.ink);P(x,y,w,h,k)});return c})();
const ZOMBIE_IMG=(()=>{ // LIVING DEAD: green skin, pale hair, rotten armor
  const T1={[SK]:'#8fbf6a',[HAIR]:'#4d4a3a',[SHINE]:'#7d7a58','#ff5a5f':'#fff27a','#3a3f5c':'#3b4a38','#566c86':'#5d7350','#8a1c2b':'#5a2a2f','#2a2f45':'#2c3a2c'};
  const c=document.createElement('canvas');c.width=c.height=18;const g=c.getContext('2d'),P=(x,y,w,h,k)=>{g.fillStyle=T1[k]||k;g.fillRect(x+2,y+2,w,h)};
  HEROES.find(h=>h.id==='darkknight').draw(P,(x,y,w,h,k)=>{P(x-1,y-1,w+2,h+2,C.ink);P(x,y,w,h,k)});P(5,5,1,1,'#4a6b34');P(4,8,2,1,'#8fbf6a');P(2,11,1,2,'#8fbf6a');return c})(); // a hole in the cheek, torn plates
// palettes of an explosion: core, body, edge, sparks
const FIRE_PAL=['#fff3c4','#ffcd75','#ff7a3d','#b13e53'],COMET=[WH,'#c9f0ff','#41a6f6','#3b5dc9'],DARK=['#f0e2ff','#b77dff','#5b2a8c','#8a1c2b'],GUN=[WH,'#ffcd75','#ff9d4d',STEEL],RAGE=['#ffcd75','#ff5a5f','#b13e53','#7a1f2e'];
const spot=(x,y,s,c)=>rect(Math.round(x)-(s>>1),Math.round(y)-(s>>1),s,s,c);
const HEX=['#e2ffe9','#7be0a0','#3f9c68','#4a3a66'];
const HERO_FX={
  clink(f,k){for(let i=0;i<3;i++){const a=rnd2(f.x+i)*6.283;spot(f.x+Math.cos(a)*(3+k*7),f.y-3+Math.sin(a)*(3+k*7),k<.5?2:1,i?'#c2c3c7':WH)}}, // a small hit bounces off stone or steel
  gale(f,k){for(let i=0;i<22;i++){const p=(k*1.4+rnd2(i)*.5),y=f.y+p*150,x=f.x+(rnd2(i+40)-.5)*230+Math.sin(p*9+i)*6;if(p<1.2)for(let q=0;q<7;q++)spot(x+Math.sin(q*.5)*2,y-q*3,q<3?2:1,i%3?'#d8f5ee':'#8fdccb')}},
  breath(f,k){const n=Math.round(f.len*Math.min(1,k*2.2));for(let i=8;i<n;i+=3){const w=(4+i*f.wide)*(1-k*.4);for(let q=0;q<(f.big?5:3);q++){const s=(rnd2(i*7+q*13+Math.floor(k*9))-.5)*2*w;spot(f.x+f.dx*i-f.dy*s,f.y+f.dy*i+f.dx*s,f.big?(k<.6?5:3):(k<.5?3:2),FIRE_PAL[Math.min(3,Math.floor(Math.abs(s)/w*2+k*2.4))])}}},
  aim(f,k){for(let i=10;i<f.len;i+=6){const w=4+i*f.wide,b=(i/6+Math.floor(k*14))%2;spot(f.x+f.dx*i-f.dy*w,f.y+f.dy*i+f.dx*w,2,b?'#ff5a3d':C.gold);spot(f.x+f.dx*i+f.dy*w,f.y+f.dy*i-f.dx*w,2,b?'#ff5a3d':C.gold)}}, // where the great fire will go
  dust(f,k){for(let i=0;i<6;i++)spot(f.x+(i-2.5)*4*(1+k),f.y-k*5*rnd2(i),k<.5?3:2,i%2?'#e6e0d4':'#b9b4ac')}, // kicked up by whoever is knocked back
  quake(f,k){for(let q=0;q<3;q++){const r=f.r*Math.min(1,k*1.4)-q*7;if(r>4)for(let a=0;a<36;a++){const v=a/36*6.283;spot(f.x+Math.cos(v)*r,f.y+Math.sin(v)*r*.8-(a%3?0:4*(1-k)),a%3?2:3,f.c[(a+q)%2])}}},
  mark(f,k){for(let a=0;a<32;a++)spot(f.x+Math.cos(a/32*6.283)*f.r,f.y+Math.sin(a/32*6.283)*f.r,a%4?1:2,f.c[a%2]);const y=f.y-(1-k)*90;if(k>.4&&y>BAR+6)for(let i=0;i<5;i++)spot(f.x+Math.sin(i*2)*3,y-i*5,8-i,f.c[i%2]);for(let i=0;i<10;i++){const a=i/10*6.283+k*3;spot(f.x+Math.cos(a)*f.r*(1-k),f.y+Math.sin(a)*f.r*(1-k),2,f.c[i%2])}}, // a boss is about to hit here
  chill(f,k){for(let a=0;a<28;a++)spot(f.x+Math.cos(a/28*6.283)*f.r,f.y+Math.sin(a/28*6.283)*f.r,a%3?1:2,a%2?COLD:WH);for(let i=0;i<14;i++){const a=rnd2(i)*6.283,q=f.r*(1-k)*(.4+.6*rnd2(i+30));spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,2,i%2?COLD:'#41a6f6')}}, // the lich's ice drawing together
  nova(f,k){ // an explosion: a flash, a widening double ring and sparks flying out
    const r=f.r*Math.min(1,k*2.2),n=Math.round(f.r*1.1),P=f.pal;
    if(k<.3)for(let j=-r*.7;j<=r*.7;j+=2){const w=Math.sqrt(Math.max(0,r*r*.49-j*j));rect(Math.round(f.x-w),Math.round(f.y+j),Math.round(w*2),2,k<.15?P[0]:P[1])}
    const s=k<.5?3:2;if(k<.85)for(let i=0;i<n;i++){const a=i/n*6.283;spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,s,P[2]);if(k<.6)spot(f.x+Math.cos(a)*r*.8,f.y+Math.sin(a)*r*.8,2,P[1])}
    for(let i=0;i<14;i++){const a=rnd2(i+7)*6.283,q=f.r*(.3+rnd2(i+31)*.9)*Math.min(1,k*1.6);spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q-Math.sin(k*3.1)*8,k<.6?2:1,P[i%4])}},
  meteor(f,k){ // comes down from the upper right, its shadow growing on the ground
    const h=1-k*k,x=f.x+h*90,y=f.y-h*230,r=Math.round(f.r*k);for(let i=0;i<24;i++){const a=i/24*6.283;spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,1,'#ff7a3d')}
    if(y<BAR+4)return;for(let i=14;i>0;i--)spot(x+i*2.2+Math.sin(i+T*30)*2,Math.max(BAR+3,y-i*5),Math.max(2,12-i),FIRE_PAL[i<5?1:i<9?2:3]);
    spot(x,y,16,C.ink);spot(x,y,14,'#6b3a2e');spot(x-2,y+2,8,'#ff7a3d');spot(x-3,y+3,4,'#fff3c4');spot(x+4,y-3,3,'#8d5a3b')},
  swords(f,k){ // seven swords of light come down one after the other and stay stuck in the ground
    for(let i=0;i<7;i++){const a=i/6*6.283,q=i===6?0:f.r*.7,x=Math.round(f.x+Math.cos(a)*q),d=Math.min(1,Math.max(0,(k-i*.05)*3.2)),y=Math.round(f.y+Math.sin(a)*q-(1-d)*120);if(d<=0||y<BAR+14)continue;
      ctx.globalAlpha=k>.8?(1-k)*5:1;rect(x-1,y-13,3,12,C.gold);rect(x,y-13,1,14,WH);rect(x-3,y-15,7,2,C.gold);rect(x,y-18,1,3,'#fff3c4');if(d===1)rect(x-4,y,9,1,'#fff3c4');ctx.globalAlpha=1}
    if(k>.45)for(let i=0;i<30;i++){const a=i/30*6.283,r=f.r*Math.min(1,(k-.45)*4);spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,2,C.gold)}},
  song(f,k){ // notes ride outward on rings of sound
    const o=f.on;for(let w=0;w<3;w++){const r=(k*1.3-w*.18)*90;if(r<4)continue;for(let i=0;i<32;i++){const a=i/32*6.283;spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*.7,1,w%2?'#a7f070':C.gold)}
      for(let i=0;i<5;i++){const a=i/5*6.283+w+k;note(Math.round(o.x+Math.cos(a)*r),Math.round(o.y+Math.sin(a)*r*.7),['#ffcd75','#a7f070','#73eff7'][w])}}},
  petals(f,k){ // light pours down on an ally, with petals
    const o=f.on;if(o.dead)return;const x=Math.round(o.x),y=Math.round(o.y)+5,w=Math.round((f.main?9:4)*(1-k)),top=Math.max(BAR,y-70);if(w>0){ctx.globalAlpha=.55;rect(x-w,top,w*2,y-top,'#ffe3ea');ctx.globalAlpha=1;rect(x-1,top,2,y-top,WH)}
    for(let i=0;i<(f.main?12:6);i++){const p=Math.min(1,k*1.4+rnd2(i)*.3);spot(x+Math.sin(p*7+i)*9,y-34+p*34,2,i%3?'#ffb3c7':WH)}},
  raise(f,k){ // wings open behind the hero who gets up again
    const o=f.on;if(o.dead)return;const x=Math.round(o.x),y=Math.round(o.y),s=Math.min(1,k*3);ctx.globalAlpha=k>.7?(1-k)/.3:1;
    for(const d of[-1,1])for(let i=0;i<6;i++)rect(x+d*Math.round((7+i*2)*s)-1,y-4-i*2,3,Math.max(2,9-i),i%2?'#ffe3ea':WH);
    for(let i=0;i<10;i++)spot(x-8+i*1.8,y+4-((k*1.5+rnd2(i))%1)*26,1,C.gold);ctx.globalAlpha=1},
  claw(f,k){ // one long cut, in another direction each time
    const o=f.on,[a,b]=[[1,1],[-1,1],[1,-.2]][f.n],m=Math.min(1,k*3);for(let i=-9;i<=-9+18*m;i++){const w=Math.max(1,Math.round((1-Math.abs(i)/9)*3*(1-k)+.5));spot(o.x+i*a,o.y+i*b,w,Math.abs(i)<5?WH:f.c)}},
  thrust(f,k){const n=f.len*Math.min(1,k*4);for(let i=8;i<n;i+=2){const w=i>n-10?Math.round((n-i)/3):1;for(let q=-w;q<=w;q++)spot(f.x+f.dx*i-f.dy*q,f.y+f.dy*i+f.dx*q,2,k>.6?STEEL:Math.abs(q)<2?WH:'#73eff7')}},
  cone(f,k){for(let i=0;i<26;i++){const a=f.a+(rnd2(i+3)-.5)*1.4,q=f.r*Math.min(1,k*2)*(.35+rnd2(i+60)*.65);spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,k<.5?3:2,GUN[i%3])}},
  punch(f,k){const r=(f.big?10:6)*Math.min(1,k*2+.3);for(let i=0;i<8;i++){const a=i/8*6.283;for(let q=r*.4;q<=(i%2?r*.7:r);q+=2)spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,2,q<r*.5?WH:f.big?'#ff9d4d':C.gold)}},
  palm(f,k){ // a hand of light goes through the enemy, and rings of force that leave through its back
    for(let n=0;n<3;n++){const q=k*1.5-n*.22;if(q<=0||q>1)continue;const far=4+q*22,r=4+q*9;ctx.globalAlpha=1-q;
      for(let i=-8;i<=8;i++){const a=i/8*1.3,x=Math.cos(a)*r*.5+far,y=Math.sin(a)*r;spot(f.x+f.dx*x-f.dy*y,f.y+f.dy*x+f.dx*y,2,n%2?WH:'#73eff7')}}
    ctx.globalAlpha=k>.6?(1-k)/.4:1;ctx.drawImage(PALM_IMG,Math.round(f.x-6+f.dx*(8+Math.min(1,k*2)*26)),Math.round(f.y-7+f.dy*(8+Math.min(1,k*2)*26)));ctx.globalAlpha=1},
  mantra(f,k){ // rings of light and turning signs around the monk
    const o=f.on,r=f.r*Math.min(1,k*2.5);for(const m of[1,.6])for(let i=0;i<30;i++){const a=i/30*6.283;spot(o.x+Math.cos(a)*r*m,o.y+Math.sin(a)*r*m,k<.6?2:1,m===1?C.gold:'#ff9d4d')}
    for(let i=0;i<6;i++){const a=i/6*6.283+k*3,x=Math.round(o.x+Math.cos(a)*r*.8),y=Math.round(o.y+Math.sin(a)*r*.8);rect(x-2,y-2,5,5,C.ink);rect(x-1,y-2,3,1,'#fff3c4');rect(x,y-2,1,5,'#fff3c4');rect(x-2,y+(i%2),5,1,'#fff3c4')}},
  dragonkick(f,k){ // a golden dragon of flame coils out of the kick and flies on
    const n=Math.min(1,k*1.7),far=80,X=q=>f.x+f.dx*q*far-f.dy*Math.sin(q*9-k*8)*8,Y=q=>f.y+f.dy*q*far+f.dx*Math.sin(q*9-k*8)*8;ctx.globalAlpha=k>.7?(1-k)/.3:1;
    for(let i=0;i<26;i++){const q=n-i*.035;if(q<0||Y(q)<BAR+6)continue;const s=Math.max(2,9-(i>>2));spot(X(q),Y(q),s+2,'#b13e53');spot(X(q),Y(q),s,i%3?'#ff9d4d':C.gold)}
    const x=Math.round(X(n)),y=Math.round(Y(n));if(y>BAR+9)ctx.drawImage(LONG_IMG,x-8,y-8);ctx.globalAlpha=1},
  block(f,k){const x=Math.round(f.x)-10,y=Math.round(f.y)-6-Math.round(k*3);rect(x,y,6,7,C.ink);rect(x+1,y+1,4,4,'#3b5dc9');rect(x+2,y+5,2,1,'#3b5dc9');rect(x+2,y+1,2,4,C.gold)},
  fairy(f,k){const x=f.x+(f.to.x-f.x)*k,y=f.y+(f.to.y-8-f.y)*k-Math.sin(k*3.1)*8;for(let i=0;i<4;i++)spot(x-(f.to.x-f.x)*i*.05,y+i,i?1:2,i%2?'#a7f070':'#c8fff0')},
};
// the nine tarot cards, 13 by 18 pixels each
const TAROT_IMG=Object.fromEntries(Object.entries({
  death:['.............','...kkkkkkk...','..kwwwwwwwk..','..kwwwwwwwk..','..kwkkwkkwk..','..kwkrwkrwk..','..kwwwkwwwk..','...kwwwwwk...','...kwkwkwk...','....kkkkk....','.k.........k.','..kk.....kk..','....kk.kk....','......k......','....kk.kk....','..kk.....kk..','.k.........k.','.............'],
  lovers:['......y......','.....yyy.....','......y......','.............','..rrr...rrr..','.rprrr.rrrrr.','.rprrrrrrrrr.','.rrrrrrrrrrr.','..rrrrrrrrr..','...rrrrrrr...','....rrrrr....','.....rrr.....','......r......','.............','.kk.......kk.','.kk.......kk.','kkkk.....kkkk','kkkk.....kkkk'],
  chariot:['.............','...b.....b...','..bbb...bbb..','...b..y..b...','.....yyy.....','..kkkkkkkkk..','..kyyyyyyyk..','..kybbbbbyk..','..kybwwwbyk..','..kybbbbbyk..','..kyyyyyyyk..','...kkkkkkk...','.kkk.....kkk.','kwywk...kwywk','kywyk...kywyk','kwywk...kwywk','.kkk.....kkk.','.............'],
  devil:['.............','.k.........k.','kk.........kk','kkk.......kkk','.kkkkkkkkkkk.','..kvvvvvvvk..','..kvyyvyyvk..','..kvykvkyvk..','..kvvvvvvvk..','..kvkwkwkvk..','...kvvvvvk...','....kkkkk....','.....kvk.....','..o..kvk..o..','..ro.kvk.or..','.rror.k.rorr.','.rrrrr.rrrrr.','.............'],
  tower:['.........yy..','........yy...','.o.....yy....','..kkk.yyyykk.','..ksk...yysk.','..kskkkyyskk.','...kssyyssk..','.o.ksyysssk.o','...kssyysk...','...ksskyssk..','...kssksssk..','...ksssssskr.','..rksskkssko.','.rokskkkksor.','.orkskkkksro.','.rokskkkksor.','.kkkkkkkkkkk.','.............'],
  hanged:['kkkkkkkkkkkkk','bbbbbbbbbbbbb','kkkkkkkkkkkkk','......y......','.....kyk.....','.....kbk.....','.....kbkkk...','.....kbkbk...','.....kbbk....','....kkkk.....','...krrrrk....','..kkrrrrkk...','..kfrrrrfk...','...krrrrk....','....kffk.....','...kffffk....','...y.yy.y....','....y..y.....'],
  strength:['.............','..oo.....oo..','.ooooooooooo.','.oooyyyyyooo.','ooyyyyyyyyyoo','ooykkyyykkyoo','ooykwyyykwyoo','.oyyyyyyyyyo.','.ooyyykyyyoo.','.oookkkkkooo.','..ookwkwkoo..','..ookrrrkoo..','...okwkwko...','...ookkkoo...','....ooooo....','.....ooo.....','.............','.............'],
  moon:['nnnnnnnnnnnnn','nnwnnnnnnnnnn','nnnnnyyyynnwn','nnnnyyyynnnnn','nnnyyyynnnnnn','nnnyyynnnnwnn','nnnyyynnnnnnn','nnnyyyynnnnnn','nnnnyyyynnnyn','nnwnnyyyyyynn','nnnnnnnyynnnn','nnnnnnnnnnnnn','nkknnnnnnnkkn','kkkknnnnnkkkk','kskkknnnkkksk','kkkkkbbbkkkkk','kkkkbbbbbkkkk','kkkbbwbwbbkkk'],
  wheel:['.............','....kkkkk....','..kkyyyyykk..','.kyyggkrryyk.','.kygggkrrryk.','kygggkkkrrryk','kyggkkykkrryk','kykkkyyykkkyk','kybbkkykkvvyk','kybbbkkkvvvyk','.kybbbkvvvyk.','.kyybbkvvyyk.','..kkyyyyykk..','....kkkkk....','.....kyk.....','....kyyyk....','...kkkkkkk...','.............']
}).map(([k,m])=>[k,dots({w:WH,r:'#c8323c',p:'#ffb3c6',y:'#e8a838',b:'#4f7fd0',s:'#94a0b0',v:'#8a46b8',o:'#d9702f',f:SK,n:'#26306b',g:'#4fae4a'},m)]));
// pictures and effects of the second set of jobs
const SOUL=['#e8fff6','#a9f0d6','#3fd6a0','#1f7a5e'],SMOKE=[WH,'#c2c3c7','#8fa3ff','#465792'],ROSE=[WH,'#ffb3c6','#ff6f91',C.gold],FROST=[WH,'#c9f0ff','#73eff7','#3b8fd0'];
const tinted=(id,ink,light,dark,isLight)=>{ // a hero in a few shades of one color
  const c=document.createElement('canvas');c.width=c.height=18;const g=c.getContext('2d'),P=(x,y,w,h,k)=>{g.fillStyle=k===C.ink?ink:isLight.includes(k)?light:dark;g.fillRect(x+2,y+2,w,h)};
  HEROES.find(h=>h.id===id).draw(P,(x,y,w,h,k)=>{P(x-1,y-1,w+2,h+2,C.ink);P(x,y,w,h,k)});return c};
Object.assign(HERO_FX,{
  reap(f,k){ // the blade swings, all the way round when big, leaving a trail that fades
    const n=f.big?46:26,at=f.a+k*(f.big?7.5:4);ctx.globalAlpha=k>.75?(1-k)*4:1;for(let i=0;i<n;i++){const a=at-i*.09;if(a<f.a)break;const w=Math.max(1,Math.round((f.big?9:5)*(1-i/n)));for(let q=0;q<w;q+=2)spot(f.x+Math.cos(a)*(f.r-q),f.y+Math.sin(a)*(f.r-q),2,q<2?WH:i<n/3?'#a9f0d6':q<5?'#3fd6a0':'#1f7a5e')}
    if(f.big)for(let i=0;i<12;i++){const a=rnd2(i)*6.283,q=f.r*rnd2(i+20);spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q-k*22,2,i%2?'#3fd6a0':'#c9ffe9')}ctx.globalAlpha=1},
  circle(f,k){ // two rings of runes turning against each other
    const o=f.on,r=f.r*Math.min(1,k*2.5);ctx.globalAlpha=k>.7?(1-k)/.3:1;for(let i=0;i<48;i++){const a=i/48*6.283+k;spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*.75,i%6?1:4,i%6?'#3fd6a0':'#c9ffe9');if(i%2)spot(o.x+Math.cos(-a*1.5)*r*.7,o.y+Math.sin(-a*1.5)*r*.52,i%5?1:3,'#a9f0d6')}ctx.globalAlpha=1},
  signs(f,k){ // three seals light up one after the other
    const o=f.on;if(o.dead)return;for(let i=0;i<3;i++){if(k<i*.2)continue;const x=Math.round(o.x)-13+i*10,y=Math.round(o.y)-20-(i===1?3:0),c=['#ff9d4d','#73eff7','#a7f070'][i];ctx.globalAlpha=k>.75?(1-k)*4:1;rect(x-1,y-1,8,8,C.ink);rect(x,y,6,6,c);rect(x+1+i,y+1,1,4,C.ink);rect(x+1,y+2+(i>>1),4,1,C.ink);ctx.globalAlpha=1}},
  fatal(f,k){ // two long red cuts cross
    const m=Math.min(1,k*5),w=k>.4?(1-k)/.6:1;for(const d of[1,-1])for(let i=-26;i<=-26+52*m;i++){const q=Math.max(1,Math.round((1-Math.abs(i)/27)*7*w));spot(f.x+i*d,f.y-4+i*.8,q,Math.abs(i)<14?WH:'#e5484d');if(q>3)spot(f.x+i*d,f.y-1+i*.8,2,'#8a1c2b')}},
  ribbons(f,k){const o=f.on;for(let b=0;b<3;b++)for(let i=0;i<22;i++){const a=k*9+b*2.094-i*.12,r=6+k*f.r-i*.5;if(r>0)spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*.8,i<8?3:2,['#ff6f91',C.gold,'#ffb3c6'][b])}},
  flashy(f,k){ // petals and sparks sweep out over the cone while two ribbons turn around her
    ctx.globalAlpha=k>.7?(1-k)/.3:1;for(let i=0;i<54;i++){const a=f.a+(rnd2(i+4)*2-1)*f.wide,q=f.r*((rnd2(i+60)*.5+k*1.1)%1);if(q>8)spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q+Math.sin(k*12+i)*2,i%3?2:3,ROSE[i%4])}
    for(const d of[-1,1])for(let q=8;q<f.r*Math.min(1,k*3);q+=3)spot(f.x+Math.cos(f.a+d*f.wide)*q,f.y+Math.sin(f.a+d*f.wide)*q,1,'#ffb3c6');
    for(let b=0;b<2;b++)for(let i=0;i<14;i++){const a=k*20+b*3.1416-i*.16;spot(f.on.x+Math.cos(a)*11,f.on.y-3+Math.sin(a)*6,i<5?2:1,b?C.gold:'#ff6f91')}ctx.globalAlpha=1},
  tango(f,k){ // a red ribbon between the two
    const a=f.on,b=f.to;ctx.globalAlpha=k>.6?(1-k)/.4:1;const n=Math.max(8,dist(a,b)/2);for(let i=0;i<=n*Math.min(1,k*3);i++){const q=i/n,w=Math.sin(q*9+k*12)*5*Math.sin(q*3.1416);spot(a.x+(b.x-a.x)*q,a.y-3+(b.y-a.y)*q+w,2,i%5?'#ff6f91':'#ffb3c6')}ctx.globalAlpha=1},
  screech(f,k){ // rings of sound
    for(let b=0;b<4;b++){const q=k*1.6-b*.18;if(q<=0||q>1)continue;const r=f.r*q;for(let i=0;i<r*2.2;i++){const a=i/(r*2.2)*6.283;if(i%4)spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,q<.7?2:1,b%2?WH:'#f4d58a')}}},
  shroud(f,k){const o=f.on,q=k*k;if(!o.dead)for(let i=0;i<4;i++){const e=Math.max(0,q-i*.06);spot(f.from.x+(o.x-f.from.x)*e+Math.sin(k*9+i)*3*(1-e),f.from.y+(o.y-4-f.from.y)*e,i?2:3,i%2?'#a9f0d6':'#3fd6a0')}}, // ENSHROUD: a soul flies to the reaper
  tarot(f,k){ // a card flies over, turns around and shows what it is
    const p=Math.min(1,k*4),e=p*(2-p),x=Math.round(f.from.x+(f.to.x-f.from.x)*e)+(f.n?(f.n%5-2)*7:0)+(f.dx||0),y=Math.max(BAR+13,Math.round(f.from.y-10+(f.to.y-18-f.from.y)*e-Math.sin(p*3.1416)*16)),w=p<1?Math.max(1,Math.round(Math.abs(Math.cos(p*9))*7)):7,c=f.card.c;
    ctx.globalAlpha=k>.85?(1-k)/.15:1;rect(x-w-1,y-11,w*2+3,22,C.ink);rect(x-w,y-10,w*2+1,20,p<.7?'#26306b':c);
    if(p<.7){if(w>3){rect(x-w+1,y-9,w*2-1,18,'#3b4f8f');rect(x-w+2,y-8,w*2-3,16,'#26306b');spot(x,y,5,C.gold);spot(x,y,2,WH)}}else if(w>5){rect(x-6,y-9,13,18,'#fff3c4');ctx.drawImage(TAROT_IMG[f.card.id],x-6,y-9)}
    ctx.globalAlpha=1;if(k>.25&&k<.5){const r=(k-.25)*80;for(let i=0;i<12;i++){const a=i/12*6.283;spot(f.to.x+Math.cos(a)*r,f.to.y-3+Math.sin(a)*r,2,c)}}},
  signal(f,k){ // starlight comes down on the ally and spreads
    const o=f.on,r=f.r*Math.min(1,k*2.2);ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let i=0;i<36;i++){const a=i/36*6.283+k;spot(o.x+Math.cos(a)*r,o.y+3+Math.sin(a)*r*.75,i%6?1:4,i%6?'#bfe3ff':f.crit?C.gold:WH)}
    for(let i=0;i<14;i++){const p=(k*1.5+rnd2(i))%1,a=rnd2(i+30)*6.283,q=Math.sqrt(rnd2(i+60))*f.r,x=o.x+Math.cos(a)*q,y=o.y+Math.sin(a)*q*.75-(1-p)*30;rect(Math.round(x)-1,Math.round(y),3,1,i%2?C.gold:WH);rect(Math.round(x),Math.round(y)-1,1,3,i%2?C.gold:WH)}ctx.globalAlpha=1},
  constellation(f,k){ // stars light up over the head, joined by lines
    const o=f.on,P=[[-13,-20],[-6,-28],[1,-22],[8,-30],[14,-21]],n=k*8;ctx.globalAlpha=k>.75?(1-k)*4:1;P.forEach(([a,b],i)=>{if(n<i)return;if(i){const[c,d]=P[i-1];for(let q=0;q<1;q+=.15)spot(o.x+c+(a-c)*q,o.y+d+(b-d)*q,1,'#a89bff')}spot(o.x+a,o.y+b,3,C.gold);spot(o.x+a,o.y+b,1,WH)});ctx.globalAlpha=1},
  night(f,k){ // a patch of night, and a moon over it
    ctx.globalAlpha=(k>.6?(1-k)/.4:1)*.6;const r=Math.round(f.r*Math.min(1,k*4));for(let j=-r;j<=r;j+=2){const w=Math.round(Math.sqrt(r*r-j*j));rect(f.x-w,f.y+j,w*2,2,j%4?'#2a2466':'#1d1850')}ctx.globalAlpha=k>.6?(1-k)/.4:1;
    for(let i=0;i<18;i++){const a=rnd2(i+2)*6.283,q=Math.sqrt(rnd2(i+70))*r;spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,Math.sin(k*20+i)>.3?2:1,i%3?'#a89bff':WH)}for(let i=0;i<40;i++){const a=i/40*6.283;spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,1,'#5f86ea')}
    const y=Math.round(f.y)-26+Math.round(k*6),x=Math.round(f.x);for(let j=-6;j<=6;j++){const w=Math.round(Math.sqrt(38-j*j));rect(x-w,y+j,Math.max(2,Math.round(w*(1.1+Math.abs(j)*.08))),1,'#fff3c4')}ctx.globalAlpha=1},
  moonlight(f,k){for(let i=0;i<6;i++){const q=Math.min(1,Math.max(0,k*1.6-i*.08));if(q>0&&q<1)spot(f.x+(f.to.x-f.x)*q,f.y+(f.to.y-4-f.y)*q-Math.sin(q*3.1416)*10,i<2?3:2,i%2?'#a89bff':'#fff3c4')}},
  cosmos(f,k){ // stars and planets turn around the astrologian
    const o=f.on;if(o.dead)return;const g=Math.min(1,k*4,(1-k)*4);for(let i=0;i<3;i++){const r=(13+i*8)*g;for(let q=0;q<30;q++){const a=q/30*6.283;spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*.55,1,'#5f86ea')}for(let q=0;q<2+i;q++){const a=q/(2+i)*6.283+k*(9-i*2);spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*.55,q%2?3:4,[C.gold,'#bfe3ff','#a89bff'][(q+i)%3])}}},
  kardion(f,k){ // six small blades of light turn around the ally and close into the shield
    const o=f.on;if(o.dead)return;ctx.globalAlpha=k>.7?(1-k)/.3:1;const r=22-12*Math.min(1,k*2);for(let i=0;i<6;i++){const a=i*1.047+k*5,x=o.x+Math.cos(a)*r,y=o.y-2+Math.sin(a)*r;for(let q=-3;q<4;q++)spot(x+Math.cos(a+1.57)*q,y+Math.sin(a+1.57)*q,q%3?2:3,q>1?WH:'#7fe3f5')}ctx.globalAlpha=1},
  onewinged(f,k){ // black feathers burst from her back and drift down
    const o=f.on;if(o.dead)return;ctx.globalAlpha=k>.6?(1-k)/.4:1;const q=1-(1-Math.min(1,k*1.6))**2;
    for(let i=0;i<26;i++){const a=rnd2(i)*6.283,r=q*(14+rnd2(i+40)*26),x=Math.round(o.x+Math.cos(a)*r),y=Math.round(o.y-6+Math.sin(a)*r*.8+k*k*14),w=i%2;rect(x-1,y-1,w?5:3,w?3:5,C.ink);rect(x,y,w?3:1,w?1:3,i%4?'#3a2a5c':'#b77dff')}
    for(let i=0;i<30;i++){const a=i/30*6.283;spot(o.x+Math.cos(a)*q*24,o.y-2+Math.sin(a)*q*24,i%3?1:2,i%3?'#b77dff':'#e5484d')}ctx.globalAlpha=1},
  blackest(f,k){ // night closes around the ally: a dark dome with a red rim and falling sparks
    const o=f.on;if(o.dead)return;const g=Math.min(1,k*3),r=20-9*g,a0=k>.7?(1-k)/.3:1;ctx.globalAlpha=a0*.45;for(let j=-11;j<=9;j+=2){const w=Math.sqrt(Math.max(0,121-j*j))*g;rect(Math.round(o.x-w),Math.round(o.y-2+j),Math.round(w*2),2,'#2a1140')}
    ctx.globalAlpha=a0;for(let i=0;i<24;i++){const a=i/24*6.283-k*5;spot(o.x+Math.cos(a)*r,o.y-2+Math.sin(a)*r,i%4?1:3,i%4?'#b77dff':'#e5484d')}
    for(let i=0;i<8;i++){const p=(k*1.6+rnd2(i))%1;rect(Math.round(o.x-9+rnd2(i+30)*18),Math.round(o.y-16+p*22),1,3,i%2?'#b77dff':'#8a1c2b')}ctx.globalAlpha=1},
  oblation(f,k){ // a red spark goes to the ally, and a kite shield of darkness grows in front of them
    const o=f.on;if(o.dead)return;if(k<.25){const q=k/.25;for(let i=0;i<7;i++){const e=Math.max(0,q-i*.05);spot(f.from.x+(o.x-f.from.x)*e,f.from.y-4+(o.y-f.from.y)*e-Math.sin(e*3.1416)*8,5-(i>>1),i%2?'#5b2a8c':'#e5484d')}return}
    const q=(k-.25)/.75,g=Math.min(1,q*4),x=Math.round(o.x),y=Math.round(o.y)-3;ctx.globalAlpha=q>.5?(1-q)/.5*.75:.75;
    for(const[m,c]of[[2,C.ink],[1,'#b77dff'],[0,'#2a1747']])for(let j=-13-m;j<=15+m;j++){const w=Math.round((j<0?11+m:(11+m)*Math.sqrt(Math.max(0,1-(j/(15.5+m))**2)))*g);if(w>0)rect(x-w,y+Math.round(j*g),w*2+1,1,c)}
    rect(x-1,y-Math.round(9*g),3,Math.round(19*g),'#e5484d');rect(x-Math.round(7*g),y-4,Math.round(14*g)+1,3,'#e5484d');rect(x,y-Math.round(8*g),1,Math.round(16*g),'#ffb3c6');
    for(let i=0;i<10;i++){const p=(k*1.8+rnd2(i))%1;rect(Math.round(x-14+rnd2(i+20)*28),Math.round(y+14-p*30),1,3,i%2?'#b77dff':'#8a1c2b')}ctx.globalAlpha=1},
  crystalcover(f,k){ // a crystal bullet flies to the ally and bursts into shards around them
    const o=f.on;if(o.dead)return;if(k<.25){const q=k/.25;for(let i=0;i<8;i++){const e=Math.max(0,q-i*.05);spot(f.from.x+(o.x-f.from.x)*e,f.from.y+(o.y-4-f.from.y)*e,5-(i>>1),i?i%2?'#4fb4e8':'#8fe3ff':WH)}return}
    const p=(k-.25)/.75,q=1-(1-p)**3;ctx.globalAlpha=p>.6?(1-p)/.4:1;for(let i=0;i<12;i++){const a=i/12*6.283+rnd2(i)*.4,r=18*q*(.65+rnd2(i+12)*.4),x=Math.round(o.x+Math.cos(a)*r),y=Math.round(o.y-2+Math.sin(a)*r);rect(x-1,y-3,3,6,C.ink);rect(x,y-3,1,6,'#8fe3ff');rect(x-1,y-1,3,2,i%3?'#4fb4e8':'#a7f070');rect(x,y-1,1,1,WH)}
    for(let i=0;i<5;i++){const x=Math.round(o.x-8+i*4),y=Math.round(o.y+4-p*(14+i%2*6));rect(x-1,y,3,1,'#a7f070');rect(x,y-1,1,3,'#a7f070')}ctx.globalAlpha=1},
  bloodwhetting(f,k){ // a red cut opens over both, and blood runs from one to the other
    const l=f.on===f.from?[f.on]:[f.from,f.on];ctx.globalAlpha=k>.65?(1-k)/.35:1;
    if(l.length>1&&!f.on.dead)for(let i=0;i<14;i++){const e=(k*1.6+i/14)%1;spot(f.from.x+(f.on.x-f.from.x)*e,f.from.y-4+(f.on.y-f.from.y)*e-Math.sin(e*3.1416)*9,i%3?2:3,i%2?'#e5484d':'#8a1c2b')}
    for(const o of l){if(o.dead)continue;const g=Math.min(1,k*4);for(let i=0;i<22;i++){const a=i/22*6.283+k*5;spot(o.x+Math.cos(a)*14*g,o.y-2+Math.sin(a)*14*g,i%4?2:3,i%4?'#e5484d':'#ffb3b3')}for(let i=-8*g;i<=8*g;i++)spot(o.x+i,o.y-3-i*.8,Math.abs(i)<5?2:1,Math.abs(i)<4?WH:'#ff6b81')}ctx.globalAlpha=1},
  fairydust(f,k){ // a trail of dust flies to the ally
    if(f.to.dead)return;for(let i=0;i<7;i++){const e=Math.min(1,k*1.5)-i*.06;if(e>0)spot(f.x+(f.to.x-f.x)*e,f.y+(f.to.y-4-f.y)*e-Math.sin(e*3.1416)*10,i<2?3:i<4?2:1,i?f.c:WH)}},
  kera(f,k){ // a green ring rises along the body
    const o=f.on;if(o.dead)return;ctx.globalAlpha=k>.7?(1-k)/.3:1;for(let b=0;b<2;b++)for(let i=0;i<20;i++){const a=i/20*6.283,y=o.y+6-((k*1.3+b*.4)%1)*18;spot(o.x+Math.cos(a)*9,y+Math.sin(a)*3,i%5?1:2,i%5?'#a7f070':WH)}ctx.globalAlpha=1},
  prognosis(f,k){ // four thin beams join into a wide one
    const n=f.len*Math.min(1,k*6),w=k>.4?(1-k)/.6:1;for(const[m,c]of[[1.6,'#1f7a9c'],[1.1,'#73eff7'],[.5,WH]])for(let i=10;i<n;i+=2){const x=f.x+f.dx*i,y=f.y+f.dy*i;if(y<BAR+f.r)break;spot(x,y,Math.max(1,Math.round(f.r*m*w*Math.min(1,i/24))),c)}
    for(const d of[-9,-4,4,9]){const x=f.x-f.dy*d,y=f.y+f.dx*d;spot(x,y,3,C.ink);spot(x,y,2,'#c9f0ff');for(let q=2;q<16;q+=2)spot(x+(f.x+f.dx*18-x)*q/16,y+(f.y+f.dy*18-y)*q/16,1,'#73eff7')}},
  holos(f,k){ // a golden ring opens, with light rising inside
    const o=f.on;if(o.dead)return;const r=24*Math.min(1,k*3);ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let i=0;i<40;i++){const a=i/40*6.283-k*4;spot(o.x+Math.cos(a)*r,o.y+3+Math.sin(a)*r*.6,i%5?1:3,i%5?C.gold:WH)}for(let i=0;i<12;i++){const p=(k*2+rnd2(i))%1,a=rnd2(i+8)*6.283,q=rnd2(i+20)*r;rect(Math.round(o.x+Math.cos(a)*q),Math.round(o.y+3+Math.sin(a)*q*.6-p*24),1,4,i%2?C.gold:'#fff3c4')}ctx.globalAlpha=1},
  zslash(f,k){ // a big Z of light flies along the line, with a fading trail
    for(let g=3;g>=0;g--){const q=k*f.len-g*7;if(q<4)continue;const x=f.x+f.dx*q,y=f.y-3+f.dy*q,r=f.r-g,c=g?['#ff8f8f','#c22f3d','#6e1a26'][g-1]:WH,w=g?2:3;if(y-r<BAR)continue;
      for(let i=-r;i<=r;i++){spot(x+i,y-r,w,c);spot(x+i,y+r,w,c);spot(x-i,y+i,w,c)}}},
  spikes(f,k){ // ice grows out of the ground
    const h=Math.min(1,k*5)*(k>.7?(1-k)/.3:1);for(let i=0;i<13;i++){const a=rnd2(i+2)*6.283,q=Math.sqrt(rnd2(i+30))*f.r,x=Math.round(f.x+Math.cos(a)*q),y=Math.round(f.y+Math.sin(a)*q*.85),n=Math.round((6+rnd2(i+50)*8)*h);if(n<1)continue;rect(x-2,y-n+2,5,n,'#3b8fd0');rect(x-1,y-n-1,3,n+3,'#c9f0ff');rect(x,y-n-3,1,n+3,WH)}},
  engarde(f,k){ // sword cuts in every direction
    for(let i=0;i<9;i++){const p=k*2.4-i*.14;if(p<=0||p>1)continue;const a=i*2.4+.5,ca=Math.cos(a),sa=Math.sin(a),o=(rnd2(i)-.5)*f.r*.8;for(let q=-f.r;q<=f.r*Math.min(1,p*4)*2-f.r;q+=2){const w=Math.max(1,Math.round((1-Math.abs(q)/f.r)*5*(1-p*.6)));spot(f.x+ca*q-sa*o,f.y-3+sa*q+ca*o,w,w>2?WH:i%2?'#ff5a5f':'#ffb3b3')}}
    for(let i=0;i<40;i++){const a=i/40*6.283+k*3,r=f.r*Math.min(1,k*3);spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,k<.6?2:1,i%3?'#e5484d':WH)}},
  dashin(f,k){const n=Math.max(4,dist(f,f.to)/3);for(let i=0;i<n;i++)if(i/n>k*1.2-.2)spot(f.x+(f.to.x-f.x)*i/n,f.y-2+(f.to.y-f.y)*i/n,i%3?2:3,i%2?'#e5484d':WH)},
  copied(f,k){ // sparks in the color of the ability fly from the ally to her
    for(let i=0;i<9;i++){const q=Math.min(1,Math.max(0,k*1.8-i*.08));if(q<=0||q>=1)continue;spot(f.from.x+(f.on.x-f.from.x)*q,f.from.y-6+(f.on.y-f.from.y)*q-Math.sin(q*3.1416)*14,i<3?3:2,i%2?f.c:WH)}},
  charge(f,k){ // light gathers on the crossbow
    const o=f.on;if(o.dead)return;for(let i=0;i<14;i++){const p=(k*3+rnd2(i))%1,a=rnd2(i+9)*6.283,r=(1-p)*18;spot(o.x-5+Math.cos(a)*r,o.y-2+Math.sin(a)*r,p>.6?2:1,i%2?'#ff9d4d':C.gold)}spot(o.x-5,o.y-2,2+Math.round(k*5),'#ff9d4d');spot(o.x-5,o.y-2,1+Math.round(k*3),WH)},
  armbow(f,k){const n=f.len*Math.min(1,k*5),w=k>.35?(1-k)/.65:1;for(const[m,c]of[[1.7,'#c8512f'],[1.25,'#ff9d4d'],[.7,'#fff3c4']])for(let i=10+m*2;i<n;i+=2){const x=f.x+f.dx*i,y=f.y+f.dy*i;if(y<BAR+f.wide)break;spot(x,y,Math.max(1,Math.round(f.wide*m*w*(.85+rnd2(i)*.3)*Math.min(1,i/28))),c)}
    for(let i=0;i<20;i++){const q=rnd2(i+3)*n,e=(rnd2(i+40)-.5)*30*k;spot(f.x+f.dx*q-f.dy*e,f.y+f.dy*q+f.dx*e,2,i%2?C.gold:'#ff9d4d')}},
});
// ---- the summoner's beasts and elementals ----
const mirrored=rows=>rows.map(r=>r+[...r].reverse().join('').slice(1)); // left half and middle column in, whole picture out
const CARBUNCLE_IMG=(()=>{const a=dots({b:'#5cc8f0',l:'#c9f0ff',r:'#ff4d6d',e:C.ink,w:WH},['........kk.kk','.kk.....kbkbk','kllk....kbkbk','klbbk..kkbbbk','.kbbk.kbbrbbk','.kbbkkbebrebk','..kbbbbbllbbk','..kbbbbbbbbk.','..kbllbbbbbk.','..kbkkbkkbk..','..kk.kkk.kk..']),b=document.createElement('canvas'),g=b.getContext('2d');
  b.width=a.width;b.height=a.height;g.translate(a.width,0);g.scale(-1,1);g.drawImage(a,0,0);return[a,b]})();
// by times as big (1.5 or 2), and still one dot per pixel. Every pixel becomes 3x3 with its corners smoothed, then only some of those are kept. The outline
// is taken off first and drawn again afterwards, so that it stays one dot wide.
function grown(img,by=1.5){
  const w=img.width,h=img.height,d=img.getContext('2d').getImageData(0,0,w,h).data,ink=parseInt(C.ink.slice(1),16);
  const raw=(x,y)=>{const i=(y*w+x)*4;return x<0||y<0||x>=w||y>=h||!d[i+3]?-1:d[i]<<16|d[i+1]<<8|d[i+2]},NEAR=[[1,0],[-1,0],[0,1],[0,-1]];
  const at=(x,y)=>{const c=raw(x,y);return c===ink&&NEAR.some(([a,b])=>raw(x+a,y+b)<0)?-1:c},W3=w*3,big=new Int32Array(W3*h*3);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const a=at(x-1,y-1),b=at(x,y-1),c=at(x+1,y-1),l=at(x-1,y),e=at(x,y),r=at(x+1,y),g=at(x-1,y+1),v=at(x,y+1),i=at(x+1,y+1),o=Array(9).fill(e);
    if(b!==v&&l!==r){if(l===b)o[0]=l;if((l===b&&e!==c)||(b===r&&e!==a))o[1]=b;if(b===r)o[2]=r;if((l===b&&e!==g)||(l===v&&e!==a))o[3]=l;
      if((b===r&&e!==i)||(v===r&&e!==c))o[5]=r;if(l===v)o[6]=l;if((l===v&&e!==i)||(v===r&&e!==g))o[7]=v;if(v===r)o[8]=r}
    o.forEach((q,n)=>{big[(y*3+(n/3|0))*W3+x*3+n%3]=q})}
  const c=document.createElement('canvas'),nw=Math.floor(w*by),nh=Math.floor(h*by),g=c.getContext('2d'),step=3/by;c.width=by%1?nw|1:nw;c.height=nh;
  const get=(x,y)=>{const X=Math.floor((w*3>>1)+.5+(x+.5-c.width/2)*step),Y=Math.floor((y+.5)*step);return X<0||Y<0||X>=W3||Y>=h*3?-1:big[Y*W3+X]};
  for(let y=0;y<nh;y++)for(let x=0;x<c.width;x++){const q=get(x,y),edge=q<0&&NEAR.some(([a,b])=>get(x+a,y+b)>=0);if(q>=0||edge){g.fillStyle=edge?C.ink:'#'+q.toString(16).padStart(6,'0');g.fillRect(x,y,1,1)}}
  return c}
const GARUDA_IMG=grown(dots({g:'#5fd6a0',d:'#2c8f74',w:'#e8fff6',f:'#d8f5c8',h:'#a7f070',y:'#1a1c2c'},mirrored(['.........kk','........khh','.kk....khhh','kwgk...khff','kwggk..kfyf','kwgggkkkfff','.kwgggggkff','.kwggdggkgg','..kwgdgkggw','..kkwgdkggw','....kkdkgwg','......kkgdg','.......kdgd','.......kgdg','........kdg','.........kd','..........k'])));
const TITAN_IMG=grown(dots({s:'#a9896b',d:'#6b5145',l:'#cdb08a',o:'#ffb13d',g:'#6f8f3a',y:'#ffe38a'},mirrored(['......kkkk','.....kllll','..kkkkssss','.klllksyss','kllsskssss','klssskkddd','kssskslkkk','kssdkssslo','ksskkssooo','kssk.ksslo','kssk.kssss','klskkkgsss','ksssksgggs','kkkkkssssk','....kssskk','....kssk..','...kdssk..','...kkkkk..'])),2);
const IFRIT_IMG=grown(dots({r:'#c23b2e',o:'#ff7a3d',y:C.gold,h:'#e8d3a8',d:'#7a1f2e',w:WH},mirrored(['.kk.......','khhk......','khhk.kkkkk','.khhkkrrrr','..khhrrrrr','...kkryorr','....krrrrr','....kkrwdd','.kkkkkkrdd','krrrkoookk','krrrrooyyo','kdrrkroyyy','kdrrkrroyo','kwrrkkrroo','kwkwk.krrr','.k.k.krrkk','.....krrk.','....kddrk.','....kkkkk.'])));
function drawStorm(z,over){ // Garuda hovers over a whirl of wind
  const x=Math.round(z.x),y=Math.round(z.y),r=z.r,a=Math.min(1,z.life*2);ctx.globalAlpha=a;
  if(!over){for(let i=0;i<36;i++){const q=i/36*6.283+T*5;rect(Math.round(x+Math.cos(q)*r),Math.round(y+3+Math.sin(q)*r*.6),2,1,i%3?'#2c8f74':'#7ff0b8')}ctx.globalAlpha=1;return}
  for(let b=0;b<3;b++)for(let i=0;i<16;i++){const q=T*9+b*2.09-i*.14,h=i/16,m=r*(.25+h*.75);ctx.globalAlpha=a*(1-h*.6);rect(Math.round(x+Math.cos(q)*m),Math.round(y+6+Math.sin(q)*m*.5-h*12),i<5?3:2,i<5?2:1,i<4?WH:i%2?'#7ff0b8':'#2c8f74')}
  ctx.globalAlpha=a;ctx.drawImage(GARUDA_IMG,x-(GARUDA_IMG.width>>1),Math.max(BAR+1,y-32+Math.round(Math.sin(T*6)*2)));ctx.globalAlpha=1;
}
const PAINT=['#ff6f91',C.gold,'#41c7e8','#7ed957'],CLAY=['#f0cfa0','#d9a066','#a8703f','#6e4526'];
const DOODLES=[ // what DOODLE can draw. area: hurts everyone near, otherwise one enemy
  {c:'#94b0c2',img:dots({s:'#94b0c2',l:'#dbe7ee'},['kkkkkkkkkkkkk','kllllllllssk.','.kksssssskk..','...kssssk....','....kssk.....','...kssssk....','..kllsssssk..','..kkkkkkkkk..'])},                      // anvil
  {c:'#ff9d4d',img:dots({o:'#ff9d4d',d:'#d96b2b',g:'#7ed957'},['.gg.g.gg.','..ggggg..','..kkgkk..','.kooooodk','.koddoodk','..kooodk.','..koodok.','...kook..','...kodk..','....kk...'])},                    // carrot
  {c:'#ff5a5f',area:true,img:dots({b:'#3a4466',l:'#8fa3c8',y:C.gold,r:'#ff5a5f'},['.......ryr','......k.r.','.....k....','...kkkk...','..kbbbbk..','.kblbbbbk.','kblbbbbbbk','kbbbbbbbbk','.kbbbbbbk.','..kbbbbk..','...kkkk...'])}, // bomb
  {c:'#41c7e8',area:true,img:dots({b:'#3f86d8',l:'#bfe3ff',w:WH},['...l.l...........','....l............','..kkkkkkk....k.k.','.kbbbbbbbkk.kbkbk','kbkbbbbbbbbkkbbbk','kbbbbbbbbbbbbbkk.','klllllbbbbbbbk...','.kllllllllbbk....','..kkkkkkkkkk.....'])}]; // whale
const DRAFTS=[ // the same dragon three times: a scribble, a colored sketch, the finished picture
  dots({},mirrored(['k.....','.k..kk','.kkk..','.k.k..','.k....','..k..k','...kkk'])),
  dots({g:'#c2c3c7',r:'#e5686d',y:C.gold,w:WH},mirrored(['kk......','kgk..kkk','.kgkkrrr','.kkrrrrr','.krrkyrr','.krrrrrr','..krrrrr','..krrkrr','...krrrr','...kwkwk','....kkkk'])),
  dots({h:'#e8d3a8',r:'#d8343f',l:'#ff8f7a',d:'#8a1c2b',y:C.gold,o:'#ff7a3d',w:WH},mirrored(['.kk........','khhk.......','khhk...kkkk','.khhk.krrrr','..khhkrrrlr','..kkkrrrrlr','.kdkrrrrrlr','.kddrkkkrrr','..kdrkyykrr','...krrkkrrr','...kdrrrrrr','....kdrrrrl','....kdrkrrr','.....krkrrr','.....kwkkkk','.....kwokwo','......kyyoo','.......kkyy','.........kk']))];
const GOLEM_IMG=dots({c:'#d9a066',l:'#f0cfa0',d:'#a8703f',e:'#41c7e8',m:'#6e4526',p:'#ff6f91'},mirrored(['.......kkkkk','......kllccc','......klcccc','......kckecc','......kckecc','......kccccc','...kkkkkcmmm','..klllccckkk','.kllcccccccc','.klcccccllcc','klcckccclccc','kccckccccccp','kccdkdccccpp','kccdkdcccccp','klcckkdccccc','kllcckddcccc','kcccckkddddd','kdccdkccckkk','.kddkkcccdk.','..kk.klccdk.','.....kccddk.','....kllcddk.','....kkkkkkk.']));
Object.assign(HERO_FX,{
  drawing(f,k){ // a sheet of paper over the target, a pencil that draws, and then the drawing falls off the sheet
    const t=f.to,I=f.img,w=I.width,h=I.height,x=Math.round(t.x)+(f.draft?(f.n-1)*20:0),y=Math.max(BAR+(h>>1)+4,Math.round(t.y)-24-(h>>1)),p=Math.min(1,k/.4);
    if(k<.55){ctx.globalAlpha=k>.42?(.55-k)/.13:1;rect(x-(w>>1)-3,y-(h>>1)-3,w+6,h+6,C.ink);rect(x-(w>>1)-2,y-(h>>1)-2,w+4,h+4,'#fff3dc');ctx.globalAlpha=1}
    const n=Math.max(1,Math.round(w*p)),e=k<.42?0:Math.min(1,(k-.42)/.16),q=e*e,px=x+(t.x-x)*q,py=y+(t.y-3-y)*q;
    if(k<.75){ctx.globalAlpha=k>.65?(.75-k)*10:1;ctx.drawImage(I,0,0,n,h,Math.round(px)-(w>>1),Math.round(py)-(h>>1),n,h);ctx.globalAlpha=1}
    if(p<1){const a=x-(w>>1)+n,b=y+Math.round(Math.sin(k*70)*h*.4);for(let i=0;i<6;i++)rect(a+i,b-i,2,2,i<1?C.ink:i<2?'#e8c79a':PAINT[(f.n+1)%4])}
    if(k>.56){const g=(k-.56)/.44,r=(f.r||12+f.n*5)*Math.min(1,g*2);ctx.globalAlpha=1-g;for(let i=0;i<(f.r?26:14);i++){const a=i*2.4,m=r*(.5+rnd2(i+f.n)*.5);spot(t.x+Math.cos(a)*m,t.y-2+Math.sin(a)*m,i%3?3:2,i%2?f.c:PAINT[i%4])}ctx.globalAlpha=1}},
  wash(f,k){ // a brush stroke flies over and becomes a wet blot
    const t=f.to,p=Math.min(1,k*3);if(k<.45)for(let i=0;i<12;i++){const q=p-i*.05;if(q>0)spot(f.from.x+(t.x-f.from.x)*q,f.from.y-4+(t.y-f.from.y)*q-Math.sin(q*3.1416)*14,5-(i>>2),f.c[i%2])}
    if(k>.3){const g=Math.min(1,(k-.3)*5);ctx.globalAlpha=k>.6?(1-k)/.4*.85:.85;for(let i=0;i<16;i++){const a=rnd2(i+5)*6.283,m=Math.sqrt(rnd2(i+25))*13*g;spot(t.x+Math.cos(a)*m,t.y+Math.sin(a)*m*.8,3+(i%4),f.c[i%2])}for(let i=0;i<4;i++)rect(Math.round(t.x)-9+i*6,Math.round(t.y+6+(k-.3)*10*rnd2(i)),2,5,f.c[0]);ctx.globalAlpha=1}},
  stroke(f,k){ // one wide yellow stroke of the brush
    const n=f.len*Math.min(1,k*4);ctx.globalAlpha=k>.5?(1-k)*2:1;for(let i=8;i<n;i+=2){const x=f.x+f.dx*i,y=f.y+f.dy*i+Math.sin(i*.12)*3;if(y<BAR+f.r)break;for(let b=-3;b<=3;b++){if(rnd2(b*7+(i>>4))<.12+k*.3)continue;const o=b*f.r/3.2;spot(x-f.dy*o,y+f.dx*o,4,b%2?'#ffe38a':b?C.gold:'#fff3c4')}}ctx.globalAlpha=1},
  glyph(f,k){ // a summoning circle opens on the ground
    const r=f.r*Math.min(1,k*3);ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let i=0;i<32;i++){const a=i/32*6.283+k*2;spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.6,i%8?1:3,i%8?f.c:WH);if(i%2)spot(f.x+Math.cos(-a)*r*.6,f.y+Math.sin(-a)*r*.36,1,f.c)}ctx.globalAlpha=1},
  gems(f,k){for(let i=0;i<7;i++){const a=i/7*6.283,q=3+k*9;spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,k<.5?2:1,i%2?'#73eff7':'#ff4d6d')}},
  rocks(f,k){ // stones rise around an ally and close into the shield
    const o=f.on;if(o.dead)return;ctx.globalAlpha=k>.7?(1-k)/.3:1;for(let i=0;i<8;i++){const a=i/8*6.283+k*2,q=18-10*Math.min(1,k*2),x=Math.round(o.x+Math.cos(a)*q),y=Math.round(o.y-2+Math.sin(a)*q);rect(x-2,y-2,4,4,C.ink);rect(x-1,y-1,2,2,i%2?'#a9896b':'#ffb13d')}ctx.globalAlpha=1},
  titan(f,k){ // climbs out of the ground, and sinks back
    const up=Math.min(1,k*4,(1-k)*4),h=Math.max(1,Math.round(TITAN_IMG.height*up)),x=Math.round(f.x),y=Math.round(f.y)+15; // stands a little in front of the summoner, so that the ability's name doesn't cover his face
    ctx.drawImage(TITAN_IMG,0,0,TITAN_IMG.width,h,x-(TITAN_IMG.width>>1),y-h,TITAN_IMG.width,h);for(let i=0;i<15;i++)spot(x-21+i*3,y-rnd2(i+Math.floor(k*14))*5,3,i%2?'#6b5145':'#cdb08a')},
  ifrit(f,k){ // rises next to the summoner and breathes a line of fire up to the target
    const ix=Math.round(f.x),iy=Math.max(BAR+17,Math.round(f.y)),n=f.len*Math.min(1,k*5),fade=k>.7?(1-k)/.3:1;
    for(let i=0;i<12;i++)spot(ix-16+i*3,iy+13-((k*2+rnd2(i))%1)*36,3,FIRE_PAL[1+i%3]);
    ctx.globalAlpha=Math.min(1,k*8,fade);ctx.drawImage(IFRIT_IMG,ix-(IFRIT_IMG.width>>1),iy-14);
    for(let i=6;i<n;i+=3){const w=Math.round((3+i/f.len*5)*fade+Math.sin(i*.6-k*60)*1.5);for(let q=-w;q<=w;q+=2){const e=Math.abs(q)/(w+1);spot(f.x+f.dx*i-f.dy*q,f.y+f.dy*i+f.dx*q,3,FIRE_PAL[Math.min(3,Math.floor(e*3+rnd2(i+q+Math.floor(k*20))))])}}
    ctx.globalAlpha=1},
});
