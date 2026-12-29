const $=id=>document.getElementById(id),fighting=()=>phase==='battle'||(say('Press START first.'),false),resting=()=>phase==='idle'||(say('Finish the current round first.'),false);
function setPaused(on){paused=on;$('pau')?.setAttribute('aria-pressed',on)} // STOP and START in the game, and the admin button
function setRerun(on){if(on)setAuto(true);rerun=on;say(on?'Auto re-run is on: this stage repeats.':'Auto re-run is off.')}
function setAuto(on){auto=on;autoT=0;if(!on)rerun=false;$('aut')?.setAttribute('aria-pressed',on);say(on?'Auto is on: rounds start by themselves.':'Auto is off.')} // the switch in the game and the admin button are the same thing
const MOST_MONEY=999999e12; // 999999 diamonds, five times what every hero at the top level costs. Without a limit a huge number would break the save
function openMoney(){ // the one testing tool everyone has: adds money to the player's own wallet
  if($('money'))return;$('admin-side').append($('money-bar').content.cloneNode(true));
  $('addM').onclick=()=>{const a=Math.max(1,Math.floor(+$('amt').value||0)),t=+$('cur').value;copper=Math.max(copper,Math.min(copper+a*1000**t,MOST_MONEY))};
}
function openAdmin(){ // adds the admin menu to the page and makes its buttons work
  if($('adm'))return;$('admin-side').append($('admin').content.cloneNode(true));openMoney();$('menu').firstElementChild.after($('money')); // the money buttons move into the menu
  $('rst').onclick=()=>{reset();copper=START_COPPER;shopOpen=mapOpen=false;sel=-1;phase='idle';regroup=false;round=1;best=0;units=[];foes=[];shots=[];zones=[];fx=[];banner=null;campHp=VMAX;setAuto(false);setPaused(false);elsewhere=false;mark=seen=Date.now();playedFor=0;gift=null;save();pushOnline(true);info()};
  for(let r=1;r<=MAX_ROUND;r++)$('rnd').add(new Option('Round '+r,r));
  $('goR').onclick=()=>{if(phase!=='idle'){say('Finish the current round first.');return}round=+$('rnd').value;say('Jumped to round '+round+(BOSSES[round]?' ('+BOSSES[round].tag.toLowerCase()+': '+BOSSES[round].name.toLowerCase()+')':'')+'.')};
  const toggle=(id,f)=>{$(id).onclick=()=>$(id).setAttribute('aria-pressed',f())};
  $('pau').onclick=()=>setPaused(!paused);$('pau').setAttribute('aria-pressed',paused);
  $('aut').onclick=()=>setAuto(!auto);
  toggle('god',()=>{noDamage=!noDamage;say(noDamage?'Heroes and the camp take no damage.':'Damage is back to normal.');return noDamage});
  $('spd').value=speed;
  $('spd').onchange=()=>{speed=+$('spd').value};
  $('winR').onclick=()=>{if(fighting())endRound(true)};
  $('losR').onclick=()=>{if(fighting())endRound(false)};
  $('killW').onclick=()=>{if(fighting()){spawnQ=0;foes.forEach(f=>hurt(f,f.hp))}}; // killed enemies still drop their coins
  $('spn').onclick=()=>{if(!fighting())return;const B=BOSSES[$('foe').value];regroup=false;waveT=0;if(B)spawnBoss(B);else spawnFoe($('foe').value)};
  $('team').onclick=()=>{if(!resting())return;HEROES.forEach((_,i)=>{if(!owned[i]){settle({hero:i});owned[i]=true}});boughtAny=true;say('You have every hero. Cards now show the price of a level.')};
  $('delH').onclick=()=>{if(!resting())return;const q=at(sel);if(!q||q.hero==null){say('Tap a hero first, then - Hero.');return}const n=HEROES[q.hero].name;removeHero(sel);say(n+' removed.')};
  $('up5').onclick=()=>{if(!resting())return;if(!owned.some(Boolean)){say('Recruit a hero first.');return}owned.forEach((o,i)=>{if(o)ups[i]=Math.min(MAX_UPS,ups[i]+5)});say('Every hero on your team went up 5 levels.')}; // free, for testing
  for(const n of UNLOCK)$('lvl').add(new Option('Level '+n,n));
  $('setL').onclick=()=>{if(!resting())return;if(!owned.some(Boolean)){say('Recruit a hero first.');return}const n=+$('lvl').value;owned.forEach((o,i)=>{if(o)ups[i]=n-1});say('Every hero on your team is now level '+n+'.')}; // free, for testing
  $('adm').onclick=()=>menuOpen(menu.hidden);
  $('aut').setAttribute('aria-pressed',auto);
  // the menu starts open beside the game or where it fits below, and closed where the page would have to scroll
  const menu=$('menu'),menuOpen=o=>{menu.hidden=!o;$('adm').setAttribute('aria-expanded',o);$('adm').textContent='Admin menu '+(o?'-':'+')};
  menuOpen(true);fit();const box=$('admin-side');menuOpen(box.classList.contains('beside')||box.getBoundingClientRect().bottom<innerHeight);
}
