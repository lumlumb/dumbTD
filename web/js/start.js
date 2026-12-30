load(readLocal());
const cannotSave=()=>{if(blocked&&!online)say('This browser blocks saving here.')};
(async()=>{ // the claude.ai page only; anywhere else window.claude is missing
  clockIn();save();try{const c=window.claude;if(!c||!c.use)return cannotSave();const[db,user]=await Promise.all([c.use('db'),c.use('user')]),id=user&&await user.id();if(!db||!id)return cannotSave();
    online=db.doc('data/users/'+id+'/game');await pullOnline();
    online.onSnapshot(s=>{if(s.exists&&!s.metadata.fromCache&&!s.metadata.hasPendingWrites&&onlineOk)taken(s.data())},()=>{})}catch(e){}
})();
// The game takes all the room the window has, in width or in height, whichever runs out first.
// The meter stands left of the game and the admin menu right of it, where that much room is left, otherwise below it. With room for the meter alone the game moves over.
const side=$('admin-side'),meterBox=$('meter'),MENU_W=276;
function fit(){
  const px=window.devicePixelRatio||1,edge=cv.offsetWidth-cv.clientWidth,safe=getComputedStyle(document.documentElement);
  const wide=document.documentElement.clientWidth-edge,high=innerHeight-parseFloat(safe.paddingTop)-parseFloat(safe.paddingBottom)-edge-GAPS;
  const size=h=>Math.min(wide/W,h/H),room=wide-W*size(high),beside=room/2>=MENU_W,left=room>=MENU_W;
  const below=(side.childElementCount&&!beside?side.firstElementChild.offsetHeight+8:0)+(left?0:meterBox.firstElementChild.offsetHeight+8); // an open menu below the game doesn't shrink it: the page scrolls
  const s=Math.max(.5,size(high-below));
  side.classList.toggle('beside',beside);meterBox.classList.toggle('beside',left);document.body.style.paddingLeft=left&&!beside?MENU_W+'px':'';
  cv.style.width=Math.floor(W*s*px)/px+'px';cv.style.height=Math.floor(H*s*px)/px+'px';
  zoom(Math.min(4,Math.max(1,Math.ceil(s*px-.05))));
}
const GAPS=12; // above and below the game
addEventListener('resize',fit);fit();
// ---- who sees the admin menu ----
// Only the owner of the claude.ai page, and anyone running the game from their own computer (localhost or the file itself), where
// the play-test scripts use it. Everyone else gets a page without it, + Money included (james): the buttons are not there, not just hidden.
if(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname))openAdmin();
else(async()=>{try{const c=window.claude,user=c&&c.use&&await c.use('user');if(user&&await user.isOwner()===true)openAdmin()}catch(e){}})();
