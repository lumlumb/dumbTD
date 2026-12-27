// ---- maps: one per stage of 10 rounds ----
// Each map has its own ground and square colors. `light` maps get a dark outline on loose text and effects, so they show on pale ground.
const WHITE='#f4f8ff';
// MAPS comes from game/stages.py.
const mapAt=r=>MAPS.reduce((a,m,i)=>r>=m.from?i:a,0);
const FIRE={x:W/2,y:H-9}; // where the campfire's flames stand
const fieldTop=BAR,zoneTop=Math.min(...spots.map(c=>c.y))-8; // zoneTop: where the squares' patch of ground begins
MAPS.forEach(M=>{
  const bg=M.img=document.createElement('canvas');bg.width=W;bg.height=H;
  const g=bg.getContext('2d'),vy=H-VILL;
  let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647},int=n=>Math.floor(rnd()*n);
  const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},ob=(x,y,w,h,c)=>{R(x-1,y-1,w+2,h+2,C.ink);R(x,y,w,h,c)};
  const oval=(x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-j*j/((ry+.5)*(ry+.5))));R(x-w,y+j,w*2+1,1,c)}};
  const scatter=(n,f,top=fieldTop,end=vy)=>{for(let i=0;i<n;i++)f(int(W),top+int(end-top))};
  // worn, trampled ground with a ragged edge, so the squares sit in the land and not on a panel
  const worn=c=>{for(let x=0;x<W;x+=2){const y=zoneTop-3+Math.round(Math.sin(x*.09)*2+rnd()*3);R(x,y,2,vy-y,c)}};
  const GROUND={
    night(){
      for(let i=0;i<1280;i++)R(Math.floor(rnd()*W),Math.floor(rnd()*vy),2,2,C.dot);
      // the squares sit in a patch of worn, trampled ground just above the camp (no separate bar)
      for(let i=0;i<355;i++){const y=zoneTop+Math.floor(Math.pow(rnd(),.7)*(vy-zoneTop));R(Math.floor(rnd()*W),y,1+Math.floor(rnd()*2),1,'#262b45')}
      for(let i=0;i<95;i++)R(Math.floor(rnd()*W),zoneTop-6+Math.floor(rnd()*10),1,1,'#262b45');
    },
    forest(){ // deep troll woods: moss, ferns, glowing mushrooms, totems; the big things stay at the sides, where nobody fights
      for(let i=0;i<22;i++)oval(int(W),fieldTop+int(vy-fieldTop),12+int(20),5+int(8),i%2?'#1f392d':'#192e25');
      worn('#1a2c23');
      scatter(710,(x,y)=>R(x,y,2,1,'#244233'));
      scatter(165,(x,y)=>{R(x,y,1,2,'#2f5740');R(x+2,y,1,2,'#2f5740');R(x+1,y+1,1,2,'#2f5740')}); // grass
      scatter(63,(x,y)=>R(x,y,2,1,['#5a4a2c','#4a3f2a','#3d5a35'][int(3)])); // fallen leaves
      const fern=(x,y)=>{for(const d of[-1,1])for(let i=1;i<5;i++)R(x+d*i,y-(i<3?i:4-(i>>1)),1,2,i%2?'#2f6b4a':'#275a40');R(x,y-4,1,5,'#2f6b4a')};
      const stone=(x,y,w)=>{R(x-1,y+3,w+3,2,M.shade);ob(x,y,w,4,'#43564f');R(x,y,w-1,1,'#5c7266');R(x+1,y,2,2,'#3f7a52')};
      const shroom=(x,y)=>{R(x+1,y+2,2,3,'#a9c9b8');R(x-1,y-1,6,4,M.shade);R(x,y-1,4,1,'#4fc3a8');R(x-1,y,6,2,'#2f9c8c');R(x+1,y,1,1,'#c8fff0');R(x+3,y+1,1,1,'#c8fff0')};
      const tree=(x,y,r)=>{oval(x+2,y+r+4,r,3,M.shade);
        ob(x-3,y+r-3,6,8,'#4a3529');R(x-3,y+r-3,2,8,'#5d4433');R(x-5,y+r+4,2,2,'#4a3529');R(x+3,y+r+4,2,2,'#4a3529');
        oval(x,y,r+1,r,'#0f1d18');oval(x,y,r,r-1,'#174132');oval(x-1,y-2,r-3,r-4,'#1d5340');oval(x-3,y-4,r-7,r-8,'#266649');
        for(let i=0;i<r*3;i++){const a=rnd()*6.283,q=Math.sqrt(rnd())*(r-3);R(Math.round(x+Math.cos(a)*q),Math.round(y+Math.sin(a)*q),2,1,i%3?'#2b7051':'#123428')}
        for(let i=0;i<3;i++)R(x-r+4+int(r*2-8),y+r-3,1,3+int(5),'#266649')}; // hanging moss
      const totem=(x,y)=>{R(x-6,y+31,14,2,M.shade);ob(x-4,y,9,31,'#6b4a35');R(x-4,y,2,31,'#80593f');
        ob(x-9,y+3,4,3,'#80593f');ob(x+6,y+3,4,3,'#80593f');
        for(const[j,c]of[[2,'#3f8f86'],[12,'#a8483f'],[22,'#8a6fa8']]){R(x-4,y+j,9,8,c);R(x-3,y+j+2,2,2,C.gold);R(x+2,y+j+2,2,2,C.gold);R(x-2,y+j+5,5,2,C.ink);R(x-2,y+j+5,1,3,'#f4f4f4');R(x+2,y+j+5,1,3,'#f4f4f4');R(x-4,y+j+9,9,1,C.ink)}};
      const log=(x,y)=>{R(x,y+6,26,2,M.shade);ob(x,y,24,6,'#4a3529');R(x,y,24,2,'#5d4433');ob(x+20,y,4,6,'#8a6a4a');R(x+21,y+2,2,2,'#5d4433');R(x+4,y-1,8,2,'#2f6b4a');R(x+7,y+1,3,1,'#2f6b4a')};
      for(const[x,y]of[[34,96],[318,64],[60,214],[302,262],[36,272],[342,206],[150,50],[215,150]])fern(x,y);
      for(const[x,y,w]of[[30,146,7],[324,120,8],[310,226,6],[115,276,5],[199,92,5]])stone(x,y,w);
      tree(4,60,17);tree(358,48,19);tree(24,42,11);tree(352,104,14);tree(3,128,15);tree(357,176,16);tree(2,204,17);tree(358,252,17);tree(5,264,13);
      totem(24,166);log(320,146);
      for(const[x,y]of[[20,110],[25,113],[336,136],[332,222],[337,226],[17,240],[12,300],[346,304],[4,350],[350,372]])shroom(x,y);
      for(const[x,y]of[[8,330],[352,340],[7,372]])fern(x,y);
    },
    barrens(){ // dry orc plains: cracked tan earth, red rock, bleached bones, thorn trees and a few war banners
      for(let i=0;i<22;i++)oval(int(W),fieldTop+int(vy-fieldTop),14+int(24),4+int(7),i%2?'#b8925d':'#a78150');
      worn('#a27c4c');
      scatter(570,(x,y)=>R(x,y,2,1,'#a07b4b'));scatter(220,(x,y)=>R(x,y,2,1,'#c09b66'));
      const crack=(x,y)=>{const d=rnd()<.5?1:-1;for(let i=0;i<5+int(6);i++){R(x,y,2,1,'#8c6a40');x+=d*(1+int(2));y+=int(3)-(i%3?0:1)}};
      scatter(35,crack,fieldTop+4,zoneTop-10);
      scatter(82,(x,y)=>{R(x,y,1,3,'#cdb063');R(x+2,y,1,3,'#cdb063');R(x+1,y+1,1,2,'#8f7a3a')}); // dry grass
      scatter(46,(x,y)=>{R(x,y,2,2,'#8a6847');R(x,y,2,1,'#c9a878')}); // pebbles
      const rock=(x,y,w,h)=>{oval(x+(w>>1)+2,y+h,(w>>1)+3,2,M.shade);
        for(let j=0;j<h;j++){const i=Math.max(0,Math.round((1-j/h)*(1-j/h)*w*.32));R(x+i-1,y+j-(j?0:1),w-2*i+2,j?1:2,'#3b2a20');R(x+i,y+j,w-2*i,1,j<h*.35?'#b5764c':j<h*.7?'#99603f':'#7d4c35');if(j<h*.7)R(x+i,y+j,Math.max(2,w>>3),1,'#cf9263')}
        R(x-1,y+h,w+2,1,'#3b2a20');for(let i=0;i<w/5;i++)R(x+3+int(w-6),y+(h>>1)+int(h>>1)-1,3,1,'#6b402d')};
      const thorn=(x,y)=>{oval(x+3,y+25,11,2,M.shade); // flat-topped tree
        ob(x-1,y+8,3,17,'#6b4a33');ob(x-6,y+8,2,4,'#6b4a33');R(x-5,y+11,5,2,'#6b4a33');ob(x+6,y+7,2,4,'#6b4a33');R(x+2,y+10,5,2,'#6b4a33');
        for(const[a,b,rx]of[[-8,5,9],[8,4,9],[0,0,14]]){oval(x+a,y+b,rx+1,4,'#3b2a20');oval(x+a,y+b,rx,3,'#6f7332');oval(x+a-1,y+b-1,rx-2,1,'#949543')}};
      const bones=(x,y)=>{R(x,y+9,25,2,M.shade);R(x,y+4,24,2,'#e9dcc0');for(let i=0;i<5;i++){R(x+4+i*4,y-2+(i>>1),1,6,'#e9dcc0');R(x+5+i*4,y-3+(i>>1),1,2,'#e9dcc0');R(x+4+i*4,y+6,1,4,'#cbb893')}
        ob(x-8,y+1,8,6,'#e9dcc0');R(x-6,y+3,2,2,C.ink);R(x-10,y-1,2,3,'#cbb893');R(x-1,y-1,2,2,'#cbb893')};
      const banner=(x,y)=>{R(x-3,y+29,9,2,M.shade);ob(x,y,2,29,'#6b4a33');ob(x-5,y+3,12,2,'#80593f');R(x-5,y+5,12,13,'#3b2a20');R(x-4,y+5,10,11,'#9c3434');R(x-4,y+16,3,2,'#9c3434');R(x+2,y+16,3,2,'#9c3434');for(let i=0;i<7;i++)for(const q of[-2,1,4])R(x+q-(i>>1),y+7+i,1,1,'#e9dcc0');ob(x,y-3,2,2,'#e9dcc0')};
      const spikes=(x,y,n)=>{R(x-1,y+13,n*5+2,2,M.shade);for(let i=0;i<n;i++){ob(x+i*5,y+(i%2),3,13,'#80593f');R(x+i*5,y+(i%2),1,13,'#9c7250');R(x+i*5+1,y-3+(i%2),1,3,'#3b2a20')}R(x-1,y+7,n*5+1,2,'#59402e')};
      rock(-8,40,30,20);rock(334,34,34,26);rock(18,54,11,7);rock(328,58,9,6);
      thorn(14,92);rock(342,118,24,17);banner(340,82);rock(-6,146,20,14);bones(328,166);spikes(-2,184,4);rock(24,176,8,5);
      thorn(347,204);rock(-9,238,26,19);rock(15,252,9,6);rock(336,256,30,18);banner(15,206);
      rock(205,60,7,4);rock(104,118,6,4);rock(256,206,7,4);rock(142,262,6,4);
      rock(3,318,8,5);rock(348,330,9,6);rock(2,362,9,6);rock(349,368,8,5);
    },
    graveyard(){ // an old burial ground: sick grass, leaning tombstones, bare trees, a crypt and a broken fence. The fog is drawn live, by drawFog
      for(let i=0;i<24;i++)oval(int(W),fieldTop+int(vy-fieldTop),14+int(22),5+int(7),i%2?'#35313f':'#2a2635');
      worn('#38323c');
      scatter(520,(x,y)=>R(x,y,2,1,'#3b3747'));
      scatter(190,(x,y)=>{R(x,y,1,3,'#4f5a48');R(x+2,y,1,3,'#4f5a48');R(x+1,y+1,1,2,'#3f4a3d')}); // pale grass
      scatter(40,(x,y)=>R(x,y,3,1,['#4b4554','#5a5263'][int(2)]));
      const G='#7d7a8c',GH='#a09db0',GD='#5b586b';
      const mound=(x,y)=>{oval(x+4,y+17,7,4,'#241f2b');oval(x+4,y+16,6,3,'#463c3f')};
      const stone=(x,y,t=0)=>{mound(x,y);R(x-2,y+12,14,2,M.shade); // t 0 round, 1 cross, 2 broken
        if(t===1){ob(x+3,y-3,3,15,G);ob(x-1,y+1,11,3,G);R(x+3,y-3,3,15,G);R(x+3,y-3,1,15,GH);R(x-1,y+1,11,1,GH);return}
        if(t===2){ob(x,y+6,9,6,G);R(x,y+4,4,3,C.ink);R(x,y+5,3,2,G);R(x,y+6,1,6,GH);R(x+4,y+8,3,1,GD);ob(x+12,y+10,5,3,GD);return}
        R(x,y-1,9,13,C.ink);R(x-1,y+1,11,11,C.ink);R(x+1,y,7,12,G);R(x,y+2,9,10,G);R(x,y+2,1,10,GH);R(x+1,y,6,1,GH);R(x+8,y+3,1,9,GD);R(x+3,y+4,3,1,GD);R(x+4,y+3,1,5,GD);R(x+2,y+10,5,1,GD)};
      const dead=(x,y,d=1)=>{oval(x+2,y+33,10,2,M.shade);const L=(a,b,c,e,w)=>{const n=Math.max(Math.abs(c-a),Math.abs(e-b));for(let i=0;i<=n;i++){const q=Math.round(a+(c-a)*i/n),v=Math.round(b+(e-b)*i/n);branch.push([q,v,w])}},branch=[];
        L(x,y+32,x,y+12,4);L(x-2,y+32,x+3,y+33,3);L(x,y+14,x-9*d,y+3,2);L(x-5*d,y+8,x-12*d,y+9,1);L(x-9*d,y+3,x-8*d,y-4,1);L(x,y+12,x+7*d,y+1,2);L(x+4*d,y+6,x+12*d,y+5,1);L(x+7*d,y+1,x+5*d,y-7,1);L(x+7*d,y+1,x+12*d,y-3,1);L(x,y+13,x-1*d,y-3,1);
        for(const[a,b,w]of branch)R(a-1,b-1,w+2,3,C.ink);for(const[a,b,w]of branch)R(a,b,w,1,'#6a5a62');for(const[a,b,w]of branch)if(w>1)R(a,b,1,1,'#857380')};
      const crypt=(x,y)=>{R(x-2,y+34,46,3,M.shade);for(let j=0;j<11;j++)R(x+20-j*2-1,y+j-1,j*4+4,2,C.ink);for(let j=0;j<11;j++)R(x+20-j*2,y+j,j*4+2,1,j<2?GH:GD);
        ob(x+1,y+12,40,22,G);R(x+1,y+12,40,2,GH);for(const i of[3,11,27,35]){R(x+i,y+14,4,20,GH);R(x+i+3,y+14,1,20,GD)}
        R(x+16,y+18,10,16,C.ink);R(x+17,y+17,8,1,C.ink);R(x+18,y+20,2,2,'#7be0a0');R(x+22,y+20,2,2,'#7be0a0');ob(x-1,y+34,44,2,GD)}; // someone is in there
      const fence=(x,y,n)=>{R(x,y+13,n*5,2,M.shade);R(x,y+4,n*5-2,1,C.ink);R(x,y+9,n*5-2,1,C.ink);for(let i=0;i<n;i++)if(i%4!==2){R(x+i*5,y,2,13,C.ink);R(x+i*5,y+1,1,11,'#6b6a80');R(x+i*5-1,y+1,1,1,C.ink)}};
      const skull=(x,y)=>{ob(x,y,5,4,'#d8d0b8');R(x+1,y+1,1,2,C.ink);R(x+3,y+1,1,2,C.ink);R(x+1,y+4,3,1,'#b5ab93');R(x+7,y+3,6,1,'#d8d0b8');R(x+8,y+5,5,1,'#b5ab93')};
      crypt(-14,38);dead(338,42,-1);fence(38,48,5);stone(306,60);stone(322,92,1);dead(20,96);stone(36,110,2);stone(344,124);
      stone(6,150);stone(28,168,1);skull(320,154);dead(346,168,1);stone(318,196,2);fence(-3,210,5);stone(12,238);stone(342,232,1);dead(8,268);stone(322,268);skull(30,274);
      stone(3,322,2);stone(348,326);skull(6,364);stone(346,360,1);
    },
    mountains(){ // a high pass in the evening: wind-blown snow, blue rock, snowy firs, a frozen pond and the bones of something big. The snow falls live, by drawAir
      for(let i=0;i<26;i++)oval(int(W),fieldTop+int(vy-fieldTop),16+int(26),4+int(7),i%2?'#96b1cd':'#829dbc');
      worn('#7f98b5');
      scatter(420,(x,y)=>R(x,y,3,1,'#9db7d2'));scatter(300,(x,y)=>R(x,y,2,1,'#7a95b5'));scatter(70,(x,y)=>R(x,y,1,1,WHITE));
      scatter(30,(x,y)=>{const n=8+int(14);for(let i=0;i<n;i++)R(x+i,y+Math.round(Math.sin(i*.35)*1.5),1,1,'#b3cbe2')}); // ripples the wind left
      const peak=(x,y,w,h)=>{const c=x+(w>>1);for(let j=-1;j<h;j++){const q=Math.max(1,Math.round((j+1)/h*w/2+Math.sin(j*1.3)*1.2));R(c-q-1,y+j,q*2+2,j<0?1:2,'#2c3c58')}
        for(let j=0;j<h;j++){const q=Math.max(0,Math.round((j+1)/h*w/2+Math.sin(j*1.3)*1.2)),cap=j<h*.42+Math.sin(j)*2;R(c-q,y+j,q*2,1,cap?'#c9dcee':'#4d6488');R(c-q,y+j,q,1,cap?WHITE:'#6580a6');if(!cap&&j%4===0)R(c-q+2,y+j,Math.max(1,q>>1),1,'#89a3c4')}
        for(let i=0;i<w/7;i++)R(x+3+int(w-6),y+Math.round(h*.45)+int(4),2,3+int(4),'#c9dcee');R(x-2,y+h,w+4,2,'#b8cfe4')};
      const fir=(x,y,n=4)=>{const b=y+n*6+2;oval(x+2,b+4,9,2,M.shade);ob(x-1,b,3,4,'#59402e');for(let k=n-1;k>=0;k--){const v=y+k*6,q=4+k*2;for(let j=0;j<7;j++){const e=Math.round(j/6*q);R(x-e-1,v+j,e*2+3,1,'#1d3a40')}for(let j=0;j<6;j++){const e=Math.round(j/6*q);R(x-e,v+j,e*2+1,1,j>3?'#2f6460':'#24504f')}for(let j=0;j<3;j++){const e=Math.round(j/6*q);R(x-e,v+j,e*2+1,1,WHITE)}R(x-q+1,v+4,3,1,WHITE);R(x+q-4,v+5,2,1,'#c9dcee')}};
      const pond=(x,y,a,b)=>{oval(x,y,a+2,b+1,'#c9dcee');oval(x,y,a,b,'#5f93bf');oval(x-1,y-1,a-3,b-2,'#74acd6');for(const[q,v,n]of[[-9,-1,7],[2,1,9],[-3,-3,5]])for(let i=0;i<n;i++)R(x+q+i,y+v+(i>>2),1,1,'#c4e8fb')};
      const drift=(x,y,w)=>{oval(x,y+3,w,2,M.shade);oval(x,y,w,3,'#c9dcee');oval(x-1,y-1,w-2,2,WHITE)};
      const shard=(x,y)=>{R(x-1,y+14,13,2,M.shade);for(const[a,b,h]of[[0,6,8],[4,0,14],[8,4,10]]){ob(x+a,y+b,3,h,'#73c8ee');R(x+a,y+b,1,h,WHITE);R(x+a+2,y+b+2,1,h-2,'#41a6f6')}};
      const ribs=(x,y)=>{R(x-2,y+13,34,2,M.shade);for(let i=0;i<6;i++){const h=12-Math.abs(i-2)*2;R(x+i*5-1,y+12-h,4,h+1,'#2c3c58');R(x+i*5,y+13-h,2,h,'#efe6d0');R(x+i*5+1,y+12-h,3,2,'#efe6d0')}};
      const cairn=(x,y)=>{R(x-2,y+13,14,2,M.shade);ob(x,y+9,10,4,'#5b6f90');ob(x+1,y+5,7,3,'#6c82a4');ob(x+3,y+1,4,3,'#7d94b6');R(x+1,y+5,6,1,WHITE);R(x+3,y,4,1,WHITE);R(x+9,y+9,1,4,'#46587a')};
      peak(-20,32,54,50);peak(322,30,58,58);peak(14,46,28,26);fir(340,82);fir(18,78,3);shard(320,96);
      fir(4,96,5);drift(30,132,11);fir(352,130,5);cairn(326,146);pond(24,178,20,8);fir(2,188);drift(338,196,14);fir(346,206,5);ribs(314,250);shard(8,232);fir(16,250,5);drift(16,300,15);cairn(340,286);
      drift(204,66,7);drift(110,150,6);drift(262,226,8);drift(134,270,6);
      fir(4,316,3);drift(352,322,10);fir(354,340,3);shard(0,356);
    },
    ruins(){ // a temple nobody remembers: cracked paving under moss, fallen pillars, vines, a stone face, and runes that still glow
      worn('#304846');
      const slab=(x,y,w,h)=>{const c=['#3c5957','#38544f','#405d58'][int(3)];R(x,y,w,h,c);R(x,y,w,1,'#4a6a65');R(x,y+h-1,w,1,'#2a413f');R(x+w-1,y,1,h,'#2a413f');if(rnd()<.3){const q=x+2+int(Math.max(1,w-6));for(let i=0;i<h-3;i++)R(q+((i*7)%3),y+1+i,1,1,'#2a413f')}};
      for(let y=fieldTop+2;y<zoneTop-8;y+=15)for(let x=-int(12);x<W;){const w=18+int(16);if(rnd()<.62)slab(x,y,w-1,14);x+=w}
      scatter(230,(x,y)=>R(x,y,3,2,'#3f6a4a'));scatter(150,(x,y)=>R(x,y,2,1,'#5a8f55'));scatter(90,(x,y)=>{R(x,y,1,2,'#4a7a48');R(x+2,y-1,1,3,'#5a8f55')}); // moss
      const S='#8c998f',SL='#b8c4b4',SD='#626f68';
      const pillar=(x,y,h)=>{oval(x+7,y+h+5,11,2,M.shade);ob(x,y,12,h,S);for(const i of[0,4,8]){R(x+i,y,2,h,SL);R(x+i+3,y,1,h,SD)}R(x+2,y-2,3,2,S);R(x+8,y-1,3,1,S);ob(x-2,y+h,16,4,S);R(x-2,y+h,16,1,SL);for(let i=0;i<h/2;i++)R(x+2+Math.round(Math.sin(i*.8)*3),y+h-i*2,2,2,i%3?'#4a7a48':'#6da85f')};
      const fallen=(x,y,n)=>{R(x-1,y+11,n*12+2,2,M.shade);for(let i=0;i<n;i++){ob(x+i*12,y+(i%2),10,10,S);R(x+i*12,y+(i%2),10,2,SL);R(x+i*12,y+5+(i%2),10,1,SD);R(x+i*12,y+8+(i%2),10,2,SD)}R(x+4,y-1,6,2,'#5a8f55')};
      const face=(x,y)=>{oval(x+15,y+39,20,3,M.shade);ob(x,y+2,30,36,S);ob(x+3,y-1,24,4,S);R(x+3,y,24,1,SL);R(x,y+3,2,35,SL);R(x+27,y+3,3,35,SD);ob(x+5,y+11,7,5,'#26403d');ob(x+18,y+11,7,5,'#26403d');R(x+7,y+13,3,2,'#5ff0d8');R(x+20,y+13,3,2,'#5ff0d8');R(x+4,y+8,9,2,SD);R(x+17,y+8,9,2,SD);R(x+13,y+12,4,11,SL);R(x+16,y+13,2,10,SD);ob(x+8,y+27,14,4,'#26403d');for(let i=0;i<4;i++)R(x+9+i*3,y+27,2,1,SL);for(let i=0;i<9;i++)R(x+1+int(28),y+30+int(8),3,2,'#5a8f55');R(x+20,y,5,5,'#5a8f55');R(x+22,y+5,2,6,'#4a7a48')};
      const rune=(x,y,c='#5ff0d8')=>{oval(x,y,9,4,'#26403d');oval(x,y,8,3,'#304846');for(let i=0;i<14;i++){const a=i/14*6.283;R(Math.round(x+Math.cos(a)*7),Math.round(y+Math.sin(a)*3),1,1,c)}R(x-2,y-1,5,1,c);R(x,y-1,1,3,c)};
      const arch=(x,y)=>{pillar(x,y+8,26);pillar(x+30,y+8,26);ob(x-3,y,26,8,S);R(x-3,y,26,2,SL);R(x+4,y+4,3,2,'#5ff0d8');R(x+12,y+4,3,2,'#5ff0d8');ob(x+29,y+1,16,7,S);R(x+29,y+1,16,2,SL)};
      const bush=(x,y)=>{oval(x+1,y+6,9,2,M.shade);oval(x,y,9,6,'#1e3a2c');oval(x,y,8,5,'#3a6a40');oval(x-2,y-2,5,2,'#5a8f55')};
      arch(-9,36);face(334,40);bush(327,82);pillar(10,112,20);fallen(318,116,4);rune(36,150);bush(4,160);pillar(342,160,30);rune(322,190,'#ffb13d');fallen(-10,196,3);pillar(-3,232,28);bush(20,268);face(338,232);rune(318,284);
      rune(196,62);rune(112,96,'#ffb13d');rune(250,150);rune(144,222);bush(2,318);pillar(349,318,16);bush(354,366);fallen(-6,354,1);
    },
    city(){ // the emperor's factory city on fire: iron plates, rails, chimneys, burning windows, barrels, gears and scrap. The sparks are drawn live, by drawAir
      worn('#372f36');
      for(let y=fieldTop+1;y<zoneTop-6;y+=22)for(let x=(y%44?-14:-30);x<W;x+=34){if(rnd()<.25)continue;const c=['#403841','#3e363f','#443b44'][int(3)];R(x,y,33,21,c);R(x,y,33,1,'#4e444e');R(x,y+20,33,1,'#2a242b');R(x+32,y,1,21,'#2a242b');for(const[a,b]of[[2,2],[29,2],[2,17],[29,17]])R(x+a,y+b,2,2,'#584c55')}
      scatter(170,(x,y)=>R(x,y,3+int(4),1,['#4f4148','#332c33','#5a4238'][int(3)]));scatter(26,(x,y)=>{oval(x,y,5+int(5),2,'#2a232a');R(x-1,y,3,1,'#4a4050')}); // rust and oil
      const rail=y=>{for(let x=0;x<W;x+=9)R(x,y-1,4,8,'#4a3a38');R(0,y,W,1,'#8a8f9c');R(0,y+1,W,1,'#2a242b');R(0,y+4,W,1,'#8a8f9c');R(0,y+5,W,1,'#2a242b')};rail(112);rail(236);
      scatter(16,(x,y)=>{R(x,y,2,1,'#ff7a3d');R(x+1,y-1,1,1,C.gold)}); // glowing cinders
      const flame=(x,y,h)=>{for(let j=0;j<h;j++){const w=Math.max(1,Math.round((h-j)*.55+Math.sin(j*1.7)));R(x-(w>>1),y-j,w,1,j<h*.35?'#ff9d4d':j<h*.7?'#ef5d3d':'#b13e3e')}R(x-1,y-Math.round(h*.4),2,Math.round(h*.4),C.gold)};
      const plant=(x,y,w,h,n)=>{R(x-2,y+h,w+4,3,M.shade);for(let i=0;i<n;i++){const q=x+5+i*13;ob(q,y-24+i*5,6,26,'#6e4a44');R(q,y-24+i*5,2,26,'#8d6155');R(q-1,y-24+i*5,8,2,'#4a3a3e');for(let k=0;k<4;k++)oval(q+3+k*2,y-29+i*5-k*5,2+k,2,['#5a4f58','#544a54','#4b424c','#443b45'][k])}
        ob(x,y,w,h,'#5a4348');for(let j=3;j<h;j+=4)for(let i=(j%8?0:4);i<w;i+=8)R(x+i,y+j,5,1,'#4a363c');R(x,y,w,2,'#7d5c58');for(let i=4;i<w-6;i+=11){ob(x+i,y+8,6,7,'#ff9d4d');R(x+i,y+8,6,2,'#ffd27a');R(x+i+2,y+8,1,7,C.ink);if((i/11|0)%2)flame(x+i+3,y+7,8)}ob(x+(w>>1)-5,y+h-11,10,11,'#2a2028');R(x+(w>>1)-3,y+h-9,6,9,'#ef5d3d');R(x+(w>>1)-2,y+h-6,4,6,C.gold)};
      const gear=(x,y,r,c='#8a7f86')=>{for(let i=0;i<8;i++){const a=i/8*6.283+.2;ob(Math.round(x+Math.cos(a)*r)-1,Math.round(y+Math.sin(a)*r)-1,3,3,c)}oval(x,y,r,r,C.ink);oval(x,y,r-1,r-1,c);oval(x-1,y-1,r-3,r-3,'#a99ca2');oval(x,y,2,2,C.ink)};
      const barrels=(x,y)=>{R(x-1,y+13,22,2,M.shade);for(const[a,b,c]of[[0,3,'#b13e53'],[11,3,'#5a6f58'],[5,0,'#c8793c']]){ob(x+a,y+b,8,10,c);R(x+a,y+b,2,10,'#ffffff33');R(x+a,y+b+3,8,1,C.ink);R(x+a,y+b+7,8,1,C.ink)}};
      const scrap=(x,y)=>{oval(x+9,y+11,14,3,M.shade);for(let i=0;i<9;i++)ob(x+int(17),y+2+int(8),3+int(5),2+int(3),['#6b7488','#8a4a3c','#566070','#a08a80'][int(4)]);gear(x+13,y+3,4)};
      const lamp=(x,y)=>{R(x-3,y+27,9,2,M.shade);ob(x,y+4,2,24,'#4a4552');ob(x-3,y,8,5,'#ffcd75');R(x-2,y+1,3,2,'#fff3c4')};
      const wreck=(x,y)=>{oval(x+13,y+17,17,3,M.shade);ob(x,y+6,26,9,'#5a5f6e');R(x,y+6,26,2,'#7d8494');ob(x+6,y,12,6,'#5a5f6e');R(x+8,y+2,8,2,C.ink);ob(x+17,y+1,14,2,'#7d8494');for(let i=0;i<5;i++)oval(x+3+i*5,y+15,2,2,'#2a242b');flame(x+9,y,12)};
      plant(-12,58,40,30,2);plant(324,62,46,32,2);barrels(30,78);scrap(306,98);lamp(8,124);gear(348,136,7);wreck(-6,152);barrels(334,162);lamp(346,186);scrap(4,196);plant(-16,262,32,26,1);plant(336,262,36,26,2);gear(26,272,6,'#c8793c');
      gear(206,70,4);gear(120,160,4,'#a8623c');gear(250,196,4);
      lamp(3,322);barrels(340,322);scrap(-4,362);gear(354,364,6);
    },
    lava(){ // black rock over a sea of fire: glowing cracks, lava falls and pools at the sides, horned skulls, obsidian spikes and chains
      for(let i=0;i<24;i++)oval(int(W),fieldTop+int(vy-fieldTop),14+int(24),4+int(7),i%2?'#44292b':'#331d21');
      worn('#38211f');
      scatter(420,(x,y)=>R(x,y,2,1,'#2d191c'));scatter(200,(x,y)=>R(x,y,2,1,'#50322f'));scatter(60,(x,y)=>{ob(x,y,3,2,'#523437');R(x,y,3,1,'#6d4644')});
      const crack=(x,y,n)=>{let d=rnd()<.5?1:-1;for(let i=0;i<n;i++){const w=2+int(3),q=int(3)-1;R(x-1,y-1,w+2,3,'#5e2420');R(x,y,w,1,i%4?'#e0512b':'#ffb13d');x+=d*w;y+=q;if(rnd()<.12)d=-d}};
      for(let i=0;i<13;i++)crack(20+int(W-40),fieldTop+14+int(zoneTop-fieldTop-30),5+int(7));
      const pool=(x,y,a,b)=>{oval(x,y,a+3,b+2,'#1d1013');oval(x,y,a+1,b+1,'#7a2a1f');oval(x,y,a,b,'#e0512b');oval(x-1,y,a-3,b-1,'#ff8a3d');oval(x-3,y-1,Math.max(2,a>>1),Math.max(1,b>>1),'#ffc45a');for(let i=0;i<a/3;i++)ob(x-a+4+int(a*2-10),y-b+2+int(b*2-3),3+int(3),1,'#4a2622')};
      const falls=(x,y,w,h)=>{ob(x-4,y-4,w+8,h+2,'#2b181c');R(x-4,y-4,w+8,3,'#50322f');for(let i=0;i<w;i++){R(x+i,y,1,h,['#e0512b','#ff8a3d','#ffc45a','#ff8a3d'][(i*3+1)%4]);R(x+i,y+int(h-8),1,5,'#fff0a8')}for(let j=0;j<h;j+=7){R(x-4,y+j,3,4,'#3d2428');R(x+w+1,y+j+2,3,4,'#3d2428')}pool(x+(w>>1),y+h+3,w+3,5)};
      const spike=(x,y,h,w=7)=>{oval(x+(w>>1)+1,y+h,w,2,M.shade);for(let j=-1;j<h;j++){const q=Math.max(1,Math.round((j+1)/h*w/2));R(x+(w>>1)-q-1,y+j,q*2+2,j<0?1:2,'#150b10')}for(let j=0;j<h;j++){const q=Math.max(0,Math.round((j+1)/h*w/2));R(x+(w>>1)-q,y+j,q*2,1,'#352531');R(x+(w>>1)-q,y+j,Math.max(1,q>>1),1,'#6d5568')}R(x,y+h-3,w,2,'#7a2a1f')};
      const skull=(x,y)=>{oval(x+11,y+18,15,3,M.shade);ob(x+3,y+3,17,11,'#d9c7a4');R(x+3,y+3,17,2,'#f0e4c8');ob(x+7,y+13,9,5,'#d9c7a4');for(let i=0;i<4;i++)R(x+8+i*2,y+15,1,3,C.ink);R(x+6,y+7,4,4,C.ink);R(x+13,y+7,4,4,C.ink);R(x+7,y+8,2,2,'#ff7a3d');R(x+14,y+8,2,2,'#ff7a3d');R(x+11,y+10,2,2,C.ink);
        for(const[a,b]of[[-1,2],[-3,0],[-4,-3],[-3,-6]]){R(x+a,y+b+1,4,4,C.ink);R(x+20-a-1,y+b+1,4,4,C.ink)}for(const[a,b]of[[-1,2],[-3,0],[-4,-3],[-3,-6]]){R(x+a+1,y+b+2,2,3,'#bfa67c');R(x+20-a,y+b+2,2,3,'#bfa67c')}};
      const gate=(x,y)=>{oval(x+17,y+41,22,3,M.shade);ob(x,y+8,8,33,'#352531');ob(x+27,y+8,8,33,'#352531');R(x,y+8,2,33,'#6d5568');R(x+27,y+8,2,33,'#6d5568');ob(x-3,y+2,41,7,'#352531');R(x-3,y+2,41,2,'#6d5568');R(x-5,y-6,3,9,C.ink);R(x-4,y-5,2,9,'#d9c7a4');R(x+37,y-6,3,9,C.ink);R(x+37,y-5,2,9,'#d9c7a4');for(let j=0;j<32;j++)for(let i=0;i<19;i++){const q=Math.sin(i*.7+j*.35)+Math.sin(j*.6-i*.3);R(x+8+i,y+9+j,1,1,q>1?'#ffc45a':q>.2?'#ff7a3d':q>-.8?'#b13e2e':'#5e1f24')}for(const j of[14,24,34]){R(x+3,y+j,2,3,'#ff7a3d');R(x+30,y+j,2,3,'#ff7a3d')}};
      const chain=(x,y,n)=>{for(let i=0;i<n;i++){R(x+i*4,y+Math.round(Math.sin(i/n*3.14)*5),4,3,C.ink);R(x+i*4+1,y+1+Math.round(Math.sin(i/n*3.14)*5),2,1,i%2?'#8a7f8c':'#5f5564')}};
      falls(8,34,13,40);gate(322,40);spike(40,66,17);spike(30,74,10,5);spike(312,92,14);pool(346,112,20,7);skull(3,112);spike(2,150,24,10);spike(14,160,14,7);pool(338,168,17,6);chain(-4,190,9);spike(346,190,22,9);skull(328,204);pool(16,222,22,8);spike(38,234,12,6);spike(340,250,28,11);spike(330,264,14,7);skull(2,262);chain(300,290,12);
      crack(6,318,6);spike(2,318,16,8);pool(352,330,11,5);spike(350,352,16,8);pool(4,368,9,4);
    },
    islands(){ // the end of the world: a cracked island in a sky of stars, smaller pieces drifting off, broken columns, crystals and tears in the air
      const STARS=['#6a5aa8','#9a8ad8',WHITE,'#ff8ff0','#7dffe0'],edge=(y,k)=>Math.round(20+Math.sin(y*.045+k*2)*9+Math.sin(y*.17+k)*4+Math.sin(y*.6+k*3)*2),BOT=zoneTop+6;
      const sky=(x,y,w)=>{for(let i=0;i<w;i++){const v=Math.sin((x+i)*.05+y*.02)+Math.sin(y*.04-(x+i)*.03);R(x+i,y,1,1,v>1?'#2f1f5c':v>.1?'#22184a':v>-.9?'#1a133a':'#130e2c')}};
      for(let y=fieldTop;y<vy;y++){sky(0,y,46);sky(W-46,y,46);const a=y<BOT?edge(y,0):Math.max(0,edge(y,0)-(y-BOT)),b=y<BOT?edge(y,1):Math.max(0,edge(y,1)-(y-BOT));R(a,y,W-a-b,1,M.ground);R(a,y,3,1,'#857aa8');R(a+3,y,2,1,'#6a6096');R(W-b-3,y,3,1,'#332a58');R(W-b-5,y,2,1,'#423868')}
      for(let i=0;i<120;i++){const y=fieldTop+int(vy-fieldTop-20),l=rnd()<.5,x=int(26);if(x<edge(y,l?0:1)-3)R(l?x:W-1-x,y,1,1,STARS[int(5)])}
      const inner=(n,f)=>{for(let i=0;i<n;i++)f(44+int(W-90),fieldTop+4+int(vy-fieldTop-8))};
      inner(20,(x,y)=>oval(x,y,12+int(16),4+int(6),i2()));function i2(){return rnd()<.5?'#5a5286':'#494170'}
      worn2();function worn2(){for(let x=26;x<W-26;x+=2){const y=zoneTop-3+Math.round(Math.sin(x*.09)*2+rnd()*3);R(x,y,2,vy-y,'#4e4675')}}
      inner(380,(x,y)=>R(x,y,2,1,'#463e6c'));inner(200,(x,y)=>R(x,y,2,1,'#665c94'));inner(36,(x,y)=>{ob(x,y,3,2,'#6d6399');R(x,y,3,1,'#8d82bc')});
      const rift=(x,y,n)=>{for(let i=0;i<n;i++){const w=1+Math.round(Math.sin(i/n*3.14)*3),q=x+i*2,v=y+Math.round(Math.sin(i*.6)*2);R(q,v-w-1,2,w*2+3,'#332a58');R(q,v-w,2,w*2,'#130e2c');if(i%3===1)R(q,v,1,1,STARS[i%5])}}; // a crack with stars below
      for(const[x,y,n]of[[74,70,16],[232,96,20],[120,146,13],[258,176,14],[66,206,15],[196,232,17],[112,286,12],[264,276,12]])rift(x,y,n);
      const isle=(x,y,w)=>{oval(x,y,w,3,'#857aa8');oval(x,y+1,w-1,2,'#6a6096');for(let j=0;j<w;j++){const q=Math.round((w-j)*(.85+Math.sin(j*2)*.12));R(x-q,y+3+j,q*2,1,j%3?'#3d3466':'#2f2752')}R(x-w+3,y-2,3,2,'#9d5fe0')};
      const crystal=(x,y,c='#c58aff',e='#7a4fc0')=>{oval(x+5,y+15,8,2,M.shade);for(const[a,b,h]of[[0,6,9],[4,0,15],[8,5,10]]){ob(x+a,y+b,3,h,c);R(x+a,y+b,1,h,WHITE);R(x+a+2,y+b+2,1,h-2,e)}};
      const column=(x,y,h)=>{oval(x+5,y+h+4,9,2,M.shade);ob(x,y,9,h,'#a89ada');for(const i of[0,3,6]){R(x+i,y,1,h,'#d8ccf8');R(x+i+2,y,1,h,'#7a6eaa')}ob(x-2,y+h,13,3,'#a89ada');R(x+1,y-2,2,2,'#a89ada');ob(x+1,y-10,7,4,'#a89ada');ob(x+3,y-17,4,3,'#a89ada')}; // the top pieces float
      const tear=(x,y,h)=>{for(let j=0;j<h;j++){const q=Math.round(Math.sin(j/h*3.14)*5),v=x+Math.round(Math.sin(j*.35)*2);R(v-q-1,y+j,q*2+3,1,'#ff8ff0');R(v-q,y+j,q*2+1,1,'#130e2c');if(j%4===2&&q>2)R(v-q+1+int(q*2-1),y+j,1,1,STARS[int(5)])}};
      isle(8,62,13);isle(352,96,12);isle(6,184,10);isle(354,214,13);isle(5,292,11);isle(355,306,10);
      column(34,52,26);tear(330,54,30);crystal(312,80);crystal(30,122,'#7dffe0','#2f8c8c');column(318,136,20);tear(36,166,26);crystal(322,186,'#ff8ff0','#a8408c');column(36,222,24);crystal(316,244);tear(322,270,22);crystal(34,280,'#c58aff');crystal(22,336);crystal(330,344,'#7dffe0','#2f8c8c');
    },
    peak(){ // the rim of the volcano: a lake of fire behind the crater's edge, ash, a dragon's skeleton, nests, a hoard and the braziers of the cult. The ash falls live, by drawAir
      for(let i=0;i<26;i++)oval(int(W),fieldTop+34+int(vy-fieldTop-34),14+int(26),4+int(8),i%2?'#61535a':'#4e4248');
      worn('#4f4349');
      scatter(460,(x,y)=>R(x,y,2,1,'#483c43'));scatter(260,(x,y)=>R(x,y,2,1,'#6e5f66'));scatter(110,(x,y)=>R(x,y,3,1,'#857478'));scatter(44,(x,y)=>{ob(x,y,3,2,'#6b5a5f');R(x,y,3,1,'#92808a')});
      for(let i=0;i<13;i++){let x=30+int(W-60),y=fieldTop+50+int(zoneTop-fieldTop-66);const n=4+int(6),q=rnd()<.5?1:-1;for(let k=0;k<n;k++){R(x-1,y-1,4,3,'#3a2a2f');R(x,y,2,1,k%3?'#d9512b':'#ffb13d');x+=q*(2+int(2));y+=int(3)-1}}
      for(let y=fieldTop;y<fieldTop+26;y++)for(let x=0;x<W;x+=2){const q=Math.sin(x*.09+y*.5)+Math.sin(x*.031-y*.7)+Math.sin(x*.21);R(x,y,2,1,q>1.4?'#fff0a8':q>.5?'#ffc45a':q>-.6?'#ff8a3d':'#d9512b')} // the lake
      for(let i=0;i<20;i++){const x=int(W),y=fieldTop+2+int(16);ob(x,y,5+int(9),2,'#5e2420')}
      for(let x=0;x<W;x+=2){const y=fieldTop+18+Math.round(Math.sin(x*.05)*4+Math.sin(x*.19)*3+rnd()*2);R(x,y-1,2,2,C.ink);R(x,y+1,2,fieldTop+34-y,'#4a3b40');R(x,y+1,2,2,'#e8733a');R(x,y+3,2,2,'#8a5048');if(rnd()<.4)R(x,y+6+int(6),2,2,'#5f4e54')}
      const mast=(x,y)=>{R(x-3,y+33,9,2,M.shade);ob(x,y,2,33,'#59402e');ob(x-7,y+2,16,2,'#80593f');R(x-7,y+4,16,19,C.ink);R(x-6,y+4,14,17,'#8c2436');for(let i=0;i<7;i++)R(x-6+i*2,y+21+(i%2),2,2,'#8c2436');R(x-3,y+8,8,5,C.gold);R(x-5,y+6,2,4,C.gold);R(x+5,y+6,2,4,C.gold);R(x-2,y+10,2,1,C.ink);R(x+2,y+10,2,1,C.ink);R(x-1,y+13,4,4,C.gold);R(x,y+14,1,1,C.ink);R(x+1,y+14,1,1,C.ink)};
      const brazier=(x,y)=>{oval(x+5,y+19,9,2,M.shade);ob(x+3,y+8,4,11,'#4a4552');ob(x,y+18,10,2,'#4a4552');ob(x-1,y+4,12,4,'#6b6475');R(x-1,y+4,12,1,'#a39bb0');for(const[a,h]of[[0,6],[3,10],[6,8],[8,4]]){R(x+a,y+4-h,2,h,'#ff7a3d');R(x+a,y+5-Math.round(h*.6),2,Math.round(h*.6),C.gold)}};
      const nest=(x,y,n)=>{oval(x+13,y+12,17,4,M.shade);oval(x+13,y+8,15,5,C.ink);oval(x+13,y+8,14,4,'#7a5a3c');for(let i=0;i<20;i++)R(x+1+int(24),y+5+int(7),4,1,['#a07a4e','#59402e'][int(2)]);for(let i=0;i<n;i++){const c=['#c8443a','#5a9a5a','#4f7ac8'][i%3],q=x+4+i*7;oval(q+2,y+3,3,5,C.ink);oval(q+2,y+3,2,4,c);R(q+1,y,1,3,'#f4e4c8');R(q+3,y+4,1,1,'#f4e4c8')}for(let i=0;i<9;i++)R(x+1+i*3,y+9+(i%2),4,2,i%2?'#8d6844':'#6a4a30')};
      const hoard=(x,y)=>{oval(x+15,y+15,20,4,M.shade);for(let j=0;j<13;j++){const q=Math.round(17*Math.sqrt(j/12));R(x+15-q-1,y+j+1,q*2+3,1,C.ink)}for(let j=1;j<13;j++){const q=Math.round(16*Math.sqrt(j/12));for(let i=-q;i<=q;i++)R(x+15+i,y+j,1,1,['#e8b84a','#c8923a','#ffe38a','#a8742f'][int(4)])}for(const[a,b,c]of[[8,6,'#e5484d'],[18,4,'#41c7e8'],[24,9,'#7ed957'],[13,10,'#c58aff']])ob(x+a,y+b,2,2,c);ob(x+4,y-1,3,5,'#e8b84a');ob(x+3,y-3,5,2,'#ffe38a');ob(x+21,y-6,2,11,'#dfe3ea');R(x+19,y-1,6,1,C.gold)};
      const bones=(x,y,m)=>{const Q=(a,b,w,h,c)=>R(m?x+60-a-w:x+a,y+b,w,h,c),K='#e9dcc0',D='#b8a888';oval(x+30,y+24,36,4,M.shade); // the skeleton of a great dragon
        for(let i=0;i<7;i++){Q(18+i*6-1,4+Math.abs(i-2),4,18-Math.abs(i-2),C.ink)}for(let i=0;i<7;i++){Q(18+i*6,5+Math.abs(i-2),2,16-Math.abs(i-2),K);Q(18+i*6+1,8,1,12,D)}Q(13,2,50,5,C.ink);Q(14,3,48,3,K);for(let i=0;i<8;i++)Q(15+i*6,1,2,2,K);
        Q(-1,4,17,13,C.ink);Q(0,5,15,8,K);Q(1,13,12,3,K);Q(4,7,4,4,C.ink);Q(5,8,2,2,'#ff7a3d');Q(0,12,13,1,C.ink);for(let i=0;i<5;i++)Q(1+i*3,12,1,2,K);Q(12,0,8,3,C.ink);Q(12,1,7,1,K)};
      const spire=(x,y,w,h)=>{oval(x+(w>>1),y+h,w*.7|0,3,M.shade);for(let j=-1;j<h;j++){const q=Math.max(1,Math.round(Math.pow((j+1)/h,.7)*w/2+Math.sin(j*.9)));R(x+(w>>1)-q-1,y+j,q*2+2,j<0?1:2,C.ink)}for(let j=0;j<h;j++){const q=Math.max(1,Math.round(Math.pow((j+1)/h,.7)*w/2+Math.sin(j*.9)));R(x+(w>>1)-q,y+j,q*2,1,j%6?'#6b5a5f':'#5a4a50');R(x+(w>>1)-q,y+j,Math.max(1,q*.6|0),1,'#92808a')}};
      spire(-10,56,28,46);spire(334,52,32,52);mast(34,70);mast(322,86);brazier(18,112);bones(-28,142,true);brazier(338,124);hoard(328,158);nest(-2,182,3);spire(342,186,26,30);brazier(20,214);nest(326,232,3);bones(318,262);spire(-12,240,26,38);mast(14,276);
      nest(-6,336,2);brazier(346,330);spire(346,360,18,14);
    },
  };
  R(0,0,W,H,M.ground);GROUND[M.id]();
  // the camp we are protecting: the same on every map, with ground and plants that match. The fire and the chocobos are drawn live, by drawFire and drawFlock
  const yb=H-6,WOOD='#73464c',PLANK='#8f5d46',DARKW='#4f3138',CLOTH='#e6d6b4',FOLD='#c2ab86';
  R(0,vy+4,W,VILL-4,M.soil);for(let x=0;x<W;x+=2)R(x,vy+1+Math.round(Math.sin(x*.13)+rnd()*2),2,5,M.soil); // ragged edge, no wall: a camp in the open
  for(let i=0;i<150;i++)R(int(W),vy+8+int(VILL-8),2,1,M.soil2);
  R(0,H-5,W,5,M.road);for(let i=0;i<55;i++)R(int(W),H-5+int(4),2,1,M.road2);
  oval(FIRE.x,yb-1,26,6,M.soil2);oval(FIRE.x,yb-1,18,4,M.road);oval(FIRE.x,yb-1,11,3,M.road2); // firelight on the ground
  const shadow=(x,w)=>R(x,yb,w,2,M.shade);
  const wheel=(x,r)=>{const y=yb-r;oval(x,y,r,r,C.ink);oval(x,y,r-1,r-1,PLANK);oval(x,y,r-2,r-2,DARKW);R(x-r+2,y,r*2-3,1,PLANK);R(x,y-r+2,1,r*2-3,PLANK);R(x,y,1,1,C.gold)};
  const wagon=x=>{ // covered wagon, 42 wide, the open end facing the fire
    shadow(x-1,44);const top=yb-29,h=17,cut=j=>[5,3,2,1,1][j]||0;
    for(let j=-1;j<h;j++){const i=cut(Math.max(0,j));R(x+i-1,top+j,42-2*i+2,1,C.ink)}
    for(let j=0;j<h;j++){const i=cut(j);R(x+i,top+j,42-2*i,1,j<2?'#f6ecd2':j>12?FOLD:CLOTH)}
    for(const i of[11,21,31])R(x+i,top+1,1,h-1,FOLD); // hoops under the canvas
    R(x+2,top+4,5,h-4,C.ink);R(x+3,top+3,3,1,C.ink);R(x+3,top+11,3,2,C.gold); // the opening, with a lantern
    ob(x+1,yb-12,40,5,WOOD);R(x+1,yb-12,40,1,PLANK);for(const i of[10,20,30])R(x+i,yb-11,1,4,DARKW);
    wheel(x+9,5);wheel(x+33,6)};
  const tent=x=>{ // striped travel tent with a pennant, 30 wide
    shadow(x-2,34);const top=yb-24,w=j=>Math.round(2+j*.56);
    for(let j=-1;j<24;j++){const k=w(Math.max(0,j));R(x+15-k-1,top+j,2*k+2,1,C.ink)}
    for(let j=0;j<24;j++){const k=w(j);for(let i=-k;i<k;i++){const q=(i+.5)/k;R(x+15+i,top+j,1,1,Math.abs(q)<.2?(j>9?C.ink:CLOTH):Math.abs(q)<.6?'#3b6fc9':q<0?CLOTH:FOLD)}}
    for(let j=18;j<20;j++){const k=w(j);R(x+15-k,top+j,k-3,1,C.gold);R(x+18,top+j,k-3,1,C.gold)}
    R(x+15,top-6,1,6,C.ink);R(x+16,top-7,6,4,C.ink);R(x+16,top-6,5,2,'#b13e53')};
  const PLANT={
    night:x=>{R(x,yb-4,2,4,WOOD);ob(x-5,yb-9,12,4,M.tree);ob(x-3,yb-13,8,4,M.tree);ob(x-1,yb-17,4,4,M.tree)},
    forest:x=>{shadow(x-5,13);ob(x-1,yb-7,4,7,'#4a3529');oval(x,yb-14,9,8,'#0f1d18');oval(x,yb-14,8,7,'#174132');oval(x-1,yb-15,6,5,M.tree);oval(x-3,yb-17,3,2,'#2b7051')},
    barrens:x=>{shadow(x-5,13);ob(x-1,yb-18,4,18,M.tree);ob(x-6,yb-13,2,6,M.tree);ob(x+6,yb-15,2,6,M.tree);R(x-6,yb-8,6,2,M.tree);R(x+2,yb-10,6,2,M.tree);R(x-1,yb-18,1,18,'#a3a451')}, // cactus
    graveyard:x=>{shadow(x-5,13);ob(x-1,yb-14,3,14,M.tree);for(const[a,b]of[[-4,-15],[-6,-18],[4,-16],[6,-20],[0,-19]]){ob(x+a,yb+b,2,4,M.tree)}ob(x-3,yb-12,2,2,M.tree);ob(x+2,yb-13,2,2,M.tree);R(x-1,yb-14,1,14,'#6d6078')}, // bare bush
    mountains:x=>{shadow(x-5,13);ob(x-1,yb-4,3,4,WOOD);for(const[v,q]of[[-9,7],[-14,5],[-19,3]]){for(let j=0;j<6;j++){const e=Math.round(j/5*q);R(x-e-1,yb+v+j,e*2+3,1,C.ink)}for(let j=0;j<5;j++){const e=Math.round(j/5*q);R(x-e,yb+v+j,e*2+1,1,j<2?WHITE:M.tree)}}}, // snowy fir
    ruins:x=>{shadow(x-6,15);ob(x-3,yb-12,7,12,'#8c998f');R(x-3,yb-12,2,12,'#b8c4b4');R(x+1,yb-12,1,12,'#626f68');ob(x-5,yb-2,11,2,'#8c998f');R(x-4,yb-14,4,3,M.tree);R(x+1,yb-9,2,6,'#6da85f');R(x-3,yb-5,3,2,M.tree)}, // broken pillar
    city:x=>{shadow(x-5,13);ob(x-1,yb-16,3,16,M.tree);R(x-1,yb-16,1,16,'#a7b1c4');ob(x-4,yb-20,9,5,'#ffcd75');R(x-3,yb-19,4,2,'#fff3c4');ob(x-3,yb-2,7,2,M.tree)}, // street lamp
    lava:x=>{shadow(x-6,15);for(const[a,h,w]of[[-5,10,4],[-1,18,5],[4,12,4]]){for(let j=-1;j<h;j++){const q=Math.max(1,Math.round((j+1)/h*w/2));R(x+a-q-1,yb-h+j,q*2+2,1,C.ink)}for(let j=0;j<h;j++){const q=Math.max(0,Math.round((j+1)/h*w/2));R(x+a-q,yb-h+j,q*2+1,1,'#453040');R(x+a-q,yb-h+j,1,1,'#7d6378')}}R(x-7,yb-1,14,1,'#e0512b')}, // obsidian
    islands:x=>{shadow(x-5,13);for(const[a,h,c]of[[-4,9,'#c58aff'],[-1,16,'#c58aff'],[3,11,'#ff8ff0']]){ob(x+a,yb-h,3,h,c);R(x+a,yb-h,1,h,WHITE);R(x+a+2,yb-h+2,1,h-2,M.tree)}}, // crystals
    peak:x=>{shadow(x-5,13);ob(x-1,yb-9,3,9,'#4a4552');ob(x-4,yb-12,9,3,M.tree);R(x-4,yb-12,9,1,'#a39bb0');for(const[a,h]of[[-3,4],[-1,7],[2,5]]){R(x+a,yb-12-h,2,h,'#ff7a3d');R(x+a,yb-11-Math.round(h*.6),2,Math.round(h*.6)-1,C.gold)}}, // brazier
  }[M.id];
  PLANT(6);tent(11);PLANT(W-3);wagon(W-45);
  for(const x of[-8,-5,5,8])ob(FIRE.x+x-1,yb-2,2,2,C.stone); // ring of stones
  R(FIRE.x-7,yb-3,15,3,C.ink);R(FIRE.x-6,yb-2,13,1,PLANK);R(FIRE.x-4,yb-3,9,1,WOOD); // firewood
});
// The map follows the round number, also when the camp is overrun and the round drops back. It fades over; the squares change halfway.
const MAP_FADE=.7;let mapNow=0,mapOld=0,mapT=1; // mapT: 0..1 through the fade from mapOld to mapNow
const map=()=>MAPS[mapT<.5?mapOld:mapNow];
function drawMap(dt){
  const to=mapAt(round);if(to!==mapNow){mapOld=mapNow;mapNow=to;mapT=0}
  mapT=Math.min(1,mapT+dt/MAP_FADE);
  ctx.drawImage(MAPS[mapT<1?mapOld:mapNow].img,0,0);
  if(mapT<1){ctx.globalAlpha=mapT;ctx.drawImage(MAPS[mapNow].img,0,0);ctx.globalAlpha=1}
  drawFog(dt);drawAir(dt);drawFlock();drawFire();
}
// Fog over the graveyard: two layers of soft banks drifting past each other on the ground, under everyone's feet. In real time, like the fire.
let fogIn=0;const FOG=[11,29].map(seed=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');let s=seed;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};g.fillStyle='#b9b4d0';
  for(let i=0;i<9;i++){const x=rnd()*W,y=fieldTop+30+rnd()*(H-VILL-fieldTop-70),rx=45+rnd()*45,ry=6+rnd()*7;for(let q=0;q<4;q++){g.globalAlpha=.035;for(let j=-Math.round(ry);j<=ry;j++){const w=Math.round((rx-q*9)*Math.sqrt(Math.max(0,1-j*j/((ry-q)*(ry-q)+.1))));for(const o of[-W,0,W])g.fillRect(Math.round(x-w+o),Math.round(y+j),w*2,1)}}}
  return c});
function drawFog(dt){
  fogIn=Math.max(0,Math.min(1,fogIn+(MAPS[mapNow].fog?dt:-dt)/MAP_FADE));if(!fogIn)return;
  const t=stillFire.matches?0:performance.now()/1000;ctx.globalAlpha=fogIn;
  FOG.forEach((c,n)=>{const x=Math.round(((n?-5:8)*t%W+W)%W);ctx.drawImage(c,x,0);ctx.drawImage(c,x-W,0)});ctx.globalAlpha=1;
}
// What drifts through the air of a map (air): snow and the like. n = how many bits, c = colors, vx, vy = speed, sway = how far they swing, in real time.
let airIn=0,airOf=null;
function drawAir(dt){
  const A=MAPS[mapNow].air;airIn=Math.max(0,Math.min(1,airIn+(A&&A===airOf?dt:-dt)/MAP_FADE));if(!airIn)airOf=A;if(!airOf||!airIn)return;
  const a=airOf,t=stillFire.matches?0:performance.now()/1000,top=fieldTop,h=H-VILL-top,mod=(v,m)=>(v%m+m)%m;ctx.globalAlpha=airIn*(a.alpha||.8);
  for(let i=0;i<a.n;i++){const f=.6+rnd2(i+5)*.8;rect(Math.round(mod(rnd2(i)*W+a.vx*f*t+Math.sin(t*.9+i)*a.sway,W)),Math.round(top+mod(rnd2(i+90)*h+a.vy*f*t,h)),i%4?1:2,i%4?1:2,a.c[i%a.c.length])}ctx.globalAlpha=1;
}
// The campfire: three flame shapes taking turns in real time, at any game speed. Each row is [left, width] from the bottom up.
const FLAMES=[
  {out:[[-6,13],[-6,13],[-6,13],[-6,12],[-5,11],[-5,10],[-4,8],[-3,6],[-3,5],[-2,4],[-2,3],[-1,2],[-1,1]],mid:[[-4,9],[-4,9],[-4,8],[-3,7],[-3,6],[-2,4],[-1,2],[-1,1]],spark:[4,-15]},
  {out:[[-6,13],[-6,13],[-6,13],[-5,12],[-5,11],[-4,10],[-3,8],[-2,7],[-1,5],[0,4],[1,2],[1,2],[1,1],[1,1]],mid:[[-4,9],[-4,9],[-3,8],[-3,7],[-2,6],[-1,4],[0,3],[1,1]],spark:[-4,-16]},
  {out:[[-6,13],[-6,13],[-6,12],[-5,11],[-5,11],[-4,8],[-4,7],[-3,6],[-2,4],[-1,3],[0,1]],mid:[[-4,9],[-4,9],[-4,8],[-3,7],[-2,5],[-1,3],[0,1]],spark:[1,-17]},
];
const stillFire=matchMedia('(prefers-reduced-motion: reduce)');
function drawFire(){
  const f=FLAMES[stillFire.matches?0:Math.floor(performance.now()/170)%3],row=(rows,c)=>rows.forEach(([x,w],j)=>rect(FIRE.x+x,FIRE.y-j,w,1,c));
  row(f.out,'#ef7d57');row(f.mid,C.gold);rect(FIRE.x-2,FIRE.y-2,4,3,'#fff3c4');rect(FIRE.x+f.spark[0],FIRE.y+f.spark[1],1,1,C.gold);
}
// The chocobos at the camp. Sprites are rows of letters, one per pixel, facing right; the dark outline is added around them.
const INKED={Y:'#ffd34d',L:'#fff09a',D:'#dd9a2e',O:'#f08a3c',o:'#b8592a',E:C.ink,W:'#ffffff',S:'#b13e53',G:'#48b3a6'};
function inked(rows,flip=false){
  const w=Math.max(...rows.map(r=>r.length)),o=document.createElement('canvas'),g=o.getContext('2d');o.width=w+2;o.height=rows.length+2;
  const each=f=>rows.forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=='.')f(flip?w-x:x+1,y+1,INKED[k])}));
  g.fillStyle=C.ink;each((x,y)=>{g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)});each((x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)});return o;
}
const BIRD_HEAD=['.......YY..YY........','......YYYYYYYY.......','.....YY.YYYYYYY......','.......YYYYYYYYY.....','........LYYYWEYOO....','.......YYYYYEEYOOOO..','........YYYYYYYOOOOO.','.........YYYYYYooo.O.','..........YYYYD......'],
  BIRD_NECK=['..........YYYD.......','..........YYYD.......','Y.........YYYD.......','YY.Y......YYYYD......'],
  BIRD_BODY=['.YYY.YYYYYYYYYYY.....','YYYYYYYLLLYYYYYYY....','.YYYYYLLLLLYYYYYY....','YYYYYYLLLLLYYYYYY....','.YY.YYDLLLDYYYYYD....','.....YYDDDYYYYYD.....','......DYYYYYYDD......','.......DDYYDD........'],
  BIRD_LEGS=['.......OO..OO........','.......OO..OO........','........O...O........','........O...O........','.......oO..oO........','.......OOO.OOO.......'],
  SADDLE=['.YYY.GGGGGYYYYYY.....','YYYYYSSSSSSYYYYYY....','.YYYYSSSSSSGGGGYY....'];
// look: up, dipped (the neck one pixel shorter) and with the eyes closed
const flock=[{x:41,y:H-6,saddle:true},{x:W-68,y:H-6,flip:true}].map((b,i)=>{
  const body=[...(b.saddle?SADDLE:BIRD_BODY.slice(0,3)),...BIRD_BODY.slice(3),...BIRD_LEGS],shut=BIRD_HEAD.map(r=>r.replace('WE','YY').replace('EE','DD'));
  return{...b,i,up:inked([...BIRD_HEAD,...BIRD_NECK,...body],b.flip),dip:inked([...BIRD_HEAD,...BIRD_NECK.slice(1),...body],b.flip),shut:inked([...shut,...BIRD_NECK,...body],b.flip)}});
function drawFlock(){ // in real time, like the fire
  const t=stillFire.matches?0:performance.now()/1000,put=(o,x,y)=>ctx.drawImage(o,x,y-o.height+1); // y: the row the feet stand on
  for(const b of flock){const k=(t+b.i*1.9)%5.3;put(k>5.1?b.shut:k>2&&k<2.35||k>2.7&&k<3.05?b.dip:b.up,b.x,b.y)}
}
