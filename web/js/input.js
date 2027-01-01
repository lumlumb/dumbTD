const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left-cv.clientLeft)/cv.clientWidth*W,y:(e.clientY-r.top-cv.clientTop)/cv.clientHeight*H}};
const hitAt=p=>spots.findIndex(s=>inR(p,{x:s.x-GAP/2,y:s.y-GAP/2,w:SIZE+GAP,h:SIZE+GAP})); // no dead gaps between squares
const placeAt=p=>{const k=hitAt(p);return k>=0?k:benchAt(p)}; // the square or resting hero under p, or -1
const dropAt=(p,d=drag)=>{const k=placeAt(p);return d.from<MAX&&k>=MAX?-1:k}; // a hero from a square doesn't swap with a resting one: it takes a free place
let tapped={hero:-1,at:0}; // the last hero tapped, to notice a second tap
function info(){
  const q=at(sel),i=q?q.hero:null;
  (q||target>=0?say:hush)(!q&&target>=0?HEROES[target].name+' level '+level(target)+'. Tap the card to close it.':!q?'Recruit heroes in the shop, arrange them on the squares, then press START.':i==null?'Empty square. The next one you buy goes here.':
    HEROES[i].name+' level '+level(i)+(sel>=MAX?'. Tap twice to send in, or drag anywhere.':'. Tap twice to rest, or drag to move.'))}
cv.addEventListener('pointerdown',e=>{
  if(elsewhere){resume();return}
  if(gift){gift=null;return}
  const p=pos(e),card=cardAt(p),peek=e.pointerType==='touch'&&card>=0&&card!==tip;tip=card;
  if(peek){say(HEROES[card].name+(owned[card]?(ups[card]<MAX_UPS?': tap again for the next level, '+moneyWords(upPrice(card))+'.':' is at the top level.'):': tap again to recruit for '+(price(card)?moneyWords(price(card))+'.':'free.')));return} // no hover on touch: first tap shows stats
  if(target>=0&&tip<0&&onCard(p)){target=-1;info();return} // a click on the card closes it, and does nothing to what is behind it
  const who=heroAt(p);aim=e.pointerType!=='touch'?p:who==null?null:{hero:who,until:performance.now()+4000};
  if(sliderAt(p)){sliding=sliderAt(p);slideTo(p.x);cv.setPointerCapture(e.pointerId);return}
  if(uiClick(p))return;const k=placeAt(p);
  if(sel>=MAX&&k>=0&&k<MAX){target=-1;movePlace(sel,k);return} // a hero at the camp was tapped before: it goes to this square
  if(k<0){sel=-1;aimAt(who??-1);info();return}
  const again=k===sel&&k>=MAX;sel=k;if(isEmpty(k)){target=-1;pick=k;info();return}info();
  drag={from:k,x:p.x,y:p.y,sx:p.x,sy:p.y,moved:false,again,who};cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove',e=>{
  const p=pos(e);if(sliding){slideTo(p.x);return}hover=drag?dropAt(p):placeAt(p);tip=cardAt(p);if(e.pointerType!=='touch')aim=p;
  if(drag){drag.x=p.x;drag.y=p.y;if(!drag.moved&&Math.hypot(p.x-drag.sx,p.y-drag.sy)>3)drag.moved=true}
  cv.style.cursor=uiAt(p)||sliderAt(p)||(!drag&&isEmpty(hover))?'pointer':drag&&drag.moved?'grabbing':at(hover)?'grab':'default';
});
cv.addEventListener('pointerup',e=>{
  slideEnd();  if(!drag)return;const d=drag;drag=null;
  if(d.moved){const p=pos(e),j=dropAt(p,d);hover=e.pointerType==='touch'?-1:j;
    if(d.from<MAX){if(j>=0?j!==d.from:inR(p,CAMP)){movePlace(d.from,j>=0?j:CAMP,p);return}}
    else{if(j>=0&&j!==d.from)movePlace(d.from,j);else if(inR(p,CAMP))movePlace(d.from,CAMP,p);else{sel=-1;info()}return}}
  else{const i=at(d.from).hero,t=performance.now(),twice=tapped.hero===i&&t-tapped.at<400;tapped={hero:twice?-1:i,at:t};if(twice){target=-1;quickMove(d.from);return}}
  aimAt(d.who??-1);if(d.again)sel=-1; // tapping a chosen hero at the camp again lets go of it
  info();
});
cv.addEventListener('pointercancel',()=>{slideEnd();drag=null});
cv.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){tip=-1;aim=null}if(!drag)hover=-1});
