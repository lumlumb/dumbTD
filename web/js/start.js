load(readLocal());
const cannotSave=()=>{if(blocked&&!online)say('This browser blocks saving here.')};
(async()=>{ // the claude.ai page only; anywhere else window.claude is missing
  clockIn();save();try{const c=window.claude;if(!c||!c.use)return cannotSave();const[db,user]=await Promise.all([c.use('db'),c.use('user')]),id=user&&await user.id();if(!db||!id)return cannotSave();
    online=db.doc('data/users/'+id+'/game');await pullOnline();
    online.onSnapshot(s=>{if(s.exists&&!s.metadata.fromCache&&!s.metadata.hasPendingWrites&&onlineOk)taken(s.data())},()=>{})}catch(e){}
})();
// crisp pixels: scale the canvas by whole device pixels only
const room=()=>innerHeight-8-[...document.body.children].reduce((h,el)=>el===cv||!el.offsetHeight?h:h+el.offsetHeight+8,8);
// Sizes come in whole screen pixels, except below full size: there a small phone needs all of its width.
function fit(){const d=window.devicePixelRatio||1,step=v=>v<1?v:Math.floor(v*d)/d,wide=(innerWidth-8)/W,s=Math.max(1/d,step(Math.min(wide,room()/H)),step(Math.min(wide,1,(innerHeight-120)/H)));cv.style.width=W*s+'px';cv.style.height=H*s+'px'}
addEventListener('resize',fit);fit();
// ---- who sees the admin menu ----
// Only the owner of the claude.ai page, and anyone running the game from their own computer (localhost or the file itself), where
// the play-test scripts use it. Everyone else gets a page without it: the buttons are not there, not just hidden.
if(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname))openAdmin();
else(async()=>{try{const c=window.claude,user=c&&c.use&&await c.use('user');if(user&&await user.isOwner()===true)openAdmin()}catch(e){}})();
