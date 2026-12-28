"""Casters: area damage, paid for with mana.

How a hero is written down is explained in game/model.py.
"""

from ..model import ability, big_ability, hero, passive, ultimate

BLACK_MAGE = hero(
    id="mage", name="Black Mage", job="caster",
    # area damage
    stats=dict(role="ranged", hp=30, mp=50, dmg=10.5, cd=1.3, range=80, agi=26, shot="orb", splash=18, crit=0.1),
    kit=[
        ability(
            1, "fire", "FIREBALL", "FOR BOSSES AND PAIRS", cost=20, wait=12, mult=7.5, splash=31,
            c="#ff9d4d",
        ),
        # shock: every second, compared to a normal attack
        ability(
            10, "thunder", "THUNDER", "SHOCKS ONE ENEMY FOR 10S", cost=16, wait=14, mult=4, shock=0.9, time=10,
            c="#ffe14d",
        ),
        # a bit weaker each time
        ability(
            20, "chain", "CHAIN LIGHTNING", "JUMPS ACROSS A GROUP OF FIVE", cost=25, wait=18, mult=8,
            jumps=4, jump=50, fade=0.85, c="#73eff7",
        ),
        passive(30, "manaflow", "MANA FLOW", "REGAINS MANA 50% FASTER"),
        # halves movement and attack speed
        ability(
            40, "ice", "BLIZZARD", "SLOWS AND HURTS GROUPS OF 3+", cost=30, wait=28, mult=1.8, r=41, life=5,
            every=0.5, slow=0.5, c="#c9f0ff",
        ),
        big_ability(
            50, "meteor", "METEOR", "FOR BOSSES AND BIG GROUPS", cost=45, wait=50, mult=22, r=55,
            c="#ff9d4d",
        ),
        passive(60, "luck", "ARCANE LUCK", "1 IN 4 SPELLS COSTS NO MANA"),
        big_ability(
            70, "peridot", "PERIDOT", "HUGE HIT AFTER THE 3 OTHERS", cost=40, wait=30, mult=42,
            needs=["fire", "chain", "ice"], c="#a7f070",
        ),
        # for the one who drew it
        big_ability(
            80, "leylines", "LEYLINES", "A CIRCLE. INSIDE COOLDOWNS ARE 25% SHORTER", cost=20, wait=60,
            quick=0.5, r=18, time=20, cut=0.25, c="#b77dff",
        ),
        # free of mana and cooldowns
        passive(
            90, "swift", "SWIFTCAST", "EVERY 20S 3 FREE SPELLS. CRITS -1S", wait=20, free=3, cut=1, rest=2,
        ),
        ultimate(
            100, "starfall", "STARFALL", "METEORS RAIN ON THE FIELD", cost=40, mult=8, r=36, hits=16,
            every=0.2, c="#ff7a3d",
        ),
    ],
)

SUMMONER = hero(
    id="summoner", name="Summoner", job="caster",
    # calls beasts and elementals
    stats=dict(
        role="ranged", hp=31, mp=55, dmg=5.5, cd=1.3, range=80, agi=26, shot="gem", splash=10, crit=0.1,
    ),
    kit=[
        # the summoner's kit is james's design, and the most mana-efficient of the casters. mult:
        # each bite
        ability(
            1, "carbuncle", "SUMMON CARBUNCLE", "A GEM BEAST FIGHTS FOR 15S", cost=15, wait=18, mult=1.8,
            time=15, c="#73eff7",
        ),
        ability(10, "ruin", "RUIN", "A CHEAP AND QUICK BLAST", cost=8, wait=9, mult=6, quick=3, c="#b77dff"),
        ability(
            20, "garuda", "SUMMON GARUDA", "A STORM HITS GROUPS AND BOSSES", cost=22, wait=24, mult=1.45,
            r=32, life=4, every=0.5, c="#7ff0b8",
        ),
        passive(30, "bookworm", "BOOK WORM", "SPELLS CUT OTHER COOLDOWNS BY 1S", cut=1),
        ability(
            40, "titan", "SUMMON TITAN", "SHIELDS ALL WHEN DANGER IS CLOSE", cost=25, wait=30, mult=3,
            c="#e0b080",
        ),
        # share: for those on the way to the target. burn: every second
        big_ability(
            50, "ifrit", "SUMMON IFRIT", "A FIRE BEAM THAT BURNS A LINE", cost=35, wait=50, mult=26,
            share=0.5, burn=2, time=8, wide=9, c="#ff7a3d",
        ),
        passive(60, "grace", "SUMMONER'S GRACE", "NEXT SPELL COSTS 30% LESS MANA", cut=0.3),
        # james: a proto dragon whose hits cleave. mult: each cleave, on all in front of him. last,
        # wide: the one all around with which he leaves
        big_ability(
            70, "bahamut", "SUMMON BAHAMUT", "A PROTO DRAGON CLEAVES GROUPS", cost=40, wait=60, mult=4.5,
            reach=46, every=2.5, time=15, last=17, wide=60, c="#8fa3ff",
        ),
        # james: regardless of their cooldowns. They don't use them up and cost nothing extra
        big_ability(
            80, "binge", "BINGE READ", "3 RANDOM SUMMONS AT ONCE", cost=40, wait=90, mult=1, picks=3,
            c="#ffcd75",
        ),
        passive(90, "special", "SPECIAL SUMMON", "EVERYTHING IS SUMMONED TWICE"),
        # part: of each ally's health, every time it beats its wings
        ultimate(
            100, "firebird", "SUMMON PHOENIX", "BURNS ENEMIES. HEALS ALLIES", cost=40, mult=5, burn=0.8,
            part=0.07, every=2, time=10, c="#ff9d4d",
        ),
    ],
)

RED_MAGE = hero(
    id="redmage", name="Red Mage", job="caster",
    # spells, a sword, and borrowed tricks
    stats=dict(role="ranged", hp=36, mp=50, dmg=6, cd=1.3, range=75, agi=28, shot="duo", crit=0.1),
    kit=[
        # the red mage's kit is james's design. burn: times damage, every second
        ability(
            1, "verfire", "VERFIRE", "BURNS ONE STRONG ENEMY FOR 6S", cost=22, wait=12, mult=6.5, burn=1,
            time=6, c="#ff9d4d",
        ),
        ability(10, "verthunder", "VERTHUNDER", "LIGHTNING HITS ONE ENEMY HARD", cost=20, wait=14, mult=11, c="#c58cff"),
        ability(
            20, "zslash", "Z SLASH", "A FLYING Z CUTS THROUGH A LINE", cost=31, wait=18, mult=7, len=115,
            wide=12, c="#e5484d",
        ),
        # a random other one; the free one never sets off another
        passive(30, "twincast", "TWIN CAST", "EACH SPELL CASTS ANOTHER FREE"),
        ability(
            40, "verblizzard", "VERBLIZZARD", "HITS AND SLOWS A GROUP FOR 5S", cost=37, wait=26, mult=5.5,
            r=36, slow=0.5, time=5, c="#c9f0ff",
        ),
        big_ability(
            50, "engarde", "EN GARDE", "DASHES IN AND SLASHES ALL AROUND", cost=45, wait=50, mult=20, r=46,
            time=0.7, high=7, c="#ff5a5f",
        ),
        passive(60, "jack", "JACK OF TRADES", "COPIES AN ALLY SPELL EVERY 10S", wait=10),
        big_ability(
            70, "impact", "GRAND IMPACT", "INSTANT. NEXT 2 SPELLS ARE FREE", cost=30, wait=45, mult=8, r=34,
            quick=0.5, free=2, c="#ff8f8f",
        ),
        # share: for those on the way
        big_ability(
            80, "deusvault", "DEUS VAULT", "DASHES THROUGH ENEMIES - HUGE BLAST - FLIPS BACK", cost=45,
            wait=60, mult=16, share=0.5, r=44, wide=9, far=130, time=0.8, high=5, c="#ff5a7a",
        ),
        passive(90, "balance", "THE BALANCE", "SWORD CRIT - NEXT SPELL CRITS AND BACK"),
        ultimate(
            100, "scourge", "VERMILION STORM", "A STORM OF FIRE AND ICE", cost=40, mult=0.5, burn=0.12,
            slow=0.5, every=0.5, time=5, c="#ff5a7a",
        ),
    ],
)

PICTOMANCER = hero(
    id="pictomancer", name="Pictomancer", job="caster", card="PICTO- MANCER",
    # what is drawn comes to life
    stats=dict(
        role="ranged", hp=33, mp=50, dmg=6.3, cd=1.35, range=80, agi=26, shot="paint", splash=10, crit=0.1,
    ),
    kit=[
        # the pictomancer's kit is james's design. area: how much of mult a sketch for several
        # deals; see DOODLES in web/js/ability-art.js
        ability(
            1, "doodle", "DOODLE", "A SKETCH FALLS ON ONE OR SEVERAL", cost=20, wait=11, mult=9.45, area=0.6,
            r=26, c="#ff6f91",
        ),
        # slow: the speed they keep
        ability(
            10, "smudge", "SMUDGE", "A PAINT PUDDLE SLOWS ENEMIES BY 40%", cost=14, wait=20, quick=2, r=34, life=6,
            every=0.5, slow=0.6, c="#ff8fd8",
        ),
        # steps: times mult, for each version
        ability(
            20, "draft", "DRAFT", "3 DRAWINGS AND EACH IS STRONGER", cost=30, wait=22, mult=5.25,
            steps=[1, 1.6, 2.6], c="#a89bff",
        ),
        passive(30, "paper", "PEN AND PAPER", "EACH DRAWING CUTS WAITS BY 0.5S", cut=0.5),
        # red burns one, blue heals an ally, yellow hits a line. heal: lowered when dmg went from 6 to 6.6, so
        # that only the damage grew
        ability(
            40, "colors", "WATER COLORS", "3 PAINTS. BURN - HEAL - LINE", cost=32, wait=26, mult=6.3,
            burn=0.945, time=6, heal=0.909, len=120, wide=11, c="#41c7e8",
        ),
        # hp: times the pictomancer's own. mult: its hits, times 2.5
        big_ability(
            50, "golem", "CLAY SCULPTOR", "A CLAY GOLEM TAUNTS ENEMIES", cost=42, wait=50, mult=1.05,
            time=25, hp=4, taunt=95, c="#d9a066",
        ),
        passive(60, "painter", "THE PAINTER", "SAME TARGET +10% TO +50% FOR ALL", gain=0.1, most=5),
        big_ability(
            70, "agemog", "MOG OF THE AGES", "A LASER AFTER THE 3 OTHERS", cost=40, wait=30, mult=31.5,
            len=220, wide=13, needs=["doodle", "draft", "colors"], c="#ffb3c6",
        ),
        big_ability(
            80, "pictoperfect", "PICTO PERFECT", "THE NEXT 3 SPELLS ARE SURE CRITS", cost=15, wait=45,
            quick=0.5, free=3, c="#ffd76e",
        ),
        passive(90, "high", "PAINTER'S HIGH", "TEAM WAITS -3% A CAST UP TO 15%", gain=0.03, most=5),
        ultimate(
            100, "chromatic", "PAINTED WORLD", "STUNS ALL. ALLIES +21% DAMAGE", cost=40, stun=4, more=1.21,
            time=12, c="#ffd76e",
        ),
    ],
)
