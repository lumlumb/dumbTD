// ---- heroes: 14x14 pixel characters drawn with rectangles (P = plain rect, O = rect with ink outline) ----
const SK='#f0c9a0',WOOD='#73464c',STEEL='#94b0c2',DSTEEL='#566c86',WH='#f4f4f4',HAIR='#7a1f2e',SHINE='#a8324a';
// id is what saves use to find a hero: never change or reuse one. Names, tags and the order can change freely.
// The heroes themselves are in game/heroes/. Here is what each of them looks like, by id.
const HERO_ART={
  axe:(P,O)=>{
    O(10,0,1,13,'#b07a45');P(11,-1,3,9,C.ink);P(14,0,1,7,C.ink);P(8,2,2,3,C.ink);                        // axe: long handle
    P(11,2,1,3,DSTEEL);P(12,1,1,5,STEEL);P(13,1,1,5,WH);P(12,0,1,1,WH);P(12,6,1,1,WH);P(9,3,1,1,STEEL);     // blade flaring out to a bright curved edge, small spike behind
    O(2,1,6,5,SK);P(2,1,6,2,'#b13e53');P(2,3,1,3,'#b13e53');P(7,3,1,3,'#b13e53');P(3,4,1,1,C.ink);P(6,4,1,1,C.ink);
    O(2,7,6,3,DSTEEL);P(3,7,4,1,STEEL);P(2,9,6,1,WOOD);P(8,8,3,2,SK);
    O(2,11,2,2,DSTEEL);O(6,11,2,2,DSTEEL)},
  paladin:(P,O)=>{
    O(1,6,3,5,'#3b5dc9');P(2,7,1,3,C.gold);P(1,8,3,1,C.gold);       // shield
    O(11,2,1,7,WH);P(10,9,3,1,C.gold);P(11,10,1,2,WOOD);            // sword
    O(4,1,6,5,'#8d5a3b');P(4,1,6,2,'#c2c3c7');P(4,3,1,3,'#c2c3c7');P(9,3,1,3,'#c2c3c7');
    P(4,3,6,1,C.ink);P(5,3,2,2,C.ink);P(8,4,1,1,C.ink);              // eye patch + strap
    O(4,7,6,3,STEEL);P(4,7,1,1,C.gold);P(9,7,1,1,C.gold);P(4,9,6,1,C.gold);
    O(4,11,2,2,DSTEEL);O(8,11,2,2,DSTEEL)},
  elf:(P,O)=>{
    P(1,2,2,1,C.ink);P(0,3,1,8,C.ink);P(1,11,2,1,C.ink);P(1,3,1,8,C.gold);P(2,2,1,2,C.gold);P(2,10,1,2,C.gold);P(3,3,1,8,WH);P(2,4,1,6,'#8f6f3a'); // a bow strung like a harp
    O(5,2,6,4,SK);P(5,2,1,3,C.gold);P(10,2,1,4,C.gold);P(5,3,2,1,C.gold);P(6,4,1,1,C.ink);P(9,4,1,1,C.ink);O(11,3,2,1,SK);  // pointed ear
    P(4,0,8,3,C.ink);P(5,1,7,1,'#8a46b8');P(6,0,4,1,'#a564d3');P(11,-1,2,1,C.ink);P(12,0,2,2,C.ink);P(11,0,1,2,WH);P(12,0,1,1,'#ff6b81'); // plum cap with a feather
    O(5,7,6,3,'#38b764');P(5,7,6,1,'#8a46b8');P(10,8,2,4,'#8a46b8');P(7,8,1,1,C.gold);P(5,9,5,1,WOOD);O(5,11,2,2,WOOD);O(9,11,2,2,WOOD)}, // short cape
  mage:(P,O)=>{
    O(11,3,1,10,WOOD);O(10,0,3,3,'#b13e53');P(11,0,1,2,'#ff9d4d');      // staff with an ember
    O(4,5,6,3,'#241c33');P(5,6,1,1,C.gold);P(8,6,1,1,C.gold);           // face in the shadow of the hat, eyes glowing
    O(4,8,6,5,'#5b4796');P(6,9,2,4,'#3a2d66');P(4,12,6,1,'#b13e53');O(3,9,1,2,'#5b4796');O(10,9,1,2,'#5b4796');P(4,9,1,2,'#5b4796');P(9,9,1,2,'#5b4796'); // robe and sleeves
    P(6,0,4,1,C.ink);P(5,1,5,1,C.ink);P(4,2,6,1,C.ink);P(3,3,8,1,C.ink);P(1,4,12,2,C.ink); // hat outline
    P(7,0,2,1,'#6a4fa3');P(6,1,2,1,'#6a4fa3');P(5,2,4,1,'#6a4fa3');P(4,3,6,1,'#b13e53');P(2,4,10,1,'#6a4fa3')}, // bent hat with a red band
  darkknight:(P,O)=>{
    O(10,1,3,8,'#c2c3c7');P(11,2,1,6,'#8a8f9e');O(9,9,4,1,'#8a1c2b');O(10,10,2,2,'#2a2f45');       // massive greatsword
    O(2,7,6,3,'#3a3f5c');P(3,7,4,1,'#566c86');P(2,9,6,1,'#8a1c2b');O(8,7,1,2,'#8a1c2b');                       // black armor, red trim
    O(0,3,2,8,HAIR);O(2,1,6,5,SK);P(1,2,1,9,HAIR);P(0,10,1,1,C.ink);                                          // long dark red hair, down past her waist
    P(2,1,6,2,HAIR);P(2,3,1,7,HAIR);P(7,3,1,6,HAIR);P(3,3,1,1,HAIR);                                          // fringe, and locks over both shoulders
    P(4,1,2,1,SHINE);P(3,2,1,1,SHINE);P(1,4,1,3,SHINE);P(0,6,1,3,SHINE);P(2,7,1,2,SHINE);P(7,6,1,2,SHINE);    // shine
    P(3,4,1,1,'#ff5a5f');P(6,4,1,1,'#ff5a5f');                                                                // glowing eyes
    O(2,11,2,2,'#2a2f45');O(6,11,2,2,'#2a2f45')},
  whitemage:(P,O)=>{
    O(12,3,1,10,WOOD);O(11,0,3,3,'#a7f070');P(12,1,1,1,WH);             // staff with a green crystal
    O(3,1,7,6,WH);P(3,1,1,1,C.ink);P(9,1,1,1,C.ink);P(4,3,5,3,SK);P(4,3,5,1,'#c8793c');P(5,4,1,1,C.ink);P(7,4,1,1,C.ink); // white hood
    O(2,8,9,5,WH);P(6,8,1,4,'#d8dee9');P(2,11,9,1,'#e58aa0');P(2,12,9,1,'#d8dee9');P(5,7,3,1,'#e58aa0')}, // white robe with a rose hem and clasp
  dragoon:(P,O)=>{
    O(12,3,1,10,WOOD);O(11,1,3,2,WH);P(12,0,1,1,WH);P(12,2,1,1,STEEL);                                       // long lance
    P(1,0,1,3,C.ink);P(8,0,1,3,C.ink);P(2,0,1,2,'#73eff7');P(7,0,1,2,'#73eff7');                              // swept-back horns
    O(2,2,6,4,'#2f5f8a');P(3,2,4,1,'#5f9cc9');P(3,4,4,1,C.ink);P(3,4,1,1,C.gold);P(6,4,1,1,C.gold);P(4,5,2,1,'#1f3f63'); // dragon helm, eyes in the slit
    O(2,7,6,3,'#2f5f8a');P(1,7,2,1,'#73eff7');P(7,7,2,1,'#73eff7');P(4,7,2,3,'#1f3f63');P(8,8,3,2,'#5f9cc9');P(2,9,6,1,C.gold); // spiked shoulders
    O(2,11,2,2,'#1f3f63');O(6,11,2,2,'#1f3f63')},
  gunbreaker:(P,O)=>{
    O(11,0,2,8,WH);P(12,0,1,8,STEEL);O(10,7,3,3,DSTEEL);P(11,8,1,1,C.gold);O(11,11,1,1,WOOD);                  // blade with a revolver drum at its base
    O(2,1,6,5,'#b8794f');P(2,1,6,2,'#dfe3ea');P(2,3,1,2,'#dfe3ea');P(1,2,1,2,'#dfe3ea');P(2,2,6,1,'#2f9c8c');P(4,4,1,1,C.ink);P(7,4,1,1,C.ink); // short white hair, teal headband
    O(1,7,8,3,'#4b4f5e');P(4,7,2,3,'#d9c08a');P(1,7,8,1,'#6b7080');P(9,8,1,2,'#b8794f');P(1,9,8,1,'#2f9c8c');P(1,10,2,2,'#4b4f5e');P(7,10,2,2,'#4b4f5e'); // long open coat
    O(3,11,1,2,WOOD);O(6,11,1,2,WOOD)},
  machinist:(P,O)=>{
    O(0,6,4,2,STEEL);P(0,6,4,1,WH);P(3,8,1,2,WOOD);P(1,8,1,1,C.gold);                                         // big pistol
    O(5,1,6,5,SK);P(5,1,6,1,'#e0763c');P(10,2,1,4,'#e0763c');P(11,3,1,4,'#e0763c');P(5,2,6,1,WOOD);P(5,2,2,1,'#73eff7');P(8,2,2,1,'#73eff7');P(6,4,1,1,C.ink);P(9,4,1,1,C.ink); // ginger hair, goggles
    O(5,7,6,3,'#8d5a3b');P(7,7,2,3,WH);P(4,8,1,1,SK);P(5,9,6,1,C.gold);O(12,8,1,4,DSTEEL);P(12,7,1,1,C.gold);  // leather coat, tool on the belt
    O(5,11,2,2,DSTEEL);O(9,11,2,2,DSTEEL)},
  scholar:(P,O)=>{
    O(4,2,6,4,SK);P(4,2,1,3,'#4a3529');P(9,2,1,3,'#4a3529');P(5,4,1,1,C.ink);P(8,4,1,1,C.ink);
    P(1,0,12,3,C.ink);P(2,1,10,1,'#2c7a5b');P(4,0,6,1,'#3f9c76');P(12,1,1,4,C.gold);                           // flat scholar's cap with a tassel
    O(3,7,8,6,'#2c7a5b');P(6,7,2,6,'#e6d6b4');P(3,12,8,1,C.gold);P(3,7,1,5,'#3f9c76');
    O(1,8,5,3,'#8a46b8');P(1,8,5,2,WH);P(3,8,1,3,'#8a46b8')}, // open book
  monk:(P,O)=>{
    O(4,1,6,5,'#d9a066');P(6,-1,2,2,C.ink);P(6,0,2,1,'#3a2530');P(4,1,6,1,'#3a2530');P(4,2,6,1,'#ff9d4d');P(10,2,3,1,'#ff9d4d');P(12,3,1,2,'#ff9d4d');P(5,4,1,1,C.ink);P(8,4,1,1,C.ink); // topknot, headband with loose ends
    O(1,6,3,3,WH);P(1,8,3,1,C.gold);O(10,7,3,3,WH);P(10,9,3,1,C.gold);                                         // wrapped fists, raised
    O(4,7,6,3,'#d9a066');P(4,7,2,2,'#ef7d57');P(6,8,2,1,'#ef7d57');P(4,9,6,1,C.gold);                          // open vest over one shoulder, sash
    O(3,11,3,2,'#ef7d57');O(8,11,3,2,'#ef7d57')}};
// The second set of jobs. `falcon`: has a pet falcon, which sits on the arm (out=false) until it flies.
function bird(P,x,y){P(x-1,y-1,5,8,C.ink);P(x,y,3,2,'#f4ead2');P(x+3,y+1,1,1,C.gold);P(x+2,y,1,1,C.ink);P(x,y+2,3,3,'#a87b50');P(x,y+2,1,4,'#6b4d35');P(x+2,y+2,1,2,'#f4ead2')}
Object.assign(HERO_ART,{
  reaper:(P,O)=>{
    O(11,2,1,11,'#4a3a4f');                                                     // scythe: a long pole, and a blade that curves over the hood
    O(3,3,6,4,'#2b3140');P(4,4,4,3,SK);P(4,4,4,1,'#dfe6ea');P(4,5,1,1,'#dfe6ea');P(5,5,1,1,'#3fd6a0');P(7,5,1,1,'#3fd6a0'); // hood, pale hair, green eyes
    O(3,8,6,3,'#2b3140');P(5,8,2,3,'#1f7a5e');P(3,8,1,1,'#3fd6a0');P(8,8,1,1,'#3fd6a0');P(9,8,2,2,SK);
    P(2,11,8,2,C.ink);P(3,11,2,1,'#2b3140');P(7,11,2,1,'#2b3140');P(3,12,1,1,'#2b3140');P(8,12,1,1,'#2b3140');P(5,11,2,1,'#1f7a5e');
    P(3,-1,10,4,C.ink);P(1,0,3,4,C.ink);P(0,2,3,4,C.ink);P(4,0,8,1,'#e3edf2');P(3,1,8,1,'#a9bcc8');P(2,1,2,1,'#e3edf2');P(1,2,3,1,'#c9d6dd');P(1,3,1,2,'#c9d6dd')}, // torn hem, and the blade
  ninja:(P,O)=>{
    O(4,1,6,5,'#33406b');P(4,3,6,1,SK);P(5,3,1,1,C.ink);P(8,3,1,1,C.ink);P(4,1,6,1,'#465792');P(6,1,2,1,STEEL);   // mask and headband
    P(4,6,6,1,'#ef5d4a');O(4,7,6,3,'#33406b');P(6,7,2,2,'#465792');P(4,9,6,1,'#b13e53');
    P(0,5,2,5,C.ink);P(0,6,1,3,WH);P(1,9,2,1,C.ink);P(1,8,2,1,WOOD);P(3,8,1,1,SK);                                   // short blade, held low on each side
    P(11,10,3,1,C.ink);P(10,9,1,1,SK);P(11,9,1,1,WOOD);P(12,10,2,3,C.ink);P(12,10,1,2,WH);
    O(3,11,2,2,'#33406b');O(9,11,2,2,'#33406b');
    P(9,4,4,3,C.ink);P(11,3,4,3,C.ink);P(9,5,3,1,'#ef5d4a');P(9,6,2,1,'#b13e53');P(11,4,3,1,'#ef5d4a');P(12,5,1,1,'#b13e53')},          // red scarf, blown back
  dancer:(P,O)=>{
    const ring=(x,y)=>{P(x+1,y-1,2,6,C.ink);P(x-1,y+1,6,2,C.ink);P(x,y,4,4,C.ink);P(x+1,y,2,1,C.gold);P(x+1,y+3,2,1,C.gold);P(x,y+1,1,2,C.gold);P(x+3,y+1,1,2,C.gold)};
    P(9,0,4,3,C.ink);P(10,1,2,4,C.ink);P(9,1,2,1,'#5a2f5e');P(10,2,1,3,'#5a2f5e');                                    // ponytail
    O(4,1,6,5,'#c98d62');P(4,1,6,2,'#5a2f5e');P(4,3,1,1,'#5a2f5e');P(7,1,1,1,'#ff8fb3');P(5,4,1,1,C.ink);P(8,4,1,1,C.ink);
    O(3,9,8,2,'#ff6f91');O(4,7,6,3,'#c98d62');P(4,7,6,1,'#ff6f91');P(6,7,2,1,'#ffb3c6');P(3,9,8,1,C.gold);P(3,10,8,1,'#ff6f91');P(5,10,1,1,'#ffb3c6');P(8,10,1,1,'#ffb3c6');  // top, bare waist, skirt
    ring(0,5);ring(10,6);O(4,12,2,1,'#c98d62');O(8,12,2,1,'#c98d62')},
  falconer:(P,O,out)=>{
    O(4,2,6,4,SK);P(3,0,8,2,C.ink);P(4,1,6,2,'#5f7a3a');P(3,2,8,1,'#7d9a4a');P(9,0,1,2,'#e5484d');P(5,4,1,1,C.ink);P(8,4,1,1,C.ink); // cap with a feather
    O(4,7,6,3,'#8a5a3c');P(5,7,1,3,'#5f7a3a');P(4,9,6,1,WOOD);
    P(0,3,3,9,C.ink);P(1,4,1,7,'#c8793c');P(0,6,1,3,C.ink);P(2,7,3,2,C.ink);P(0,7,5,1,STEEL);P(3,8,2,1,WOOD);   // crossbow strapped to the arm
    O(4,11,2,2,WOOD);O(8,11,2,2,WOOD);
    if(!out)bird(P,11,1);P(10,7,3,2,C.ink);P(10,7,2,1,'#8a5a3c')},                // the falcon sits on the other arm until it flies
  summoner:(P,O)=>{
    O(4,2,6,4,SK);P(4,2,6,1,'#257179');P(4,3,1,4,'#38b7a4');P(9,3,1,4,'#38b7a4');P(5,3,2,1,'#38b7a4');P(5,4,1,1,C.ink);P(8,4,1,1,C.ink);     // sea green hair
    P(5,-1,4,3,C.ink);P(6,0,2,2,C.gold);P(6,-1,1,1,'#fff2c2');                                                   // one golden horn
    O(3,7,8,6,'#9c2f4a');P(6,7,2,6,'#e6d6b4');P(3,7,8,1,C.gold);P(3,12,8,1,C.gold);P(6,9,2,1,'#73eff7');       // crimson robe, a gem on the front
    O(11,6,2,3,'#73eff7');P(11,6,1,1,WH);P(11,10,2,1,'#9c2f4a')},  // crystal floating over the hand
  redmage:(P,O)=>{
    P(11,1,2,9,C.ink);P(12,1,1,7,WH);P(10,7,4,3,C.ink);P(11,8,3,1,C.gold);P(12,9,1,1,'#e5484d');                  // rapier, point up
    O(4,4,6,2,SK);P(4,4,1,2,WH);P(9,4,1,2,WH);P(5,4,1,1,C.ink);P(8,4,1,1,C.ink);
    P(1,2,12,2,C.ink);P(3,0,8,2,C.ink);P(4,1,6,1,'#c22f3d');P(2,3,10,1,'#e5484d');P(4,2,6,1,C.ink);P(1,0,3,2,C.ink);P(1,1,3,1,WH);P(0,0,2,1,WH); // wide flat hat with a white plume
    O(4,7,6,4,'#c22f3d');P(6,7,2,4,'#2b2230');P(6,7,2,1,WH);P(3,7,1,5,'#8a1c2b');P(2,7,1,6,C.ink);P(10,8,1,1,WH);
    P(3,11,8,2,C.ink);P(3,11,2,2,'#8a1c2b');P(5,11,1,2,'#2b2230');P(8,11,2,2,'#2b2230')},
  astrologian:(P,O)=>{
    P(9,2,6,6,C.ink);P(10,3,4,4,'#2f4fb0');P(9,4,1,2,C.gold);P(10,6,1,1,C.gold);P(13,3,1,1,C.gold);P(14,4,1,2,C.gold);P(11,4,2,2,'#bfe3ff');P(10,3,2,1,'#5f86ea'); // star globe, floating
    O(3,1,5,5,SK);P(3,1,5,2,'#e8d08a');P(2,2,1,6,'#e8d08a');P(1,2,1,6,C.ink);P(7,3,1,1,'#e8d08a');P(5,2,1,1,'#73eff7');P(4,4,1,1,C.ink);P(6,4,1,1,C.ink);   // pale gold hair, gem on the brow
    O(3,7,5,6,'#26306b');P(5,7,1,6,C.gold);P(3,12,5,1,C.gold);P(3,9,1,1,WH);P(7,10,1,1,WH);P(8,8,2,2,C.ink);P(8,8,1,1,SK);O(2,8,1,3,'#26306b')},
  sage:(P,O)=>{
    const n=(x,y)=>{P(x-1,y-1,3,5,C.ink);P(x,y,1,3,WH);P(x,y+1,1,1,'#4fe0ff')};n(1,1);n(12,1);n(0,7);n(13,7);     // four floating rods
    O(4,1,6,5,SK);P(4,1,6,2,'#6d7fa8');P(4,3,1,1,'#6d7fa8');P(5,4,1,1,'#4fe0ff');P(8,4,1,1,'#4fe0ff');P(4,4,6,1,C.ink);P(5,4,1,1,'#4fe0ff');P(8,4,1,1,'#4fe0ff'); // glasses
    O(3,7,8,4,'#e9f1f5');P(6,7,2,4,'#1f8fa8');P(3,7,1,3,'#b9cad6');P(10,7,1,3,'#b9cad6');P(3,10,3,1,'#1f8fa8');P(8,10,3,1,'#1f8fa8');  // long white coat
    O(4,11,2,2,'#2a4a5a');O(8,11,2,2,'#2a4a5a')},
  pictomancer:(P,O)=>{
    O(12,4,1,9,'#d9a066');O(11,0,3,3,'#ff6f91');P(11,1,3,1,C.gold);P(11,2,3,1,'#41c7e8');                        // giant brush, tip in three colors
    O(3,3,6,3,SK);P(3,3,1,3,'#e8a46a');P(8,3,1,3,'#e8a46a');P(4,4,1,1,C.ink);P(7,4,1,1,C.ink);
    P(2,0,8,3,C.ink);P(3,0,6,1,'#7f6df2');P(2,1,8,2,'#7f6df2');P(1,1,1,2,C.ink);P(10,1,1,2,C.ink);P(3,1,3,1,'#a89bff');P(3,3,6,1,'#e8a46a'); // beret
    O(2,7,8,5,'#fff3dc');P(3,8,1,1,'#ff6f91');P(5,10,2,1,'#41c7e8');P(8,9,1,1,'#7ed957');P(3,11,1,1,C.gold);P(5,7,2,1,'#7f6df2');P(10,8,2,1,SK); // smock with paint on it
    P(3,12,2,1,WOOD);P(7,12,2,1,WOOD)}});
for(const h of HEROES)h.draw=HERO_ART[h.id];
reset();
function drawHero(i,x,y,out=false){const P=(dx,dy,w,h,c)=>rect(x+dx,y+dy,w,h,c),O=(dx,dy,w,h,c)=>{P(dx-1,dy-1,w+2,h+2,C.ink);P(dx,dy,w,h,c)};HEROES[i].draw(P,O,out)}
