"""Melee heroes: strong hits up close.

How a hero is written down is explained in game/model.py.
"""

from ..model import ability, big_ability, hero, passive, ultimate

DRAGOON = hero(
    id="dragoon", name="Dragoon", job="melee",
    # leaps, long reach
    stats=dict(role="melee", hp=60, dmg=19.84, cd=1, range=16, agi=32, crit=0.15),
    kit=[
        # time: in the air, where nothing can hit
        ability(
            1, "jump", "JUMP", "LEAPS UP AND LANDS ON ONE ENEMY", wait=16, mult=8, time=0.8, high=70,
            c="#73eff7",
        ),
        ability(
            10, "litany", "BATTLE LITANY", "TEAM GETS +10% CRIT FOR 10S", wait=24, quick=0.5, more=0.1, time=10,
            c="#41a6f6",
        ),
        # james: hooks the enemy furthest away and reels it in. share: for those it is dragged through. Bosses stay where they are
        ability(
            20, "harpoon", "HARPOON", "HOOKS AND REELS IN THE FURTHEST ENEMY", wait=22, mult=16, share=0.4, len=150,
            wide=9, stun=1, c="#c9f0ff",
        ),
        # james: once a wave. below: his health when it happens. part: shield, of his max HP
        passive(30, "elusive", "ELUSIVE JUMP", "FLIPS TO A HEALER. ONCE A WAVE", below=0.4, part=0.2),
        ability(
            40, "dive", "FIRE DIVE", "LANDS IN FLAMES AND BURNS A GROUP", wait=30, mult=7.5, r=28, time=0.9,
            high=90, c="#ff9d4d",
        ),
        big_ability(
            50, "star", "DRAGON STAR", "FALLS FROM THE SKY LIKE A COMET", wait=50, mult=15, r=46, time=1.8,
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
        passive(90, "eyes", "EYES OF THE DRAGON", "+15% DAMAGE TO THE CURRENT TARGET", more=1.15),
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
    stats=dict(role="melee", hp=75, dmg=13.11, cd=0.6, range=11, agi=36, crit=0.15),
    kit=[
        ability(1, "palm", "PALM STRIKE", "ONE STRONG HIT AT CLOSE RANGE", wait=14, mult=8, c="#73eff7"),
        ability(
            10, "brotherhood", "BROTHERHOOD", "NEARBY ALLIES HIT 10% HARDER FOR 10S", wait=24, quick=0.5, more=1.1,
            r=50, time=10, c="#ffcd75",
        ),
        # mult: each punch
        ability(
            20, "flurry", "FLURRY OF BLOWS", "FIVE QUICK PUNCHES ON ONE ENEMY", wait=20, mult=2.2, hits=5,
            c="#ffcd75",
        ),
        # punches and abilities both count. crit: replaces CRIT_MULT for that hit. part: of max HP,
        # healed by it
        # james: once a wave. below: his health when it happens. part: healed for each attacker, of his max HP
        passive(30, "innerpeace", "INNER PEACE", "STUNS ATTACKERS 5S. ONCE A WAVE", below=0.4, stun=5, part=0.15),
        ability(
            40, "mantra", "THUNDER CLAP", "A SHOCKWAVE HITS EVERYONE AROUND", wait=28, mult=5.6, r=30,
            c="#fff3c4",
        ),
        # rest: share of the damage for those near the target
        big_ability(
            50, "dragonkick", "DRAGON KICK", "A HUGE KICK THAT KNOCKS ENEMIES BACK", wait=50, mult=19,
            rest=0.5, r=30, push=45, c="#ff9d4d",
        ),
        passive(60, "chakra", "CHAKRA", "3 HITS CUT A WAIT. 5TH CRITS X3", cut=3, crit=3, part=0.06),
        # mult: each clone
        big_ability(
            70, "meditate", "MEDITATE", "SENDS OUT 7 CLONES THAT DASH", wait=45, mult=6, hits=7, every=0.7,
            far=110, c="#73eff7",
        ),
        big_ability(
            80, "innermantra", "MANTRA", "HEALS 25% AND SHIELDS 25% OF HEALTH", wait=45, part=0.25,
            below=0.75, c="#fff3c4",
        ),
        # the longest one that is running
        passive(90, "thirdeye", "THIRD EYE", "EVERY THIRD HIT CUTS A TEAM COOLDOWN BY 2S", cut=2),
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
    stats=dict(role="melee", hp=74, dmg=22, cd=1.1, range=15, agi=28, crit=0.1),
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
            20, "souldrain", "SOUL DRAIN", "HITS ONE AND HEALS FOR 40% OF IT", wait=22, mult=10.6, part=0.4,
            c="#3fd6a0",
        ),
        # james: once a wave. below: his health when it happens. part: healed every second, of his max HP
        passive(30, "darkshroud", "ENSHROUD", "HIDES AND HEALS. ONCE A WAVE", below=0.4, part=0.03, time=10),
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
    stats=dict(role="melee", hp=58, dmg=10.35, cd=0.55, range=11, agi=40, crit=0.2),
    kit=[
        # the ninja's kit is james's design
        ability(
            1, "shuriken", "SHURIKEN", "THROWS A FAN OF FIVE SHURIKEN", wait=14, mult=4.2, stars=5,
            spread=0.22, far=75, c="#f4f4f4",
        ),
        # part: of the enemy's max HP, every second. boss: the same for bosses. last: seconds after the last hit
        ability(
            10, "poison", "POISON BLADES", "HITS POISON ENEMIES FOR 10S", wait=22, quick=0.5, time=10, part=0.03,
            boss=0.003, last=4, c="#a7f070",
        ),
        ability(
            20, "backstab", "BACKSTAB", "APPEARS BEHIND AN ENEMY AND STABS", wait=20, mult=11, c="#8fa3ff",
        ),
        # once a round: 1 health left, and enemies attack the log. part: its health, of the ninja's
        passive(30, "decoy", "SUBSTITUTION", "A LOG TAKES A FATAL HIT EACH WAVE", time=5, part=0.8),
        # any other one the ninja knows, cooldown or not
        ability(40, "signs", "HAND SIGNS", "CASTS ANOTHER ABILITY AT RANDOM", wait=28, c="#ffcd75"),
        big_ability(
            50, "fatal", "FATAL STRIKE", "ONE DEADLY HIT ON ONE ENEMY", wait=50, mult=32, far=60,
            c="#e5484d",
        ),
        passive(60, "shadowstep", "SHADOW STEP", "HUNTS THE WEAKEST ENEMY"),
        # bosses: a third of the time, like a stun
        big_ability(
            70, "toad", "TOAD JUTSU", "HURTS ALL NEARBY - TURNS THEM TO FROGS", wait=35, mult=14, r=44, time=3, c="#7ed957",
        ),
        # part: of the damage dealt
        big_ability(
            80, "blood", "BLOOD FOR BLOOD", "10S +50% DAMAGE THAT ALSO HEALS", wait=45, quick=0.5, part=0.2,
            more=1.5, below=1, time=10, c="#e5484d",
        ),
        passive(90, "taijutsu", "TAIJUTSU", "+8% CRIT AFTER EACH MISS UNTIL IT CRITS", gain=0.08),
        # share: of his damage, each
        ultimate(
            100, "chimatsuri", "CHIMATSURI", "3 CLONES COPY HIM FOR 10S", time=10, share=1, clones=3,
            c="#8fa3ff",
        ),
    ],
)
