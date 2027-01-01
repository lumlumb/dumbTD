// Health bar over every normal enemy, and over heroes who are hurt or shielded. Yellow is the shield, on top of the health; what is lost is dark red. Each part that is there shows at least one pixel.
const isHurt=o=>o.hp<o.maxhp-.01;
function hpBar(o,y,col){
  const sh=o.shield>0?o.shield:0,hurt=isHurt(o);if(!hurt&&!sh&&!o.img)return;
  if(o.img){if(sh)col='#ffe14d';const w=o.bar||8,x=Math.round(o.x)-(w>>1);y=Math.max(BAR+1,y+1);rect(x,y,w,3,C.ink);rect(x+1,y+1,w-2,1,'#6b2737');rect(x+1,y+1,Math.max(1,Math.min(hurt?w-3:w-2,Math.round((w-2)*o.hp/o.maxhp))),1,col);return} // small for the many enemies, wider for the heavies
  const x=Math.round(o.x)-6,all=o.maxhp+sh,s=sh?Math.max(1,Math.min(hurt?8:9,Math.round(10*sh/all))):0,g=hurt?Math.max(1,Math.min(9-s,Math.round(10*o.hp/all))):10-s;y=Math.max(BAR+1,y); // stay below the top bar
  rect(x,y,12,4,C.ink);rect(x+1,y+1,10,2,'#6b2737');rect(x+1,y+1,g,2,col);if(s)rect(x+1+g,y+1,s,2,'#ffe14d');
}
function drawBars(){ // drawn last, so nobody standing in front and no ability text hides a bar
  for(const f of foes)if(!f.dead&&!f.boss&&f.y>BAR&&!(f.born>0))hpBar(f,Math.round(f.y)-(f.img.height>>1)-5,'#e5484d'); // not before they are on the field; bosses and mini bosses have their bar at the top of the screen
  for(const u of units)if(!u.dead){const x=Math.round(u.x),y=Math.round(u.y);
    if(u.leap)continue;hpBar(u,y-(u.maxmp?16:14),'#38b764');if(u.maxmp){rect(x-6,y-12,12,2,C.ink);rect(x-5,y-12,Math.floor(10*u.mp/u.maxmp),1,'#41a6f6')}} // mana sits under health
}
