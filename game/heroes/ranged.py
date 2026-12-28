"""Ranged heroes: normal attacks from far away, cooldowns only.

How a hero is written down is explained in game/model.py.
"""

from ..model import ability, big_ability, hero, passive, ultimate

BARD = hero(
    id="elf", name="Bard", job="ranged",
    stats=dict(role="ranged", hp=35, dmg=6.3, cd=0.7, range=95, agi=28, shot="arrow", crit=0.2, deals=0.87),
    kit=[
        ability(
            1, "rain", "RAIN OF ARROWS", "ARROWS KEEP FALLING ON AN AREA", wait=16, mult=0.8, r=24, life=3,
            every=0.5, c="#a7f070",
        ),
        ability(
            10, "minne", "NATURE'S MINNE", "HEALS AND SHIELDS ON ONE ALLY +20%", wait=20, quick=0.5, more=1.2, time=10,
            c="#a7f070",
        ),
        ability(20, "focus", "FOCUS SHOT", "ONE BIG HIT ON ONE ENEMY", wait=22, mult=14, c="#73eff7"),
        passive(30, "doubleshot", "DOUBLE SHOT", "1 IN 4 SHOTS FIRES TWO ARROWS"),
        # each hits the first enemy in its path
        ability(
            40, "spread", "SPREAD SHOT", "A CONE OF SEVEN ARROWS", wait=30, mult=3.8, arrows=7, spread=0.18,
            c="#a7f070",
        ),
        big_ability(
            50, "song", "BATTLE SONG", "WHOLE TEAM DEALS +25% DAMAGE FOR 15S", wait=50, time=15, c="#ffcd75",
        ),
        # james. The closest enemies attack slower. slow: the attack speed they keep. boss: the same for bosses
        passive(
            60, "soothing", "SOOTHING SONG", "5 ENEMIES ATTACK 50% SLOWER", wait=20, time=8, most=5, slow=0.5,
            boss=0.75, far=130,
        ),
        big_ability(
            70, "agesong", "SONG OF THE AGES", "TEAM GETS +10% CRIT AND DAMAGE", wait=60, time=20,
            c="#ff8fd8",
        ),
        big_ability(
            80, "tuningtime", "TUNING TIME", "ALL OTHER ABILITIES ARE READY AGAIN", wait=90, quick=0.5,
            c="#ffcd75",
        ),
        passive(90, "pitch", "PITCH PERFECT", "CRITS CUT ALL TEAM COOLDOWNS BY 1S", cut=1),
        ultimate(
            100, "sagittarius", "SAGITTARIUS ARROW", "A GIANT ARROW THROUGH ALL", mult=36, len=430, wide=26,
            c="#a7f070",
        ),
    ],
)

MACHINIST = hero(
    id="machinist", name="Machinist", job="ranged",
    # fast shots
    stats=dict(role="ranged", hp=38, dmg=4.5, cd=0.5, range=90, agi=26, shot="bullet", crit=0.15),
    kit=[
        ability(1, "drill", "DRILL SHOT", "DRILLS INTO ONE ENEMY", wait=16, mult=14, c="#73eff7"),
        # more: added to the speed, like OVERHEAT's
        ability(
            10, "hyper", "HYPERCHARGE", "FIRES TWICE AS FAST FOR 8S", wait=24, quick=0.5, more=1, time=8,
            c="#ff9d4d",
        ),
        ability(
            20, "scatter", "SCATTER BLAST", "BLASTS CLOSE ENEMIES BACK", wait=22, mult=7.5, reach=48,
            push=12, c="#ff9d4d",
        ),
        passive(30, "overheat", "OVERHEAT", "FIRES FASTER EVERY 12 SHOTS"),
        # part: share of the damage taken meanwhile
        ability(
            40, "bomb", "TIME BOMB", "STORES DAMAGE FOR 4S THEN EXPLODES", wait=30, mult=11, part=0.3,
            time=4, r=24, c="#ff5a5f",
        ),
        big_ability(
            50, "robot", "AUTOMATON", "A ROBOT FIGHTS FOR 18S THEN BLOWS UP", wait=50, mult=18, r=36,
            time=18, c="#ffcd75",
        ),
        passive(60, "tuning", "FINE TUNING", "EVERY THIRD ABILITY CRITS"),
        # mult: each of its hits
        big_ability(
            70, "chainsaw", "CHAINSAW", "SAWS THREE ENEMIES IN A ROW", wait=60, mult=1.9, hits=6, every=0.4,
            targets=3, c="#ff9d4d",
        ),
        big_ability(
            80, "dismantle", "DISMANTLE", "ONE ENEMY TAKES +25% DAMAGE FOR 15S", wait=45, quick=0.5, time=15,
            more=1.25, c="#ff9d4d",
        ),
        passive(90, "powder", "GUN POWDER SPECIAL", "CRITS EXPLODE AROUND THE TARGET", mult=0.6, r=14),
        ultimate(
            100, "satellite", "SATELLITE BEAM", "A SKY LASER HUNTS ENEMIES", mult=1.7, r=20, every=0.25,
            time=10, c="#73eff7",
        ),
    ],
)

DANCER = hero(
    id="dancer", name="Dancer", job="ranged",
    # stuns, and lifts a partner
    stats=dict(role="ranged", hp=38, dmg=5.2, cd=0.7, range=80, agi=32, shot="ring", crit=0.2),
    kit=[
        # the dancer's kit is james's design. mult: each of its hits
        ability(
            1, "chakram", "CHAKRAM WHIRL", "A CHAKRAM SPINS THROUGH A GROUP", wait=16, mult=1.3, r=24,
            hits=5, every=0.3, c="#ffcd75",
        ),
        # part: of each ally's own max HP
        ability(
            10, "waltz", "CURING WALTZ", "HEALS NEARBY ALLIES A LITTLE", wait=18, part=0.1, r=50, quick=2,
            c="#ff8fb3",
        ),
        # wide: half the angle of the cone. Bosses: see stun()
        ability(
            20, "flashy", "FLASHY DANCE", "STUNS ALL ENEMIES IN A CONE", wait=22, len=80, wide=0.65, time=4,
            c="#ff8fb3",
        ),
        # more damage, faster attacks, less damage taken
        passive(30, "partner", "DANCE PARTNER", "BOOSTS A RANDOM ALLY FOR 10S", wait=10),
        ability(40, "tango", "TANGO", "DANCER AND PARTNER DODGE 1 IN 2", wait=30, time=12, c="#ff6f91"),
        big_ability(
            50, "finale", "FINALE", "DASHES INTO THE BIGGEST GROUP", wait=50, mult=24, r=42, time=0.8,
            high=7, far=150, c="#ff8fb3",
        ),
        # gain per second, for attacks and cooldowns
        passive(60, "warmed", "WARMED UP", "SPEEDS UP UNTIL THE WAVE ENDS", gain=0.02, most=0.5),
        big_ability(
            70, "agedance", "DANCE OF THE AGES", "TEAM GETS +10% DODGE HP SHIELD", wait=60, time=20,
            more=1.1, dodge=0.1, c="#ff8fb3",
        ),
        # more: attack speed. cut: how much shorter cooldowns are
        big_ability(
            80, "stretch", "DEEP STRETCH", "20S FASTER ATTACKS AND COOLDOWNS", wait=60, quick=0.5, time=20,
            more=1.1, cut=0.1, c="#ff8fb3",
        ),
        passive(90, "queen", "DANCING QUEEN", "ALL BUFFS OF THE TEAM LAST 5S LONGER", more=5),
        ultimate(100, "lotus", "CRIMSON LOTUS", "NEXT ABILITY OF ALL HITS TWICE", c="#ff6f91"),
    ],
)

FALCONER = hero(
    id="falconer", name="Falconer", job="ranged", falcon=True,
    # crossbow and falcon
    stats=dict(role="ranged", hp=38, dmg=8.1, cd=1, range=95, agi=26, shot="quarrel", crit=0.15),
    kit=[
        # the falconer's kit is james's design. mult: each of the two
        ability(1, "twin", "TWIN STRIKE", "BOLT AND FALCON HIT ONE ENEMY", wait=16, mult=6, c="#f4ead2"),
        # mult: every second
        ability(
            10, "rend", "REND", "THE FALCON'S CLAWS BLEED ONE FOR 8S", wait=18, mult=1.3, time=8, c="#e5484d",
        ),
        ability(
            20, "scout", "SCOUT", "MARKS ALL. THEY TAKE +20% DAMAGE", wait=22, time=12, more=1.2,
            c="#c9f0ff",
        ),
        passive(30, "whistle", "WHISTLE", "A TREAT GIVES A RANDOM BUFF", wait=15, time=10),
        ability(
            40, "screech", "FALCON SCREECH", "STUNS ENEMIES AROUND THE FALCON", wait=30, r=36, time=4,
            c="#f4ead2",
        ),
        big_ability(
            50, "armbow", "ARM BOW BLAST", "A CHARGED SHOT THROUGH A LINE", wait=50, mult=19, len=220,
            wide=9, charge=2.5, c="#ff9d4d",
        ),
        passive(60, "hawkeye", "HAWKEYE", "SURE CRIT EVERY 10S. SHOTS -0.5S", wait=10, cut=0.5),
        big_ability(
            70, "hawkshot", "HAWKSHOT", "THE HAWK PIERCES A WHOLE LINE", wait=60, mult=24, len=230, wide=10,
            c="#f4d58a",
        ),
        # mult: each attack, on all within r. far: how far away he looks for enemies
        big_ability(
            80, "flyby", "FLYBY", "THE FALCON CARRIES HIM. 8 ATTACKS", wait=60, mult=5, hits=8, r=12, time=4,
            far=150, c="#f4d58a",
        ),
        # mult, every: the falcon's own attacks. fast: the falcon after a crit of the falconer.
        # zeal: the other way round
        passive(
            90, "companion", "ANIMAL COMPANION", "FALCON ATTACKS. CRITS SPEED EACH OTHER UP", mult=0.6,
            every=1.4, fast=1.5, zeal=1.3, time=4,
        ),
        # boss: how many falcons dive at a boss
        ultimate(100, "skyhunt", "SKY HUNT", "A FLOCK DIVES ON EVERY ENEMY", mult=1.2, boss=12, c="#f4d58a"),
    ],
)
