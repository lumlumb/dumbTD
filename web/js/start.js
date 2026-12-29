load(readLocal());
const cannotSave=()=>{if(blocked&&!online)say('This browser blocks saving here.')};
(async()=>{ // the claude.ai page only; anywhere else window.claude is missing
  clockIn();save();try{const c=window.claude;if(!c||!c.use)return cannotSave();const[db,user]=await Promise.all([c.use('db'),c.use('user')]),id=user&&await user.id();if(!db||!id)return cannotSave();
    online=db.doc('data/users/'+id+'/game');await pullOnline();
    online.onSnapshot(s=>{if(s.exists&&!s.metadata.fromCache&&!s.metadata.hasPendingWrites&&onlineOk)taken(s.data())},()=>{})}catch(e){}
})();
// The game takes all the room the window has, in width or in height, whichever runs out first.
const side=$('admin-side'),MENU_W=276; // the admin menu stands beside the game where that much room is left, otherwise below it
function fit(){
  const px=window.devicePixelRatio||1,edge=cv.offsetWidth-cv.clientWidth,safe=getComputedStyle(document.documentElement);
  const wide=document.documentElement.clientWidth-edge,high=innerHeight-parseFloat(safe.paddingTop)-parseFloat(safe.paddingBottom)-edge-GAPS;
  const size=h=>Math.min(wide/W,h/H),beside=(wide-W*size(high))/2>=MENU_W;
  const below=side.childElementCount&&!beside?side.firstElementChild.offsetHeight+8:0; // an open menu below the game doesn't shrink it: the page scrolls
  const s=Math.max(.5,size(high-below));
  side.classList.toggle('beside',beside);
  cv.style.width=Math.floor(W*s*px)/px+'px';cv.style.height=Math.floor(H*s*px)/px+'px';
  zoom(Math.min(4,Math.max(1,Math.ceil(s*px-.05))));
}
const GAPS=12; // above and below the game
addEventListener('resize',fit);fit();
// ---- who sees the admin menu ----
// Everyone can add money (james, 2026-12-29). The rest of the menu is only for the owner of the claude.ai page, and for anyone running
// the game from their own computer (localhost or the file itself), where the play-test scripts use it. For everyone else those buttons
// are not there, not just hidden.
openMoney();fit();
if(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname))openAdmin();
else(async()=>{try{const c=window.claude,user=c&&c.use&&await c.use('user');if(user&&await user.isOwner()===true)openAdmin()}catch(e){}})();
