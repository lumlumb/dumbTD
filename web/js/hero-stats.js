// ---- hero stats and kits: the numbers of each hero (STATS, SPELLS) come from game/heroes/, how they grow (UP, UNLOCK) from game/rules.py ----
function heroStats(i,n=ups[i]||0){
  const b=STATS[i],g=k=>(b[k]||0)*(1+UP[k]*n),agi=g('agi');
  return{...b,hp:g('hp'),mp:g('mp'),dmg:b.dmg*(1+UP.dmg*(n-(1-(b.late??1))*Math.max(0,n+1-LATE))),agi,spd:b.agi,cd:b.cd*b.agi/agi,crit:b.crit+UP.crit*n+(passives(i,n).dragonblood?SPELLS[i].find(S=>S.id==='dragonblood').crit:0)};
}
const BLADES=['zslash','engarde','deusvault'],SEAMS=['kardion','haima','panhaima']; // THE BALANCE: the rest are spells. SEAMLESS STREAM: what it makes stronger
const charged=(u,S)=>(!S.needs||S.needs.every(id=>u.did[id]))&&(!S.lilies||u.lilies>=S.lilies);
const owed=u=>u.spells.flatMap(S=>S.needs||[]).filter(id=>!u.did[id]); // what is still missing for PERIDOT or MOG OF THE AGES
const unlocked=(i,n)=>SPELLS[i].filter((_,j)=>n+1>=UNLOCK[j]); // n = levels bought
const abilities=(i,n=ups[i]||0)=>unlocked(i,n).filter(S=>!S.passive),passives=(i,n=ups[i]||0)=>Object.fromEntries(unlocked(i,n).filter(S=>S.passive).map(S=>[S.id,true]));
