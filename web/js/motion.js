// ---- how fighters move: steps, weapon swings, casting, being hit and falling. Only pictures: nothing here changes a fight, and it never uses Math.random ----
// It watches the fighters from frame to frame and remembers what it needs in MOVES. V is a clock that runs in real time, so a swing takes equally long at any game speed.
let V=0;const MOVES=new WeakMap(),moveClock=dt=>{if(!paused)V+=dt};
const ROOM_FOR=6,HS=14+ROOM_FOR*2,SWING=.3,CASTING=.5,FALL=.55; // a hero's 14x14 picture with room around it for the weapon
// The part of each hero's picture that is the weapon: which rectangles of HERO_ART it is made of (from, to), how it is used, where the hand is, and the side it is on.
const HELD={
  axe:{part:[[0,10]],how:'chop',hand:[10,9]},paladin:{part:[[3,6]],how:'chop',hand:[11,10]},darkknight:{part:[[0,4]],how:'chop',hand:[10,10]},
  gunbreaker:{part:[[0,5]],how:'chop',hand:[11,10]},reaper:{part:[[0,1],[18,26]],how:'chop',hand:[10,8]},ninja:{part:[[15,20]],how:'chop',hand:[11,10]},
  dragoon:{part:[[0,4]],how:'thrust',hand:[12,9]},redmage:{part:[[0,5]],how:'thrust',hand:[12,8]},monk:{part:[[9,11],[11,13]],how:'punch',hand:[7,8]},
  elf:{part:[[0,8]],how:'shoot',hand:[7,7],left:true},machinist:{part:[[0,4]],how:'shoot',hand:[7,7],left:true},falconer:{part:[[10,16]],how:'shoot',hand:[7,7],left:true},
  dancer:{part:[[18,32]],how:'spin',hand:[7,7]},mage:{part:[[0,3]],how:'raise',hand:[11,9]},whitemage:{part:[[0,3]],how:'raise',hand:[12,9]},
  scholar:{part:[[13,16]],how:'raise',hand:[3,9],left:true},summoner:{part:[[15,17]],how:'raise',hand:[11,7]},astrologian:{part:[[0,8]],how:'raise',hand:[11,5]},
  sage:{part:[[0,12]],how:'raise',hand:[7,7]},pictomancer:{part:[[0,4]],how:'chop',hand:[12,9]}};
const newCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function layer(i,out,keep){ // the rectangles of hero i for which keep(number) is true, as a picture
  const c=newCanvas(HS,HS),g=c.getContext('2d');let n=0;const put=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x+ROOM_FOR,y+ROOM_FOR,w,h)};
  HEROES[i].draw((x,y,w,h,k)=>{if(keep(n++))put(x,y,w,h,k)},(x,y,w,h,k)=>{if(keep(n++)){put(x-1,y-1,w+2,h+2,C.ink);put(x,y,w,h,k)}},out);return c}
const LOOKS={};
function looks(i,out=false){ // body and weapon apart, and where the two feet meet
  const key=i+(out?'+':'');if(LOOKS[key])return LOOKS[key];
  const H=HELD[HEROES[i].id],inside=(n,[a,b])=>n>=a&&n<b,body=layer(i,out,n=>!H.part.some(p=>inside(n,p))),d=body.getContext('2d').getImageData(0,ROOM_FOR+12,HS,1).data;
  let a=HS,b=0;for(let x=0;x<HS;x++)if(d[x*4+3]){a=Math.min(a,x);b=x}
  return LOOKS[key]={H,body,mid:(a+b+1)>>1,arms:H.how==='punch'?H.part.map(p=>layer(i,out,n=>inside(n,p))):[layer(i,out,n=>H.part.some(p=>inside(n,p)))],whole:layer(i,out,()=>true)}}
const WHITES=new Map(),DUSTS=new Map();
function white(img){let c=WHITES.get(img);if(!c){c=newCanvas(img.width,img.height);const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);WHITES.set(img,c)}return c}
function dust(img,step){ // the same picture with more and more of its pixels gone, step 1 to 4
  let l=DUSTS.get(img);if(!l){l=[1,2,3,4].map(s=>{const c=newCanvas(img.width,img.height),g=c.getContext('2d');g.drawImage(img,0,0);for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(rnd2(x*7+y*131)<s/5)g.clearRect(x,y,2,2);return c});DUSTS.set(img,l)}return l[step-1]}
const moves=o=>{let m=MOVES.get(o);if(!m)MOVES.set(o,m={x:o.x,y:o.y,way:0,hp:o.hp,struck:-9,swing:-9,cast:-9,castAt:o.castAt,anim:0,cdT:o.cdT,flip:false,n:0,fall:-9});return m};
function watch(o){ // what happened to this fighter since the last frame
  const m=moves(o),d=Math.hypot(o.x-m.x,o.y-m.y);m.way+=d;m.on=d>.02;m.x=o.x;m.y=o.y;
  if(o.hp<m.hp-.01&&o.hit>0&&V-m.struck>.3)m.struck=V;m.hp=o.hp; // no more than about three flashes a second
  if(o.img){if(o.cdT>m.cdT+.2&&(o.fought||o.y>VY-8))m.swing=V;m.cdT=o.cdT}
  else{if(o.anim>m.anim+.02){m.swing=V;m.n++}m.anim=o.anim;if(o.castAt!==m.castAt){m.castAt=o.castAt;m.cast=V;m.swing=-9}}
  return m}
const quick=(k,a,b)=>{const p=Math.min(1,Math.max(0,(k-a)/(b-a)));return p*p*(3-2*p)};
// Draws a picture in two parts: the feet below row `cut`, which take turns in lifting, and the rest on top. sink: how far the upper part goes down.
function stepping(img,x,y,cut,mid,step,sink=0){
  const w=img.width,h=img.height,n=h-cut;
  ctx.drawImage(img,0,cut,mid,n,x,y+cut-(step===1?1:0),mid,n);ctx.drawImage(img,mid,cut,w-mid,n,x+mid,y+cut-(step===2?1:0),w-mid,n);
  ctx.drawImage(img,0,0,w,cut,x,y+sink-(step?1:0),w,cut)}
const stepOf=m=>m.on?[1,0,2,0][Math.floor(m.way/3)%4]:0;
const breath=n=>Math.sin(V*2.6+n*1.7)>.35?1:0;
function arm(img,x,y,[hx,hy],turn,ox=0,oy=0){ctx.save();ctx.translate(x+hx+ox,y+hy+oy);ctx.rotate(turn);ctx.drawImage(img,-hx-ROOM_FOR,-hy-ROOM_FOR);ctx.restore()}
function drawFighter(u,x,y,out){ // x, y: the top left corner of its 14x14 picture
  const m=watch(u),{H,body,mid,arms}=looks(u.hero,out),t=u.face&&!u.face.dead?u.face:null,dx=t?t.x-u.x:0;
  if(t&&Math.abs(dx)>5)m.flip=dx<0!==!!H.left;
  const f=m.flip?-1:1,s=(V-m.swing)/SWING,c=(V-m.cast)/CASTING,d=t?dist(u,t)||1:1,tx=t?dx/d:0,ty=t?(t.y-u.y)/d:-1;
  const ready=t&&!u.moving&&u.cdT>0&&u.cdT<.3&&s>1?quick(.3-u.cdT,0,.25):0,hit=s<1?quick(s,0,.18)*(1-quick(s,.45,1)):0; // drawing back, and following through
  const back=H.how==='shoot'?hit*2:ready*1.5-hit*3,bx=Math.round(-tx*back),by=Math.round(-ty*back);
  const up=Math.atan2(tx*f,-ty),step=stepOf(m),sink=step||s<1||c<1?0:breath(u.hero);let turn=0,ox=0,oy=0,front=false;
  if(H.how==='chop'){turn=s<1?(s<.18?up-1.5+quick(s,0,.18)*2.9:(up+1.4)*(1-quick(s,.45,1))):(up-1.5)*ready;front=s<.7}
  else if(H.how==='thrust'){const aim=Math.max(ready,hit);turn=up*aim;ox=(hit*7-ready*3)*Math.sin(up);oy=-(hit*7-ready*3)*Math.cos(up);front=s<.7}
  else if(H.how==='shoot'){turn=t&&!u.moving?(H.left?1:-1)*(Math.PI/2)+(H.left?up-Math.PI:up)*1:0;if(H.left)turn=t&&!u.moving?up+Math.PI/2:0}
  else if(H.how==='raise')oy=-Math.round(4*(c<1?Math.sin(Math.min(1,c*1.3)*Math.PI):hit*.6+ready*.5));
  if(c<1&&H.how!=='raise'&&H.how!=='punch'){oy-=Math.round(Math.sin(c*Math.PI)*3);turn*=c}
  const jump=c<1?Math.round(Math.sin(c*Math.PI)*2):0;
  if(c<1){const r=5+quick(c,0,.6)*9;ctx.globalAlpha=1-quick(c,.6,1);for(let i=0;i<20;i++){const a=i/20*6.283+V*5;rect(Math.round(u.x+Math.cos(a)*r),Math.round(u.y+6+Math.sin(a)*r*.4),i%4?1:2,1,i%4?castColor(u):WH)}ctx.globalAlpha=1}
  ctx.save();ctx.translate(x+7+bx,y+by-jump);
  let g=f;if(H.how==='spin'&&s<1){const q=Math.floor(s*6)%4;g=f*(q===1||q===2?-1:1);if(q%2)ctx.scale(.55,1)}ctx.scale(g,1);ctx.translate(-7,0);
  const lit=V-m.struck<.08,B=lit?white(body):body,A=arms.map(a=>lit?white(a):a),lift=sink-(step?1:0);
  const weapons=()=>{
    if(H.how==='punch')A.forEach((a,i)=>{const on=s<1&&m.n%2===i?hit*7:0,q=ready*(m.n%2!==i)*2;ctx.drawImage(a,Math.round(-ROOM_FOR+(on-q)*Math.sin(up)),Math.round(-ROOM_FOR+lift-(on-q)*Math.cos(up)))});
    else arm(A[0],0,lift,H.hand,turn,Math.round(ox),Math.round(oy))};
  if(!front&&H.how!=='punch'&&!H.left)weapons();stepping(B,-ROOM_FOR,-ROOM_FOR,ROOM_FOR+11,mid,step,sink);if(front||H.how==='punch'||H.left)weapons();
  if(H.how==='chop'&&s<.42){const a0=up-1.5,a1=a0+2.9*quick(s,0,.18),r=13,n=Math.ceil((a1-a0)*r);for(let i=Math.floor(n*quick(s,.12,.42));i<n;i++){const a=a0+i/r,p=i/n;rect(Math.round(H.hand[0]-1+Math.sin(a)*r),Math.round(H.hand[1]-1-Math.cos(a)*r),p>.4?2:1,p>.4?2:1,p>.5?WH:'#94b0c2')}} // the trail of the blade
  if(H.how==='raise'&&(c<.8||s<.5)){const[a,b]=[H.hand[0]+.5,oy-1];rect(Math.round(a),b-3,1,5,WH);rect(Math.round(a)-2,b-1,5,1,WH)}
  ctx.restore();
  if(H.how==='shoot'&&s<.25&&H!==HELD.elf){const q=11;spot(u.x+tx*q,u.y-2+ty*q,5,'#ff9d4d');spot(u.x+tx*q,u.y-2+ty*q,3,WH)}}
const JOB_LIGHT={tank:'#94b0c2',melee:'#ff9d4d',ranged:'#ffcd75',caster:'#b77dff',healer:'#a7f070'},castColor=u=>JOB_LIGHT[jobOf(u)]||C.gold;
function drawFoe(f,x,y,w,h){ // x, y: its middle
  const m=watch(f),s=(V-m.swing)/(f.boss?.45:.28),I=V-m.struck<.07?white(f.img):f.img,t=s<1||f.cdT<.3?nearest(f,units):null,n=h>=24?5:h>=17?4:3;
  let ox=0,oy=0;const d=t?dist(f,t)||1:1,near=t&&d<(f.range||12)+(f.r||4)+8,far=f.boss?6:4;
  if(s<1&&t){const q=f.shot?-2*(1-s):far*Math.sin(Math.min(1,s*1.4)*Math.PI);ox=(t.x-f.x)/d*q;oy=(t.y-f.y)/d*q}
  else if(near&&f.fought&&f.cdT<.3&&!(f.stunT>0)){const q=(f.boss?3:2)*quick(.3-f.cdT,0,.25);ox=-(t.x-f.x)/d*q;oy=-(t.y-f.y)/d*q}
  const r=(V-m.struck)/.18;if(r<1&&!f.boss)oy-=2*(1-r); // hits push them back a little
  ox=Math.round(ox);oy=Math.round(oy);
  if(f.fly)ctx.drawImage(I,x-(w>>1)+ox,y-(h>>1)+oy+Math.round(Math.sin(T*3+f.maxhp+x*.05)*1.5));
  else stepping(I,x-(w>>1)+ox,y-(h>>1)+oy,h-n,w>>1,stepOf(m))}
// The fallen. Enemies are thrown back, tip over and crumble; heroes drop and stay where they fell until they are back on their feet.
let falls=[],there=[];
function drawFallen(){
  for(const f of there)if(f.dead&&falls.length<60)falls.push({img:f.img,x:f.x,y:f.y,at:V,boss:!!f.boss,d:rnd2(f.x+f.y)<.5?-1:1});
  there=phase==='battle'?foes.filter(f=>!f.dead):[];falls=falls.filter(q=>V-q.at<(q.boss?1.1:FALL));
  for(const q of falls){const k=(V-q.at)/(q.boss?1.1:FALL),w=q.img.width,h=q.img.height,I=k<.16||(q.boss&&k<.5&&Math.floor(k*24)%2)?white(q.img):k>.5?dust(q.img,Math.min(4,1+Math.floor((k-.5)*8))):q.img;
    const p=quick(k,0,.45),tip=q.boss?0:Math.round(p*3)/3*Math.PI/2*q.d,x=Math.round(q.x)+(q.boss&&k<.5?Math.floor(k*50)%2*2-1:0),y=Math.round(q.y-p*(q.boss?0:7)-(q.boss?0:Math.sin(p*Math.PI)*5));
    rect(x-(w>>1)+2,Math.round(q.y)+(h>>1)-1,w-4,2,map().shade);ctx.save();ctx.translate(x,y+(h>>1));ctx.rotate(tip);ctx.drawImage(I,-(w>>1),-h+(tip?w>>2:0));ctx.restore();
    if(k>.5)for(let i=0;i<(q.boss?26:6);i++)spot(x+(rnd2(i+q.x)-.5)*w,y+(h>>1)-3-rnd2(i+9)*h*.6-(k-.5)*24,i%3?1:2,i%2?'#d8dee9':'#94b0c2')}
  if(phase==='battle')for(const u of units){const m=moves(u);if(!u.dead){m.fall=-9;continue}if(m.fall<0)m.fall=V;
    const k=Math.min(1,(V-m.fall)/.45),x=Math.round(u.x),y=Math.round(u.y),I=k<.2?white(looks(u.hero).whole):looks(u.hero).whole,d=m.flip?1:-1;
    rect(x-7,y+5,14,2,map().shade);ctx.save();ctx.globalAlpha=k<1?1:.75;ctx.translate(x,y+4-Math.round(Math.sin(Math.min(1,k*1.6)*Math.PI)*4));ctx.rotate(Math.round(quick(k,.1,.7)*3)/3*Math.PI/2*d);ctx.drawImage(I,-(HS>>1),-HS+ROOM_FOR+1+Math.round(quick(k,.1,.7)*5));ctx.restore();
    const g=(V-m.fall-.3)/1.1;if(g>0&&g<1){ctx.globalAlpha=(1-g)*.8;const a=x+Math.round(Math.sin(g*9)*2),b=Math.round(y-4-g*20);rect(a-2,b-2,5,5,WH);rect(a-1,b-3,3,7,WH);rect(a-1,b,1,1,C.ink);rect(a+1,b,1,1,C.ink);ctx.globalAlpha=1}}} // a small ghost rises
function drawResting(i,x,y,n){const{body,arms,mid}=looks(i),b=breath(n);for(const a of arms)if(!HELD[HEROES[i].id].left)ctx.drawImage(a,x-ROOM_FOR,y-ROOM_FOR+b);stepping(body,x-ROOM_FOR,y-ROOM_FOR,ROOM_FOR+11,mid,0,b);for(const a of arms)if(HELD[HEROES[i].id].left||arms.length>1)ctx.drawImage(a,x-ROOM_FOR,y-ROOM_FOR+b)} // waiting on its square
let lively=true; // off: the old, still pictures
