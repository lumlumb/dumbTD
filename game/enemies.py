"""Every kind of enemy. What they look like is in web/js/enemy-art.js, linked to these names in web/js/rounds.js."""

# A goblin of round 1. Later rounds multiply hp and dmg, see game/difficulty.py.
GOBLIN = dict(hp=20, dmg=4, cd=1, range=10, spd=14)

# hp, dmg and drop (copper) multiply what a goblin of the same round has. The rest replaces the goblin's own numbers:
# cd = seconds between attacks, range = reach in pixels, spd = walking speed, r = how big it is when it gets hit,
# gap = the room it keeps to the others in the crowd.
# Trolls are slow and tough. Orcs have less health than trolls, but they are faster and hit harder.
FOES = dict(
    goblin=dict(hp=1, dmg=1, drop=1),
    troll=dict(hp=4, dmg=3, drop=3, cd=1.3, range=12, spd=11, r=6, gap=7.5),
    orc=dict(hp=3, dmg=3.5, drop=3, cd=1.1, range=12, spd=16, r=6, gap=7.5),

    # Ranged ones stop range pixels away and shoot (shot: what flies, see FOE_SHOTS). They hurt less
    # than their brothers with blades, but all of them can reach.
    # splash: also hits everyone that close to the target. any: aims at anyone in reach, not only at the
    # nearest hero.
    gobarcher=dict(hp=0.8, dmg=0.55, drop=1, cd=1.7, range=60, spd=14, shot="arrow"),
    trollspear=dict(hp=3, dmg=1.7, drop=3, cd=2.2, range=55, spd=11, r=6, gap=7.5, shot="spear"),
    orcarcher=dict(hp=2.2, dmg=1.8, drop=3, cd=1.8, range=66, spd=15, r=6, gap=7.5, shot="arrow"),

    # The undead. bones: leaves a heap of bones that the lich can raise. haunt: floats through the ranks
    # to whoever stands behind the tanks.
    skeleton=dict(hp=2, dmg=2.2, drop=2, range=11, spd=15, r=5, gap=6, bones=True),
    skelarcher=dict(hp=1.6, dmg=2, drop=2, cd=1.7, range=66, spd=14, r=5, gap=6, shot="arrow", bones=True),
    ghoul=dict(hp=5.5, dmg=4, drop=4, cd=1.3, range=12, spd=10, r=6, gap=7.5),
    bonemage=dict(
        hp=1.8, dmg=2.6, drop=3, cd=2.4, range=74, spd=13, r=5, gap=6.5, shot="hex", splash=14, any=True,
        bones=True,
    ),
    ghost=dict(hp=1.8, dmg=2.4, drop=3, cd=1.2, range=11, spd=17, r=5, gap=6, haunt=True),

    # The mountains. Wolves are quick and light, giants slow and tough. knock: a hit pushes the hero
    # back that far, tanks half as far.
    wolf=dict(hp=1.8, dmg=2.4, drop=2, cd=0.8, range=11, spd=23, r=5, gap=6.5),
    winterwolf=dict(hp=1.8, dmg=2.2, drop=2, cd=1.8, range=58, spd=19, r=5, gap=6.5, shot="frost"),
    giant=dict(hp=9, dmg=6, drop=5, cd=1.8, range=15, spd=9, r=8, gap=9.5, knock=12),
    rockgiant=dict(
        hp=7, dmg=4, drop=5, cd=3, range=76, spd=9, r=8, gap=9.5, shot="boulder", splash=14, knock=7,
    ),
    frostarcher=dict(hp=2.4, dmg=2.4, drop=3, cd=1.8, range=72, spd=14, r=5, gap=6.5, shot="icearrow"),
    frostshaman=dict(
        hp=2.4, dmg=2.9, drop=3, cd=2.4, range=78, spd=13, r=5, gap=6.5, shot="iceball", splash=14, any=True,
    ),

    # The ruins. armor: hits below that size do much less, see hurt. The wind blows right past the
    # tanks.
    golem=dict(hp=8, dmg=6, drop=5, cd=1.6, range=14, spd=8, r=8, gap=9, armor=11),
    sentinel=dict(hp=4, dmg=3.6, drop=4, cd=2.4, range=90, spd=10, r=6, gap=7.5, shot="beam", armor=11),
    fireling=dict(
        hp=2.6, dmg=3.2, drop=3, cd=2.3, range=72, spd=14, r=5, gap=6.5, shot="ember", splash=14, any=True,
    ),
    waterling=dict(hp=3.4, dmg=3, drop=2, cd=1.1, range=11, spd=14, r=5, gap=6.5),
    windling=dict(hp=2.2, dmg=2.6, drop=3, cd=1, range=11, spd=20, r=5, gap=6.5, haunt=True),

    # The burning city. Its machines are steel (armor) and shoot from far away. fly: over everyone's
    # heads, like the ghosts but solid.
    trooper=dict(hp=3.4, dmg=3.4, drop=3, range=12, spd=14, r=5, gap=7),
    rifleman=dict(hp=2.2, dmg=2.8, drop=3, cd=1.9, range=95, spd=14, r=5, gap=7, shot="slug"),
    warmage=dict(
        hp=2.5, dmg=3.2, drop=3, cd=2.4, range=82, spd=13, r=5, gap=7, shot="plasma", splash=14, any=True,
    ),
    drone=dict(
        hp=2, dmg=2.2, drop=3, cd=1.5, range=34, spd=21, r=5, gap=7.5, shot="slug", haunt=True, fly=True,
    ),
    walker=dict(hp=7, dmg=4.2, drop=5, cd=1.6, range=88, spd=10, r=8, gap=9.5, shot="plasma", armor=11),
    cannon=dict(
        hp=5, dmg=5, drop=5, cd=3.6, range=140, spd=9, r=8, gap=9.5, shot="shell", splash=18, any=True,
        armor=11,
    ),

    # The lava fields. burns: the ground under whoever they hit catches fire
    imp=dict(hp=2.4, dmg=3, drop=2, cd=0.8, range=11, spd=19, r=5, gap=6),
    hexer=dict(
        hp=2.4, dmg=3.2, drop=3, cd=2.4, range=76, spd=14, r=5, gap=6.5, shot="ember", splash=12, any=True,
        burns=True,
    ),
    fiendarcher=dict(hp=2.6, dmg=3, drop=3, cd=1.8, range=78, spd=15, r=5, gap=6.5, shot="firearrow"),
    hound=dict(hp=3, dmg=3.6, drop=3, cd=0.9, range=12, spd=24, r=6, gap=7),
    brute=dict(hp=9.5, dmg=6.5, drop=5, cd=1.6, range=16, spd=9, r=9, gap=10, burns=True),
    gargoyle=dict(hp=3.2, dmg=3.2, drop=3, cd=1.1, range=12, spd=18, r=6, gap=8, haunt=True, fly=True),

    # The void. guarded: comes with a shield, as a share of its health. The echoes are enemies of
    # earlier stages, tougher than they were.
    voidling=dict(hp=3, dmg=3.2, drop=2, cd=0.9, range=11, spd=17, r=5, gap=6.5),
    voideye=dict(
        hp=2.8, dmg=3.2, drop=3, cd=2, range=82, spd=15, r=6, gap=7.5, shot="voidorb", any=True, fly=True,
    ),
    fallen=dict(hp=5, dmg=4.6, drop=4, cd=1.2, range=13, spd=13, r=6, gap=7.5, guarded=0.5),
    voidmage=dict(
        hp=2.8, dmg=3.8, drop=4, cd=2.6, range=78, spd=12, r=5, gap=7, shot="voidorb", splash=16, any=True,
    ),
    echo=dict(hp=9, dmg=6.5, drop=5, cd=1.6, range=15, spd=9, r=8, gap=9.5, knock=10),
    echoshot=dict(hp=3.4, dmg=3.2, drop=3, cd=1.8, range=80, spd=14, r=6, gap=7.5, shot="arrow"),

    # The volcano peak: at last, dragons
    whelp=dict(hp=3, dmg=3.4, drop=2, cd=0.9, range=12, spd=19, r=6, gap=7),
    cultist=dict(hp=3.6, dmg=4, drop=3, cd=0.9, range=12, spd=15, r=5, gap=7),
    cultmage=dict(
        hp=2.8, dmg=3.8, drop=3, cd=2.4, range=80, spd=13, r=5, gap=7, shot="ember", splash=14, any=True,
    ),
    cultarcher=dict(hp=3, dmg=3.4, drop=3, cd=1.9, range=84, spd=14, r=5, gap=7, shot="firearrow"),
    wyvern=dict(
        hp=4, dmg=3.8, drop=4, cd=1.8, range=56, spd=18, r=7, gap=10, shot="ember", haunt=True, fly=True,
    ),
    drake=dict(hp=10, dmg=5, drop=6, cd=2.2, range=32, spd=9, r=10, gap=11.5, breath=44, burns=True),

    # The heavies (james): one per stage, slow, with the health of eight or nine of the others, and they take the place of three or
    # four: see HEAVIES in game/difficulty.py. bar: how wide the health bar over their head is.
    hobgoblin=dict(hp=6.75, dmg=2, drop=3, cd=1.5, range=13, spd=11, r=7, gap=8.5, bar=14),
    stonetroll=dict(hp=17.25, dmg=8.5, drop=6, cd=1.7, range=14, spd=9, r=8, gap=10, bar=14),
    ironclad=dict(hp=19.5, dmg=9, drop=8, cd=1.7, range=15, spd=10, r=9, gap=10.5, bar=14),
    bonecolossus=dict(hp=18.75, dmg=10.5, drop=10, cd=1.7, range=15, spd=9, r=9, gap=11, bar=14),
    mammoth=dict(hp=30, dmg=13.5, drop=11, cd=1.8, range=17, spd=10, r=10, gap=12, knock=12, bar=16),
    colossus=dict(hp=33, dmg=13.5, drop=11, cd=1.8, range=17, spd=8, r=10, gap=12, armor=11, bar=16),
    juggernaut=dict(hp=28.5, dmg=13, drop=12, cd=1.7, range=17, spd=9, r=10, gap=12, armor=11, bar=16),
    magmabeast=dict(hp=28.5, dmg=13, drop=11, cd=1.7, range=17, spd=10, r=10, gap=12, burns=True, bar=16),
    voidhulk=dict(hp=30, dmg=14.5, drop=11, cd=1.7, range=17, spd=9, r=10, gap=12, bar=16),
    dragonturtle=dict(hp=33, dmg=14.5, drop=12, cd=1.8, range=17, spd=8, r=11, gap=12.5, bar=16),
)

# How fast each kind of shot flies.
FOE_SHOTS = dict(
    arrow=150, spear=130, hex=95, frost=115, boulder=100, voidorb=110, slug=230, plasma=120, shell=85, ember=105,
    beam=260, icearrow=150, iceball=95, firearrow=155,
)
