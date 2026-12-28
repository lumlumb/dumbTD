// ---- pictures and effects of the level 70 abilities ----
const FROGGY=[WH,'#c8ffb0','#7ed957','#2f7a3a'],STARRY=[WH,'#fff3c4','#ffcd75','#8fa3ff'];
const FROG_IMG=dots({g:'#7ed957',d:'#3f9c4a',w:WH,e:C.ink,y:'#e8ffb0'},['.kkk...kkk.','kwek...kwek','kgggkkkgggk','kgggggggggk','kgkkkkkkkgk','kdgyyyyygdk','kdkgyyygkdk','kkgk...kgkk','kggkk.kkggk','.kkk...kkk.']);
const NINJA_SHADE=tinted('ninja','#141d3d','#8fa3ff','#3b4f8f',[SK,WH,C.gold]);
const CLONE_IMG=tinted('monk','#123a5c','#c9f6ff','#3fa9d8',[SK,WH,C.gold]);
const BAHAMUT_IMG=[0,1].map(up=>{ // a proto dragon: heavy jaw, swept horns, no arms, and wings twice as wide as he is. up: the two beats of the wings
  const w=64,h=44,cx=32,at=new Map(),put=(x,y,c)=>{at.set(x+','+y,c)},both=(x,y,c)=>{put(cx-x,y,c);put(cx+x-1,y,c)}; // x counts from the middle outward, from 1
  const B='#4f66c9',D='#33408f',L='#a9c1ff',M='#7a4fc4',N='#5b3796',H='#e8d3a8';
  const tips=up?[[29,3],[27,17],[20,22],[12,24]]:[[29,13],[28,28],[20,30],[12,28]],root=[5,16],elbow=up?[14,5]:[14,10]; // the fingers of a wing
  const inside=(P,x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)k=!k}return k},stroke=([a,b],[c,d],col)=>{const n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let i=0;i<=n;i++)both(Math.round(a+(c-a)*i/n),Math.round(b+(d-b)*i/n),col)};
  const edge=[root,elbow];tips.forEach((t,i)=>{edge.push(t);const q=tips[i+1];if(q)edge.push([(t[0]+q[0])/2-2,(t[1]+q[1])/2-3])});edge.push([4,24]);
  for(let y=0;y<h;y++)for(let x=1;x<31;x++)if(inside(edge,x,y+.1))both(x,y,(x+y*2)%7?M:N);
  stroke(root,elbow,L);stroke([root[0],root[1]+1],[elbow[0],elbow[1]+1],B);for(const t of tips)stroke(elbow,t,L);
  const row=(y,n,c)=>{for(let x=1;x<=n;x++)both(x,y,c)};
  [5,6,7,7,7,6,6,5,5,5,4,4,3].forEach((n,i)=>row(17+i,n,B));for(let y=18;y<29;y++)row(y,Math.max(1,(y<25?4:3)-(y>27?1:0)),y%2?L:'#8fa6ee'); // chest and belly plates
  for(let i=0;i<13;i++)for(let q=0;q<Math.max(1,4-(i>>2));q++)put(cx-1+q+Math.round(Math.sin(i*.45)*3),30+i,i%3?B:D); // tail
  for(let y=26;y<34;y++)for(let x=5;x<9;x++)both(x-(y>30?1:0),y,x>7?D:B);for(const x of[4,6,8])both(x,34,WH);               // legs and claws
  [3,5,6,6,6,5].forEach((n,i)=>row(5+i,n,B));row(5,2,L);row(6,1,L);both(4,8,'#ff5a5f');both(3,8,'#ffe14d');both(5,7,D);both(4,7,D);both(3,7,D); // skull and burning eyes
  row(11,5,D);row(12,6,'#7a1f2e');row(13,6,'#7a1f2e');for(const x of[2,4,6]){both(x,12,WH);both(x-1,13,WH)}row(14,6,B);row(15,5,B);row(16,4,D);both(1,10,D); // the big jaw, open
  stroke([5,5],[8,2],H);stroke([8,2],[8,0],H);stroke([6,6],[9,3],'#b89a6a');both(7,9,H);both(8,10,H);                           // horns and a spike on the cheek
  const c=document.createElement('canvas');c.width=w;c.height=h+2;const g=c.getContext('2d');g.fillStyle=C.ink;for(const k of at.keys()){const[x,y]=k.split(',').map(Number);g.fillRect(x-1,y+1,3,1);g.fillRect(x,y,1,3)}
  for(const[k,v]of at){const[x,y]=k.split(',').map(Number);g.fillStyle=v;g.fillRect(x,y+1,1,1)}return grown(c)});
const MOG_IMG=dots({r:'#e5484d',l:'#ff9da0',w:WH,s:'#d8dee9',e:C.ink,n:'#ff8fb3',p:'#8a46b8'},mirrored(['......kkk','.....krrr','.....krlr','......krr','.......kk','.......kk','.kk..kkkw','kwwkkwwww','kwwwwwwww','.kwwwwwww','.kwwwewww','.kwwwewnn','.kwwwwwnn','pkkwwwwwk','ppkkkwwww','pppkkkkkk','.ppkwwwww','..kwwwwww','..kkwwwss','...kwwsss','...kkkkkk']));
const laser=(f,k,layers,grow=26)=>{const n=f.len*Math.min(1,k*5),w=k>.45?(1-k)/.55:1;for(const[m,c]of layers)for(let i=8+m*2;i<n;i+=2){const x=f.x+f.dx*i,y=f.y+f.dy*i;if(y<BAR+f.wide)break;spot(x,y,Math.max(1,Math.round(f.wide*m*w*(.88+rnd2(i+Math.floor(k*24))*.24)*Math.min(1,i/grow))),c)}return n}; // layers: [width, color] from the outside in
function drawSalt(z,over){ // cracked black ground with streams of dark running into its middle
  const x=Math.round(z.x),y=Math.round(z.y),a=Math.min(1,z.life);
  if(!over){ctx.globalAlpha=.6*a;for(let j=-z.r;j<=z.r;j+=2){const w=Math.round(Math.sqrt(z.r*z.r-j*j));rect(x-w,y+j,w*2,2,j%4?'#1b0f2e':'#24123d')}ctx.globalAlpha=a;
    for(let i=0;i<44;i++){const q=i/44*6.283-T*.6;spot(x+Math.cos(q)*z.r,y+Math.sin(q)*z.r,i%4?1:3,i%2?'#8a1c2b':'#b77dff')}
    for(let b=0;b<6;b++)for(let i=0;i<9;i++){const p=1-((T*.45+i/9)%1),q=b*1.047+p*2.4;spot(x+Math.cos(q)*z.pull*p,y+Math.sin(q)*z.pull*p,p>.5?1:2,i%3?'#b77dff':'#e5484d')}ctx.globalAlpha=1;return}
  for(let i=0;i<9;i++){const p=(T*.8+i/9)%1,q=rnd2(i+4)*6.283,m=rnd2(i+17)*z.r*.8,h=Math.round(3+rnd2(i+40)*7);ctx.globalAlpha=a*(1-p);rect(Math.round(x+Math.cos(q)*m),Math.round(y+Math.sin(q)*m-p*14)-h,2,h,i%3?'#5b2a8c':'#8a1c2b')}ctx.globalAlpha=1}
function drawStar(z,over){ // the star grows and beats faster until it goes off
  const p=1-z.life/z.max,x=Math.round(z.x),y=Math.round(z.y),r=z.r;
  if(!over){for(let i=0;i<56;i++){const a=i/56*6.283+T*.3;spot(x+Math.cos(a)*r,y+Math.sin(a)*r,i%7?1:3,i/56<p?C.gold:'#8fa3ff')}for(let i=0;i<14;i++){const a=rnd2(i+2)*6.283,q=Math.sqrt(rnd2(i+60))*r;if(Math.sin(T*3+i)>0)spot(x+Math.cos(a)*q,y+Math.sin(a)*q,1,i%2?'#fff3c4':'#8fa3ff')}return}
  const s=5+p*6+Math.sin(T*(3+p*9))*1.2;for(const[m,c]of[[1.5,C.ink],[1.2,'#ffcd75'],[.65,WH]])for(let b=0;b<5;b++)for(let i=0;i<=8;i++){const a=b*1.2566-1.571,q=i/8*s*m;spot(x+Math.cos(a)*q,y-6+Math.sin(a)*q,Math.max(1,Math.round((1-i/9)*s*m*.75)),c)}}
Object.assign(HERO_FX,{
  fell(f,k){ // the axe splits the ground: a crater, cracks and rubble
    const g=Math.min(1,k*5);ctx.globalAlpha=k>.7?(1-k)/.3:1;for(let b=0;b<9;b++){let x=f.x,y=f.y+4,a=b/9*6.283+.3;for(let i=0;i<f.r*g;i+=2){a+=(rnd2(b*31+i)-.5)*.5;x+=Math.cos(a)*2;y+=Math.sin(a)*1.7;spot(x,y,i<f.r*.4?4:3,C.ink);spot(x,y,i<f.r*.4?2:1,i<f.r*.5?'#ffcd75':'#ff5a5f')}}
    for(let i=0;i<44;i++){const a=i/44*6.283,r=f.r*Math.min(1,k*2.6);spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,k<.4?3:2,i%3?'#b13e53':WH)}
    for(let i=0;i<12;i++){const a=rnd2(i)*6.283,q=f.r*(.4+rnd2(i+9)*.6)*Math.min(1,k*1.8);spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q-Math.sin(Math.min(1,k*1.6)*3.1416)*16,3,i%2?'#8d6a52':'#5d4433')}
    if(k<.35){const h=Math.round(46*(1-k/.35));rect(Math.round(f.x)-2,Math.round(f.y)-h,5,h,'#ff9d4d');rect(Math.round(f.x)-1,Math.round(f.y)-h,3,h,WH)}ctx.globalAlpha=1},
  feathers(f,k){const o=f.on,r=f.r*Math.min(1,k*2.5);ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let i=0;i<48;i++){const a=i/48*6.283;spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,i%4?1:2,i%2?C.gold:'#fff3c4')}
    for(let i=0;i<16;i++){const a=rnd2(i)*6.283,q=rnd2(i+30)*f.r*Math.min(1,k*2),x=Math.round(o.x+Math.cos(a)*q+Math.sin(k*9+i)*3),y=Math.round(o.y+Math.sin(a)*q-20+k*26);rect(x,y,3,1,WH);rect(x+1,y+1,2,1,'#c9d6f0')}ctx.globalAlpha=1},
  heartlight(f,k){ // a heart of crystal opens over the Gunbreaker, and its light spreads
    const o=f.on,r=f.r*Math.min(1,k*2.2),x=Math.round(o.x),y=Math.round(o.y)-20;ctx.globalAlpha=k>.65?(1-k)/.35:1;for(let i=0;i<54;i++){const a=i/54*6.283+k;spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,i%6?1:4,i%6?'#8fe3ff':WH)}
    const H=['.kk.kk.','kllklbk','klbbbbk','kbbbbbk','.kbbbk.','..kbk..','...k...'];H.forEach((row,j)=>[...row].forEach((c,i)=>{if(c!=='.')rect(x-7+i*2,y-7+j*2,2,2,c==='k'?C.ink:c==='l'?WH:'#4fb4e8')}));
    for(let i=0;i<10;i++){const a=i/10*6.283-k*2,q=12+k*12;spot(x+Math.cos(a)*q,y+Math.sin(a)*q,2,i%2?WH:'#8fe3ff')}ctx.globalAlpha=1},
  geirskogul(f,k){ // the breath of a blue dragon, with two streams winding round it
    const n=laser(f,k,[[2,'#1f3f8a'],[1.5,'#3b8fd0'],[1,'#73eff7'],[.5,WH]]);ctx.globalAlpha=k>.6?(1-k)/.4:1;
    for(const s of[0,3.1416])for(let i=10;i<n;i+=2){const o=Math.sin(i*.09-k*16+s)*f.wide*1.25,x=f.x+f.dx*i-f.dy*o,y=f.y+f.dy*i+f.dx*o;if(y<BAR+4)break;spot(x,y,2,i%6?'#c9f0ff':'#b77dff')}ctx.globalAlpha=1},
  clone(f,k){ // a blue double shoots out, strikes, and is gone
    const m=Math.min(1,k*2.4),x=f.x+(f.to.x-f.x)*m,y=f.y+(f.to.y-f.y)*m;for(let i=1;i<9;i++){const q=Math.max(0,m-i*.07);ctx.globalAlpha=(1-i/9)*(1-k);spot(f.x+(f.to.x-f.x)*q,f.y-2+(f.to.y-f.y)*q,6-(i>>1),i%2?'#73eff7':'#3fa9d8')}
    ctx.globalAlpha=k>.55?(1-k)/.45:.9;ctx.drawImage(CLONE_IMG,Math.round(x)-9,Math.round(y)-11);ctx.globalAlpha=1;if(m===1)HERO_FX.punch({x:f.to.x,y:f.to.y,big:f.big},(k-.4)/.6)},
  execute(f,k){ // a huge scythe comes down on one enemy
    const a=-2.6+Math.min(1,k*3.2)*2.9,x=f.x-6,y=f.y+2;ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let i=0;i<26;i++){const b=a-i*.07;if(b<-2.6)break;for(let q=0;q<Math.max(2,9-(i>>1));q+=2)spot(x+Math.cos(b)*(30-q),y-6+Math.sin(b)*(30-q),2,i<5?WH:i<13?'#3fd6a0':'#1f7a5e')}
    for(let q=2;q<28;q+=2)spot(x+Math.cos(a)*q,y-6+Math.sin(a)*q,3,C.ink);for(let q=2;q<28;q+=2)spot(x+Math.cos(a)*q,y-6+Math.sin(a)*q,1,'#8d5a3b');
    if(k>.25)for(let i=0;i<16;i++){const b=rnd2(i)*6.283,q=(k-.25)*34*(.4+rnd2(i+20));spot(f.x+Math.cos(b)*q,f.y+Math.sin(b)*q-(k-.25)*14,i%3?2:3,i%2?'#3fd6a0':'#e5484d')}ctx.globalAlpha=1},
  ages(f,k){HERO_FX.song(f,k);const o=f.on;ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let j=0;j<5;j++)for(let i=0;i<44;i++){const q=i/44*88*Math.min(1,k*2.5)-44;spot(o.x+q,o.y-24+j*3+Math.sin(q*.09+k*8)*4,1,j%2?'#ff8fd8':'#ffe3f5')}
    for(let i=0;i<4;i++){const q=-36+i*24;if(Math.abs(q)<44*k*2.5)note(Math.round(o.x+q),Math.round(o.y-16+Math.sin(q*.09+k*8)*4),['#ff8fd8',C.gold][i%2])}ctx.globalAlpha=1},
  agedance(f,k){ // an open fan behind the dancer
    const o=f.on,g=Math.min(1,k*3);ctx.globalAlpha=k>.65?(1-k)/.35:1;for(let i=0;i<=16;i++){const a=-1.571+(i/16-.5)*2.7*g;for(let q=9;q<26;q+=2)spot(o.x+Math.cos(a)*q,o.y+Math.sin(a)*q,q>22?3:2,q>22?C.gold:i%4<2?'#ff6f91':'#ffb3c6')}
    for(let i=0;i<14;i++){const p=(k*1.3+rnd2(i))%1;spot(o.x+(rnd2(i+5)-.5)*90,o.y-34+p*60,2,ROSE[i%4])}ctx.globalAlpha=1},
  hawkshot(f,k){ // a hawk of light with spread wings tears along the line
    const m=Math.min(1,k*2.2),n=f.len*m;ctx.globalAlpha=k>.5?(1-k)*2:1;for(let i=8;i<n;i+=2){const w=Math.max(1,Math.round(f.wide*.9*(i/n)*(1-k)));spot(f.x+f.dx*i,f.y+f.dy*i,w+3,'#c8793c');spot(f.x+f.dx*i,f.y+f.dy*i,w,i%6?'#f4d58a':WH)}
    const x=f.x+f.dx*n,y=f.y+f.dy*n;for(const[o,c]of[[1,C.ink],[0,'#f4d58a']])for(let q=-13;q<=13;q++){const back=Math.abs(q)*.8-5;if(y-f.dy*back+f.dx*q>BAR+4)spot(x-f.dx*back-f.dy*q,y-f.dy*back+f.dx*q,Math.max(2,6-(Math.abs(q)>>1))+o*2,c)}if(y>BAR+6)spot(x+f.dx*6,y+f.dy*6,3,WH);ctx.globalAlpha=1},
  sparks(f,k){for(let i=0;i<8;i++){const a=rnd2(i+Math.round(f.x))*6.283,q=4+k*14;spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q+k*6,k<.5?2:1,i%2?C.gold:'#ff9d4d')}},
  peridot(f,k){ // three elements meet over the target, become one green gem, and it comes down
    const o=f.on,x=Math.round(o.x),top=Math.max(BAR+14,Math.round(o.y)-40);
    if(k<.4){const r=24*(1-k/.4);for(let i=0;i<3;i++){const a=i*2.094+k*14,X=x+Math.cos(a)*r,Y=top+Math.sin(a)*r*.7;spot(X,Y,7,C.ink);spot(X,Y,5,['#ff9d4d','#ffe14d','#c9f0ff'][i]);spot(X,Y,2,WH)}}
    if(k>.25&&k<.6){const q=Math.max(0,(k-.42)/.18),y=Math.round(top+(o.y-top)*q*q),s=Math.min(1,(k-.25)*8);for(const[g,c]of[[2,C.ink],[0,'#5fc24a']])for(let j=-14-g;j<=14+g;j++){const w=Math.round((14+g-Math.abs(j))*.62*s);if(w>0&&y+j>BAR)rect(x-w,y+j,w*2+1,1,c)}for(let j=-10;j<8;j++){const w=Math.round((12-Math.abs(j))*.3*s);if(w>0&&y+j>BAR)rect(x-w-1,y+j,w,1,'#c8ffb0')}}
    if(k>=.58)HERO_FX.nova({x:o.x,y:o.y,r:24,pal:FROGGY},(k-.58)/.42);if(k>.58)for(let i=0;i<14;i++){const a=i*.449,q=(k-.58)*70;rect(Math.round(o.x+Math.cos(a)*q),Math.round(o.y+Math.sin(a)*q)-3,2,6,i%2?'#a7f070':WH)}},
  dragoncleave(f,k){ // three claws tear through everything in front of the dragon, or all around him
    const n=f.all?72:34,arc=f.all?6.4:3.3,m=Math.min(1,k*2.4);ctx.globalAlpha=k>.5?(1-k)*2:1;for(const[q,w]of[[0,4],[.17,5],[.34,3]])for(let i=0;i<n*m;i++){const a=f.a-arc/2+i/n*arc,r=f.r*(1-q),e=Math.max(1,Math.round(w*Math.sin((i+1)/(n+1)*3.1416)+(f.all?2:0)));spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,e+2,'#3b2a7a');spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,e,i>n*m-6?WH:q?'#73eff7':'#8fa3ff')}
    if(f.all)HERO_FX.nova({...f,pal:[WH,'#73eff7','#3b5dc9','#6a3fa8']},k);ctx.globalAlpha=1},
  impact(f,k){ // black and white magic twist into each other and burst red
    if(k<.3)for(let b=0;b<2;b++)for(let i=0;i<12;i++){const a=k*24+b*3.1416-i*.2,r=f.r*(1-k*2.6)*(1-i*.03);spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,i<4?4:2,b?WH:'#5b2a8c')}else HERO_FX.nova({x:f.x,y:f.y,r:f.r,pal:[WH,'#ff8f8f','#e5484d','#5b2a8c']},(k-.3)/.7);
    if(k>.3){const g=Math.min(1,(k-.3)*6),w=1-k;for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]])for(let i=0;i<f.r*1.1*g;i+=2)spot(f.x+a*i,f.y+b*i,Math.max(1,Math.round((1-i/f.r/1.1)*7*w)),i%4?'#ffb3b3':WH)}},
  mog(f,k){ // a small white creature with a red pompom appears next to the pictomancer and fires every color at once
    const x=f.x-17,y=f.y+Math.round(Math.sin(k*18));laser({...f,x:f.x-(f.dx<-.5?0:4)},Math.max(0,k*1.25-.25),[[2,'#e5484d'],[1.7,'#ff9d4d'],[1.4,C.gold],[1.1,'#7ed957'],[.85,'#41c7e8'],[.55,'#d8b3ff'],[.3,WH]]);
    ctx.globalAlpha=Math.min(1,k*8,(1-k)*5);ctx.drawImage(MOG_IMG,Math.round(x)-9,Math.max(BAR+1,Math.round(y)-12));ctx.globalAlpha=1;
    if(k>.2)for(let i=0;i<22;i++){const q=rnd2(i+3)*f.len*Math.min(1,k*2),e=(rnd2(i+40)-.5)*44*k,X=f.x+f.dx*q-f.dy*e,Y=f.y+f.dy*q+f.dx*e;if(Y>BAR+4)spot(X,Y,2,PAINT[i%4])}},
  misery(f,k){ // a blood red lily opens over the enemies and bursts
    const g=Math.min(1,k*2.6),w=k>.65?(1-k)/.35:1;ctx.globalAlpha=w;for(let b=0;b<8;b++){const a=b/8*6.283+.2+k*.6;for(let q=2;q<f.r*g;q+=2){const p=q/f.r,m=Math.round(Math.sin(Math.min(1,p*1.05)*3.1416)*5);for(let e=-m;e<=m;e+=2)spot(f.x+Math.cos(a)*q-Math.sin(a)*e,f.y+Math.sin(a)*q*.85+Math.cos(a)*e,2,Math.abs(e)>=m-1?'#ff6b81':b%2?'#ffe3ea':WH)}}
    spot(f.x,f.y,8,'#b13e53');spot(f.x,f.y,4,C.gold);for(let i=0;i<16;i++){const a=i/16*6.283,q=f.r*Math.min(1.1,k*1.7);spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q-k*8,2,i%2?'#ffb3c7':'#e5484d')}ctx.globalAlpha=1},
  book(f,k){ // an open book over the scholar, its pages turning, letters rising from it
    const o=f.on;if(o.dead)return;const x=Math.round(o.x),y=Math.max(BAR+12,Math.round(o.y)-24);ctx.globalAlpha=k>.75?(1-k)*4:Math.min(1,k*6);rect(x-12,y-5,25,12,C.ink);rect(x-11,y+5,23,1,'#2c7a5b');rect(x-11,y-4,11,9,'#fff3dc');rect(x+1,y-4,11,9,'#fff3dc');rect(x,y-4,1,10,'#c2ab86');
    for(let j=0;j<3;j++){rect(x-9,y-2+j*2,7,1,'#8fa39a');rect(x+3,y-2+j*2,7,1,'#8fa39a')}const p=(k*5)%1,w=Math.round(Math.cos(p*3.1416)*11);rect(w>0?x:x+w,y-5-Math.round(Math.sin(p*3.1416)*3),Math.max(1,Math.abs(w)),9,WH);
    for(let i=0;i<9;i++){const q=(k*1.7+rnd2(i))%1;spot(x-10+i*2.5+Math.sin(q*8+i)*2,y-6-q*16,i%3?1:2,i%2?'#4fc3a8':C.gold)}ctx.globalAlpha=1},
  haima(f,k){ // a ball of light flies to the ally and closes around it
    const o=f.on;if(o.dead)return;const m=Math.min(1,k*2.6);if(m<1)for(let i=0;i<7;i++){const q=Math.max(0,m-i*.06);spot(f.from.x+(o.x-f.from.x)*q,f.from.y-3+(o.y-f.from.y)*q-Math.sin(q*3.1416)*16,i?4-(i>>1):5,i?'#7fe3f5':WH)}
    else{ctx.globalAlpha=(1-k)/.62;for(let b=0;b<6;b++){const a=b*1.047+.52,c=a+1.047;for(let q=0;q<1;q+=.12)spot(o.x+(Math.cos(a)*(1-q)+Math.cos(c)*q)*13,o.y-2+(Math.sin(a)*(1-q)+Math.sin(c)*q)*13,2,b%2?WH:'#7fe3f5')}ctx.globalAlpha=1}},
});
Object.assign(HERO_FX,{ // ---- the level 80 abilities ----
  warcry(f,k){ // the shout rolls out in jagged waves, and a red banner of light stands over the Warrior
    const o=f.on;for(let b=0;b<4;b++){const q=k*1.5-b*.16;if(q<=0||q>1)continue;const r=q*95,n=Math.round(20+r*.7);ctx.globalAlpha=1-q;for(let i=0;i<n;i++){const a=i/n*6.283,m=r+(i%4<2?3:-3);spot(o.x+Math.cos(a)*m,o.y+Math.sin(a)*m*.8,q<.5?4:3,b%2?C.gold:'#ff5a5f')}}
    ctx.globalAlpha=k>.7?(1-k)/.3:1;const x=Math.round(o.x),y=Math.max(BAR+16,Math.round(o.y)-24),s=Math.min(1,k*5);for(const d of[-1,1])for(let i=0;i<3;i++){const h=Math.round((12-i*3)*s);rect(x+d*(6+i*4)-1,y-h/2-1|0,4,h+2,C.ink);rect(x+d*(6+i*4),y-h/2|0,2,h,i%2?C.gold:'#ff5a5f')}ctx.globalAlpha=1},
  judgment(f,k){ // a huge golden hammer swings down out of a beam of light
    const o=f.on,X=Math.round(o.dead?f.x:o.x),Y=Math.round(o.dead?f.y:o.y),q=Math.min(1,k/.5),e=q*q*q,y=Math.max(BAR+12,Math.round(Y-10-(1-e)*85));ctx.globalAlpha=(k<.6?.35:(1-k)*.8);rect(X-11,BAR+1,22,Math.max(0,Y-BAR),'#fff3c4');ctx.globalAlpha=k>.8?(1-k)*5:1;
    rect(X-3,y-34<BAR+1?BAR+1:y-34,6,Math.max(0,y-6-Math.max(BAR+1,y-34)),C.ink);rect(X-2,Math.max(BAR+1,y-33),4,Math.max(0,y-6-Math.max(BAR+1,y-33)),'#8d5a3b');rect(X-2,Math.max(BAR+1,y-33),1,Math.max(0,y-6-Math.max(BAR+1,y-33)),'#c79a6b'); // handle
    rect(X-17,y-9,34,19,C.ink);rect(X-16,y-8,32,17,C.gold);rect(X-16,y-8,32,3,'#fff3c4');rect(X-16,y+6,32,3,'#c8793c');rect(X-11,y-9,3,19,'#8f6f3a');rect(X+8,y-9,3,19,'#8f6f3a');rect(X-1,y-5,3,11,WH);rect(X-4,y-2,9,3,WH);ctx.globalAlpha=1; // head with a cross
    if(k>.5){const g=(k-.5)*2;for(let i=0;i<34;i++){const a=i/34*6.283,r=30*Math.min(1,g*2.2);spot(X+Math.cos(a)*r,Y+5+Math.sin(a)*r*.6,g<.5?3:2,i%2?C.gold:WH)}for(let i=0;i<14;i++){const a=rnd2(i)*3.1416+3.1416,r=36*g*(.5+rnd2(i+9)*.6);spot(X+Math.cos(a)*r,Y+4+Math.sin(a)*r,3,i%2?'#fff3c4':'#c8793c')}}},
  shadowbringer(f,k){ // darkness with a burning red heart races down the line, blades of shadow rising along it
    const n=laser(f,k,[[2,'#0b0716'],[1.6,'#3a1a63'],[1.05,'#7a3fb8'],[.6,'#e5484d'],[.25,'#ffd9d9']],20);ctx.globalAlpha=k>.55?(1-k)/.45:1;
    for(let i=14;i<n;i+=9){const d=i%2?1:-1,h=(9+rnd2(i)*9)*Math.min(1,k*3),bx=f.x+f.dx*i-f.dy*d*f.wide*.8,by=f.y+f.dy*i+f.dx*d*f.wide*.8;for(let q=0;q<h;q+=2){const X=bx-f.dy*d*q+f.dx*q*.7,Y=by+f.dx*d*q+f.dy*q*.7;if(Y>BAR+4)spot(X,Y,Math.max(1,Math.round(5*(1-q/h))),q<h*.4?'#3a1a63':q<h*.75?'#8a1c2b':'#e5484d')}}ctx.globalAlpha=1},
  lifelink(f,k){ // a red and a blue stream wind up around the Dragoon and join into a dragon's eye
    const o=f.on;if(o.dead)return;ctx.globalAlpha=k>.75?(1-k)*4:1;for(let b=0;b<2;b++)for(let i=0;i<26;i++){const p=Math.min(1,k*1.8)-i*.025;if(p<0)continue;const a=p*11+b*3.1416,r=15*(1-p*.6);spot(o.x+Math.cos(a)*r,o.y+8-p*34+Math.sin(a)*r*.35,i<5?4:2,b?(i<5?'#c9f0ff':'#41a6f6'):(i<5?'#ffb3b3':'#e5484d'))}
    if(k>.4){const y=Math.max(BAR+8,Math.round(o.y)-28),w=Math.round(9*Math.min(1,(k-.4)*6)),x=Math.round(o.x);for(let j=-5;j<=5;j++){const m=Math.round(w*(1-Math.abs(j)/6));rect(x-m-1,y+j,m*2+3,1,C.ink)}for(let j=-4;j<=4;j++){const m=Math.round(w*(1-Math.abs(j)/5));rect(x-m,y+j,m*2+1,1,j<0?'#ff6b81':'#e5484d')}rect(x-1,y-4,3,9,C.gold);rect(x,y-3,1,7,C.ink)}ctx.globalAlpha=1},
  lotus(f,k){ // a golden lotus opens under the Monk, with signs of light rising
    const o=f.on;if(o.dead)return;const g=Math.min(1,k*3);ctx.globalAlpha=k>.7?(1-k)/.3:1;for(let b=0;b<10;b++){const a=b*.628;for(let q=5;q<21*g;q+=2){const m=Math.round(Math.sin(q/21*3.1416)*3);for(let e=-m;e<=m;e+=2)spot(o.x+Math.cos(a)*q-Math.sin(a)*e,o.y+5+Math.sin(a)*q*.5+Math.cos(a)*e*.5,2,Math.abs(e)===m?C.gold:b%2?'#fff3c4':'#ffb3c7')}}
    for(let i=0;i<8;i++){const p=(k*1.4+i/8)%1,x=Math.round(o.x+Math.sin(i*2.4)*15),y=Math.round(o.y+4-p*32);rect(x-1,y,3,1,C.gold);rect(x,y-1,1,4,'#fff3c4')}ctx.globalAlpha=1},
  crest(f,k){ // red sparks fly out and close into a crest of soul light
    const o=f.on;if(o.dead)return;const x=Math.round(o.x),y=Math.round(o.y)-2;ctx.globalAlpha=k>.75?(1-k)*4:1;if(k<.45)for(let i=0;i<16;i++){const a=i*.393+k*4,r=5+Math.sin(k/.45*3.1416)*20;spot(x+Math.cos(a)*r,y+Math.sin(a)*r,3,i%2?'#e5484d':'#8a1c2b')}
    if(k>.3){const s=Math.min(1,(k-.3)*4);for(let i=0;i<=30;i++){const a=-1.571+(i/30-.5)*6*s;spot(x+Math.cos(a)*15,y+Math.sin(a)*15,i%5?2:4,i%5?'#3fd6a0':'#e8fff6');spot(x+Math.cos(a)*12,y+Math.sin(a)*12,1,'#a9f0d6')}const b=y-22;rect(x-6,b-4,13,9,C.ink);rect(x-5,b-3,11,3,'#e8fff6');rect(x-4,b,9,2,'#a9f0d6');rect(x-2,b+2,5,2,'#3fd6a0');rect(x-3,b-2,2,2,C.ink);rect(x+2,b-2,2,2,C.ink)}ctx.globalAlpha=1},
  bloodmoon(f,k){ // a red moon behind the Ninja, and two cuts across it
    const o=f.on;if(o.dead)return;const r=Math.round(17*Math.min(1,k*4)),x=Math.round(o.x),y=Math.round(o.y)-6;ctx.globalAlpha=(k>.6?(1-k)/.4:1)*.7;for(let j=-r;j<=r;j+=1){const w=Math.round(Math.sqrt(r*r-j*j));rect(x-w,y+j,w*2+1,1,j%5?'#b1202e':'#8a1c2b')}ctx.globalAlpha=k>.6?(1-k)/.4:1;drawHero(o.hero,x-7,Math.round(o.y)-9);
    for(const d of[-1,1])for(let i=-20;i<-20+40*Math.min(1,k*3);i++)spot(x+i*d,y+i*.7,Math.max(1,Math.round(3*(1-Math.abs(i)/20))),Math.abs(i)<9?WH:'#ff6b81');for(let i=0;i<8;i++){const p=(k*1.5+rnd2(i))%1;rect(x-14+i*4,Math.round(y+4+p*16),2,3,'#e5484d')}ctx.globalAlpha=1},
  // ---- the level 100 abilities ----
  limit(f,k){ // whoever uses one stands in a column of light
    const o=f.on;if(o.dead)return;const w=Math.round(9*Math.sin(Math.min(1,k*1.3)*3.1416));if(w<=0)return;ctx.globalAlpha=.35;rect(Math.round(o.x)-w,BAR,w*2+1,Math.max(0,Math.round(o.y)+6-BAR),f.c);ctx.globalAlpha=.8;for(const d of[-w,w])rect(Math.round(o.x)+d,BAR,1,Math.max(0,Math.round(o.y)+6-BAR),WH);ctx.globalAlpha=1;
    for(let i=0;i<10;i++){const p=(k*2+rnd2(i))%1;spot(o.x+(rnd2(i+9)-.5)*w*2,o.y+4-p*70,2,i%2?WH:f.c)}},
  landwaker(f,k){ // the ground breaks open in glowing cracks, and stones rise
    const o=f.on,g=Math.min(1,k*3);ctx.globalAlpha=k>.7?(1-k)/.3:1;for(let b=0;b<9;b++){let a=b*.698+rnd2(b)*.4,x=o.x,y=o.y+4;for(let i=0;i<34*g;i++){if(i%6===0)a+=(rnd2(b*9+i)-.5)*1.1;x+=Math.cos(a)*3;y+=Math.sin(a)*2;spot(x,y,i<12?5:4,C.ink);spot(x,y,i<12?3:2,i%5?'#ff9d4d':'#fff3c4')}}
    for(let i=0;i<22;i++){const a=rnd2(i)*6.283,q=12+rnd2(i+30)*74,h=Math.sin(Math.min(1,k*1.2)*3.1416)*(14+rnd2(i+60)*22);spot(o.x+Math.cos(a)*q,o.y+Math.sin(a)*q*.6-h,5,C.ink);spot(o.x+Math.cos(a)*q,o.y+Math.sin(a)*q*.6-h,3,i%2?'#a8703f':'#d9a066')}ctx.globalAlpha=1},
  bastion(f,k){ // a wall of light with battlements in front of the whole team
    const l=f.on.filter(a=>!a.dead);if(!l.length)return;const x0=Math.max(4,Math.min(...l.map(a=>a.x))-24),x1=Math.min(W-4,Math.max(...l.map(a=>a.x))+24),y=Math.max(BAR+44,Math.min(...l.map(a=>a.y))-12),g=Math.min(1,k*8,(1-k)*8),h=Math.round(34*g);
    for(let x=Math.round(x0),n=0;x<x1;x+=10,n++){const t=n%2?h:h+6;ctx.globalAlpha=.3+.08*Math.sin(T*3+n);rect(x,Math.round(y-t),9,t,'#fff3c4');ctx.globalAlpha=.9;rect(x,Math.round(y-t),9,1,WH);rect(x,Math.round(y-t),1,t,C.gold);if((n+Math.floor(T*4))%5===0)rect(x+4,Math.round(y-t),1,t,WH)}ctx.globalAlpha=1;rect(Math.round(x0),Math.round(y),Math.round(x1-x0),2,C.gold);
    const m=Math.round((x0+x1)/2),c=Math.round(y-h/2);if(g>=1){rect(m-2,c-12,5,24,C.ink);rect(m-9,c-6,19,5,C.ink);rect(m-1,c-11,3,22,WH);rect(m-8,c-5,17,3,WH)}},
  march(f,k){for(let i=0;i<15;i++){const x=12+i*24+(f.n%2?12:0),d=Math.abs(i-7)*.02,q=Math.max(0,k-d);if(x>W-4)continue;const s=Math.round(17*Math.sin(Math.min(1,q*1.6)*3.1416));if(s>0){spot(x,f.y,s+3,'#b13e53');spot(x,f.y-1,s,'#ff7a3d');spot(x,f.y-2,Math.round(s*.6),C.gold);spot(x,f.y-2,Math.round(s*.25),WH)}spot(x+(rnd2(i+f.n)-.5)*24,f.y-k*24,2,i%2?'#ff9d4d':STEEL)}},
  windup(f,k){const o=f.on;for(let i=0;i<26;i++){const a=i*.75+k*4,q=(1-k)*(18+rnd2(i)*20)+3;spot(o.x+Math.cos(a)*q,o.y-3+Math.sin(a)*q,i%3?2:3,i%2?'#73eff7':WH)}},
  heaven(f,k){ // the fist lands, and the air behind the target is torn open
    if(k<.12){const r=Math.round(k*160);spot(f.x,f.y,r+8,'#73eff7');spot(f.x,f.y,r+3,WH)}for(let w=0;w<3;w++){const q=(k*1.5-w*.16)*f.len;if(q<0||q>f.len)continue;const s=14+f.wide*q/f.len;for(let i=-16;i<=16;i++){const e=i/16,b=q-e*e*14;spot(f.x+f.dx*b-f.dy*e*s,f.y+f.dy*b+f.dx*e*s,w?3:5,w?'#73eff7':WH)}}
    ctx.globalAlpha=Math.max(0,1-k*1.5);for(let i=0;i<34;i++){const e=rnd2(i)*2-1,q=rnd2(i+40)*f.len*Math.min(1,k*3),s=14+f.wide*q/f.len;for(let j=0;j<5;j++)spot(f.x+f.dx*(q+j*3)-f.dy*e*s,f.y+f.dy*(q+j*3)+f.dx*e*s,2,i%3?'#41a6f6':WH)}ctx.globalAlpha=1;
    if(k<.5)for(let i=0;i<12;i++){const a=i*.5236,q=8+k*50;for(let j=0;j<4;j++)spot(f.x+Math.cos(a)*(q+j*3),f.y+Math.sin(a)*(q+j*3),3-(j>>1),j?C.gold:WH)}},
  theend(f,k){ // a scythe as wide as the field swings once across it
    const o=f.on,cx=W/2,cy=Math.min(VY+20,o.y+50),e=Math.min(1,Math.max(0,(k-.15)/.55)),a=-2.9+e*2.7;ctx.globalAlpha=k>.75?(1-k)*4:1;for(let i=0;i<30;i++){const b=a-i*.032;if(b<-3)continue;for(let q=60;q<300;q+=5){const x=cx+Math.cos(b)*q,y=cy+Math.sin(b)*q;if(y<BAR+2||x<0||x>W)continue;if(i<2||(q+i)%3===0)spot(x,y,i<2?5:i<10?3:2,i<2?WH:i<12?'#3fd6a0':'#1f7a5e')}}ctx.globalAlpha=1},
  reaped(f,k){for(let i=0;i<4;i++)spot(f.x+Math.sin(k*9+i)*4,f.y-k*30-i*3,Math.max(1,6-i),i?'#a9f0d6':WH);if(k<.4){for(let i=-9;i<=9;i++)spot(f.x+i,f.y-i*.8,k<.2?3:1,i%2?WH:'#3fd6a0')}},
  sagittarius(f,k){ // drawn slowly, then a comet of an arrow with green wings crosses the field
    const t=k*f.max;if(t<f.wait){const g=t/f.wait;for(let i=0;i<30;i++){const a=i*.62+t*5,q=(1-g)*50*rnd2(i)+4;spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,2,i%2?'#a7f070':WH)}for(let i=-16;i<=16;i++){const b=8-i*i*.05;spot(f.x+f.dx*b-f.dy*i*g,f.y+f.dy*b+f.dx*i*g,3,C.gold)}return}
    const q=(t-f.wait)*f.spd;for(let i=0;i<100;i+=2){const b=q-i;if(b<0)break;const w=i<16?i*.9:Math.max(0,(100-i)*.16),x=f.x+f.dx*b,y=f.y+f.dy*b;if(y<BAR-6)continue;for(const e of[-w,-w/2,0,w/2,w])spot(x-f.dy*e,y+f.dx*e,i<16?5:4,e===0?WH:i<16?'#fff3c4':i%4?'#a7f070':'#38b764')}
    for(const s of[-1,1])for(let i=0;i<22;i+=2){const b=q-14-i*1.8,w=f.wide*Math.sin(i/22*2.4);if(b>0&&f.y+f.dy*b>BAR)spot(f.x+f.dx*b-f.dy*s*w,f.y+f.dy*b+f.dx*s*w,3,i%4?'#a7f070':WH)}},
  lotusbloom(f,k){ // a red lotus opens, and a petal flies to every ally
    const o=f.on,g=Math.min(1,k*2.5);ctx.globalAlpha=k>.75?(1-k)*4:1;for(let r=0;r<2;r++)for(let p=0;p<8;p++){const a=p*.785+r*.39+k*.8;for(let i=0;i<16;i++){const q=i*(r?1.5:2.3)*g,w=Math.sin(i/16*3.1416)*6*g;for(const e of[-w,0,w])spot(o.x+Math.cos(a)*q-Math.sin(a)*e,o.y-4+(Math.sin(a)*q+Math.cos(a)*e)*.75,e?2:3,e?'#b13e53':r?'#ffb3c6':'#ff6f91')}}spot(o.x,o.y-4,7,C.gold);
    for(const a of f.to)if(!a.dead)for(let i=0;i<5;i++){const q=Math.min(1,Math.max(0,k*1.8-.3-i*.05));if(q>0&&q<1)spot(o.x+(a.x-o.x)*q+Math.sin(q*8)*5,o.y-4+(a.y-o.y)*q-Math.sin(q*3.1416)*18,i?2:4,i%2?'#ffb3c6':'#e5484d')}ctx.globalAlpha=1},
  encore(f,k){const o=f.on;if(o.dead)return;for(let i=0;i<16;i++){const a=i*.3927+k*5,q=8+k*18;spot(o.x+Math.cos(a)*q,o.y-3+Math.sin(a)*q*.7,k<.6?3:2,i%3?'#ff6f91':'#ffb3c6')}},
  flock(f,k){ // one falcon for every enemy
    const t=k*f.max;for(const{f:o,at,side}of f.list){const q=(t-at)/.35;if(q<-1||q>1)continue;if(q<0&&o.dead)continue;const e=Math.abs(q),x=Math.round(o.x+side*(q<0?-1:1)*e*46),y=Math.round(o.y-4-e*62);if(y<BAR+2)continue;const w=Math.floor(T*14)%2;
      for(const d of[-1,1])for(let i=1;i<7;i++)rect(x+d*i,y-(w?i>>1:-(i>>2)),1,3,i<2?'#8d5a3b':i<5?'#c8793c':C.ink);rect(x-1,y-1,3,5,'#8d5a3b');rect(x-1,y-2,3,2,'#f4ead2');rect(x,y,1,1,C.gold);if(q>-.1&&q<.35)for(let i=-6;i<=6;i++)for(const b of[-4,0,4])spot(o.x+i+b,o.y-i,1,i%2?WH:'#f4d58a')}},
  falling(f,k){const y=f.y-(1-k)*170,x=f.x+(1-k)*46;for(let i=0;i<30;i++)spot(f.x+Math.cos(i/30*6.283)*14*k,f.y+Math.sin(i/30*6.283)*9*k,1,'#ff7a3d');for(let i=14;i>=0;i--){const Y=y-i*5,X=x+i*1.4;if(Y>BAR)spot(X,Y,Math.max(2,12-i),FIRE_PAL[i<2?0:i<5?1:i<10?2:3])}if(y>BAR){spot(x,y,9,'#5d3a33');spot(x-1,y+1,5,'#ffcd75')}},
  chromatic(f,k){ // four broad strokes paint the whole field, wet drops run down, then it dries
    ctx.globalAlpha=k>.55?(1-k)/.45*.5:.5;const h=(VY-BAR)/4;for(let r=0;r<4;r++){const g=Math.min(1,Math.max(0,k*4.5-r*.55)),n=Math.round(W/8*g);for(let i=0;i<n;i++){const x=r%2?W-8-i*8:i*8,y=BAR+r*h+Math.sin(i*.35+r)*5;rect(x,Math.round(Math.max(BAR,y+3)),8,Math.round(h-6),PAINT[r])}}
    ctx.globalAlpha=k>.6?(1-k)/.4:1;for(let r=0;r<4;r++){const g=Math.min(1,Math.max(0,k*4.5-r*.55));if(g<=0||g>=1)continue;const x=r%2?W-g*W:g*W,y=BAR+(r+.5)*h;rect(Math.round(x)-4,Math.round(y-h/2+4),8,Math.round(h-8),C.gold);rect(Math.round(x)-2,Math.round(y-h/2+4),4,Math.round(h-8),PAINT[r])}
    for(let i=0;i<60;i++){const e=rnd2(i),y=BAR+e*(VY-BAR),q=k*4.5-e*2.2;if(q>.3)spot(rnd2(i+70)*W,y+Math.min(18,(q-.3)*14),i%3?2:4,i%4?PAINT[i%4]:WH)}ctx.globalAlpha=1},
  pulse(f,k){ // waves of light run over everyone, and flowers open where someone had fallen
    const o=f.on;for(let w=0;w<3;w++){const r=(k*1.5-w*.2)*170;if(r>0&&k<.9)for(let i=0;i<70;i++){const a=i/70*6.283;spot(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*.75,w?2:3,i%3?'#ffb3c7':WH)}}for(let i=0;i<30;i++){const p=(k*1.2+rnd2(i))%1;spot(o.x+(rnd2(i+5)-.5)*170,o.y+30-p*80,2,i%3?'#fff3c4':'#a7f070')}
    for(const a of f.to){const h=Math.round(120*Math.sin(Math.min(1,k*1.4)*3.1416));if(h>0){ctx.globalAlpha=.6;rect(Math.round(a.x)-6,Math.round(Math.max(BAR,a.y+6-h)),13,Math.round(Math.min(h,a.y+6-BAR)),'#fff3c4');ctx.globalAlpha=1}for(let i=0;i<8;i++){const b=i*.785;spot(a.x+Math.cos(b)*8*Math.min(1,k*2),a.y+4+Math.sin(b)*5*Math.min(1,k*2),4,i%2?'#ffb3c7':WH)}}},
  stasis(f,k){ // a clock face over the field whose hands stand still; everything under it is dimmed
    const cx=W/2,cy=(BAR+VY)/2-20,g=Math.min(1,k*8,(1-k)*8),R=92*g;ctx.globalAlpha=.16*g;rect(0,BAR,W,VY-BAR,'#5b4aa8');ctx.globalAlpha=.75*g;for(let i=0;i<110;i++){const a=i/110*6.283;spot(cx+Math.cos(a)*R,cy+Math.sin(a)*R,i%2?1:2,'#a89bff');if(i%2)spot(cx+Math.cos(a)*(R-7),cy+Math.sin(a)*(R-7),1,'#5b4aa8')}
    for(let i=0;i<12;i++){const a=i*.5236;for(let q=0;q<(i%3?4:8);q++)spot(cx+Math.cos(a)*(R-10-q),cy+Math.sin(a)*(R-10-q),i%3?1:2,WH)}for(const[a,l]of[[-1.9,48],[.35,66]])for(let q=0;q<l*g;q+=2)spot(cx+Math.cos(a)*q,cy+Math.sin(a)*q,2,q%6?'#d8d0ff':C.gold);spot(cx,cy,5,C.gold);ctx.globalAlpha=1},
  techne(f,k){ // four small wings around the Sage fire at every enemy, and a net of light closes over the allies
    const o=f.on,g=Math.min(1,k*4);for(let i=0;i<4;i++){const x=o.x+(i<2?-1:1)*(12+i%2*7)*g,y=o.y-10-(i%2?0:9)*g;spot(x,y,6,C.ink);spot(x,y,4,'#7fe3f5');spot(x,y,2,WH)}
    if(k>.2&&k<.75)f.to.forEach((t,j)=>{const i=j%4,x=o.x+(i<2?-1:1)*(12+i%2*7),y=o.y-10-(i%2?0:9),d=Math.hypot(t.x-x,t.y-y)||1,e=(k-.2)/.55,w=e<.5?2:1;for(let q=0;q<d;q+=2)spot(x+(t.x-x)*q/d,y+(t.y-y)*q/d,w,q%8<4?'#7fe3f5':WH);const r=3+e*8;for(let b=0;b<6;b++)spot(t.x+Math.cos(b*1.047)*r,t.y+Math.sin(b*1.047)*r,2,b%2?'#7fe3f5':WH)});
    for(const a of f.us)if(!a.dead)for(let i=0;i<6;i++){const p=i*1.047+.52,P=p+1.047,r=13;for(let q=0;q<7;q++){const e=q/7;if(k<.9)spot(a.x+(Math.cos(p)*(1-e)+Math.cos(P)*e)*r,a.y-2+(Math.sin(p)*(1-e)+Math.sin(P)*e)*r,1,q%3?'#7fe3f5':C.gold)}}},
  // ---- the level 90 passives ----
  divine(f,k){ // golden glass around the Paladin stops the hit and breaks
    const o=f.on;if(o.dead)return;for(let i=0;i<28;i++){const a=i/28*6.283,q=13+(k>.35?(k-.35)*26*(.6+rnd2(i)):0);spot(o.x+Math.cos(a)*q,o.y-2+Math.sin(a)*q+(k>.35?(k-.35)**2*24:0),k<.35?4:k<.7?3:2,i%3?C.gold:WH)}if(k<.35)for(let i=-5;i<=5;i++){spot(o.x+i,o.y-2,2,WH);spot(o.x,o.y-2+i,2,WH)}},
  arts(f,k){for(let i=0;i<9;i++){const q=Math.min(1,Math.max(0,k*1.6-i*.06));if(q>0&&q<1)spot(f.from.x+(f.on.x-f.from.x)*q+Math.sin(q*9+i)*4,f.from.y-4+(f.on.y-f.from.y)*q,i<3?4:2,i%2?'#5b2a8c':'#e5484d')}}, // the broken night flies back to the Dark Knight
  locked(f,k){ // a crosshair closes on the target
    const o=f.on,r=6+Math.max(0,1-k*3)*16,x=Math.round(o.x),y=Math.round(o.y);for(let i=0;i<24;i++){const a=i/24*6.283+k*2;if(i%6>1)spot(x+Math.cos(a)*r,y+Math.sin(a)*r,2,'#ff5a5f')}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(let i=2;i<6;i++)spot(x+a*(r+i-2),y+b*(r+i-2),2,i%2?WH:'#ff5a5f')},
  thirdeye(f,k){ // an eye opens over the Monk, and its light goes to the ally it helps
    const o=f.from;if(o.dead)return;const x=Math.round(o.x),y=Math.max(BAR+5,Math.round(o.y)-22),h=Math.round(3*Math.sin(Math.min(1,k*1.3)*3.1416));for(let i=-6;i<=6;i++){const w=Math.round(h*Math.sqrt(1-i*i/40));rect(x+i,y-w-1,1,w*2+3,C.ink);if(w>0)rect(x+i,y-w,1,w*2+1,WH)}if(h>0)spot(x,y,3,'#8a5cff');
    for(let i=0;i<6;i++){const q=k*1.7-i*.06;if(q>0&&q<1)spot(x+(f.on.x-x)*q,y+(f.on.y-6-y)*q,i<2?3:2,i%2?'#8a5cff':'#73eff7')}},
  corpse(f,k){const g=Math.min(1,k*2.5);for(let i=0;i<22;i++){const a=i/22*6.283+.3,q=f.r*g*(.55+rnd2(i)*.5);spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,Math.max(1,Math.round(5*(1-k))),i%3?'#3fd6a0':i%2?'#c9ffe9':'#1f5f5b')}if(k<.4)spot(f.x,f.y,Math.round(12*(1-k*2)),'#c9ffe9')}, // a soul green burst out of the fallen
  pitch(f,k){const o=f.on;if(o.dead)return;for(let i=0;i<30;i++){const a=i/30*6.283,q=8+k*26;spot(o.x+Math.cos(a)*q,o.y-4+Math.sin(a)*q*.7,k<.5?2:1,i%3?'#a7f070':C.gold)}for(let i=0;i<3;i++)note(Math.round(o.x-12+i*10),Math.round(o.y-14-k*12-(i%2)*4),['#a7f070',C.gold,'#73eff7'][i])},
  powder(f,k){for(let i=0;i<12;i++){const a=i*.5236,q=3+f.r*Math.min(1,k*2)*(.7+rnd2(i)*.4);spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,k<.4?4:k<.7?3:1,i%3?'#ff9d4d':i%2?C.gold:'#5d5148')}},
  swift(f,k){ // three lights shoot in and circle the Black Mage
    const o=f.on;if(o.dead)return;for(let b=0;b<3;b++)for(let i=0;i<9;i++){const a=b*2.094+k*9-i*.12,q=12+Math.max(0,1-k*2.5)*30;spot(o.x+Math.cos(a)*q,o.y-4+Math.sin(a)*q*.7,i<2?4:i<5?3:1,i<2?WH:i%2?'#b77dff':'#5b2a8c')}},
  reread(f,k){ // the pages turn back
    const o=f.on;if(o.dead)return;const x=Math.round(o.x),y=Math.max(BAR+7,Math.round(o.y)-23);ctx.globalAlpha=k>.75?(1-k)*4:1;rect(x-10,y-5,21,11,C.ink);rect(x-9,y-4,19,9,'#38b764');rect(x-8,y-5,17,8,'#fff3dc');rect(x,y-5,1,9,'#c8a878');const w=Math.round(Math.cos(k*14)*7);rect(Math.min(x,x-w),y-6,Math.abs(w)+1,7,WH);
    for(let i=0;i<14;i++){const a=-k*8-i*.3;spot(x+Math.cos(a)*14,y+Math.sin(a)*10,i<3?3:1,i<3?C.gold:'#c8fff0')}ctx.globalAlpha=1},
  seam(f,k){const o=f.on;if(o.dead)return;for(const d of[0,3.1416])for(let i=0;i<20*Math.min(1,k*3);i++){const a=d+i*.3+k*5;spot(o.x+Math.cos(a)*(6+i*.7),o.y+8-i*1.5+Math.sin(a)*3,k<.6?3:2,i%3?'#7fe3f5':WH)}}, // two streams wind up around the Sage
  phoenix(f,k){ // a burning bird rises over the fallen team, and feathers of fire come down on everyone
    const y=Math.max(BAR+34,f.y-10-k*46),x=f.x,s=Math.min(1,k*4),b=Math.sin(k*20)*5;ctx.globalAlpha=k>.75?(1-k)*4:1;
    for(const[g,c]of[[4,'#b13e53'],[2,'#ff7a3d'],[0,'#ffcd75'],[-2,'#fff3c4']]){for(const d of[-1,1])for(let i=0;i<34;i+=1.5){const h=(9-i*.2+g)*s;if(h>0)rect(Math.round(x+d*i*s),Math.round(y-Math.sin(i/34*2.6)*(15+b)*s-h/2),2,Math.round(h),c)}
      for(let i=0;i<26;i+=1.5)spot(x+Math.sin(i*.35+k*12)*i*.16,y+4+i*s,Math.max(1,Math.round(7+g-i*.22)),c);spot(x,y-9*s,Math.max(1,7+g),c)}
    rect(Math.round(x)-1,Math.round(y-13),3,2,C.ink);
    for(let i=0;i<40;i++){const p=(k*1.3+rnd2(i))%1;spot(x-90+rnd2(i+50)*180,y-10+p*90,p<.5?3:2,FIRE_PAL[1+i%3])}
    for(const o of f.on)if(!o.dead&&k>.2){const h=Math.round(30*Math.sin(Math.min(1,(k-.2)/.6)*3.1416));for(let i=0;i<6;i++)rect(Math.round(o.x-8+i*3),Math.round(o.y+6-h*(.6+rnd2(i)*.4)),2,Math.max(1,Math.round(h*(.6+rnd2(i)*.4))),i%2?'#ff9d4d':'#ffcd75')}ctx.globalAlpha=1},
  aquaveil(f,k){ // water shoots up around the ally in two streams and closes over their head as a dome
    const o=f.on;if(o.dead)return;const x=o.x,y=o.y-2;ctx.globalAlpha=k>.75?(1-k)*4:1;const n=Math.round(44*Math.min(1,k*2.2));
    for(const d of[0,3.1416])for(let i=0;i<n;i++){const q=i/44,a=d+q*8+k*4,r=15*Math.cos(q*1.45);spot(x+Math.cos(a)*r,y+11-q*30+Math.sin(a)*r*.35,i>n-3?4:3,i>n-3?WH:i%3?'#3a7fd5':'#73c7ff')}
    if(k>.4){const g=Math.min(1,(k-.4)*4);for(let i=0;i<36;i++){const a=-3.1416*(i/35);spot(x+Math.cos(a)*15,y+8+Math.sin(a)*24*g,2,i%5?'#73c7ff':WH)}for(let i=0;i<4;i++)spot(x-7+i,y-6-i*2,2,WH)}
    for(let i=0;i<14;i++){const a=i*.449,q=k*1.5;if(q<1)spot(x+Math.cos(a)*(8+q*18),y+9-Math.sin(q*3.1416)*(8+rnd2(i)*10),q<.6?3:2,i%2?'#c9f0ff':'#41a6f6')}ctx.globalAlpha=1},
  bookfair(f,k){ // a striped stall opens over the Scholar, and a book flies from it to every ally
    const o=f.on;if(o.dead)return;const g=Math.min(1,k*6),x=Math.round(o.x),y=Math.max(BAR+24,Math.round(o.y)-15),w=Math.round(18*g);ctx.globalAlpha=k>.8?(1-k)*5:1;
    rect(x-w-1,y-15,w*2+3,11,C.ink);for(let i=-w;i<=w;i++){const c=Math.floor((i+20)/5)%2?'#e5484d':'#fff3dc';rect(x+i,y-14,1,7+(Math.abs((i+20)%5-2)<2?2:0),c)}rect(x-w,y-5,2,12,'#8d5a3b');rect(x+w-1,y-5,2,12,'#8d5a3b');rect(x-w-1,y+5,w*2+3,5,C.ink);rect(x-w,y+6,w*2+1,3,'#b57b58');
    if(g===1)for(let i=0;i<8;i++){const h=5+(i*3)%4;rect(x-14+i*4,y+5-h,3,h,['#41a6f6','#e5484d',C.gold,'#38b764'][i%4]);rect(x-14+i*4,y+7-h,3,1,WH)}
    f.to.forEach((a,i)=>{const q=Math.min(1,Math.max(0,(k-.15-i*.03)*2.2));if(q<=0||a.dead)return;const X=Math.round(x+(a.x-x)*q),Y=Math.max(BAR+5,Math.round(y+(a.y-16-y)*q-Math.sin(q*3.1416)*20)),v=q<1&&Math.floor(k*26+i)%2?2:4;
      rect(X-v-1,Y-3,v*2+3,7,C.ink);rect(X-v,Y-2,v*2+1,5,['#41a6f6','#e5484d',C.gold,'#38b764'][i%4]);rect(X-v+1,Y-2,v*2-1,4,'#fff3dc');rect(X,Y-2,1,5,'#c8a878');
      if(q===1)for(let j=0;j<8;j++){const e=j*.785-k*9;spot(a.x+Math.cos(e)*11,a.y-3+Math.sin(e)*11,j?1:3,j%2?C.gold:'#c8fff0')}});ctx.globalAlpha=1}, // a clock hand runs backwards around everyone it reaches
  panhaima(f,k){ // light flies to every ally at once and stands around them as a shield of six sides
    const o=f.on;if(o.dead)return;if(k<.3){const q=k/.3;for(let i=0;i<6;i++){const e=Math.max(0,q-i*.06);spot(f.from.x+(o.x-f.from.x)*e,f.from.y-6+(o.y-f.from.y)*e-Math.sin(e*3.1416)*16,5-(i>>1),i<2?WH:'#7fe3f5')}return}
    const q=(k-.3)/.7,r=13+Math.max(0,.25-q)*30;ctx.globalAlpha=q>.6?(1-q)/.4:1;const P=i=>[o.x+Math.sin(i*1.0472)*r,o.y-3-Math.cos(i*1.0472)*r];
    for(let i=0;i<6;i++){const[x,y]=P(i),[X,Y]=P(i+1);for(let e=0;e<1;e+=.07)spot(x+(X-x)*e,y+(Y-y)*e,3,C.ink);for(let e=0;e<1;e+=.07)spot(x+(X-x)*e,y+(Y-y)*e,2,Math.abs(e+i-q*9)<.5?WH:'#7fe3f5');spot(x,y,4,'#c8fff0')}
    for(let i=0;i<5;i++)spot(o.x-6+i*2.5,o.y+2-i*3,2,WH);ctx.globalAlpha=1},
  binge(f,k){ // three books shoot up out of the Summoner's hands, open, and a page of light flies off each
    const o=f.on;if(o.dead)return;ctx.globalAlpha=k>.8?(1-k)*5:1;f.c.forEach((c,i)=>{const q=Math.min(1,Math.max(0,k*4-i*.5)),a=-1.57+(i-1)*.85,x=Math.round(o.x+Math.cos(a)*23*q),y=Math.max(BAR+9,Math.round(o.y-4+Math.sin(a)*25*q-Math.sin(k*9+i))),w=k>.2+i*.12?8:3;if(!q)return;
      rect(x-w-1,y-5,w*2+3,11,C.ink);rect(x-w,y-4,w*2+1,9,c);rect(x-w+1,y-5,w*2-1,8,'#fff3dc');rect(x,y-5,1,9,'#c8a878');if(w>3)for(let l=0;l<3;l++){rect(x-w+2,y-3+l*2,4,1,'#a08a78');rect(x+3,y-3+l*2,4,1,'#a08a78')}
      for(let j=0;j<7;j++){const p=(k*2.4+j/7+i*.2)%1;spot(x+Math.cos(j*2.4)*(3+p*10),y-6-p*14,p<.5?2:1,j%2?c:WH)}});ctx.globalAlpha=1},
  deus(f,k){ // a rose of blades: eight thrusts out of the middle, a red ring, and petals that drift away
    const g=Math.min(1,k*3.5),w=1-k;for(let i=0;i<48;i++){const a=i/48*6.283;for(const[e,c]of[[0,'#8a1c2b'],[3,'#ff5a7a'],[6,WH]]){const r=(f.r+3)*g-e;if(r>0)spot(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,Math.max(1,Math.round(4*w)),c)}}
    if(k<.7)for(let b=0;b<8;b++){const a=b*.7854+.39,m=f.r*(b%2?.75:1)*Math.min(1,k*6);for(let q=k*f.r*.8;q<m;q+=1.5){const v=Math.max(1,Math.round((1-q/f.r)*7*(1-k)));spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,v+1,'#e5484d');spot(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q,Math.max(1,v-1),WH)}}
    for(let i=0;i<22;i++){const a=i*2.4,q=f.r*(.3+rnd2(i)*.9)*Math.min(1,k*2),X=f.x+Math.cos(a+k)*q,Y=f.y+Math.sin(a+k)*q+k*k*8;spot(X,Y,k<.7?3:2,i%2?'#ff5a7a':'#b13e53');spot(X,Y-1,1,'#ffb3c6')}},
  framed(f,k){ // a golden frame drops around the Pictomancer, the paint inside shines, and three stars pop
    const o=f.on;if(o.dead)return;const x=Math.round(o.x),y=Math.round(o.y)-3-Math.round(Math.max(0,1-k*5)*24),s=13;ctx.globalAlpha=k>.75?(1-k)*4:1;
    if(y-s-3>BAR)for(const[g,c]of[[4,C.ink],[3,'#c8793c'],[2,C.gold],[1,'#fff3c4'],[0,C.ink]]){rect(x-s-g,y-s-g,s*2+g*2+1,1,c);rect(x-s-g,y+s+g,s*2+g*2+1,1,c);rect(x-s-g,y-s-g,1,s*2+g*2+1,c);rect(x+s+g,y-s-g,1,s*2+g*2+1,c)}
    if(k>.2)for(let i=0;i<16;i++){const p=(k*1.6+i/16)%1;spot(x-s+2+(i*7)%(s*2-3),y+s-2-p*(s*2-4),2,PAINT[i%4])}
    for(let i=0;i<3;i++){const q=k*5-1.2-i*.5;if(q<=0)continue;const X=x-14+i*14,Y=Math.max(BAR+7,y-s-9-(i===1?4:0)),m=q<.6?6:4;for(let d=-m;d<=m;d++){const v=Math.max(1,3-Math.round(Math.abs(d)*3/m));rect(X+d,Y-(v>>1),1,v,C.gold);rect(X-(v>>1),Y+d,v,1,C.gold)}spot(X,Y,3,WH)}ctx.globalAlpha=1},
  tuned(f,k){ // a tuning fork rings over the Bard
    const o=f.on;if(o.dead)return;const x=Math.round(o.x)+(k<.7?Math.round(Math.sin(k*90)):0),y=Math.max(BAR+17,Math.round(o.y)-26);ctx.globalAlpha=k>.75?(1-k)*4:1;
    for(const[g,c]of[[1,C.ink],[0,C.gold]]){rect(x-6-g,y-14-g,3+g*2,16+g*2,c);rect(x+4-g,y-14-g,3+g*2,16+g*2,c);rect(x-6-g,y+1-g,13+g*2,3+g*2,c);rect(x-1-g,y+3-g,3+g*2,9+g*2,c)}rect(x-6,y-14,1,16,'#fff3c4');rect(x+4,y-14,1,16,'#fff3c4');
    for(let b=0;b<3;b++){const q=(k*2+b/3)%1,r=10+q*24;for(const d of[0,3.1416])for(let i=-5;i<=5;i++)spot(x+Math.cos(d+i*.13)*r,y-7+Math.sin(d+i*.13)*r,q<.5?2:1,b%2?'#a7f070':'#73eff7')}
    for(let i=0;i<3;i++)note(x-16+i*15,Math.round(y+8-((k*1.3+i*.3)%1)*22),['#ff8fd8','#a7f070','#73eff7'][i]);ctx.globalAlpha=1},
  dismantle(f,k){ // a wrench turns on the enemy, and bolts and plates fly off
    const o=f.on,x=o.x,y=o.y-2,a=-1+Math.min(1,k*2.2)*2.6;ctx.globalAlpha=k>.7?(1-k)/.3:1;for(const[g,c]of[[2,C.ink],[0,'#c2c3c7']]){for(let q=4;q<25;q+=2)spot(x+Math.cos(a)*q,y+Math.sin(a)*q,4+g,c);for(const d of[-.75,-.35,.35,.75])spot(x+Math.cos(a+d)*6,y+Math.sin(a+d)*6,4+g,c)}for(let q=8;q<23;q+=3)spot(x+Math.cos(a)*q,y+Math.sin(a)*q,1,WH);
    if(k>.2)for(let i=0;i<12;i++){const b=i*.524+.2,q=(k-.2)*40*(.6+rnd2(i)*.6),X=x+Math.cos(b)*q,Y=y+Math.sin(b)*q+(k-.2)**2*30;spot(X,Y,i%3?3:5,C.ink);spot(X,Y,i%3?2:3,i%2?'#ff9d4d':'#94b0c2')}ctx.globalAlpha=1},
  stretch(f,k){ // ribbons bend from side to side around the Dancer
    const o=f.on;if(o.dead)return;ctx.globalAlpha=k>.7?(1-k)/.3:1;const w=Math.sin(k*9)*12;for(const d of[-1,1])for(let i=0;i<24*Math.min(1,k*3);i++){const q=i/24;spot(o.x+d*(9+Math.sin(q*3.1416)*7)+w*q*q,o.y+8-q*36,i>19?3:2,i%5?(d>0?'#ff6f91':C.gold):WH)}
    for(let i=0;i<10;i++){const p=(k*1.6+i/10)%1;rect(Math.round(o.x-16+i*3.4),Math.round(o.y+7-p*28),1,4,i%2?'#ffb3c6':'#73eff7')}ctx.globalAlpha=1},
  reload(f,k){ // a revolver drum spins over the Gunbreaker while cartridges drop into it
    const o=f.on;if(o.dead)return;const x=Math.round(o.x),y=Math.max(BAR+14,Math.round(o.y)-26),t=Math.min(1,k*1.4)*6;ctx.globalAlpha=k>.8?(1-k)*5:1;for(let j=-11;j<=11;j++){const w=Math.round(Math.sqrt(128-j*j));rect(x-w,y+j,w*2+1,1,C.ink)}for(let j=-10;j<=10;j++){const w=Math.round(Math.sqrt(104-j*j));rect(x-w,y+j,w*2+1,1,j<-4?'#c2c3c7':'#94b0c2')}
    for(let i=0;i<6;i++){const a=i*1.047+k*k*14,X=x+Math.cos(a)*6,Y=y+Math.sin(a)*6;spot(X,Y,5,C.ink);if(i<t){spot(X,Y,4,C.gold);spot(X,Y,2,'#fff3c4')}}spot(x,y,3,C.ink);
    for(let i=0;i<8;i++){const a=i*.785,q=13+k*14;if(k>.55)spot(x+Math.cos(a)*q,y+Math.sin(a)*q,2,i%2?C.gold:WH)}ctx.globalAlpha=1},
});
const ringAt=(x,y,r,c)=>{for(let i=0;i<r*5;i++){const a=i/(r*5)*6.283+T*9;spot(x+Math.cos(a)*r,y+Math.sin(a)*r,1,i%4?c:WH)}};
