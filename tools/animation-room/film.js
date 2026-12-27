// Films the animation room: node film.js <room.html> <hero id> <now|trial|both> <out.mp4> [scene ids, by commas]
const {chromium}=require('playwright'),{spawn}=require('child_process');const[html,hero,mode,out,only]=process.argv.slice(2);
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));p.on('console',m=>console.log(m.text()));
await p.goto('file://'+require('path').resolve(html));
const n=await p.evaluate(([hero,mode,only])=>{window.HOLD=true;const both=mode==='both',VW=720,VH=600,TOP=96,o=document.createElement('canvas');o.width=both?VW*2+12:VW;o.height=VH+TOP;const g=o.getContext('2d');g.imageSmoothingEnabled=false;
 const write=(s,x,y,c,z)=>{g.fillStyle=c;for(const ch of s.toUpperCase()){const q=FONT[ch];if(q)for(let i=0;i<15;i++)if(q[i]==='1')g.fillRect(x+(i%3)*z,y+(i/3|0)*z,z,z);x+=4*z}};
 pickHero(hero);const l=scenesOf(indexOf(hero)).filter(s=>!only||only.split(',').includes(s.id));let j=0,f=0;const total=s=>Math.round((s.dur||3.2)*30)-1;
 // both: the two versions are played one after the other and joined, so the frames of the first one are kept
 let kept=[];const play=(s,trial)=>{lively=trial;setUp(s)};
 window.next=()=>{if(j>=l.length)return null;const s=l[j];
  if(f===0){if(both){play(s,false);kept=[];for(let i=0;i<total(s);i++){tickRoom(1/30);drawRoom(1/30);const c=document.createElement('canvas');c.width=view.width;c.height=view.height;c.getContext('2d').drawImage(view,0,0);kept.push(c)}play(s,true)}else play(s,mode==='trial')}
  tickRoom(1/30);drawRoom(1/30);g.fillStyle='#1a1c2c';g.fillRect(0,0,o.width,o.height);
  write(s.name+(both?' - now':''),16,14,'#ffcd75',7);if(both)write('Trial',VW+28,14,'#a7f070',7);
  if(!both){const t=s.level?'Level '+s.level+(s.S.passive?' passive':''):HEROES[indexOf(hero)].name;write(t,VW-12-t.length*16,18,'#94b0c2',4)}
  write(s.text+(s.bare&&!both?' (nothing drawn)'.replace(/[()]/g,'-').replace(/-$/,''):''),16,64,'#f4f4f4',3);
  if(both){g.drawImage(kept[f],0,TOP,VW,VH);g.drawImage(view,VW+12,TOP,VW,VH)}else g.drawImage(view,0,TOP,VW,VH);
  if(++f>=total(s)){f=0;j++}return o.toDataURL('image/jpeg',.96)};
 return l.reduce((a,s)=>a+total(s),0)},[hero,mode,only]);console.log(n,'frames');
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
for(;;){const d=await p.evaluate(()=>next());if(!d)break;if(!ff.stdin.write(Buffer.from(d.slice(23),'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})();
