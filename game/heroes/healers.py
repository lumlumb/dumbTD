"""Healers: they keep the others standing and do little damage themselves (james).

How a hero is written down is explained in game/model.py.
"""

from ..model import ability, big_ability, hero, passive, ultimate

# james: healers deal 10%, then another 10% less damage. Their heals and shields go by dmg and stay as they are
HEALER_DAMAGE = 0.9 * 0.9


WHITE_MAGE = hero(
    id="whitemage", name="White Mage", job="healer",
    stats=dict(role="healer", hp=32, mp=50, dmg=5, cd=1.3, range=75, agi=26, shot="light", crit=0.05, deals=HEALER_DAMAGE),
    kit=[
        # mult times the White Mage's damage
        ability(
            1, "cure", "CURE", "HEALS ONE BADLY HURT ALLY", cost=20, wait=8, mult=3.4, below=0.75, heals=True,
            c="#a7f070",
        ),
        ability(
            10, "medica", "MEDICA", "SMALL HEAL FOR NEARBY ALLIES", cost=20, wait=14, mult=1.9, heals=True,
            c="#a7f070",
        ),
        # mult: every second
        ability(
            20, "regen", "REGEN", "HEALS ONE ALLY FOR 10S", cost=25, wait=20, mult=0.6, below=0.85, time=10,
            heals=True, c="#73eff7",
        ),
        passive(30, "lily", "WHITE LILY", "EVERY 4TH SPELL COSTS NO MANA", every=4),
        # mult: each of the two
        ability(
            40, "cure2", "CURE II", "HEALS THE TWO LOWEST ALLIES", cost=35, wait=22, mult=3.6, below=0.8,
            heals=True, c="#c8ffb0",
        ),
        # main: share of their health for the one hurt worst, part: for everyone else
        big_ability(
            50, "bless", "BLESSING", "EMERGENCY HEAL FOR EVERYONE", cost=45, wait=50, below=0.45, main=0.25, part=0.04,
            heals=True, c="#ffb3c7",
        ),
        passive(60, "raise", "RAISE", "ONCE A ROUND REVIVES A HERO", part=0.15),
        # share: for those near the target
        big_ability(
            70, "misery", "AFFLATUS MISERY", "BIG BLAST AFTER 3 FREE SPELLS", wait=20, mult=26, share=0.5,
            r=36, quick=2, lilies=3, c="#ffb3c7",
        ),
        big_ability(
            80, "aquaveil", "AQUAVEIL", "ALLY - 15% SHIELD. TAKES -15%", cost=15, wait=30,
            quick=0.5, part=0.15, less=0.85, time=15, c="#73c7ff",
        ),
        passive(90, "phoenix", "PHOENIX DOWN", "ONCE A ROUND REVIVES THE TEAM", time=3, part=0.5),
        ultimate(
            100, "pulse", "PULSE OF LIFE", "HEALS ALL. REVIVES THE FALLEN", cost=30, part=0.6, save=True, heals=True,
            c="#ffb3c7",
        ),
    ],
)

SCHOLAR = hero(
    id="scholar", name="Scholar", job="healer",
    # shields and a fairy
    stats=dict(role="healer", hp=34, mp=50, dmg=5, cd=1.3, range=75, agi=26, shot="rune", crit=0.05, deals=HEALER_DAMAGE),
    kit=[
        # mult: the shield. heal: how much of that it heals
        ability(
            1, "ward", "WARD", "HEALS AND SHIELDS WHO NEEDS IT", cost=20, wait=9, mult=1.1, heal=0.9,
            below=0.8, heals=True, c="#4fc3a8",
        ),
        ability(
            10, "expedient", "EXPEDIENT", "MOVE AND ATTACK 10% FASTER", cost=14, wait=24, quick=0.5, more=1.1,
            time=8, c="#73eff7",
        ),
        # mult: each of the two
        ability(
            20, "twinward", "TWIN SHIELD", "SHIELDS THE TWO LOWEST ALLIES", cost=22, wait=16, mult=1.35,
            heals=True, c="#8fe3d0",
        ),
        # heal: times damage, every 2 seconds
        passive(30, "fairy", "SUMMON FAE", "A FAE HEALS THE WOUNDED", heal=0.25),
        # mult: healed every second
        ability(
            40, "haven", "SAFE HAVEN", "WHEN HURT ALLIES ARE CLOSE", cost=25, wait=28, mult=0.23, r=36,
            life=6, below=0.85, heals=True, c="#73eff7",
        ),
        # james: a seraph (the id is from an older name). Every 2 seconds she shields the most allies with the highest health and heals
        # the most with the lowest. mult: the shield. heal: how much of that it heals
        big_ability(
            50, "twintania", "SUMMON SERAPHIM", "SHIELDS TOP 4. HEALS LOWEST 4", cost=40, wait=50, mult=0.55,
            heal=0.9, most=4, time=15, heals=True, c="#c8fff0",
        ),
        passive(60, "bulwark", "STRONG WARDS", "OWN SHIELDS ARE 25% STRONGER", amp=1.25),
        big_ability(
            70, "nerd", "BOOK NERD", "NEXT 2 SPELLS COST NO MANA", wait=45, quick=0.5, free=2, c="#c8fff0",
        ),
        # not its own
        big_ability(
            80, "bookfair", "STUDY SESSION", "ALL COOLDOWNS OF TEAM -4S", cost=20, wait=45, quick=0.5,
            cut=4, c="#ffcd75",
        ),
        passive(90, "reread", "REREAD", "EVERY 10S A SPELL IS CAST TWICE", wait=10),
        # james: Titania, the fae queen (the id is from an older name). heal: share of each ally's health a second
        ultimate(
            100, "seraph", "SUMMON TITANIA", "THE FAE QUEEN GUARDS ALL 10S", cost=30, part=0.07, less=0.87,
            heal=0.0144, time=10, c="#c8fff0",
        ),
    ],
)

ASTROLOGIAN = hero(
    id="astrologian", name="Astrologian", job="healer", card="ASTRO- LOGIAN",
    # heals by the stars, and draws cards
    stats=dict(role="healer", hp=33, mp=50, dmg=5, cd=1.3, range=75, agi=26, shot="star", crit=0.05,
               deals=HEALER_DAMAGE * 0.4),
    kit=[
        # the astrologian's kit is james's design
        ability(
            1, "signal", "SIGNAL OF STARS", "HEALS ALL AROUND A HURT ALLY", cost=24, wait=10, mult=1.35, r=34,
            below=0.78, heals=True, c="#bfe3ff",
        ),
        ability(
            10, "divination", "DIVINATION", "TEAM DAMAGE +10% FOR 20S", cost=14, wait=40, quick=0.5,
            more=1.1, time=20, c="#ffcd75",
        ),
        # quick: the rest after it, short, so the heal follows at once
        ability(
            20, "constellation", "CONSTELLATION", "THE NEXT HEAL IS A SURE CRIT", cost=8, wait=20, quick=0.5,
            c="#a89bff",
        ),
        # see tarot.py. cards: how many at a time, always different ones
        passive(30, "tarot", "TAROT READER", "2 RANDOM CARDS EVERY 5S", wait=5, cards=2),
        # part: of all the damage, for each ally in radius
        ability(
            40, "nocturnal", "NOCTURNAL STANCE", "HURTS A GROUP AND HEALS ALLIES", cost=28, wait=26, mult=7,
            r=32, radius=75, part=0.07, heals=True, c="#5f86ea",
        ),
        big_ability(
            50, "cosmo", "COSMO CALLING", "DRAWS TEN CARDS IN A ROW", cost=42, wait=50, mult=1, cards=10,
            every=0.4, c="#ffcd75",
        ),
        passive(60, "deck", "DECK BUILDER", "3 NEW CARDS THAT HARM ENEMIES"),
        big_ability(
            70, "earthly", "EARTHLY STAR", "AFTER 10S IT HEALS AND HURTS", cost=35, wait=45, mult=8, r=62,
            life=10, c="#ffcd75",
        ),
        # james: healers do little damage. mult: every tick. pull: how far away it still drags
        # enemies, never bosses
        big_ability(
            80, "graviga", "GRAVIGA", "PULLS IN AND CRUSHES A GROUP", cost=28, wait=45, mult=0.6,
            r=26, pull=75, life=4, every=0.5, c="#a89bff",
        ),
        passive(90, "loadeddeck", "LOADED DECK", "3 MORE CARDS - 9 IN ALL"),
        ultimate(100, "stasis", "ASTRAL STASIS", "STOPS TIME FOR ENEMIES 5S", cost=30, time=5, c="#a89bff"),
    ],
)

SAGE = hero(
    id="sage", name="Sage", job="healer",
    # shields, so that less has to be healed
    stats=dict(role="healer", hp=34, mp=50, dmg=5, cd=1, range=80, agi=26, shot="laser", crit=0.05,
               deals=HEALER_DAMAGE * 0.78),
    kit=[
        # the sage's kit is james's design
        ability(
            1, "kardion", "KARDION", "SHIELDS THE ALLY IN MOST DANGER", cost=20, wait=8, mult=2.2, heals=True,
            c="#7fe3f5",
        ),
        # mult: healed every second
        ability(
            10, "physis", "PHYSIS", "HEALS NEARBY ALLIES FOR 10S", cost=18, wait=22, mult=0.23, time=10,
            quick=1, heals=True, c="#7fe3f5",
        ),
        ability(
            20, "kera", "KERA", "ALLIES TAKE 10% LESS DAMAGE", cost=20, wait=24, time=10, less=0.9,
            c="#c8fff0",
        ),
        passive(30, "party", "PARTY LIKE KARDI", "KARDION HITS ALL EVERY 20S", wait=20),
        # heal: share of the damage of one hit
        ability(
            40, "prognosis", "PROGNOSIS", "A BEAM THAT HURTS AND HEALS", cost=28, wait=20, mult=8, heal=0.4,
            len=150, wide=11, heals=True, c="#73eff7",
        ),
        # the sage's own only (james)
        big_ability(
            50, "holos", "HOLOS", "OWN HEALS AND SHIELDS +50%", cost=25, wait=50, time=15, amp=1.5,
            c="#fff3c4",
        ),
        passive(60, "rock", "KARDI ROCK", "EVERY OTHER KARDION IS FREE"),
        # never the same ally twice
        big_ability(
            70, "haima", "HAIMA", "10% SHIELD. BREAKS - MOVES ON", cost=25, wait=40, part=0.1, bounces=3,
            c="#7fe3f5",
        ),
        # of each ally's own health
        big_ability(
            80, "panhaima", "PANHAIMA", "A 6% SHIELD FOR ALL ALLIES", cost=20, wait=30, quick=0.5, part=0.06,
            c="#7fe3f5",
        ),
        passive(90, "seamless", "SEAMLESS STREAM", "EVERY 20S ONE SHIELD +50%", wait=20, amp=1.5),
        ultimate(
            100, "techne", "TECHNE MAKRE", "LASERS HIT ALL. 12% SHIELDS", cost=30, mult=7, part=0.12,
            c="#7fe3f5",
        ),
    ],
)
