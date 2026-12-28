const W=360,H=424,cv=document.getElementById('c'),view=cv.getContext('2d'),field=document.createElement('canvas'),ctx=field.getContext('2d'),msg=document.getElementById('msg');
field.width=W;field.height=H; // the game is drawn here, one dot per pixel; show() enlarges it onto the page's canvas (cv)
const C={ink:'#1a1c2c',night:'#21263d',dot:'#2a3050',slate:'#333c57',stone:'#566c86',mist:'#94b0c2',gold:'#ffcd75'};
// Grid: 8 squares above the camp, a front and a back row, all open from the start. Heroes can be dragged from one to another.
const COLS=4,ROWS=2,MAX=COLS*ROWS,SIZE=28,GAP=4,INSET=(SIZE-14)/2,VILL=44,BOTTOM=52,BAR=28; // INSET: from a square's edge to the 14x14 hero in it. BAR: height of the black status bar at the top; the field starts below it
const ORD=[1,2,0,3],spots=[],ranked=[];
(function(){
  const w=COLS*SIZE+(COLS-1)*GAP,x0=Math.round((W-w)/2);
  for(let rb=0;rb<ROWS;rb++)for(let col=0;col<COLS;col++)spots[rb*COLS+col]={x:x0+col*(SIZE+GAP),y:H-BOTTOM-SIZE-rb*(SIZE+GAP)};
  for(let rb=0;rb<ROWS;rb++)ORD.forEach(col=>ranked.push(rb*COLS+col)); // middle first: the order heroes fill empty squares
})();
const noOne=()=>Array.from({length:MAX},()=>({hero:null}));
let grid=noOne(); // grid[square] = {hero,paid}; hero is an index into HEROES, or null when empty; paid = copper spent on that hero
const isEmpty=k=>!!grid[k]&&grid[k].hero==null;
let pick=-1; // the empty square the player tapped for the next purchase
let bench=[]; // heroes resting at the camp, in the same {hero,paid} form, plus seat: their place at the fire. They keep their upgrades and can still be upgraded
// A place is one number for both: 0 to MAX-1 is a square, MAX and up is bench[place-MAX]
const at=k=>k<MAX?grid[k]:bench[k-MAX],placeOf=i=>{const k=grid.findIndex(q=>q.hero===i);return k>=0?k:MAX+bench.findIndex(q=>q.hero===i)};
const dest=()=>isEmpty(pick)?pick:ranked.find(isEmpty)??MAX+bench.length; // where the next hero goes: the camp once all squares are taken
function settle(q,k=dest()){if(k<MAX)grid[k]=q;else{k=MAX+bench.length;bench.push(q)}return k} // puts a new hero in its place and returns that place
let owned=[],ups=[],boughtAny=false; // filled by reset(), one entry per hero. // ups[i]: levels bought for hero i; boughtAny: prices only apply after the first hero is bought
let garden={}; // the White Mage's count of spells and unspent WHITE LILIES carry over to the next round: one round rarely has the nine spells AFFLATUS MISERY takes
function reset(){garden={};pick=-1;grid=noOne();bench=[];owned=HEROES.map(()=>false);ups=HEROES.map(()=>0);boughtAny=false}
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
const rr=(x,y,w,h,c)=>{rect(x+1,y,w-2,h,c);rect(x,y+1,w,h-2,c)}; // rounded corners: cut the 4 corner pixels
