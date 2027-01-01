// ---- sound effects: every hero ability is heard as its name pops up. Made of sound waves like the music, no sound files ----
// Which ability sounds how is written down in game/sounds.py (SOUNDS). The volume belongs to this device, like that of the music.
const SFX_KEY='pixel-defense-sfx-volume',SFX_OFF_KEY='pixel-defense-sfx',SFX_LOUD=.32; // SFX_LOUD: with the slider all the way up
let sfxVolume=.5; // the slider, 0 to 1, by ear like the one of the music
try{const v=parseFloat(localStorage.getItem(SFX_KEY));if(v>=0&&v<=1)sfxVolume=v;
  if(localStorage.getItem(SFX_OFF_KEY)==='0'){sfxVolume=0;localStorage.setItem(SFX_KEY,'0')}localStorage.removeItem(SFX_OFF_KEY)}catch(e){} // there was a button for a moment: who had switched it off keeps the silence
const sfxLoudness=()=>SFX_LOUD*sfxVolume**1.66;
const SOUND_OF=Object.fromEntries(SPELLS.flat().filter(S=>SOUNDS[S.id]).map(S=>[S.name,{kind:SOUNDS[S.id][0],n:SOUNDS[S.id][1],top:S.top}]));
// A tone that slides from note a to note b
function slideTone(to,wave,a,b,at,len,vol){
  const{ac,waves}=snd,o=ac.createOscillator(),g=ac.createGain();
  if(waves[wave])o.setPeriodicWave(waves[wave]);else o.type=wave;
  o.frequency.setValueAtTime(hz(a),at);o.frequency.exponentialRampToValueAtTime(hz(b),at+len);
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.008);g.gain.exponentialRampToValueAtTime(.001,at+len);
  o.connect(g).connect(to);o.start(at);o.stop(at+len+.02);
}
// Noise that slides from a to b Hz. kind: what the filter lets through. slow: seconds until it is loudest
function rush(to,kind,a,b,at,len,vol,slow=.005){
  const{ac,noise}=snd,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=noise;s.loop=true;f.type=kind;f.Q.value=kind==='bandpass'?1.4:.7;f.frequency.setValueAtTime(a,at);f.frequency.exponentialRampToValueAtTime(b,at+len);
  g.gain.setValueAtTime(.001,at);g.gain.linearRampToValueAtTime(vol,at+slow);g.gain.exponentialRampToValueAtTime(.001,at+len);
  s.connect(f).connect(g).connect(to);s.start(at,Math.random()*.2);s.stop(at+len+.02);
}
const run=(to,wave,n,steps,at,gap,len,vol)=>steps.forEach((s,i)=>tone(to,wave,n+s,at+i*gap,len,vol,.25)); // notes one after the other
const KINDS={ // o: where to, n: the note, t: when
  slash(o,n,t){rush(o,'bandpass',hz(n)*14,hz(n)*3,t,.16,.9);slideTone(o,.125,n+24,n+7,t,.12,.12)},
  slashes(o,n,t){for(let i=0;i<3;i++){rush(o,'bandpass',hz(n)*(8+i*2),hz(n)*2,t+i*.085,.09,.75);slideTone(o,.125,n+12+i*3,n+i*3,t+i*.085,.07,.12)}},
  punches(o,n,t){for(let i=0;i<4;i++){slideTone(o,'triangle',n-5+i*2,n-24,t+i*.07,.08,.5);rush(o,'lowpass',2400,500,t+i*.07,.05,.5)}},
  slam(o,n,t){slideTone(o,'triangle',n+19,n-7,t,.3,.9);rush(o,'lowpass',1800,120,t,.32,.8)},
  boom(o,n,t){rush(o,'lowpass',hz(n)*26,70,t,.6,1);slideTone(o,'triangle',n+14,n-10,t,.45,.7)},
  fire(o,n,t){rush(o,'bandpass',hz(n)*1.5,hz(n)*6,t,.42,1,.12);slideTone(o,.25,n-12,n+5,t,.2,.12);for(let i=0;i<4;i++)rush(o,'highpass',2500,2500,t+.14+i*.06,.025,.25)},
  ice(o,n,t){run(o,.125,n+12,[19,12,16,7,0],t,.05,.16,.17);rush(o,'highpass',7000,3500,t,.3,.18)},
  thunder(o,n,t){rush(o,'highpass',1200,500,t,.1,.6);for(let i=0;i<5;i++)slideTone(o,.5,n+12-i*5+(i%2)*7,n-i*5,t+i*.045,.055,.24);rush(o,'lowpass',900,90,t+.12,.42,.6)},
  heal(o,n,t){run(o,'triangle',n,[0,4,7,12],t,.065,.22,.4);run(o,.5,n+12,[0,4,7,12],t+.03,.065,.12,.05)},
  chorus(o,n,t){for(const s of[0,7,12,16])tone(o,s?.5:'triangle',n+s,t+s*.006,.75,s?.1:.35,.5);run(o,'triangle',n+24,[0,4,7],t+.15,.09,.2,.16)},
  shield(o,n,t){tone(o,.5,n,t,.09,.22,.6);tone(o,.5,n+7,t+.07,.3,.24,.3);tone(o,'triangle',n+19,t+.07,.35,.2,.2)},
  shout(o,n,t){for(let i=0;i<6;i++)slideTone(o,.25,n+(i<2?i*2:3-i),n-2-i,t+i*.05,.07,.28);rush(o,'bandpass',hz(n)*5,hz(n)*2,t,.34,.5,.05)},
  buff(o,n,t){run(o,.25,n,[0,0,7],t,.08,.1,.2);tone(o,.25,n+12,t+.24,.28,.2,.3);tone(o,'triangle',n,t+.24,.28,.3,.3)},
  haste(o,n,t){slideTone(o,.25,n,n+19,t,.18,.18);slideTone(o,.25,n+5,n+24,t+.12,.2,.18);rush(o,'highpass',2000,8000,t,.3,.2,.1)},
  dark(o,n,t){for(const d of[0,.25,6])slideTone(o,.5,n+d,n-5+d,t,.5,.16);slideTone(o,'triangle',n-12,n-17,t,.55,.5);rush(o,'lowpass',300,900,t,.4,.3,.25)},
  drain(o,n,t){for(let i=0;i<6;i++)slideTone(o,.5,n+12-i*3,n+8-i*3,t+i*.05,.06,.2);run(o,'triangle',n,[3,7,12],t+.3,.05,.12,.3)},
  shot(o,n,t){slideTone(o,.25,n+19,n-5,t,.16,.3);rush(o,'highpass',3000,1500,t,.05,.4)},
  gun(o,n,t){rush(o,'lowpass',7000,300,t,.2,1);slideTone(o,'triangle',n+19,n-5,t,.12,.8);rush(o,'lowpass',3000,200,t+.09,.22,.5)},
  arrows(o,n,t){for(let i=0;i<5;i++){slideTone(o,.125,n+12+(i*5)%7,n-2,t+i*.06,.07,.18);rush(o,'bandpass',3000,1200,t+i*.06,.05,.35)}},
  drill(o,n,t){for(let i=0;i<9;i++)tone(o,.25,n+(i%2)*3+i*.7,t+i*.032,.034,.22,1);rush(o,'highpass',2500,4500,t,.3,.25,.05)},
  laser(o,n,t){slideTone(o,.25,n+24,n,t,.42,.24);slideTone(o,.5,n+24.2,n+.2,t,.42,.14);slideTone(o,'triangle',n,n-12,t,.45,.35)},
  summon(o,n,t){run(o,.5,n,[0,3,7,10],t,.06,.1,.16);for(const s of[0,7,12])tone(o,s?.25:'triangle',n+s,t+.26,.4,s?.12:.45,.3);rush(o,'lowpass',200,1600,t,.3,.35,.25)},
  song(o,n,t){run(o,.25,n,[0,4,2,7],t,.11,.14,.16);run(o,'triangle',n-12,[0,7],t,.22,.24,.3)},
  stars(o,n,t){run(o,'triangle',n+12,[0,7,4,12,9,16],t,.055,.16,.28);run(o,.125,n+24,[0,7,4,12,9,16],t+.03,.055,.09,.05)},
  splash(o,n,t){for(let i=0;i<4;i++)slideTone(o,'triangle',n-5+(i*5)%9,n+10+(i*5)%9,t+i*.06,.07,.42);rush(o,'bandpass',900,2600,t,.2,.3,.04)},
  leap(o,n,t){slideTone(o,.5,n,n+19,t,.24,.22);rush(o,'bandpass',700,3500,t,.26,.4,.14)},
  pages(o,n,t){for(let i=0;i<4;i++)rush(o,'bandpass',hz(n)*6+i*500,hz(n)*3,t+i*.07,.045,.6,.015);tone(o,'triangle',n+12,t+.28,.3,.4,.2)},
  metal(o,n,t){for(const s of[0,5.6,13.3,18.7])tone(o,s?.125:.5,n+12+s,t,.34-s*.01,.13,.15);rush(o,'highpass',5000,3000,t,.06,.4)},
  bird(o,n,t){slideTone(o,.5,n-3,n+4,t,.06,.18);slideTone(o,.5,n+4,n-5,t+.06,.2,.2);rush(o,'bandpass',hz(n)*2,hz(n)*1.4,t+.05,.2,.3,.02)},
  frog(o,n,t){for(const d of[0,.17])for(let i=0;i<5;i++)slideTone(o,.25,n+i,n-4+i,t+d+i*.022,.024,.34)},
  ticking(o,n,t){for(let i=0;i<4;i++)tone(o,.5,n+(i===3?12:i%2*5),t+i*.09,.03,.28,.5)},
  wind(o,n,t){rush(o,'bandpass',hz(n)*2,hz(n)*7,t,.3,.9,.14);rush(o,'bandpass',hz(n)*7,hz(n)*2,t+.2,.35,.7,.1)},
  foe(o,n,t){for(let i=0;i<4;i++)slideTone(o,.5,n+3-i,n-4-i,t+i*.07,.1,.26);rush(o,'lowpass',500,150,t,.35,.5,.04)}, // the abilities of bosses and other enemies: a growl
};
// Makes them equally loud, a bit above the music at its starting volume; blasts stick out a little more. Measured, not guessed.
const LEVEL={drain:.8,shout:1.2,wind:.55,slam:.6,shield:.65,heal:.5,chorus:.55,slashes:.85,boom:.42,song:.8,shot:1.7,fire:.63,thunder:.65,stars:.7,buff:.7,dark:.55,summon:.5,splash:1.25,leap:.85,metal:1.25,laser:.8,gun:.5,drill:.8,ticking:1.2,pages:.65,punches:.8,frog:1.5,bird:.9};
const roll=(o,n,t)=>{run(o,.25,n,[-12,-5,0,4,7],t,.05,.07,.18);rush(o,'lowpass',200,2500,t,.27,.4,.22)}; // in front of a level 100 ability
// Eight heroes at five times the speed cast more than an ear can follow: the same sound waits a moment, and no more than a few play at once.
const SFX_APART=.07,SFX_SAME=.3,SFX_MOST=5,SFX_SPAN=.5; // seconds between two sounds, between two of the same; at most so many in so many seconds
let heard=[]; // {k,t}: the last sounds
function abilitySound(name,by){
  if(!sfxVolume||!snd||asleep()||snd.ac.state!=='running')return;
  const S=by.hero==null?{kind:'foe',n:45}:SOUND_OF[name];if(!S)return;
  const now=snd.ac.currentTime,k=by.hero==null?'foe':name;heard=heard.filter(h=>now-h.t<SFX_SPAN);
  if(heard.some(h=>now-h.t<(h.k===k?SFX_SAME:S.top?0:SFX_APART))||(heard.length>=SFX_MOST&&!S.top))return;
  heard.push({k,t:now});const at=now+.01;
  play(S,at,1/(1+.2*(heard.length-1)));
}
function play(S,at,part=1){ // part: softer when there is a lot going on
  const g=snd.ac.createGain();g.gain.value=(LEVEL[S.kind]||1)*part;g.connect(snd.sfx);setTimeout(()=>g.disconnect(),3000);
  if(S.top)roll(g,S.n,at);KINDS[S.kind](g,S.n,at+(S.top?.25:0));
}
function trySound(){if(sfxVolume&&snd&&snd.ac.state==='running')play(SOUND_OF['HOLY SHIELD'],snd.ac.currentTime+.05)} // as the slider is let go: how loud is it now
