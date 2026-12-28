// 13x13 pixel goblin. k=outline g=skin y=eyes (ringed in black) b=tunic
const GOB=['.............','....kkkkk....','...kgggggk...','.k.kkkgkkk.k.','kgkkykgkykkgk','.kgkkkgkkkgk.','..kkggkggkk..','...kgggggk...','...kkkkkkk...','..kkbbbbbkk..','..kgbbbbbgk..','...kbbbbbk...','...kk...kk...'];
const OGRE_MAP=['......k.kkk.k......', '.....kgkgggkgk.....', '......kgygygk......', '......kkgggkk......', '.....kkkkkkkkk.....', '....kooooooooook...', '....kokkooookkok...', '....kooooooooook...', '....kowkwwwkwook...', '..kkkookkkkkkookkk.', '.kooookooooooooook.', 'koookkooooooooookok', 'kook.koooooooook.kk', 'kok..kbbbbbbbbbk.kw', 'kok..kbbbbbbbbbk.kw', 'kook.kkbbbbbbbkk.kw', '.kk..koook.kooook.k', '.....koook.koook...', '.....kkkkk.kkkkk...'];
const KING_MAP=['.....k.k.k.k.....', '.....kykykyk.....', '.....kyyyyyk.....', '....kkkkkkkkk....', '..k.kgggggggk.k..', '.kgkkkkgkgkkkkgk.', 'kggkkykgkgkykkggk', '.kgkkkkgggkkkkgk.', '..kkgggkgkgggkk..', '...kkgggggggkk...', '..kpkkkkkkkkkpk..', '.kppkrrrrrrrkppkw', '.kppkrrryrrrkppky', '.kppkrrrrrrrkppkw', '..kpkkrrrrrkkpk..', '...kkk.kkk.kkk...', '....kk.....kk....'];
// trolls: h=hair g=skin n=nose w=tusks b=loincloth. The troll goblin is a goblin (g, b) riding a troll (t=skin l=loincloth).
const TROLL_MAP=['......k.k.k......', '.....khkhkhk.....', '....khhhhhhhk....', '..k.kgggggggk.k..', '.kgkkykgggkykkgk.', '..kkgkknnnkkgkk..', '....kggnnnggk....', '....kgwkkkwgk....', '..kkkgwgggwgkkk..', '.kggkkkkkkkkkggk.', 'kggggkgggggkggggk', 'kggkkgggggggkkggk', 'kggkkgggggggkkggk', 'kggkkbbbbbbbkkggk', 'kggkkbbbbbbbkkggk', '.kk..kbbbbbk..kk.', '....kggk.kggk....', '....kkkk.kkkk....'];
const TROLL_GOBLIN_MAP=['........kkkkk........', '.......kgggggk.......', '.....k.kkkgkkk.k.....', '....kgkkykgkykkgk....', '.....kgkkkgkkkgk.....', '......kkggkggkk......', '.......kgggggk.......', '.......kkkkkkk.......', '......kkbbbbbkk......', '......kgbbbbbgk......', '....kkgkkkkkkkgkk....', '..k.kgktttttttkgk.k..', '.ktkkgkyktttkykgkktk.', '..kttkkkknnnkkkkttk..', '...kkkttnnnnnttkkk...', '.....ktwkkkkkwtk.....', '..kkkktwtttttwtkkkk..', '.kttttkkkkkkkkkttttk.', 'kttttttktttttkttttttk', 'kttktttttttttttttkttk', 'kttkktttttttttttkkttk', 'kttk.klllllllllk.kttk', 'ktttkklllllllllkktttk', '.kkk.kklllllllkk.kkk.', '.....ktttk.ktttk.....', '.....kkkkk.kkkkk.....'];
const TROLL_KING_MAP=['........k...k...k........', '.......kykkkykkkyk.......', '.......kyyyyryyyyk.......', '.......kyyyyyyyyyk.......', '......kkkkkkkkkkkkk......', '......kgggggggggggk......', '...kk.kgkkkgggkkkgk.kk...', '..kggkkgkekgggkekgkkggk..', '...kkgkggkknnnkkggkgkk...', '.....kkggggnnnggggkk.....', '......kgwkkkkkkkwgk......', '......khwhhhhhhhwhk......', '...kkkkkhhhhhhhhhkkkkk...', '..kppppkkhhhhhhhkkppppk..', '.kppppppkkhhhhhkkppppppk.', 'kggkpppkggkhhhkggkpppkggk', 'kggkkppkgggkhkgggkppkkggk', 'kggk.kpkggggkggggkpk.kggk', 'kggk.kkyyyyyyyyyyykk.kggk', 'kgggk.krrrrrrrrrrrk.kgggk', '.kkk..krrrrrrrrrrrk..kkk.', '......kkrrrrkrrrrkk......', '......kggggk.kggggk......', '......kkkkkk.kkkkkk......'];
// orcs: h=hair g=skin w=tusks s=steel b=leather a=axe blade (i=its shine) d=wood. The rider sits on a wolf (f=fur n=muzzle and paws).
// The chieftain also has r=war paint, f=fur collar and e=eyes; h is his beard and w also his helmet's horns.
const ORC_MAP=['......kkk..........', '.....khhhk.........', '....kkkhkkk...kk...', '...kgggggggk.kaak..', '...kgggggggkkaaadk.', '..kgkkkgkkkgkaaadk.', '..kgkykgkykgkaaadk.', '...kgggggggk.kaadk.', '...kwgggggwk..kkdk.', '...kwkkkkkwk...kdk.', '.kkkkgggggkkkk.kdk.', 'kssskkkkkkkgggkkdk.', 'ksssgggggggkgggkdk.', 'kggkgggggggkkgggggk', 'kggkbbbbbbbkkgggggk', 'kggkbbbbbbbk.kkkdk.', '.kkkbbbkbbbk....k..', '...kggk.kggk.......', '....kk...kk........'];
const ORC_RIDER_MAP=['..............kkk..............', '.............khhhk.............', '.............kkhkk.............', '............kgggggk............', '..kk.......kgggggggk.......kk..', '.kaakk....kgkkkgkkkgk....kkaak.', 'kaaaadk...kgkykgkykgk...kdaaaak', 'kaaaadk....kgggggggk....kdaaaak', 'kaaaadk....kwgggggwk....kdaaaak', '.kaakdk....kwkkkkkwk....kdkaak.', '..kkkdk...kkkgggggkkk...kdkkk..', '....kdk..kssskkkkksssk..kdk....', '....kggkkssssgggggsssskkggk....', '....kgggkggkgggggggkggkgggk....', '....kdkgkggkgbbbbbgkggkgkdk....', '....kdkkfggkgbbbbbgkggfkkdk....', '.....k.kfnkkkkkkkkkkknfk.k.....', '.......kfffkkkkkkkkkfffk.......', '.......kfffffnnnnnfffffk.......', '.......kffffffnnnffffffk.......', '......kfffkkkfnnnfkkkfffk......', '.....kffffkekfnnnfkekffffk.....', '.....kfffffffnnnnnfffffffk.....', '.....kfffkffnnnnnnnffkfffk.....', '.....kfffkffnnkkknnffkfffk.....', '.....kfffkffwnkkknwffkfffk.....', '.....kfffkffwkkkkkwffkfffk.....', '.....knnnknnknnnnnknnknnnk.....', '......kkk.kk.kkkkk.kk.kkk......'];
const ORC_CHIEFTAIN_MAP=['....k...............k................', '...kwk.............kwk........k......', '...kwwk...........kwwk....kk.kdk.kk..', '...kwwwkkkkkkkkkkkwwwk...kaakkdkkaak.', '....kwwwssssssssswwwk...kaaakkdkkaaak', '.....kwwssssssssswwk....kaaaakdkaaaak', '......ksssssssssssk.....kaaaaadaaaaak', '......kssssysyssssk.....kiaaaadaaaaik', '......kkkkkkskkkkkk.....kiaaaadaaaaik', '.....kgkkkkgggkkkkgk....kiaaaadaaaaik', '....kggkekgggggkekggk...kaaaaadaaaaak', '....kggkkkkgggkkkkggk...kaaaakdkaaaak', '.....kgggggggggggggk....kaaakkdkkaaak', '....kkkwgggggggggwkkk....kaakkdkkaak.', '..kkffkwkkkkkkkkkwkffkk...kk.kdk.kk..', '.kfffffwgggggggggwfffffk.....kdk.....', 'kfffffffhhhhhhhhhfffffffk....kdk.....', 'kffffkkffhhhhhhhffkkffffkkkkkkdk.....', 'kggggkggggfffffggggkggggkgggggggk....', 'kggggkgggggfffgggggkggggggggggggk....', 'kgggkkggrgggggggrggkkkkkggkgggggk....', 'kgggkkggrgggrgggrggk....kk.kkkdk.....', 'kgggkkgggrggrggrgggk.........kdk.....', 'kgggkkggggrrrrrggggk.........kdk.....', '.kggkkyyyyyyyyyyyyyk.........kdk.....', '..kk.kbbbbbybybbbbbk.........kdk.....', '.....kbbbbbbbbbbbbbk.........kdk.....', '.....kbbbbbbkbbbbbbk.........kdk.....', '.....kggggkkkkkggggk.........kdk.....', '.....kggggk...kggggk.........kdk.....', '.....kddddk...kddddk.........kdk.....', '......kkkk.....kkkk...........k......'];
function sprite(pal,map=GOB){const c=document.createElement('canvas');c.width=map[0].length;c.height=map.length;const g=c.getContext('2d');
  map.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle=pal[ch];g.fillRect(x,y,1,1)}}));return c}
// painted(): a sprite drawn from blocks instead of letters, for the bigger enemies. Everything in it gets a one pixel dark outline by itself.
// R block, M the same block on both sides, O oval, N nothing (cuts a hole). sym: the width that M mirrors in, when a weapon makes the sprite wider on one side.
function painted(w,h,draw,sym=w){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  const R=(x,y,a,b,k=C.ink)=>{g.fillStyle=k;g.fillRect(x,y,a,b)},M=(x,y,a,b,k)=>{R(x,y,a,b,k);R(sym-x-a,y,a,b,k)},N=(x,y,a,b)=>g.clearRect(x,y,a,b);
  const O=(x,y,rx,ry,k)=>{for(let j=-ry;j<=ry;j++){const q=Math.round(rx*Math.sqrt(1-j*j/((ry+.5)*(ry+.5))));R(x-q,y+j,q*2+1,1,k)}};
  draw({R,M,O,N});const d=g.getImageData(0,0,w,h).data,on=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!on(x,y)&&(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)))R(x,y,1,1);
  return c}
const GOBIMG=[{g:'#38b764',b:'#73464c'},{g:'#a7f070',b:'#b13e53'},{g:'#257179',b:'#566c86'}].map(p=>sprite({k:C.ink,y:C.gold,...p}));
const TROLLIMG=[{g:'#7d9cc4',n:'#a9c1de',h:'#b13e53',b:'#73464c'},{g:'#9a86b8',n:'#beadd6',h:'#38b764',b:'#566c86'},{g:'#8d9a78',n:'#b4bf9d',h:'#e08a3c',b:'#73464c'}].map(p=>sprite({k:C.ink,y:C.gold,w:'#f4f4f4',...p},TROLL_MAP));
const ORC_COLORS={k:C.ink,y:C.gold,w:'#f4f4f4',a:'#c2c3c7',i:'#ffffff',d:'#8d5a3b',s:'#566c86',b:'#73464c'};
const ORCIMG=[{g:'#6f8f3a',h:'#b13e53'},{g:'#a86b3c',h:'#94b0c2'},{g:'#8a8f5a',h:'#e08a3c'}].map(p=>sprite({...ORC_COLORS,...p},ORC_MAP));
// ---- ranged enemies: the same peoples with other gear ----
// geared() lays a piece of gear over a sprite map; x, y = its top left corner, w = the new width. s=bowstring d=wood i, a=metal
const geared=(map,w,...gear)=>{const o=map.map(r=>[...r.padEnd(w,'.')]);for(const[g,x,y]of gear)g.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'){while(!o[y+j])o.push([...'.'.repeat(w)]);o[y+j][x+i]=ch}}));return o.map(r=>r.join(''))};
const BOW=['kkk...','sddk..','s.kdk.','s..kdk','s..kdk','s..kdk','s.kdk.','sddk..','kkk...'],BIG_BOW=['kkk....','sddk...','s.kdk..','s..kdk.','s...kdk','s...kdk','s...kdk','s...kdk','s..kdk.','s.kdk..','sddk...','kkk....'];
const HOOD=['..kkk..','.khhhk.','khhhhhk'],SPEAR=['.k.','kik','kik','kak',...Array(14).fill('kdk'),'.k.'],SWORD=['..k..','.kik.','.kak.','.kak.','.kak.','kkdkk','.kdk.','..k..'];
const GEAR={k:C.ink,s:'#dfe3ea',d:'#a9744a',i:'#ffffff',a:'#c2c3c7'};
const GOB_ARCHERIMG=[{g:'#38b764',b:'#5d4a7a',h:'#8a46b8'},{g:'#a7f070',b:'#7a3340',h:'#b13e53'},{g:'#257179',b:'#7a5a2c',h:'#d08a3c'}].map(p=>sprite({...GEAR,y:C.gold,...p},geared(GOB,18,[HOOD,3,0],[BOW,12,3])));
const TROLL_SPEARIMG=[{g:'#7d9cc4',n:'#a9c1de',h:'#e08a3c',b:'#8f5d46'},{g:'#9a86b8',n:'#beadd6',h:'#b13e53',b:'#4b6b4f'}].map(p=>sprite({...GEAR,y:C.gold,w:'#f4f4f4',...p},geared(TROLL_MAP,18,[SPEAR,15,0])));
const ORC_BARE=['......kkk......','.....khhhk.....','....kkkhkkk....','...kgggggggk...','...kgggggggk...','..kgkkkgkkkgk..','..kgkykgkykgk..','...kgggggggk...','...kwgggggwk...','...kwkkkkkwk...','.kkkkgggggkkkk.','kssskkkkkkkgggk','ksssgggggggkggk','kggkgggggggkggk','kggkbbbbbbbkggk','kggkbbbbbbbkggk','.kkkbbbkbbbkkk.','...kggk.kggk...','....kk...kk....'];
const ORC_ARCHERIMG=[{g:'#6f8f3a',h:'#f4f4f4',b:'#8f5d46'},{g:'#a86b3c',h:'#b13e53',b:'#4a5a3a'}].map(p=>sprite({...GEAR,y:C.gold,w:'#f4f4f4',...p,s:'#dfe3ea'},geared(ORC_BARE,20,[BIG_BOW,13,6])));
// ---- the undead: b=bone e=glow in the eyes p=robe q=darker robe m=light on a staff c=ice ----
const BONE='#e6dfc8',GLOW='#7be0a0',COLD='#8fe3ff';
const SKEL_MAP=['....kkkkk....','...kbbbbbk...','..kbbbbbbbk..','..kbkkbkkbk..','..kbkebekbk..','..kbbbkbbbk..','...kbkbkbk...','....kkkkk....','...kkbbbkk...','..kbkkbkkbk..','.kbkkbbbkkbk.','.kbk.kbk.kbk.','..k.kbbbk.k..','...kbk.kbk...','...kbk.kbk...','....k...k....'];
const GHOUL_MAP=['.....kkkkkkk.....','....kgggggggk....','...kggggggrggk...','...kgkkkgkkkgk...','...kgkykgkykgk...','....kggkkkggk....','..kkkgwkwkwgkkk..','.kggkkkkkkkkkggk.','kgggkgggggggkgggk','kggkkgdgdgdgkkggk','kggk.kgdgdgk.kggk','kggk.krrrrrk.kggk','kwwk.krrrrrk.kwwk','.kk..krrkrrk..kk.','....kggk.kggk....','....kkkk.kkkk....'];
const BONEMAGE_MAP=['.....kkk.....','....kpppk....','...kpppppk...','..kppkkkppk..','..kpkbbbkpk..','..kpbebebpk..','..kpkbbbkpk..','...kpkbkpk...','..kkppkppkk..','.kppkpppkppk.','.kpppkpkpppk.','.kbkpppppkbk.','..kkpppppkk..','...kpppppk...','..kpppppppk..','..kkkkkkkkk..'];
const GHOST_MAP=['....kkkkk....','...kgggggk...','..kgggggggk..','..kgeegeegk..','..kgeegeegk..','..kgggggggk..','.kkgggegggkk.','kggggeeeggggk','kgkgggegggkgk','.k.kgggggk.k.','...kgggggk...','...kggggk....','....kgggk....','.....kggk....','......kk.....'];
const STAFF=['.kkk.','kmmmk','kmimk','kmmmk','.kkk.',...Array(10).fill('.kdk.'),'..k..'],SKULL_STAFF=['.kkkkk.','kbbbbbk','kbebebk','kbbbbbk','.kbkbk.','..kkk..',...Array(16).fill('..kdk..'),'...k...'],ICE_STAFF=['..k..','.kck.','kcick','kcick','kcick','.kck.','kkdkk',...Array(16).fill('.kdk.'),'..k..'];
const ORC_NECRO_MAP=['.......kkkkkkk.......','......kpppppppk......','.....kpppppppppk.....','....kpppkkkkkpppk....','....kppkgggggkppk....','...kppkgggggggkppk...','...kppkgkkgkkgkppk...','...kppkgkegekgkppk...','...kppkgggggggkppk...','....kpkwgggggwkpk....','....kpkwkkkkkwkpk....','..kkkppkgggggkppkkk..','.kbbbkppkkkkkppkbbbk.','kbkbkbkpppppppkbkbkbk','kppkkkppprprpppkkkppk','kpppkpppprrrppppkpppk','kpppkpppprprppppkpppk','kpppkpppppppppppkpppk','kggkkyyyyyyyyyyykkggk','kggk.kpppppppppk.kggk','.kk..kppppkppppk..kk.','....kpppppkpppppk....','....kpppppppppppk....','....kkkkkkkkkkkkk....'];
const LICH_MAP=['......k.k.k.k.k.k......','......kykykykykyk......','......kyycyyycyyk......','......kyyyyyyyyyk......','.....kkkkkkkkkkkkk.....','.....kbbbbbbbbbbbk.....','.....kbkkkbbbkkkbk.....','.....kbkekbbbkekbk.....','.....kbbkkbkbkkbbk.....','......kbbbbkbbbbk......','...kk.kbkbkbkbkbk.kk...','..kppkkkkkkkkkkkkkppk..','.kppppkqqqqqqqqqkppppk.','kppppkpqbqbqbqbqpkppppk','kpppk.kpqqbbbqqpk.kpppk','kpppk.kpqbqbqbqpk.kpppk','kbbk..kpqqbbbqqpk..kbbk','kbbbk.kyyyyyyyyyk.kbbbk','.kkk..kpppppppppk..kkk.','.....kpppqpppqpppk.....','.....kppqppqppqppk.....','....kpppqppqppqpppk....','....kppkpppkpppkppk....','.....kk.kpk.kpk.kk.....','.........k...k.........'];
const SKELIMG=[{b:BONE,e:'#ff7a5a'},{b:'#cfd3c4',e:'#ff7a5a'},{b:'#d9c9a6',e:C.gold}].map(p=>sprite({...GEAR,a:'#a3adba',...p},geared(SKEL_MAP,14,[SWORD,9,4])));
const SKEL_ARCHERIMG=[{b:BONE,e:C.gold,h:'#7a3340'},{b:'#cfd3c4',e:C.gold,h:'#4d5f86'}].map(p=>sprite({...GEAR,...p},geared(SKEL_MAP,18,[HOOD,3,0],[BOW,12,5])));
const GHOULIMG=[{g:'#8aa07c',d:'#5f7358',r:'#7a3340'},{g:'#9a93ac',d:'#6d6782',r:'#5a4a3a'}].map(p=>sprite({k:C.ink,y:'#ff5a5f',w:'#f4f4f4',...p},GHOUL_MAP));
const BONEMAGEIMG=[{p:'#4f7a5a',m:GLOW},{p:'#7a4aa0',m:'#c58aff'}].map(p=>sprite({...GEAR,b:BONE,e:p.m==='#c58aff'?'#b13e9a':'#1f8a55',...p},geared(BONEMAGE_MAP,15,[STAFF,10,0])));
const GHOSTIMG=[sprite({k:'#5f87a0',g:'#cdeef0',e:'#24405a'},GHOST_MAP)];
// ---- the frozen mountains: g=skin d=darker skin h=hair and beard f=fur l=light fur m=muzzle b=leather ----
const wolf=(p,breath)=>painted(18,20,({R,M})=>{
  R(16,4,2,6,p.f);R(16,3,2,2,p.l);R(14,9,3,3,p.f); // tail
  M(2,11,3,6,p.f);M(1,17,3,2,p.m);R(4,10,9,6,p.f);M(5,14,2,5,p.l);M(5,18,2,1,p.m);R(7,11,3,6,p.l);R(8,14,1,5); // haunches, chest, front legs
  M(3,1,2,3,p.f);M(3,2,1,2,p.m);R(4,3,9,5,p.f);R(3,5,11,3,p.l);M(4,5,3,1);M(5,6,1,1,p.y);R(6,6,5,3,p.m);R(7,9,3,3,p.m);R(7,8,3,2);R(7,11,3,1);M(6,10,1,2,WH);if(breath)R(7,12,3,2,COLD); // head, eyes, long muzzle, teeth
  },17);
const WOLFIMG=[{f:'#6b7488',l:'#8c95a8',m:'#c3cad6',y:C.gold},{f:'#5a4f55',l:'#7b6c70',m:'#bfaea8',y:C.gold},{f:'#454c60',l:'#646c82',m:'#a4adbd',y:'#ff7a5a'}].map(p=>wolf(p));
const WINTERWOLFIMG=[{f:'#cfe3f2',l:'#ffffff',m:'#eaf6ff',y:'#2f7fd0'},{f:'#a9cbe6',l:'#dcefff',m:'#f4fbff',y:'#2f7fd0'}].map(p=>wolf(p,true));
const giantBody=({R,M},p)=>{
  R(6,2,9,8,p.g);R(6,1,9,2,p.h);M(5,2,1,5,p.h);M(7,5,2,1);M(8,6,1,1,p.y);R(9,6,3,2,p.n);R(6,8,9,3,p.h);R(9,9,3,1);R(7,11,7,3,p.h);R(9,14,3,1,p.h); // head and beard
  R(5,11,2,7,p.g);R(14,11,2,7,p.g);R(6,14,3,4,p.g);R(12,14,3,4,p.g);R(8,15,5,3,p.g);R(9,16,1,1,p.d);R(11,16,1,1,p.d);
  M(1,9,5,4,p.f);M(1,9,4,1,p.l);M(1,13,3,6,p.g);M(3,13,1,6,p.d);M(4,13,1,5);M(1,19,4,2,p.d); // fur shoulders, arms, fists
  R(5,18,11,2,p.b);R(9,18,3,2,C.gold);R(5,20,11,2,p.f);M(6,22,3,2,p.g);M(5,24,4,2,p.f)};
const GIANT_P=[{g:'#8fb4d6',n:'#b5d3ec',d:'#6b8fb5',h:'#f0f4fa',y:C.gold,f:'#8d6a4c',l:'#b8916a',b:'#59402e'},{g:'#7fa3a8',n:'#a8c8cc',d:'#5d8086',h:'#c8793c',y:C.gold,f:'#5f6678',l:'#8990a3',b:'#59402e'}];
const GIANTIMG=GIANT_P.map(p=>painted(28,27,P=>{const{R}=P;giantBody(P,p);R(19,18,8,2,'#8d5a3b');R(21,5,5,13,'#8d5a3b');R(22,5,1,13,'#b57b58');R(20,3,7,7,'#6b4a33');R(21,4,1,5,'#8d5a3b');R(22,18,3,5,'#6b4a33');for(const[x,y]of[[20,4],[26,6],[21,9],[25,3]])R(x,y,1,1,WH)},21));
const ROCKGIANTIMG=GIANT_P.map(p=>painted(27,27,P=>{const{R,O}=P;giantBody(P,{...p,f:p.h==='#c8793c'?'#8d6a4c':'#59708f',l:p.h==='#c8793c'?'#b8916a':'#86a0c0'});O(21,14,5,4,'#7d8794');O(20,13,3,2,'#a9b3c1');R(18,17,6,1,'#5b6472');R(17,18,4,2,p.d)},21)); // carries a boulder
// bow(): a big bow on the right side of a painted sprite, its middle at height y, for everyone who shoots arrows
const bow=({R},x,y,wood,shine)=>{R(x,y-8,1,17,'#dfe3ea');R(x+1,y-8,2,2,wood);R(x+3,y-6,2,3,wood);R(x+5,y-3,2,7,wood);R(x+3,y+4,2,3,wood);R(x+1,y+7,2,2,wood);R(x+5,y-3,1,7,shine);R(x-3,y,9,1,WH);R(x+7,y-1,2,3,shine)};
// The mountain people: small hunters and shamans in thick furs, with blue faces. c=cloth d=dark cloth f=fur s=skin
const FROST_P=[{c:'#3f5f9c',d:'#2a3f6e',f:'#f0f4fa',s:'#8fb4d6'},{c:'#7a3f5c',d:'#52293f',f:'#e6d8c4',s:'#8fb4d6'}];
const frostBody=({R,M},p)=>{R(5,1,7,3,p.c);R(4,3,9,7,p.f);R(6,4,5,5,p.s);M(6,5,2,1);M(7,5,1,1,C.gold);R(7,8,3,1,p.d);R(4,10,9,8,p.c);R(3,10,11,3,p.f);R(8,13,1,5,p.d);R(4,17,9,1,p.f);M(2,12,2,4,p.c);M(2,16,2,1,p.s);M(5,19,3,2,p.d)};
const FROST_ARCHERIMG=FROST_P.map(p=>painted(25,23,P=>{frostBody(P,p);P.R(1,8,2,4,'#73464c');bow(P,15,11,'#41a6f6',COLD)},17));
const FROST_SHAMANIMG=[{c:'#4a3f8c',d:'#2f2860',f:'#f0f4fa',s:'#8fb4d6'},{c:'#2f7f8c',d:'#1f5560',f:'#e6eef6',s:'#a9d0f2'}].map(p=>painted(24,24,P=>{const{R,M,O}=P;
  M(2,1,2,4,'#e9dcc0');M(3,4,2,1,'#e9dcc0');frostBody(P,p);R(5,18,7,3,p.c);R(18,8,2,15,'#73464c');O(18,5,3,3,'#41a6f6');O(18,5,2,2,COLD);R(17,4,2,2,WH);R(14,13,4,2,p.c)},17)); // antlers, and an orb of ice on a staff
const TWIN_GIANT=painted(39,36,({R,M,O})=>{const g='#8fa9b8',d='#6a8494',n='#b8cfdb';
  M(8,3,9,9,g);M(7,2,11,2,'#a8483f');M(7,4,1,5,'#a8483f');M(9,6,3,1);M(13,6,3,1);M(10,7,1,1,C.gold);M(14,7,1,1,C.gold);M(12,7,2,2,n);M(10,10,6,2);M(11,10,1,1,WH);M(14,11,1,1,WH);M(9,12,7,3,'#a8483f');M(11,15,3,1,'#a8483f'); // two heads
  R(8,15,23,11,g);R(18,13,3,4,d);R(12,19,15,1,d);R(19,18,1,7,d);M(12,17,5,1,n);M(2,13,8,5,'#5a4a3a');M(2,13,7,1,'#8d6a4c');for(const x of[3,6])M(x,11,1,2,'#e9dcc0'); // spiked shoulders
  M(1,18,6,9,g);M(5,18,2,9,d);M(7,18,1,8);M(1,27,6,4,d);R(8,25,23,3,'#59402e');R(17,25,5,3,'#e9dcc0');R(18,26,1,1);R(20,26,1,1);R(8,28,23,3,'#5a4a3a');M(10,31,6,2,g);M(9,33,7,2,'#5a4a3a')});
const FROST_KING=painted(46,42,({R,M,O})=>{const g='#7fb0e0',d='#5585b8',n='#a9d0f2',a='#3f5f9c',l='#6d92cf',w='#eef6ff';
  for(const[x,y,h]of[[10,4,5],[13,1,8],[17,3,6],[21,1,8],[24,4,5]])R(x,y,2,h,COLD),R(x,y,1,h,WH);R(9,8,18,3,'#d9b45a');R(17,8,2,2,'#e5484d');R(12,9,1,1,WH); // crown of ice
  R(10,11,16,8,g);M(12,13,4,1);M(13,14,2,1,WH);M(14,14,1,1,'#2f7fd0');R(16,14,4,4,n);M(9,12,1,6,w);R(10,17,16,4,w);R(15,18,6,1);R(11,21,14,5,w);R(13,26,10,3,w);R(16,29,4,2,w);M(13,20,1,5,'#c3d9ee');M(16,22,1,6,'#c3d9ee'); // face and beard
  M(1,18,9,6,a);M(1,18,8,1,l);M(1,16,2,2,COLD);M(4,15,2,3,COLD);R(9,21,2,8,a);R(25,21,2,8,a);R(10,26,3,5,a);R(23,26,3,5,a);R(12,29,12,2,a);M(9,27,1,4,l); // ice armor
  M(2,24,5,7,g);M(5,24,2,7,d);M(7,24,1,6);M(1,29,7,3,a);M(2,32,5,3,d);R(9,31,18,2,'#d9b45a');R(9,33,18,4,'#f0f4fa');M(12,34,1,3,'#c3d9ee');R(17,33,2,4,'#c3d9ee');M(10,37,6,2,a);M(9,39,8,2,a);
  R(37,11,3,28,'#73464c');R(37,11,1,28,'#9a6a60');R(32,3,13,9,COLD);R(33,4,4,7,WH);R(32,10,13,2,'#41a6f6');R(42,4,2,7,'#5fb8ee');R(34,33,5,3,d)},36); // the hammer of ice
// ---- the ancient ruins: s=stone l=lit edge d=shade c=glow of the core m=moss ----
const golem=p=>painted(23,23,({R,M,O})=>{
  R(8,1,7,6,p.s);R(8,1,7,1,p.l);M(9,3,2,1);M(9,4,2,1,p.c);R(10,6,3,1,p.d); // head
  R(6,8,11,9,p.s);R(6,8,11,1,p.l);R(6,15,11,2,p.d);O(11,12,2,2);O(11,12,1,1,p.c);R(11,12,1,1,WH);R(7,14,2,1,p.d);R(14,10,2,1,p.d); // body with a glowing core
  M(1,7,5,6,p.s);M(1,7,5,1,p.l);M(1,14,5,5,p.s);M(1,18,5,1,p.d);M(5,8,1,5,p.d);M(6,9,1,8);M(7,18,3,4,p.d);M(6,21,4,1,p.s); // arms and legs of loose blocks
  R(2,7,3,2,p.m);R(14,8,3,2,p.m);R(8,1,2,2,p.m);R(17,14,2,2,p.m)});
const GOLEMIMG=[{s:'#8f9aa3',l:'#b9c4cb',d:'#66717c',c:'#5ff0d8',m:'#5f9a4f'},{s:'#b09a72',l:'#d6c49a',d:'#86724f',c:'#ffb13d',m:'#7f8a3f'}].map(golem);
const SENTINELIMG=[{s:'#7f8c96',l:'#aebac2',d:'#59656f',c:'#5ff0d8'},{s:'#a89268',l:'#cdb98c',d:'#7d6a48',c:'#ff9d4d'}].map(p=>painted(15,24,({R,M,O})=>{ // a floating stone pillar with one eye
  R(6,1,3,2,p.l);R(5,3,5,2,p.s);R(4,5,7,12,p.s);R(4,5,1,12,p.l);R(10,5,1,12,p.d);R(3,8,9,5,p.s);R(3,8,9,1,p.l);O(7,10,3,2);O(7,10,2,1,WH);R(6,10,3,1,p.c);R(7,10,1,1);R(6,14,1,2,p.c);R(8,14,1,2,p.c);R(5,18,5,1,p.d);R(6,20,3,1,p.d);R(7,22,1,1,p.d);M(1,6,1,2,p.d);M(1,13,1,2,p.d)}));
const FIRELINGIMG=[['#c2362b','#ff7a3d',C.gold],['#a83a6a','#ff6f91','#ffd9a0']].map(([a,b,c])=>painted(17,21,({R,M,O})=>{
  R(8,1,1,4,a);R(7,3,3,4,a);M(4,4,1,4,a);M(5,6,2,3,a);O(8,12,6,6,a);O(8,13,5,5,b);O(8,14,3,4,c);R(8,6,1,3,b);M(5,11,2,2);M(6,11,1,1,WH);R(7,15,3,1);M(1,10,2,3,b);M(1,9,1,1,c);R(6,19,5,1,b)}));
const WINDLINGIMG=[['#d8f5ee','#8fdccb','#4fa896']].map(([a,b,c])=>painted(19,21,({R,M,O})=>{
  O(9,4,7,3,b);O(9,3,6,1,a);O(9,9,5,2,a);R(5,10,9,1,b);O(9,13,4,1,b);O(9,16,2,1,a);R(8,18,2,2,b);R(2,6,5,1,c);R(12,8,4,1,c);R(6,12,5,1,c);M(5,4,3,2);M(6,4,1,1,C.gold)}));
const WATERLINGIMG=[['#2f6fc4','#4f9fe8','#bfe8ff'],['#2a8f9c','#4cc8cf','#d0fff6']].map(([a,b,c])=>painted(17,20,({R,M,O})=>{
  R(8,1,1,3,b);R(7,3,3,3,b);O(8,8,4,3,b);O(8,13,6,4,a);O(8,12,5,3,b);R(5,7,2,3,c);R(5,11,3,1,c);M(5,9,2,2);M(6,9,1,1,WH);R(7,13,3,1);M(1,11,2,4,b);M(1,10,1,1,c);R(4,18,9,1,a)}));
const CRYSTAL_GOLEM=painted(43,39,({R,M,O})=>{const s='#6a5f8c',l='#9488ba',d='#4a4168',c='#e08aff',k='#ffe0ff',q='#a84fd8';
  const gem=(x,y,w,h)=>{R(x,y+2,w,h-2,c);R(x+(w>>1),y,1,2,c);R(x+1,y+1,w-2,1,c);R(x,y+2,Math.max(1,w>>2),h-2,k);R(x+w-Math.max(1,w>>2),y+2,Math.max(1,w>>2),h-2,q)};
  gem(4,2,4,11);gem(9,5,3,8);gem(1,7,3,7);gem(35,1,4,12);gem(31,5,3,8);gem(39,7,3,7);gem(18,1,3,6);gem(22,1,3,6); // crystals grow out of its back
  R(15,6,13,9,s);R(15,6,13,1,l);M(17,9,3,1);M(17,10,3,2,c);M(18,10,1,1,WH);R(19,13,5,1); // head
  R(11,15,21,13,s);R(11,15,21,2,l);R(11,25,21,3,d);O(21,20,5,4);gem(18,16,7,9);R(13,19,3,1,d);R(27,22,3,1,d);R(13,23,4,1,d);
  M(2,13,9,8,s);M(2,13,9,1,l);M(2,22,8,9,s);M(2,29,8,2,d);M(9,14,2,7,d);M(11,17,1,11);M(4,25,2,3,c);M(13,29,6,5,d);M(12,34,8,4,s);M(12,34,8,1,l)});
const ELEMENT_LORD=painted(48,46,({R,M,O})=>{const s='#7f8c96',l='#b9c4cb',d='#59656f';
  // a crown of fire, an arm of ice, an arm of living rock, and a whirl of water and wind for legs
  for(const[x,y,h]of[[16,5,6],[19,2,9],[23,1,10],[27,3,8],[30,6,5]]){R(x,y,3,h,'#ff7a3d');R(x+1,y+3,1,h-3,C.gold)}R(16,10,17,3,'#c2362b');R(17,10,15,2,'#ff7a3d');
  R(17,12,15,9,s);R(17,12,15,1,l);R(19,15,4,1);R(26,15,4,1);R(20,16,3,1,'#5ff0d8');R(26,16,3,1,'#5ff0d8');R(21,19,7,1); // face
  R(13,21,23,10,s);R(13,21,23,2,l);R(13,29,23,2,d);O(24,25,4,3);O(24,25,3,2,'#5ff0d8');O(24,25,1,1,WH);R(15,25,3,1,d);R(31,27,3,1,d);
  R(3,19,9,7,'#73c8ee');R(3,19,9,2,WH);R(2,27,8,9,'#73c8ee');R(2,27,2,9,WH);R(8,27,2,9,'#41a6f6');for(const x of[3,6,9])R(x,14,2,5,COLD);R(2,36,2,3,COLD);R(5,36,2,4,COLD);R(8,36,2,2,COLD); // ice
  R(37,19,8,7,'#8a6a4a');R(37,19,8,2,'#b08f66');R(38,27,8,9,'#8a6a4a');R(44,27,2,9,'#64492f');R(38,27,8,1,'#b08f66');R(38,19,4,2,'#5f9a4f');R(39,36,7,2,'#64492f');R(40,30,2,2,'#ffb13d'); // rock
  O(24,33,10,2,'#4f9fe8');O(24,36,8,2,'#8fdccb');O(24,39,6,1,'#4f9fe8');O(24,42,4,1,'#8fdccb');R(23,43,3,2,'#4f9fe8');R(16,32,9,1,'#bfe8ff');R(22,36,8,1,WH);R(20,39,5,1,'#bfe8ff')});
// ---- the burning city: a=armor l=lit edge d=shade u=uniform v=dark cloth g=glow ----
const SOLDIERS=[{a:'#9aa3b5',l:'#d3d9e4',d:'#626b80',u:'#b13e53',v:'#6e2338',g:'#ffb13d'},{a:'#7d7488',l:'#aaa1b8',d:'#524a60',u:'#3f5f9c',v:'#28396a',g:'#8fe3ff'}];
const soldierBody=({R,M},p)=>{
  R(5,2,7,5,p.a);R(5,2,7,1,p.l);R(8,1,1,3,p.u);R(6,4,5,1);R(7,4,1,1,p.g);R(9,4,1,1,p.g);R(6,6,5,1,p.d); // helmet with a glowing visor
  R(5,8,7,6,p.u);R(8,8,1,6,p.v);R(5,12,7,1,p.v);M(3,8,3,2,p.a);M(3,8,3,1,p.l);M(3,10,2,4,p.v);M(5,15,3,3,p.v);M(5,18,3,1,p.d);M(7,14,1,1,p.g)};
const TROOPERIMG=SOLDIERS.map(p=>painted(21,21,P=>{const{R}=P;soldierBody(P,p);R(0,8,6,9,p.a);R(0,8,6,1,p.l);R(0,8,1,9,p.l);R(2,10,2,5,p.u);R(1,11,4,2,p.u);R(1,17,4,1,p.d);R(15,2,2,11,'#dfe3ea');R(15,2,1,11,WH);R(14,12,4,1,p.d);R(15,13,2,3,'#73464c')},17));
const RIFLEMANIMG=SOLDIERS.map(p=>painted(22,20,P=>{const{R}=P;soldierBody(P,{...p,u:p.v,v:p.u});R(5,1,7,2,p.v);R(4,3,9,1,p.v);R(8,10,12,2,'#566c86');R(8,10,12,1,'#94b0c2');R(18,9,3,1,'#566c86');R(6,10,3,4,'#73464c');R(12,12,2,2,'#73464c');R(20,10,1,1,p.g)},17));
const WARMAGEIMG=SOLDIERS.map(p=>painted(24,23,P=>{const{R,O}=P;soldierBody(P,p);R(4,13,9,7,p.u);R(8,13,1,7,p.v);R(4,19,9,1,C.gold);R(4,1,9,2,p.v);R(6,0,5,2,p.v);R(18,8,2,14,'#566c86');O(18,5,3,3,'#8a46b8');O(18,5,2,2,'#e08aff');R(17,4,2,2,WH);R(14,11,4,2,p.v)},17)); // a coat to the ground and a staff that crackles
const WALKERIMG=SOLDIERS.map(p=>painted(29,28,({R,M,O})=>{ // two legs, a cabin, two guns
  R(9,2,11,4,p.d);R(10,2,9,1,p.l);O(14,8,7,5,p.a);O(13,7,5,3,p.l);R(8,9,13,3,p.a);R(10,6,9,4);R(11,7,7,2,p.g);R(12,7,2,1,WH);R(9,12,11,3,p.d);R(12,13,5,1,p.u); // cabin with a wide window
  M(2,7,5,5,p.a);M(2,7,5,1,p.l);M(3,12,3,6,'#566c86');M(3,12,1,6,'#94b0c2');M(3,18,3,1,p.g);M(7,8,1,3);
  M(8,16,3,5,p.d);M(7,20,3,4,p.a);M(6,24,6,2,p.a);M(6,24,6,1,p.l);M(8,16,1,4,p.a);R(11,16,7,2,p.u)}));
const CANNONIMG=SOLDIERS.map(p=>painted(29,24,({R,M,O})=>{
  R(3,15,23,7,'#3a3340');for(let i=0;i<5;i++){O(6+i*4,18,2,2,p.d);R(6+i*4,18,1,1,p.l)}R(4,14,21,1,p.d);R(4,21,21,1,'#566c86'); // tracks
  R(6,9,17,6,p.a);R(6,9,17,1,p.l);R(6,13,17,1,p.u);O(14,8,6,4,p.a);O(13,7,4,2,p.l);R(12,1,6,9,'#566c86');R(12,1,2,9,'#94b0c2');R(11,1,8,3,'#626b80');R(12,1,6,1);R(13,2,4,1,'#ff7a3d');R(8,11,2,1,p.g);R(19,11,2,1,p.g)})); // the barrel points up: it fires over everyone
const DRONEIMG=SOLDIERS.map(p=>painted(23,16,({R,M,O})=>{
  M(1,2,8,1,'#c2c3c7');M(4,3,2,3,p.d);M(4,6,4,2,p.a);O(11,8,4,4,p.a);O(10,7,2,2,p.l);R(9,8,5,3);R(10,8,3,2,p.g);R(11,8,1,1,WH);R(10,13,3,2,p.u);M(7,11,1,3,p.d)}));
const MECH=painted(53,46,({R,M,O})=>{const a='#8a4a4f',l='#c27a72',d='#5a2c38',s='#6b7488',q='#a7b1c4',g='#ffb13d';
  R(12,1,3,8,s);R(12,1,1,8,q);R(38,1,3,8,s);R(38,1,1,8,q);R(12,1,3,1,'#ff7a3d');R(38,1,3,1,'#ff7a3d'); // smokestacks
  R(18,4,17,8,a);R(18,4,17,1,l);R(20,7,13,3);R(21,8,11,1,g);R(25,8,3,1,WH);M(17,2,2,5,s); // head
  R(12,12,29,16,a);R(12,12,29,2,l);R(12,26,29,2,d);R(20,15,13,10,d);O(26,20,5,4);O(26,20,4,3,g);O(26,20,2,1,'#fff3c4');for(const x of[14,16,35,37])R(x,16,1,8,d);M(13,24,5,1,l); // the furnace in its chest
  M(2,10,11,9,a);M(2,10,11,2,l);M(4,14,3,3);M(8,14,3,3);M(5,15,1,1,'#ff5a5f');M(9,15,1,1,'#ff5a5f');M(3,19,8,4,d); // rocket pods on the shoulders
  R(2,23,9,12,s);R(2,23,2,12,q);R(1,35,11,3,s);R(3,38,2,3,q);R(6,38,2,3,q);R(9,38,2,3,q);R(42,23,9,8,s);R(42,23,2,8,q);R(43,31,2,11,'#566c86');R(46,31,2,11,'#94b0c2');R(49,31,1,11,'#566c86');R(42,34,9,1,g); // a claw, a rotary gun
  R(17,28,19,3,s);M(15,31,8,6,a);M(15,31,2,6,l);M(14,37,9,4,s);M(13,41,11,3,a);M(13,41,11,1,l)});
const EMPEROR=painted(49,50,({R,M,O})=>{const r='#a8243f',h='#d8455a',d='#661528',y='#e8b84a',yl='#fff0a8',s='#6b7488',q='#a7b1c4';
  M(4,8,4,26,s);M(4,8,1,26,q);M(3,5,6,4,y);M(3,5,6,1,yl);M(5,2,2,3,'#ff7a3d');R(10,6,29,26,d);R(10,6,29,2,y);R(12,9,25,22,'#4a1020');for(let i=0;i<4;i++)for(let j=0;j<3;j++)R(14+i*7,11+j*7,1,1,y); // the throne
  for(const x of[18,21,24,27,30])R(x,2,2,5,y),R(x,2,1,2,yl);R(18,6,14,3,y);R(18,6,14,1,yl);R(24,7,2,1,'#73eff7'); // crown
  R(18,9,14,9,'#f0d9c8');R(16,9,3,8,'#e8e8f0');R(31,9,3,8,'#e8e8f0');R(20,11,4,1);R(26,11,4,1);R(21,12,2,2,WH);R(22,12,1,2,'#8a46b8');R(26,11,5,4,y);R(27,12,3,2,'#ff5a5f');R(28,12,1,1,WH);R(24,13,2,2,'#d6b3a0');R(20,16,10,2);R(21,16,1,1,WH);R(23,16,1,1,WH);R(25,16,1,1,WH);R(27,16,1,1,WH);R(20,18,10,2,'#e8e8f0');R(23,20,4,2,'#e8e8f0'); // a wide grin, one glass eye
  R(13,19,7,12,r);R(30,19,7,12,r);R(18,22,14,10,r);R(13,19,6,2,h);R(31,19,6,2,h);R(24,22,2,10,y);R(20,24,3,1,y);R(27,24,3,1,y);R(20,27,3,1,y);R(27,27,3,1,y);M(11,18,5,3,y);M(11,18,5,1,yl);
  R(8,22,5,9,r);R(8,30,5,3,'#f0d9c8');R(36,22,6,9,s);R(36,22,2,9,q);R(36,31,6,3,q);R(41,14,2,24,y);R(39,10,6,5,y);O(42,12,2,2,'#73eff7'); // the machine arm holds the scepter
  R(12,32,25,5,d);R(12,32,25,1,y);R(16,33,17,4,r);R(9,37,31,4,s);R(9,37,31,1,q);O(24,39,2,1,'#ff7a3d');for(const x of[9,18,28,37]){R(x,41,3,5,'#566c86');R(x-2,45,6,3,s);R(x-2,45,6,1,q)}}); // it walks on iron legs
// ---- the lava fields: r=skin l=light skin d=dark skin h=horns y=eyes w=wing ----
const IMPS=[{r:'#d8453f',l:'#ff7a5a',d:'#8a2236',h:'#e9dcc0',y:C.gold},{r:'#e0722f',l:'#ffa85a',d:'#93401f',h:'#e9dcc0',y:'#fff3c4'}];
const impBody=({R,M},p)=>{
  M(2,1,1,3,p.h);M(3,3,1,2,p.h);R(4,4,9,6,p.r);R(5,3,7,1,p.r);R(5,4,7,1,p.l);M(2,6,2,2,p.r);M(5,6,3,1);M(6,7,2,1,p.y);R(6,9,5,1);M(7,9,1,1,WH); // horned head, big ears, a grin
  R(6,11,5,4,p.r);R(7,12,3,2,p.l);M(4,11,1,3,p.d);M(0,8,2,3,p.d);M(1,10,2,2,p.d);M(5,15,2,2,p.d)};
const IMPIMG=IMPS.map(p=>painted(19,18,P=>{const{R}=P;impBody(P,p);R(12,14,3,1,p.d);R(15,12,1,3,p.d);R(16,10,2,2,p.d)},17));
const HEXERIMG=[{r:'#8a46b8',l:'#c07be0',d:'#4f2670',h:'#e9dcc0',y:C.gold},{r:'#b13e6a',l:'#e07a9a',d:'#6a1f42',h:'#e9dcc0',y:C.gold}].map(p=>painted(23,19,P=>{const{R,O}=P;impBody(P,p);O(19,4,2,2,'#ff7a3d');R(18,4,3,2,C.gold);R(19,3,1,2,WH);R(18,1,1,1,'#ff7a3d');R(20,0,1,2,'#ff7a3d');R(19,7,1,11,'#73464c');R(14,11,5,2,p.d)},17));
const FIEND_ARCHERIMG=[{r:'#d8453f',l:'#ff7a5a',d:'#8a2236',h:'#e9dcc0',y:C.gold},{r:'#7a4a5c',l:'#a86f80',d:'#4a2838',h:'#e9dcc0',y:'#ff7a3d'}].map(p=>painted(25,20,P=>{impBody(P,p);P.R(5,11,7,2,'#3a2430');bow(P,15,10,'#3a2430','#ff7a3d')},17));
const HOUNDIMG=[{f:'#3a2a35',l:'#55404c',m:'#8a5a5a',y:'#ff5a3d'},{f:'#5a2430',l:'#7d3540',m:'#c27a5a',y:C.gold}].map(p=>painted(20,22,({R,M})=>{
  for(const[x,y]of[[3,2],[6,0],[9,1],[12,0],[14,3]]){R(x,y,2,4,'#ff7a3d');R(x,y+2,1,2,C.gold)}R(17,6,2,7,p.f);R(17,3,2,4,'#ff7a3d');R(18,2,1,3,C.gold);R(14,11,3,3,p.f); // a burning mane and tail
  M(2,13,3,6,p.f);M(1,19,3,2,p.m);R(4,12,9,6,p.f);M(5,16,2,5,p.l);M(5,20,2,1,p.m);R(7,13,3,6,p.l);R(8,16,1,5);
  M(3,3,2,3,p.f);R(4,5,9,5,p.f);R(3,7,11,3,p.l);M(4,7,3,1);M(5,8,1,1,p.y);R(6,8,5,3,p.m);R(7,11,3,3,p.m);R(7,10,3,2);R(7,13,3,1,'#ff7a3d');M(6,12,1,2,WH)},17));
const BRUTEIMG=[{r:'#b5342f',l:'#e06248',d:'#701c2a',h:'#e9dcc0'},{r:'#5a4a62',l:'#84708c',d:'#372a40',h:'#d9b45a'}].map(p=>painted(33,30,({R,M,O})=>{
  M(5,1,2,5,p.h);M(6,5,3,2,p.h);R(9,4,7,8,p.r);R(8,5,9,5,p.r);R(9,4,7,1,p.l);M(9,7,3,1);M(10,8,1,1,C.gold);R(9,10,7,2);M(10,10,1,1,WH);R(12,10,1,1,WH); // great horns, jaw
  R(6,12,13,9,p.r);R(6,12,13,2,p.l);R(12,14,1,6,p.d);R(8,17,9,1,p.d);R(10,15,5,2,'#ff7a3d');R(11,15,3,1,C.gold);M(1,12,5,5,p.r);M(1,12,5,1,p.l);M(2,17,3,5,p.d);M(1,21,4,3,p.r);M(6,13,1,8); // embers glow in its chest
  R(6,21,13,2,'#59402e');R(11,21,3,2,C.gold);M(7,23,4,3,p.d);M(6,26,4,3,'#3a2a35');
  R(25,5,2,23,'#73464c');R(24,4,8,9,'#6b7488');R(28,5,4,7,'#ff7a3d');R(30,6,2,5,C.gold);R(20,5,4,6,'#6b7488');R(20,5,1,6,'#ff7a3d');R(21,21,5,3,p.r)},25));
const GARGOYLEIMG=[{s:'#6d6a7a',l:'#9a97a8',d:'#474456',w:'#54405a'}].map(p=>painted(27,19,({R,M,O})=>{
  M(1,2,3,2,p.w);M(1,4,7,3,p.w);M(2,7,7,2,p.w);M(3,9,2,2,p.w);M(7,9,2,2,p.w);M(1,2,8,1,p.d);M(5,4,1,6,p.d);
  M(10,1,1,3,p.l);R(10,3,7,5,p.s);R(10,3,7,1,p.l);M(11,5,2,1,'#ff5a3d');R(12,7,3,1);R(10,9,7,5,p.s);R(12,10,3,3,p.l);M(10,14,2,3,p.d);R(13,14,1,4,p.d)}));
const HELL_RIDER=painted(49,45,({R,M,O})=>{const f='#3a2430',l='#5c3844',m='#a8604a',a='#4a4356',q='#7d7590',o='#ff7a3d',g=C.gold;
  for(const[x,y,h]of[[9,20,6],[12,18,6],[25,18,6],[28,20,6]]){R(x,y,3,h,o);R(x+1,y+2,1,h-2,g)}R(12,22,17,13,f); // the hound, burning
  M(6,27,7,11,f);M(6,27,7,2,l);M(5,38,6,4,m);M(5,41,1,1,WH);M(8,41,1,1,WH);R(13,24,15,12,f);R(13,24,15,2,l);M(11,20,4,6,f);M(12,21,2,3,m);M(14,28,4,2);M(15,29,2,1,o);R(17,30,7,5,m);R(18,34,5,6,m);R(18,33,5,2);R(17,37,7,3);M(18,37,1,2,WH);R(20,37,1,1,WH);R(19,39,3,1,o); // its head
  R(17,40,7,1,m);M(13,35,3,7,l);M(12,41,4,2,m);
  M(12,3,2,6,'#e9dcc0');M(13,8,3,2,'#e9dcc0');R(16,4,9,8,a);R(16,4,9,1,q);R(17,7,7,2);M(18,7,2,1,o);R(18,10,5,1,q); // the rider in black armor
  R(14,12,13,9,a);R(14,12,13,2,q);R(18,14,5,4,'#701c2a');R(20,14,1,4,o);M(9,12,5,5,a);M(9,12,5,1,q);M(8,10,2,2,'#e9dcc0');M(10,17,3,5,q);M(14,21,3,6,a);M(14,26,3,2,q);
  R(38,2,3,40,'#73464c');R(38,2,1,40,'#9a6a60');R(36,3,7,6,q);R(38,0,3,9,'#dfe3ea');R(37,9,5,2,g);R(41,11,6,3,o);R(41,14,4,2,'#b13e53');R(31,17,8,3,q)},41);
const DEMON_PRINCE=painted(63,56,({R,M,O})=>{const r='#8f2436',l='#c8443f',d='#541426',w='#3d1830',v='#6b2438',y='#e8b84a',o='#ff7a3d',g=C.gold;
  M(1,6,3,3,y);M(3,8,18,3,d);M(2,9,3,20,d);for(const[x,h]of[[4,22],[9,26],[14,22],[19,16]])M(x,11,5,h,x%2?w:v);M(8,11,1,28,d);M(13,11,1,25,d);M(18,11,1,20,d); // wings
  M(21,1,2,7,'#e9dcc0');M(22,6,3,3,'#e9dcc0');M(24,8,2,2,'#e9dcc0');R(26,4,11,13,r);R(25,7,13,7,r);R(26,4,11,2,l);R(28,3,7,2,y);R(31,1,1,3,o);R(28,2,1,2,o);R(34,2,1,2,o); // horns and a burning crown
  M(26,9,4,1);M(27,10,3,2,g);M(28,10,1,1,WH);R(30,11,3,3,d);R(27,14,9,2);M(28,14,1,2,WH);R(31,14,1,1,WH);R(30,16,3,3,d);
  R(21,18,21,13,r);R(21,18,21,2,l);R(31,20,1,10,d);R(24,24,15,1,d);R(25,28,13,1,d);O(31,22,3,2,o);O(31,22,2,1,g);M(15,17,7,7,'#4a4356');M(15,17,7,2,'#7d7590');M(14,14,2,4,y);M(18,15,2,2,y); // chest and shoulders
  M(14,24,6,8,r);M(14,24,2,8,l);M(13,32,7,5,'#4a4356');M(13,32,7,1,y);M(13,37,6,4,r);M(13,41,1,2,WH);M(15,41,1,2,WH);M(17,41,1,2,WH);M(20,21,1,16);
  R(21,31,21,4,'#4a4356');R(21,31,21,1,y);O(31,33,2,2,y);R(31,33,1,1,o);R(26,35,11,9,d);R(27,35,2,9,'#7a1f35');R(34,35,2,9,'#7a1f35');M(21,35,6,9,r);M(21,35,2,9,l);M(20,44,6,5,d);M(19,49,8,4,'#3a2a35');M(19,49,8,1,'#5c4452')});
// ---- the void ----
// voided(): an enemy of an earlier stage in the colors of the void, dark parts dark and bright parts glowing
const voided=img=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);const D=g.getImageData(0,0,c.width,c.height),d=D.data,P=[[42,28,78],[79,49,138],[122,80,196],[180,138,240],[240,222,255]];
  for(let i=0;i<d.length;i+=4){if(!d[i+3]||(d[i]<30&&d[i+1]<32))continue;const v=P[Math.min(4,Math.floor((d[i]*.35+d[i+1]*.5+d[i+2]*.15)/52))];for(let k=0;k<3;k++)d[i+k]=v[k]}
  g.putImageData(D,0,0);return c};
const VOIDLINGIMG=[['#3a2468','#6a43b0','#ff6fd8'],['#1f3a5c','#3a6fa8','#7dffe0']].map(([a,b,e])=>painted(19,18,({R,M,O})=>{
  O(9,7,6,5,a);O(8,6,4,3,b);M(1,5,2,3,a);M(2,3,1,3,b);O(9,7,3,2);O(9,7,2,2,WH);R(8,6,3,3,e);R(9,6,1,3);R(4,11,2,5,a);R(7,12,2,5,a);R(10,12,2,4,a);R(13,11,2,5,a);R(3,15,2,2,b);R(8,16,2,1,b);R(14,15,2,2,b);R(12,3,1,1,WH);R(5,9,1,1,b)}));
const VOIDEYEIMG=[['#8a3a9c','#d86fe0','#ffd34d'],['#3a4fa8','#6f8ff0','#ff6fd8']].map(([a,b,e])=>painted(25,21,({R,M,O})=>{
  M(1,2,2,2,a);M(2,4,5,2,a);M(3,6,4,2,b);M(4,8,3,1,a);O(12,9,6,6,'#efe6ff');O(12,9,6,1,'#efe6ff');R(7,3,11,2,a);R(8,2,9,1,b);R(8,14,9,2,a);O(12,9,3,3,e);O(12,9,1,2);R(10,7,2,1,WH);R(8,10,1,2,'#d06a9a');R(16,7,1,2,'#d06a9a');R(9,16,1,3,a);R(12,16,1,4,b);R(15,16,1,3,a)}));
const FALLENIMG=[{a:'#4a4568',l:'#8a82b0',d:'#2c2844',g:'#c58aff',c:'#6a2f8c'},{a:'#5a3f4f',l:'#9a7488',d:'#36222f',g:'#ff6f91',c:'#8c2f4a'}].map(p=>painted(25,24,({R,M})=>{
  M(3,1,2,3,p.g);M(5,2,1,2,p.l);R(5,3,7,6,p.a);R(5,3,7,1,p.l);R(6,6,5,1);R(7,6,1,1,p.g);R(9,6,1,1,p.g);R(8,3,1,3,p.d);R(4,10,9,7,p.a);R(4,10,9,1,p.l);R(8,11,1,5,p.g);R(6,13,5,1,p.g);R(4,16,9,2,p.c);M(2,9,3,4,p.a);M(2,9,3,1,p.l);M(4,18,3,4,p.d);M(4,22,3,1,p.l);R(4,18,2,4,p.c); // knight armor with a glowing crack
  R(0,11,6,9,p.d);R(0,11,6,1,p.l);R(0,11,1,9,p.l);R(2,13,1,3,p.g);R(3,15,1,3,p.g);R(1,20,4,1,p.d);R(18,1,3,14,p.l);R(18,1,1,14,WH);R(20,4,1,3,p.g);R(19,8,1,3,p.g);R(16,15,7,1,p.d);R(18,16,2,4,'#73464c');R(14,13,4,3,p.a)},17));
const VOIDMAGEIMG=[['#2f2354','#5a43a0','#c58aff'],['#17334a','#2f6a8c','#7dffe0']].map(([a,b,g])=>painted(21,24,({R,M,O})=>{
  O(8,6,5,5,a);R(8,0,2,3,a);O(7,5,4,3,b);O(8,7,3,3);M(6,6,2,1,g);R(4,11,9,10,a);R(3,15,11,7,a);R(2,19,13,3,a);R(4,11,2,9,b);R(3,16,1,5,b);M(1,11,3,4,b);M(1,15,2,1,'#e8d8f0');for(const[x,y]of[[8,13],[10,16],[7,18],[11,20],[5,20],[9,11]])R(x,y,1,1,WH);R(3,22,2,1,b);R(7,22,2,1,b);R(11,22,2,1,b);O(17,8,2,2,g);R(17,7,1,1,WH);R(17,4,1,1,g);R(14,8,1,1,g);R(17,12,1,1,g)},17)); // stars on its robe, an orb at its side
const ECHOIMG=[GIANTIMG[0],GOLEMIMG[0],BRUTEIMG[0],TROLLIMG[0]].map(voided),ECHO_SHOOTIMG=[ORC_ARCHERIMG[0],SKEL_ARCHERIMG[0],RIFLEMANIMG[0]].map(voided);
const DARK_PALADIN=painted(58,49,({R,M,O})=>{const a='#3a3558',l='#8078a8',q='#c3bce0',d='#241f3c',y='#b8923f',yl='#f0d080',g='#c58aff',c='#5a2a7c';
  for(let i=0;i<20;i++){const v=i/20*6.283;if(i>12&&i<16)continue;R(Math.round(21+Math.cos(v)*11),Math.round(9+Math.sin(v)*8),2,2,i%2?y:yl)} // a broken halo
  R(7,17,29,24,c);R(6,30,31,12,c);for(const x of[8,14,28,34])R(x,24,1,18,'#3c1a56');R(6,41,5,2,c);R(17,42,4,1,c);R(30,41,6,2,c); // torn cape
  R(16,4,11,11,a);R(16,4,11,2,l);R(21,1,1,5,yl);R(20,3,3,2,y);R(18,8,7,2);M(19,8,2,1,g);R(21,10,1,5,y);R(17,12,9,1,d);R(15,6,1,6,l);R(27,6,1,6,d);
  R(12,16,19,15,a);R(12,16,19,2,l);R(20,18,3,12,y);R(15,22,13,3,y);R(20,18,1,12,yl);R(15,22,13,1,yl);for(const[x,y2]of[[25,18],[26,20],[24,22],[25,24],[23,26],[24,28]])R(x,y2,2,2,g);M(6,15,8,6,a);M(6,15,8,2,q);M(6,20,8,1,y); // the cross on its chest is cracked
  M(7,21,5,8,l);M(7,28,6,3,a);R(12,30,19,3,y);R(13,33,17,4,d);M(13,35,7,8,a);M(13,35,2,8,l);M(12,43,9,3,l);M(12,45,9,1,d);
  R(0,20,12,18,d);R(1,19,10,1,q);R(0,20,1,18,q);R(2,22,8,14,a);R(5,22,2,14,y);R(2,27,8,2,y);R(7,21,2,5,g);R(5,26,3,3,g);R(3,30,3,5,g);R(1,38,10,2,d);R(3,40,6,1,d); // shield
  R(44,6,4,36,'#73464c');R(44,6,1,36,'#9a6a60');R(37,3,18,12,a);R(37,3,18,2,q);R(37,13,18,2,d);R(43,2,6,14,y);R(43,2,2,14,yl);R(39,6,2,6,g);R(51,6,2,6,g);R(34,27,11,4,l)},43); // a two-sided hammer
const VOID_QUEEN=painted(59,58,({R,M,O})=>{const a='#2a1f52',b='#4a3590',l='#8a6ae0',g='#ff8ff0',s='#e8dcf8',sd='#b8a4d8',k='#1a1238';
  for(const[x,y,h]of[[19,7,9],[23,3,12],[28,0,14],[34,3,12],[38,7,9]]){R(x,y,2,h,l);R(x,y,1,h,WH)}R(18,13,23,2,'#b8923f');R(18,13,23,1,'#f0d080');R(28,11,3,3,g); // crown of splinters
  M(16,15,6,22,k);M(14,20,4,20,k);M(12,28,3,13,k);for(const[x,y]of[[16,19],[14,26],[18,30],[13,34],[17,36]])M(x,y,1,1,WH);M(19,16,1,18,a); // hair like the night sky
  R(22,15,15,12,s);R(23,27,13,1,s);R(22,15,15,1,sd);R(22,15,4,3,k);R(33,15,4,3,k);M(23,19,5,1);M(24,20,4,2,g);M(25,20,1,2,WH);M(27,20,1,2);R(29,21,1,3,sd);R(27,25,5,1,'#a8408c');M(23,23,2,1,'#d8a0e0'); // face
  R(27,28,5,3,sd);R(20,30,19,3,s);R(22,32,15,9,b);R(24,32,11,3,a);R(28,33,3,3,g);R(29,34,1,1,WH);R(23,36,1,5,l);R(35,36,1,5,l);M(18,30,4,3,l);M(18,30,4,1,WH);
  M(16,32,4,6,s);M(12,36,5,3,s);M(8,33,4,4,s);M(6,31,1,3,s);M(8,30,1,3,s);M(10,30,1,3,s);O(8,25,3,3,g);O(8,25,1,1,WH);O(50,25,3,3,'#7dffe0');O(50,25,1,1,WH); // hands holding two dying stars
  R(21,41,17,4,a);R(18,44,23,5,a);R(15,48,29,4,a);R(24,41,2,10,b);R(29,41,1,11,l);R(33,41,2,10,b);R(18,46,2,6,b);R(39,46,2,6,b);for(const[x,h]of[[11,5],[16,6],[21,5],[26,7],[31,7],[36,5],[41,6],[46,5]]){R(x,50,3,h,a);R(x,50+h-2,2,2,l)}R(11,50,38,2,a);for(const[x,y]of[[22,47],[27,49],[36,48],[31,45],[17,50],[42,50]])R(x,y,1,1,WH)});
// ---- the volcano peak: s=scales l=light scales d=dark scales b=belly w=wing skin h=horns e=eyes ----
const DRAGONS={red:{s:'#b5342f',l:'#e8624a',d:'#6e1c2a',b:'#f0c07a',w:'#8a2a3a',h:'#f0e4c8',e:C.gold},green:{s:'#3f8a4a',l:'#74c060',d:'#1f4a35',b:'#e8dc8a',w:'#2c6348',h:'#f0e4c8',e:'#ffb13d'},blue:{s:'#3a66b8',l:'#6f9cf0',d:'#22386e',b:'#cfe0f0',w:'#2c4a8c',h:'#f0e4c8',e:'#8fe3ff'}};
const WHELPIMG=[DRAGONS.red,DRAGONS.green,DRAGONS.blue].map(p=>painted(23,20,({R,M,O})=>{
  M(1,5,2,2,p.d);M(1,7,5,3,p.w);M(2,10,3,2,p.w);M(5,6,1,4,p.d);M(6,0,1,3,p.h);M(7,2,1,2,p.h); // stubby wings and horns
  R(7,3,9,6,p.s);R(8,3,7,1,p.l);M(8,5,2,2,p.e);M(9,5,1,2);R(8,8,7,3,p.l);M(9,9,1,1);R(9,11,5,1,p.d);R(7,12,9,5,p.s);R(9,12,5,5,p.b);R(9,14,5,1,p.l);M(5,12,2,3,p.s);M(6,17,3,2,p.d);R(16,15,3,2,p.s);R(18,13,2,3,p.s);R(19,12,2,2,p.l)}));
const DRAKEIMG=[DRAGONS.green,DRAGONS.red].map(p=>painted(37,33,({R,M,O})=>{
  M(1,6,3,2,p.d);M(2,8,9,3,p.w);M(2,11,8,4,p.w);M(3,15,3,4,p.w);M(8,15,2,3,p.w);M(5,8,1,8,p.d);M(1,8,11,1,p.d); // wings
  M(11,1,2,4,p.h);M(12,4,2,2,p.h);M(9,7,2,2,p.h);R(13,4,11,7,p.s);R(14,4,9,1,p.l);R(17,2,3,2,p.d);M(14,6,3,1);M(14,7,2,2,p.e);M(15,7,1,2);R(13,10,11,5,p.l);R(14,14,9,2,p.s);M(15,11,1,1);R(13,13,11,1);M(14,14,1,1,WH);M(16,14,1,1,WH); // head and long snout
  R(12,16,13,12,p.s);R(14,17,9,11,p.b);for(const y of[19,22,25])R(14,y,9,1,p.d);M(8,17,5,6,p.s);M(8,17,5,1,p.l);M(7,22,4,6,p.s);M(6,28,6,3,p.d);M(6,30,1,1,WH);M(8,30,1,1,WH);M(10,30,1,1,WH);M(12,27,5,4,p.d);R(25,25,5,3,p.s);R(29,22,3,4,p.s);R(31,19,2,4,p.l);R(30,17,4,2,p.h)}));
const wyvern=(p,big)=>painted(39,26,({R,M,O})=>{ // on the wing: no front legs
  M(1,3,2,2,p.h);M(2,4,14,2,p.d);for(const[x,h]of[[2,9],[6,11],[10,9],[13,6]])M(x,6,4,h,x%4?p.w:p.d);M(5,6,1,13,p.d);M(9,6,1,12,p.d);M(2,14,2,3,p.w);
  M(15,0,2,4,p.h);R(15,3,9,6,p.s);R(16,3,7,1,p.l);M(16,5,2,1);M(16,6,2,1,p.e);R(16,8,7,4,p.l);M(17,9,1,1);R(16,11,7,1);M(17,12,1,1,WH);R(15,12,9,7,p.s);R(17,13,5,6,p.b);R(17,15,5,1,p.d);M(14,18,4,3,p.d);M(14,21,1,2,WH);M(16,21,1,2,WH);R(18,19,3,3,p.s);R(19,22,1,2,p.l);R(18,24,3,1,p.h)});
const WYVERNIMG=[{...DRAGONS.blue,s:'#6a5a9c',l:'#9a88cc',d:'#3a2f60',w:'#54457c'},{...DRAGONS.red,s:'#b06a3a',l:'#dc9a5a',d:'#6a3a24',w:'#8a4f30'}].map(p=>wyvern(p));
const cultist=(p,mage)=>painted(mage?22:21,22,({R,M,O})=>{
  R(4,2,9,7,p.r);R(5,1,7,1,p.r);R(4,2,2,7,p.l);R(6,3,5,6,p.m);R(6,3,5,1,WH);M(6,5,2,1);M(7,5,1,1,'#ff7a3d');R(8,7,1,2,p.d);M(4,0,1,3,p.m);R(4,10,9,8,p.r);R(3,14,11,6,p.r);R(4,10,2,10,p.l);R(8,10,1,10,p.d);R(4,14,9,1,C.gold);R(7,13,3,3,C.gold);R(8,14,1,1,'#b13e53');M(1,10,3,5,p.r);M(1,15,2,2,'#e0b48a');R(3,20,11,1,p.d); // a robe and a bone dragon mask
  if(mage){R(17,5,2,16,'#73464c');R(15,2,6,3,p.m);R(14,1,2,2,p.m);R(20,1,1,2,p.m);R(16,3,1,1,'#ff7a3d');R(19,3,1,1,'#ff7a3d');R(17,0,2,2,'#ff7a3d');R(17,0,1,1,C.gold);R(14,14,4,2,p.r)}
  else{R(16,7,2,8,'#dfe3ea');R(17,5,2,4,'#dfe3ea');R(16,7,1,8,WH);R(14,15,5,1,C.gold);R(16,16,2,2,'#73464c')}},17);
const CULTISTIMG=[{r:'#8c2436',l:'#b8404c',d:'#551626',m:'#e6dfc8'},{r:'#4a2f52',l:'#6f4a78',d:'#2c1a33',m:'#e6dfc8'}].map(p=>cultist(p)),CULTMAGEIMG=[{r:'#c06a2a',l:'#e8984a',d:'#7a3a1a',m:'#e6dfc8'},{r:'#8c2436',l:'#b8404c',d:'#551626',m:'#f0d080'}].map(p=>cultist(p,true));
const CULT_ARCHERIMG=[{r:'#5f3a2c',l:'#8c5a42',d:'#3a2219',m:'#e6dfc8'},{r:'#3f4a5c',l:'#62708a',d:'#272f3d',m:'#e6dfc8'}].map(p=>painted(25,22,P=>{const{R,M}=P;
  R(4,2,9,7,p.r);R(5,1,7,1,p.r);R(4,2,2,7,p.l);R(6,3,5,6,p.m);R(6,3,5,1,WH);M(6,5,2,1);M(7,5,1,1,'#ff7a3d');M(4,0,1,3,p.m);R(4,10,9,8,p.r);R(4,10,2,8,p.l);R(4,14,9,1,C.gold);M(2,10,2,5,p.r);M(2,15,2,1,'#e0b48a');M(5,18,3,3,p.d);bow(P,15,11,'#e6dfc8','#ff7a3d')},17));
const bigWyvern=p=>painted(61,43,({R,M,O})=>{
  M(1,4,3,3,p.h);M(3,6,20,3,p.d);for(const[x,h]of[[3,16],[8,20],[13,18],[18,13]])M(x,9,5,h,x%2?p.w:p.v);M(7,9,1,23,p.d);M(12,9,1,21,p.d);M(17,9,1,17,p.d);M(3,25,2,3,p.w); // wings
  M(23,0,3,5,p.h);M(24,4,3,3,p.h);M(21,9,2,2,p.h);R(25,5,11,9,p.s);R(26,5,9,2,p.l);R(29,2,3,4,p.d);M(26,8,4,1);M(26,9,3,2,p.e);M(28,9,1,2);R(26,13,9,6,p.l);M(27,14,2,1);R(26,17,9,2);M(27,17,1,2,WH);M(29,17,1,1,WH);R(27,19,7,2,p.s); // head
  R(24,20,13,13,p.s);R(24,20,13,1,p.l);R(27,21,7,12,p.b);for(const y of[23,26,29])R(27,y,7,1,p.d);M(21,30,6,6,p.d);M(20,36,2,3,WH);M(23,36,2,3,WH);M(26,36,1,3,WH);R(29,33,3,6,p.s);R(30,39,1,2,p.l);R(28,40,5,2,p.h)});
const WYVERN_FIRE=bigWyvern({...DRAGONS.red,v:'#a83a40'}),WYVERN_ICE=bigWyvern({...DRAGONS.blue,v:'#3f62a8'});
const ANCIENT=painted(93,74,({R,M,O})=>{const s='#8c1f2c',l='#c8443a',d='#4f1020',b='#e8a850',bd='#a8662f',w='#5a1a30',v='#7a2438',h='#e8d8b0',hd='#a8906a',o='#ff7a3d',g=C.gold;
  M(1,8,3,4,h);M(2,11,30,4,d);M(2,13,3,8,d);for(const[x,q]of[[4,28],[10,34],[16,35],[22,30],[28,22]])M(x,15,6,q,x%4?w:v);for(const[x,q]of[[9,38],[15,38],[21,34],[27,27]])M(x,14,1,q,d);M(9,52,1,2,h);M(15,52,1,2,h);M(21,48,1,2,h);for(const[x,y]of[[6,22],[12,30],[18,26],[24,34],[13,40],[19,42]])M(x,y,3,1,'#8f3348'); // vast torn wings
  M(30,1,3,8,h);M(32,7,3,5,h);M(34,10,3,4,h);M(30,1,1,8,hd);M(33,14,3,3,h);M(31,18,3,2,h); // three pairs of horns
  R(37,8,19,14,s);R(38,7,17,3,l);R(45,3,3,6,d);R(44,5,5,3,d);R(41,9,2,3,d);R(50,9,2,3,d);M(38,13,6,2);M(39,15,5,3,g);M(41,15,1,3);M(39,15,1,1,WH);R(36,20,21,10,l);R(38,20,17,2,s);M(40,22,3,2);M(41,23,1,1,o);R(36,27,21,3);R(38,30,17,3,s);for(const x of[37,41,45,49,53])R(x,27,2,2,WH);for(const x of[39,43,47,51])R(x,29,2,1,WH);R(44,28,5,2,o);R(45,28,3,1,g);R(43,33,7,2,h);M(40,31,1,3,h); // head, burning throat
  R(33,34,27,24,s);R(33,34,27,2,l);R(38,35,17,24,b);for(let y=38;y<58;y+=4)R(38,y,17,1,bd);R(45,37,3,20,'#f8cc78');M(23,35,12,11,s);M(23,35,12,2,l);M(25,38,2,2,d);M(29,40,2,2,d);M(26,43,2,2,d);M(21,46,9,12,s);M(21,46,3,12,l);M(18,58,13,6,d);M(18,58,13,1,s);for(const x of[17,21,25,29])M(x,62,2,4,h); // chest, forelegs, claws
  M(32,56,11,8,s);M(32,56,11,1,l);M(31,64,12,5,d);for(const x of[31,35,39])M(x,68,2,3,h);R(60,55,10,6,s);R(68,52,9,6,s);R(75,46,7,8,s);R(80,40,5,8,l);R(82,35,3,6,s);R(79,31,9,4,h);R(82,28,3,4,h);R(62,55,6,1,l);R(70,52,5,1,l);R(65,53,2,2,h);R(72,49,2,3,h);R(77,43,2,3,h)});
