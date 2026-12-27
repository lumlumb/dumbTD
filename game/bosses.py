"""The bosses, by round: a boss every 10th round, a mini boss on the middle rounds (5, 15, 25 and so on).

They join the last wave of their round. hp and dmg multiply what a goblin of the same round has.
drop: how much copper on top, as a share of what the rest of the round pays.
acts: special moves, each with the seconds between two of them. What they do is in ACTS in web/js/enemy-powers.js.
"""

BOSSES = {
    5: dict(name="OGRE", tag="MINI BOSS", hp=12, dmg=3, spd=9, range=12, r=8, drop=0.5),
    10: dict(name="GOBLIN KING", tag="BOSS", hp=18, dmg=3, spd=10, range=12, r=8, drop=1),
    15: dict(
        name="TROLL GOBLIN", down="TROLL GOBLIN", tag="MINI BOSS", hp=40, dmg=6, spd=9, range=13, r=9,
        drop=0.5,
    ),
    20: dict(name="TROLL KING", down="TROLL KING", tag="BOSS", hp=55, dmg=7, spd=9, range=14, r=11, drop=1),
    # two axes: hits often, and the wolf is fast
    25: dict(
        name="ORC RIDER", down="ORC RIDER", tag="MINI BOSS", hp=105, dmg=6, cd=0.7, spd=20, range=14, r=11,
        drop=0.5,
    ),
    # one big axe: slow, heavy hits
    30: dict(
        name="ORC CHIEFTAIN", down="CHIEFTAIN", tag="BOSS", hp=180, dmg=14, cd=1.6, spd=10, range=17, r=13,
        drop=1,
    ),

    # the two spell casters. acts: what else they do, every so many seconds
    35: dict(
        name="ORC NECROMANCER", down="NECROMANCER", tag="MINI BOSS", hp=215, dmg=8, cd=1.3, spd=11, range=72,
        r=11, drop=0.5, shot="hex", splash=16, any=True, acts=dict(raise_=8),
    ),
    40: dict(
        name="UNDEAD LICH", down="LICH", tag="BOSS", hp=340, dmg=8.5, cd=1.5, spd=10, range=78, r=13, drop=1,
        shot="frost", volley=3, any=True, acts=dict(rise=9, chill=7),
    ),

    # the giants knock heroes back (knock: how far) with every hit
    45: dict(
        name="TWO-HEADED GIANT", down="TWO-HEADED GIANT", tag="MINI BOSS", hp=360, dmg=9, cd=0.9, spd=10,
        range=19, r=15, drop=0.5, knock=12, acts=dict(pound=6),
    ),
    50: dict(
        name="FROST GIANT KING", down="GIANT KING", tag="BOSS", hp=560, dmg=17, cd=1.6, spd=10, range=22,
        r=17, drop=1, knock=18, acts=dict(avalanche=7, howl=11),
    ),

    # stone shrugs off small hits (armor, see hurt)
    55: dict(
        name="CRYSTAL GOLEM", down="CRYSTAL GOLEM", tag="MINI BOSS", hp=330, dmg=13, cd=1.4, spd=9, range=20,
        r=16, drop=0.5, knock=10, armor=11, acts=dict(shards=6, skin=13),
    ),
    60: dict(
        name="ELEMENTAL LORD", down="ELEMENTAL LORD", tag="BOSS", hp=560, dmg=9, cd=1.5, spd=10, range=82,
        r=17, drop=1, shot="ember", splash=14, volley=3, any=True, acts=dict(elements=5),
    ),
    65: dict(
        name="ARMORED MECH", down="ARMORED MECH", tag="MINI BOSS", hp=330, dmg=7, cd=0.8, spd=9, range=92,
        r=18, drop=0.5, shot="slug", volley=2, any=True, armor=11, acts=dict(rockets=6),
    ),
    70: dict(
        name="MAD EMPEROR", down="EMPEROR", tag="BOSS", hp=600, dmg=10, cd=1.4, spd=9, range=96, r=18,
        drop=1, shot="plasma", splash=14, volley=2, any=True, acts=dict(lightning=6, arms=10, barrier=15),
    ),

    # the demons set the ground on fire where they hit (burns), see scorch
    75: dict(
        name="HELLHOUND RIDER", down="HELLHOUND RIDER", tag="MINI BOSS", hp=400, dmg=9, cd=0.9, spd=20,
        range=20, r=17, drop=0.5, burns=True, acts=dict(ride=5),
    ),
    80: dict(
        name="DEMON PRINCE", down="DEMON PRINCE", tag="BOSS", hp=560, dmg=11, cd=1.4, spd=10, range=24, r=21,
        drop=1, burns=True, knock=12, acts=dict(hellfire=6, legion=12, souls=9),
    ),
    85: dict(
        name="CORRUPTED PALADIN", down="DARK PALADIN", tag="MINI BOSS", hp=380, dmg=12, cd=1.4, spd=10,
        range=22, r=18, drop=0.5, knock=10, guarded=0.12, acts=dict(verdict=6, blessing=9),
    ),
    90: dict(
        name="VOID QUEEN", down="VOID QUEEN", tag="BOSS", hp=560, dmg=8, cd=1.4, spd=10, range=88, r=20,
        drop=1, shot="voidorb", splash=12, volley=3, any=True, acts=dict(hole=8, brood=12, blink=7),
    ),

    # the dragons. twin: what is different about the second one of a pair; they share the bar at the
    # top. breath: how far their fire reaches
    95: dict(
        name="TWIN WYVERNS", down="TWIN WYVERNS", tag="MINI BOSS", hp=190, dmg=8, cd=1.3, spd=13, range=64,
        r=18, drop=0.25, shot="ember", splash=14, burns=True, any=True, fly=True,
        acts=dict(dive=7, gust=10, fury=0.5),
        twin=dict(shot="frost", burns=False, acts=dict(gust=8, dive=9, fury=0.5)),
    ),
    100: dict(
        name="ANCIENT DRAGON", down="ANCIENT DRAGON", tag="FINAL BOSS", hp=560, dmg=10.5, cd=1.7, spd=9,
        range=38, r=27, drop=1, breath=62, burns=True, knock=14,
        acts=dict(inferno=7, skyfire=10, wingbeat=12, hatch=13, fury=0.5),
    ),
}
