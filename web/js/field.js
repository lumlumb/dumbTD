let hover=-1,sel=-1,drag=null;
function drawSquare(x,y,edge,hero,out){
  const s=SIZE,cx=x+s/2,cy=y+s/2,Q=map().sq;
  rr(x-1,y-1,s+2,s+3,C.ink);rr(x,y,s,s,edge);rr(x+1,y+1,s-2,s-2,Q.face);   // stone tile: shadow, rim, face
  rect(x+2,y+1,s-4,1,Q.hi);rect(x+s-5,y+s-6,2,1,Q.crack);rect(x+s-4,y+s-5,1,2,Q.crack);rect(x+4,y+5,1,1,Q.crack); // highlight + little cracks
  if(out)return;if(hero!=null)drawHero(hero,x+INSET,y+INSET);else{rect(cx-2,cy-1,4,2,Q.plus);rect(cx-1,cy-2,2,4,Q.plus)}
}
function ghost(i,x,y,a=.4){ctx.globalAlpha=a;drawHero(i,x+INSET,y+INSET);ctx.globalAlpha=1} // a faint hero: it belongs here, or would land here
const shopping=()=>shopOpen&&tip>=0&&!(drag&&drag.moved)?tip:-1; // the shop card being looked at, or -1
function drawSpot(k){
  const{x,y}=spots[k],s=SIZE,Q=map().sq,sl=grid[k],dragging=drag&&drag.moved;
  if(dragging&&k===drag.from){ // the spot being left: shows who comes here if the drop is a swap
    const o=hover!==k&&at(hover);rr(x-1,y-1,s+2,s+2,Q.ring);rr(x,y,s,s,C.stone);rr(x+1,y+1,s-2,s-2,Q.away);if(o&&o.hero!=null)ghost(o.hero,x,y,.6);return}
  const out=isOut(k),next=sl.hero==null&&k===dest()&&!dragging;
  drawSquare(x,y,out?Q.face:(shopOpen?next:k===sel)?C.gold:(dragging||k===hover||sel>=MAX)?C.mist:Q.rim,sl.hero,out||next&&shopping()>=0&&!owned[tip]);
  if(out)ghost(sl.hero,x,y,.25); // away fighting: this square is taken
}
function drawMark(){ // shop open: an arrow over the place the next purchase goes to, or over the hero an upgrade is for
  if(!shopOpen||(drag&&drag.moved))return;
  const i=shopping(),up=i>=0&&owned[i],k=up?placeOf(i):dest();
  const{x,y}=k<MAX?spots[k]:{x:home(k).x-SIZE/2,y:home(k).y-SIZE/2},cx=x+SIZE/2,ay=y-7+Math.floor(performance.now()/300)%2,c=up?'#a7f070':C.gold;
  if(i>=0&&!up)ghost(i,x,y,.6);
  rect(cx-4,ay-1,8,3,C.ink);rect(cx-3,ay+2,6,1,C.ink);rect(cx-2,ay+3,4,1,C.ink);rect(cx-3,ay,6,1,c);rect(cx-2,ay+1,4,1,c);rect(cx-1,ay+2,2,1,c);
}
const FONT={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',Q:'010101101111011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101101111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111','0':'111101101101111','1':'010110010010111','2':'110001010100111','3':'110001010001110','4':'101101111001001','5':'111100110001110','6':'011100111101111','7':'111001010100100','8':'111101111101111','9':'111101111001110','?':'111001010000010','/':'001001010100100','+':'000010111010000','-':'000000111000000','.':'000000000000010','%':'101001010100101',"'":'010010000000000',':':'000010000010000','!':'010010010000010',',':'000000000010010','(':'010100100100010',')':'010001001001010'};
let halo=false; // on: loose text gets a dark outline, for pale ground
function text(s,x,y,c,z=1){if(halo){halo=false;for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])text(s,x+a,y+b,C.ink,z);halo=true}for(const ch of s){const g=FONT[ch];if(g)for(let i=0;i<15;i++)if(g[i]==='1')rect(x+(i%3)*z,y+(i/3|0)*z,z,z,c);x+=4*z}return x}
// The slim font, for the one line that tells what an ability does: I . and ' are one dot wide and spaces are narrower, so more fits.
const SLIM={I:1,'.':1,"'":1,' ':2};
const slimWidth=s=>[...s].reduce((n,ch)=>n+(SLIM[ch]||3)+1,-1); // info_width in game/model.py has to say the same
function slimText(s,x,y,c){for(const ch of s){if(ch==='I')rect(x,y,1,5,c);else text(ch,SLIM[ch]===1?x-1:x,y,c);x+=(SLIM[ch]||3)+1}return x}
