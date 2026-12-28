"""Melee heroes: strong hits up close.

How a hero is written down is explained in game/model.py.
"""

from ..model import ability, big_ability, hero, passive, ultimate

DRAGOON = hero(
    id="dragoon", name="Dragoon", job="melee",
    # leaps, long reach
    stats=dict(role="melee", hp=60, dmg=19.84, cd=1, range=16, agi=32, crit=0.15),
    kit=[
        # time: in the air, where nothing can hit. share: for those within r of where he lands (james)
        ability(
            1, "jump", "JUMP", "LEAPS AND HITS AN AREA", wait=16, mult=8, share=0.5, r=26, time=0.8, high=70,
            c="#73eff7",
        ),
        ability(
            10, "litany", "BATTLE LITANY", "TEAM GETS +10% CRIT FOR 10S", wait=24, quick=0.5, more=0.1, time=10,
            c="#41a6f6",
        ),
        # james: hooks the `most` enemies furthest away and reels them in. share: for those it is dragged through. Bosses stay where they are
        ability(
            20, "harpoon", "HARPOON", "REELS IN THE 2 FURTHEST ENEMIES", wait=22, mult=16, most=2, share=0.4, len=150,
            wide=9, stun=1, c="#c9f0ff",
        ),
        # james: once a wave. below: his health when it happens. part: shield, of his max HP
        passive(30, "elusive", "ELUSIVE JUMP", "FLIPS TO A HEALER. ONCE A WAVE", below=0.4, part=0.2),
        ability(
            40, "dive", "FIRE DIVE", "FLAMING DIVE BURNS A GROUP", wait=30, mult=7.5, r=28, time=0.9,
            high=90, c="#ff9d4d",
        ),
        big_ability(
            50, "star", "DRAGON STAR", "FALLS DOWN LIKE A COMET", wait=50, mult=15, r=46, time=1.8,
            high=260, c="#73eff7",
        ),
        passive(60, "dragonblood", "DRAGON BLOOD", "+15% CRIT. FASTER AFTER A LEAP", crit=0.15),
        big_ability(
            70, "geirskogul", "GEIRSKOGUL", "A DRAGON BEAM THROUGH A LINE", wait=60, mult=22, len=170,
            wide=11, c="#73eff7",
        ),
        # part: of the damage that ability deals
        big_ability(
            80, "lifelink", "LIFELINK", "NEXT ABILITY +50% AND HEALS HIM", wait=45, quick=0.3, amp=1.5,
            part=0.1, c="#ff6b81",
        ),
        passive(90, "eyes", "EYES OF THE DRAGON", "+15% DAMAGE TO HIS TARGET", more=1.15),
        # burn: a second, for fire seconds
        ultimate(
            100, "dragonsong", "DRAGONSONG DIVE", "RIDES A DRAGON OVER THE FIELD", mult=22, burn=1, fire=5,
            r=60, time=3.4, c="#73eff7",
        ),
    ],
)

MONK = hero(
    id="monk", name="Monk", job="melee",
    # very fast fists
    stats=dict(role="melee", hp=75, dmg=13.11, cd=0.6, range=11, agi=36, crit=0.15, deals=0.52),
    kit=[
        ability(1, "palm", "PALM STRIKE", "ONE STRONG HIT AT CLOSE RANGE", wait=14, mult=8, c="#73eff7"),
        ability(
            10, "brotherhood", "BROTHERHOOD", "TEAM DEALS +10% DMG FOR 15S", wait=24, quick=0.5, more=1.1,
            time=15, c="#ffcd75",
        ),
        # mult: each punch
        ability(
            20, "flurry", "FLURRY OF BLOWS", "FIVE QUICK PUNCHES ON ONE ENEMY", wait=20, mult=2.2, hits=5,
            c="#ffcd75",
        ),
        # punches and abilities both count. crit: replaces CRIT_MULT for that hit. part: of max HP,
        # healed by it
        # james: once a wave. below: his health when it happens. part: healed for each attacker, of his max HP
        passive(30, "innerpeace", "INNER PEACE", "STUNS FOES 5S. ONCE A WAVE", below=0.4, stun=5, part=0.15),
        # faster: attack speed of the allies within radius afterwards (james: the Monk is a buffer)
        ability(
            40, "mantra", "THUNDER CLAP", "HITS. ALLIES 15% FASTER 8S", wait=28, mult=5.6, r=30,
            faster=1.15, radius=70, time=8,
            c="#fff3c4",
        ),
        # rest: share of the damage for those near the target
        big_ability(
            50, "dragonkick", "DRAGON KICK", "HUGE KICK. KNOCKS FOES BACK", wait=50, mult=19,
            rest=0.5, r=30, push=45, c="#ff9d4d",
        ),
        passive(60, "chakra", "CHAKRA", "3 HITS CUT A WAIT. 5TH CRITS X3", cut=3, crit=3, part=0.06),
        # mult: each clone
        big_ability(
            70, "meditate", "MEDITATE", "SENDS OUT 7 CLONES THAT DASH", wait=45, mult=6, hits=7, every=0.7,
            far=110, c="#73eff7",
        ),
        # share: how much of both the allies within radius get, of their own max HP
        big_ability(
            80, "innermantra", "MANTRA", "25% HEAL + SHIELD. ALLIES HALF", wait=45, part=0.25, share=0.5, radius=70,
            below=0.75, c="#fff3c4",
        ),
        # the longest one that is running
        passive(90, "thirdeye", "THIRD EYE", "3RD HITS CUT A TEAM WAIT 2S", cut=2),
        # share: for those behind the target
        ultimate(
            100, "finalheaven", "FINAL HEAVEN", "ONE PUNCH AND A SHOCKWAVE", mult=60, share=0.35, len=170,
            wide=62, c="#73eff7",
        ),
    ],
)

REAPER = hero(
    id="reaper", name="Reaper", job="melee",
    # slow, wide swings
    stats=dict(role="melee", hp=106, dmg=34, cd=0.98, range=17, agi=28, crit=0.1),
    kit=[
        ability(
            1, "slice", "REAPING SLICE", "A WIDE SWING HITS ALL IN FRONT", wait=16, mult=6.25, reach=30,
            c="#c9d6dd",
        ),
        ability(
            10, "design", "DEATH'S DESIGN", "A GROUP TAKES 10% MORE DAMAGE", wait=22, quick=0.5, more=1.1, r=34,
            time=10, c="#b77dff",
        ),
        ability(
            20, "souldrain", "SOUL DRAIN", "HITS ONE AND HEALS 40% OF IT", wait=22, mult=10.6, part=0.4,
            c="#3fd6a0",
        ),
        # james: once a wave. below: his health when it happens. part: healed every second, of his max HP
        passive(30, "darkshroud", "ENSHROUD", "HIDES AND HEALS. ONCE A WAVE", below=0.5, part=0.03, time=10),
        ability(
            40, "circle", "ARCANE CIRCLE", "NEARBY ALLIES DEAL +15% DAMAGE", wait=20, radius=60, time=10,
            c="#a9f0d6",
        ),
        big_ability(50, "communio", "COMMUNIO", "A HUGE BLAST OF SOULS", wait=30, mult=20, r=46, c="#3fd6a0"),
        # wait: seconds until the next sure crit; every enemy that falls takes one off
        passive(60, "culling", "CULLING TIME", "SURE CRIT EVERY 10S. KILLS -1S", wait=10),
        # more: added share of the damage when the target is almost dead
        big_ability(
            70, "execute", "EXECUTE", "UP TO X3 DAMAGE ON LOW HEALTH", wait=40, mult=16, more=2, far=30,
            c="#3fd6a0",
        ),
        big_ability(
            80, "crest", "ARCANE CREST", "A SHIELD OF 35% OF HIS HEALTH", wait=45, part=0.35, c="#a9f0d6",
        ),
        passive(90, "reapsow", "REAP AND SOW", "FALLEN ENEMIES EXPLODE", mult=1.8, r=20),
        # mult: the sweep that comes before it. Bosses are only hit by that
        ultimate(100, "theend", "THE END", "REAPS ALL UNDER 30% HEALTH", mult=10, below=0.3, c="#3fd6a0"),
    ],
)

NINJA = hero(
    id="ninja", name="Ninja", job="melee",
    # the fastest, but fragile
    stats=dict(role="melee", hp=58, dmg=10.35, cd=0.55, range=11, agi=40, crit=0.2, deals=0.78),
    kit=[
        # the ninja's kit is james's design
        ability(
            1, "shuriken", "SHURIKEN", "THROWS A FAN OF FIVE SHURIKEN", wait=14, mult=4.2, stars=5,
            spread=0.22, far=75, c="#f4f4f4",
        ),
        # part: of the enemy's max HP, every second. boss: the same for bosses. last: seconds after the last hit
        # meek: the damage poisoned enemies still do (james: the Ninja is a debuffer)
        ability(
            10, "poison", "POISON BLADES", "POISON. FOES DEAL 15% LESS", wait=22, quick=0.5, time=10, part=0.03,
            boss=0.003, last=4, meek=0.85, c="#a7f070",
        ),
        # more: damage the target and the enemies within r of it take, from everyone
        # a soft hit on purpose: a dead target can't be weakened (the same for TOAD JUTSU)
        ability(
            20, "backstab", "BACKSTAB", "STAB. FOES NEAR TAKE +20% DMG", wait=14, mult=4, more=1.2, time=10, r=70, c="#8fa3ff",
        ),
        # once a round: 1 health left, and enemies attack the log. part: its health, of the ninja's
        passive(30, "decoy", "SUBSTITUTION", "LOG TAKES 1 FATAL HIT A WAVE", time=5, part=0.8),
        # any others the ninja knows, cooldown or not; james: two different ones. gap: seconds between them
        ability(40, "signs", "HAND SIGNS", "CASTS 2 RANDOM ABILITIES", wait=28, most=2, gap=0.5, c="#ffcd75"),
        # james: what is left of the hit after a kill jumps on, up to `jumps` times, to the healthiest enemy within r
        big_ability(
            50, "fatal", "FATAL STRIKE", "LEFTOVER DAMAGE JUMPS ON", wait=50, mult=32, far=60, jumps=4, r=50,
            c="#e5484d",
        ),
        # gain: damage an enemy takes for each mark, every hit leaves one. most: marks. time: they last this long after a hit
        passive(60, "shadowstep", "SHADOW STEP", "HITS MARK. +2% DMG TAKEN TO 10%", gain=0.02, most=5, time=10),
        # bosses: a third of the time, like a stun. more: damage a frog takes
        big_ability(
            70, "toad", "TOAD JUTSU", "FROGS ALL. THEY TAKE +25% DMG", wait=30, mult=3, r=60, time=5, more=1.25, c="#7ed957",
        ),
        # part: of the damage dealt
        big_ability(
            80, "blood", "BLOOD FOR BLOOD", "+50% DMG THAT HEALS FOR 10S", wait=45, quick=0.5, part=0.2,
            more=1.5, below=1, time=10, c="#e5484d",
        ),
        passive(90, "taijutsu", "TAIJUTSU", "+8% CRIT PER MISS UNTIL A CRIT", gain=0.08),
        # share: of his damage, each
        ultimate(
            100, "chimatsuri", "CHIMATSURI", "3 CLONES COPY HIM FOR 10S", time=10, share=1, clones=3,
            c="#8fa3ff",
        ),
    ],
)
