// ---- the meter (james): what every hero does in this round, like the ACT overlay of Final Fantasy XIV. It stands left of the game, see fit() in start.js ----
// dmg = damage that got through, shields of enemies included. heal = health really given back, plus what the shields a hero gave took for others.
// taken = damage after everything that makes it smaller, shields included. Only fighting counts: the walk back between waves adds neither time nor numbers.
// Seconds are the game's own, the same as those of cooldowns and attack speed, so the speed button changes no number.
let meter={round:0,time:0,struck:0,of:new Map()}; // of: hero index -> {dmg,heal,taken}. struck: the last wave in which a blow fell
const newMeter=()=>{meter={round,time:0,struck:0,of:new Map(units.map(u=>[u.hero,{dmg:0,heal:0,taken:0}]))}};
function credit(k,u,v){ // u: the hero it belongs to. Whatever nobody of the team did has none
  if(!u||u.hero==null||!(v>0)||phase!=='battle'||regroup)return;
  if(k!=='heal')meter.struck=wave;
  let m=meter.of.get(u.hero);if(!m)meter.of.set(u.hero,m={dmg:0,heal:0,taken:0}); // joined during the round
  m[k]+=v}
function meterClock(dt){if(meter.struck===wave)meter.time+=dt} // runs from the first blow of a wave to its end, while anyone stands
const METER_KEY='pixel-defense-meter',METER_COLOR={tank:'#2f5da8',healer:'#2a7a47'},DPS_COLOR='#8f3040'; // the role colors of Final Fantasy XIV
const meterEl=id=>document.getElementById(id); // $ of admin.js comes later than the first frame
const meterUi={by:'dmg',open:true,next:0,rows:new Map()};
try{const o=JSON.parse(localStorage.getItem(METER_KEY));if(o){if(['dmg','heal','taken'].includes(o.by))meterUi.by=o.by;meterUi.open=o.open!==false}}catch(e){}
const inShort=v=>{if(v<.05)return'0';for(const[n,s]of[[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']])if(v>=n*.9995)return(v/n).toFixed(v<n*99.95?1:0)+s;return v.toFixed(v<9.95?1:0)};
function heroIcon(i){ // drawn on the field and copied from there, before the frame paints over it
  const c=document.createElement('canvas');c.width=16;c.height=18;ctx.clearRect(0,0,16,18);drawHero(i,1,2);c.getContext('2d').drawImage(field,0,0,16,18,0,0,16,18);return c}
function meterRow(name,icon,color){
  const el=document.createElement('div'),cells=[0,1,2,3].map(()=>document.createElement('span')),n=document.createElement('span');el.className='row';n.textContent=name;el.append(icon,n,...cells);return{el,cells,color}}
function fillRow(R,m,part,bar){ // part: its share of the team's sum. bar: how long the bar is, against the first in the list
  const s=meter.time||1;[inShort(m.dmg/s),inShort(m.heal/s),inShort(m.taken),Math.round(part*100)+''].forEach((t,i)=>{if(R.cells[i].textContent!==t)R.cells[i].textContent=t});
  if(R.color){const p=(bar*100).toFixed(1)+'%';R.el.style.background=`linear-gradient(90deg,${R.color} ${p},#2a3050 ${p})`}}
function drawMeter(now){ // four times a second is plenty to read
  if(now<meterUi.next)return;meterUi.next=now+250;
  meterEl('meter-time').textContent=meter.round?'Round '+meter.round+'  '+Math.floor(meter.time/60)+':'+String(Math.floor(meter.time%60)).padStart(2,'0'):'';
  if(!meterUi.open)return;
  const by=meterUi.by,list=[...meter.of].sort((a,b)=>b[1][by]-a[1][by]),team={dmg:0,heal:0,taken:0},box=meterEl('meter-rows');
  for(const[,m]of list)for(const k in team)team[k]+=m[k];
  const els=list.map(([i,m])=>{
    let R=meterUi.rows.get(i);if(!R)meterUi.rows.set(i,R=meterRow(HEROES[i].name,heroIcon(i),METER_COLOR[HEROES[i].job]||DPS_COLOR));
    fillRow(R,m,team[by]?m[by]/team[by]:0,list[0][1][by]?m[by]/list[0][1][by]:0);return R.el});
  if(list.length){const R=meterUi.team||(meterUi.team=meterRow('Team',document.createElement('span')));R.el.classList.add('team');fillRow(R,team,team[by]?1:0);els.push(R.el)}
  else{const p=meterUi.none||(meterUi.none=Object.assign(document.createElement('div'),{className:'none',textContent:'Numbers show up in a fight.'}));els.push(p)}
  if(els.length!==box.children.length||els.some((e,n)=>box.children[n]!==e))box.replaceChildren(...els)}
function setMeter(o){Object.assign(meterUi,o);meterUi.next=0;try{localStorage.setItem(METER_KEY,JSON.stringify({by:meterUi.by,open:meterUi.open}))}catch(e){}showMeter()}
function showMeter(){
  const b=meterEl('meter-open');b.textContent='Meter '+(meterUi.open?'-':'+');b.setAttribute('aria-expanded',meterUi.open);meterEl('meter-body').hidden=!meterUi.open;
  for(const c of document.querySelectorAll('#meter [data-by]'))c.setAttribute('aria-pressed',c.dataset.by===meterUi.by)}
meterEl('meter-open').onclick=()=>setMeter({open:!meterUi.open});
for(const c of document.querySelectorAll('#meter [data-by]'))c.onclick=()=>setMeter({by:c.dataset.by});
showMeter();
