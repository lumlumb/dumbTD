// ---- music: a song per stage, made of sound waves while the game runs, so there are no sound files ----
// The songs are written down in game/music.py (SONGS). A browser lets a page make sound only after the first click, tap or key.
// The volume belongs to this device, not to the save: whoever silences the phone still has music on the computer. All the way down turns the music off.
const MUTE_KEY='pixel-defense-muted',VOLUME_KEY='pixel-defense-volume',MUSIC_LOUD=.32,SONG_FADE=.9; // MUSIC_LOUD: with the slider all the way up. SONG_FADE: seconds from one song to the next
let volume=.25; // the slider, 0 to 1, by ear: half of it sounds half as loud. It starts at a quarter, because james had the first version halved twice
try{const v=parseFloat(localStorage.getItem(VOLUME_KEY));if(v>=0&&v<=1)volume=v;
  if(localStorage.getItem(MUTE_KEY)==='1'){volume=0;localStorage.setItem(VOLUME_KEY,'0')}localStorage.removeItem(MUTE_KEY)}catch(e){} // there was a mute button once: who had pressed it keeps the silence
const loudness=()=>MUSIC_LOUD*volume**1.66; // half as loud to the ear is a tenth of the power, 10 dB down
let snd=null; // {ac, out: the music, sfx: the sound effects, noise, waves}: made at the first click
let tune=null; // the song that plays: {song, bars, gain, at: when its next step sounds, bar, step}
const hz=n=>440*2**((n-69)/12);
function soundOn(){ // makes the sound output; only works during a click, a tap or a key press
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  let ac;try{ac=new AC()}catch(e){return}
  const out=ac.createGain(),soft=ac.createBiquadFilter(),limit=ac.createDynamicsCompressor();
  out.gain.value=loudness();soft.type='lowpass';soft.frequency.value=7000;out.connect(soft).connect(limit).connect(ac.destination);
  const fx=ac.createGain(),top=ac.createDynamicsCompressor();fx.gain.value=sfxLoudness();fx.connect(top).connect(ac.destination); // apart from the music, so that a loud blast doesn't push it down
  const noise=ac.createBuffer(1,ac.sampleRate>>1,ac.sampleRate),d=noise.getChannelData(0);
  let v=0;const hold=Math.max(1,Math.round(ac.sampleRate/14000));for(let i=0;i<d.length;i++){if(i%hold===0)v=Math.random()<.5?-1:1;d[i]=v} // on or off, like the noise of an old console
  const pulse=duty=>{const n=32,a=new Float32Array(n),b=new Float32Array(n);for(let k=1;k<n;k++)a[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*duty);return ac.createPeriodicWave(a,b)};
  snd={ac,out,sfx:fx,noise,waves:Object.fromEntries([.125,.25,.5].map(w=>[w,pulse(w)]))};
}
// One note: n in MIDI numbers, at a time, for len seconds
function tone(to,wave,n,at,len,vol,fall=.55){
  const{ac,waves}=snd,o=ac.createOscillator(),g=ac.createGain();
  if(wave==='triangle')o.type=wave;else o.setPeriodicWave(waves[wave]);
  o.frequency.value=hz(n);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.006);
  g.gain.linearRampToValueAtTime(vol*fall,at+Math.max(.02,len*.7));g.gain.linearRampToValueAtTime(0,at+Math.max(.03,len*.96));
  o.connect(g).connect(to);o.start(at);o.stop(at+len+.02);
}
function hiss(to,at,len,vol,low){ // snare and hi-hat
  const{ac,noise}=snd,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=noise;f.type='highpass';f.frequency.value=low;g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.001,at+len);
  s.connect(f).connect(g).connect(to);s.start(at,Math.random()*.2);s.stop(at+len);
}
function thump(to,at,vol){ // bass drum: a tone that drops fast
  const{ac}=snd,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';
  o.frequency.setValueAtTime(170,at);o.frequency.exponentialRampToValueAtTime(42,at+.11);g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.001,at+.17);
  o.connect(g).connect(to);o.start(at);o.stop(at+.18);
}
// A song's bars in playing order: {chord, lead:{step:[note,steps]}, calm, again}. calm: no lead, softer drums. again: this part was heard before
function songBars(S){
  const bars=[],heard=new Set();
  for(const c of S.order){
    const name=c.toUpperCase(),calm=c!==name,part=S.parts[name],leads=part.chords.map(()=>({}));let t=0;
    for(const[n,len]of part.lead){if(n)leads[Math.floor(t/S.bar)][t%S.bar]=[n,len];t+=len}
    part.chords.forEach((chord,i)=>bars.push({chord,lead:calm?{}:leads[i],calm,again:heard.has(c),last:i===part.chords.length-1}));heard.add(c);
  }
  return bars;
}
const heldFor=(p,i)=>{let n=1;while(p[i+n]==='-')n++;return n}; // steps a note of the bass goes on
const under=(chord,n)=>{let b=n-3;while(b>n-12&&![0,...chord.slice(1)].some(c=>(b-chord[0]-c)%12===0))b--;return b}; // the nearest chord note at least a third below: the second lead
function playStep(t){ // everything that starts on one step
  const{song:S,gain:to,bars,bar,step:i,at}=t,B=bars[bar],[root,...up]=B.chord,s=60/S.bpm/4,hit=(p,f)=>{const c=p[i];if(c==='x'||c==='o')f(c==='x'?1:.45)};
  const l=B.lead[i];
  if(l){tone(to,S.duty,l[0],at,l[1]*s,.23);tone(to,S.duty,l[0],at+s*3,l[1]*s*.8,.045); // the lead and its echo
    if(B.again)tone(to,.5,under(B.chord,l[0]),at,l[1]*s,.075)}
  const b=S.bass[i],low={1:0,3:up[0],5:up[1],8:12}[b];if(low!=null)tone(to,'triangle',root+low,at,heldFor(S.bass,i)*s*.95,.34,.8);
  const a=S.arp[i];if(a>='1'){const all=[0,...up],k=a-1;tone(to,.125,root+24+all[k%all.length]+12*Math.floor(k/all.length),at,s*1.7,B.calm?.1:.06,.2)}
  const loud=B.calm?.5:1;
  hit(S.kick,v=>thump(to,at,.6*v*loud));
  if(!B.calm||i%8===4)hit(S.snare,v=>hiss(to,at,.13,.2*v*loud,1100));
  hit(S.hat,v=>hiss(to,at,.04,.07*v*loud,6000));
  if(B.last&&!B.calm&&i>=S.bar-4&&i%2===0)hiss(to,at,.1,.13,900); // a small drum roll into the next part
}
function stopTune(){
  if(!tune)return;const g=tune.gain,now=snd.ac.currentTime;tune=null;
  g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+SONG_FADE);setTimeout(()=>g.disconnect(),SONG_FADE*1000+300);
}
const asleep=()=>document.hidden||elsewhere,quiet=()=>asleep()||(!volume&&!sfxVolume); // nobody listens, or another window plays
function music(){ // several times a second: writes down the next half second, so that a slow picture never makes the music stumble
  if(!snd)return;const{ac}=snd;
  if(quiet()){if(ac.state==='running')ac.suspend().catch(()=>{});return}
  if(ac.state!=='running'){ac.resume().catch(()=>{});return}
  if(!volume){stopTune();return}
  const S=SONGS[mapAt(round)];
  if(!tune||tune.song!==S){const late=tune?SONG_FADE*.7:.08;stopTune();const gain=ac.createGain();gain.connect(snd.out);tune={song:S,bars:songBars(S),gain,at:ac.currentTime+late,bar:0,step:0}}
  if(tune.at<ac.currentTime)tune.at=ac.currentTime+.05; // the page was held up: go on from here instead of playing everything missed at once
  while(tune.at<ac.currentTime+.5){
    playStep(tune);tune.at+=60/S.bpm/4;
    if(++tune.step===S.bar){tune.step=0;tune.bar=(tune.bar+1)%tune.bars.length}
  }
}
// The two sliders, MUSIC and SFX: the word stands on the bar, the knob slides behind it and follows the finger until that lets go.
const SLIDERS=[
  {...VOL,t:'MUSIC',get:()=>volume,set(v){volume=v;if(snd)snd.out.gain.setTargetAtTime(loudness(),snd.ac.currentTime,.03)},key:VOLUME_KEY},
  {...SFV,t:'SFX',get:()=>sfxVolume,set(v){sfxVolume=v;if(snd)snd.sfx.gain.setTargetAtTime(sfxLoudness(),snd.ac.currentTime,.03)},key:SFX_KEY,done:trySound},
],KNOB=5;
let sliding=null; // the slider under the finger
const sliderAt=p=>overShop(p)?null:SLIDERS.find(b=>inR(p,{x:b.x-4,y:b.y-2,w:b.w+8,h:b.h+4}))||null;
function slideTo(x){const b=sliding;b.set(Math.min(1,Math.max(0,(x-b.x-1-KNOB/2)/(b.w-2-KNOB))));wakeSound()}
function slideEnd(){if(!sliding)return;const b=sliding;sliding=null;try{localStorage.setItem(b.key,b.get().toFixed(3))}catch(e){}if(b.done)b.done()}
function drawSliders(){
  for(const b of SLIDERS){
    const v=b.get(),x=b.x+1+Math.round(v*(b.w-2-KNOB)),c=v?C.gold:C.stone;
    rr(b.x,b.y,b.w,b.h,C.ink);rr(b.x+1,b.y+1,b.w-2,b.h-2,C.stone);rect(b.x+2,b.y+2,b.w-4,b.h-4,C.night);if(v)rect(b.x+2,b.y+2,x-b.x,b.h-4,'#7a5230');
    rr(x-1,b.y-1,KNOB+2,b.h+2,C.ink);rect(x,b.y,KNOB,b.h,c);
    const old=halo;halo=true;text(b.t,b.x+((b.w-tw(b.t))>>1),b.y+3,v?WH:C.mist);halo=old; // on top, with a dark edge: the knob never hides it
  }
}
const wakeSound=()=>{if(quiet()||snd&&snd.ac.state==='running')return;if(!snd)soundOn();if(snd)snd.ac.resume().then(music,()=>{})};
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,wakeSound); // stays on: a phone call or another app can stop the sound later
document.addEventListener('visibilitychange',music);
setInterval(music,120);
