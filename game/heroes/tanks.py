"""Tanks: they walk in front and take the hits.

Balance rules from james: the Warrior has the most health of all tanks, the Gunbreaker the most damage.

How a hero is written down is explained in game/model.py.
"""

from ..model import ability, big_ability, hero, passive, ultimate

# james: tanks deal 15%, then 10%, then another 10% less damage than their numbers say, whatever they do it with
TANK_DAMAGE = 0.85 * 0.9 * 0.9


WARRIOR = hero(
    id="axe", name="Warrior", job="tank",
    # the most health of the tanks (james)
    stats=dict(role="melee", hp=120, dmg=13, cd=0.9, range=11, agi=30, crit=0.1, late=0.2, deals=TANK_DAMAGE * 0.62),
    kit=[
        # james: for the lowest ally. less: only for them. steal: share of damage dealt, for both
        ability(
            1, "bloodwhetting", "BLOODWHETTING", "12% LIFESTEAL. ALLY TAKES 20% LESS", wait=20, quick=0.5,
            less=0.8, steal=0.12, time=10, c="#e5484d",
        ),
        # james: nearby enemies attack him. time: for how long
        ability(
            10, "tauntshout", "TAUNTING SHOUT", "NEARBY ENEMIES ATTACK HIM FOR 5S", wait=20, quick=0.5, r=50, time=5,
            c="#ff9d4d",
        ),
        ability(
            20, "cleave", "CLEAVE", "HITS IN FRONT. THEY DEAL 30% LESS", wait=16, mult=4, reach=22, meek=0.7,
            time=10, c="#f4f4f4",
        ),
        passive(30, "bloodthirst", "BLOOD THIRST", "HEALS FOR 10% OF DAMAGE DEALT"),
        ability(
            40, "whirl", "WHIRLWIND", "SPINS AND HITS EVERYONE AROUND", wait=30, mult=2.3, r=26, life=1.2,
            every=0.4, c="#f4f4f4",
        ),
        big_ability(
            50, "beast", "INNER BEAST", "SURE CRITS FOR 6S. RESETS COOLDOWNS", wait=50, mult=6, r=36, time=6,
            c="#ff5a5f",
        ),
        passive(60, "lastrage", "LAST RAGE", "UP TO +50% DAMAGE WHEN HURT", gain=0.5),
        big_ability(
            70, "fell", "FELL CLEAVE", "FLIPS IN - SLAMS AND STUNS A GROUP", wait=60, mult=10, r=30, stun=3,
            time=0.9, high=46, c="#ff5a5f",
        ),
        big_ability(
            80, "warcry", "WAR CRY", "WHOLE TEAM DEALS +5% DAMAGE FOR 20S", wait=60, time=20, more=1.05,
            c="#ff9d4d",
        ),
        # gain: attack speed against a target with no health left
        passive(90, "bloodlust", "BLOODLUST", "FASTER ATTACKS THE LOWER THE TARGET IS", gain=0.5),
        ultimate(100, "landwaker", "LAND WAKER", "NOBODY CAN FALL FOR 5S", save=True, time=5, c="#ff9d4d"),
    ],
)

PALADIN = hero(
    id="paladin", name="Paladin", job="tank",
    # shields and heals
    stats=dict(role="melee", hp=110, dmg=6, cd=0.8, range=11, agi=24, crit=0.05, deals=TANK_DAMAGE),
    kit=[
        # absorbs part of the paladin's max HP
        ability(
            1, "shield", "HOLY SHIELD", "SHIELDS NEARBY ALLIES", wait=16, part=0.2, radius=45, c="#ffcd75",
        ),
        # james: part of the damage aimed at the lowest ally goes to him
        ability(
            10, "cover", "COVER", "TAKES HALF THE LOWEST ALLY'S DAMAGE", wait=20, quick=0.5, part=0.5, time=8,
            c="#ffcd75",
        ),
        ability(
            20, "heal", "HOLY LIGHT", "HEALS THE LOWEST ALLY", wait=22, part=0.45, below=0.7,
            c="#a7f070",
        ),
        passive(30, "block", "SHIELD BLOCK", "HALVES 1 IN 3 HITS TAKEN"),
        ability(
            40, "holy", "CONSECRATE", "HOLY GROUND THAT BURNS ENEMIES", wait=30, mult=1.2, r=32, life=6,
            every=0.5, c="#ffcd75",
        ),
        # part: share of their max HP the allies get
        big_ability(
            50, "blades", "BLADES OF LIGHT", "FALLING SWORDS HURT ALL AND HEAL ALL", wait=50, mult=16, r=38,
            part=0.3, c="#fff3c4",
        ),
        passive(60, "holyguard", "HOLY GUARD", "ONCE A ROUND IMMUNE WHEN DYING"),
        # for allies who stay near while the wings are out
        big_ability(
            70, "passage", "PASSAGE OF ARMS", "WINGS. ALLIES TAKE 15% LESS DAMAGE", wait=60, radius=60,
            less=0.85, time=15, c="#fff3c4",
        ),
        big_ability(
            80, "judgment", "JUDGMENT", "A GIANT HAMMER FALLS ON ONE ENEMY", wait=60, mult=36, c="#ffcd75",
        ),
        passive(90, "divine", "DIVINE GRACE", "NULLIFIES A HIT EVERY 20S. BLOCKS -1S", wait=20, cut=1),
        ultimate(
            100, "bastion", "LAST BASTION", "TEAM TAKES 80% LESS DAMAGE 5S", save=True, time=5, less=0.2,
            c="#fff3c4",
        ),
    ],
)

DARK_KNIGHT = hero(
    id="darkknight", name="Dark Knight", job="tank",
    # heavy hits
    stats=dict(role="melee", hp=100, dmg=18, cd=1.2, range=12, agi=26, crit=0.15, late=0.2, deals=TANK_DAMAGE * 0.52),
    kit=[
        ability(
            1, "blackest", "THE BLACKEST NIGHT", "SHIELDS THE TWO LOWEST ALLIES", wait=10, part=0.28, most=2,
            c="#b77dff",
        ),
        # james: the 3 closest enemies who attack someone else. meek: the damage they still do
        ability(
            10, "whispers", "DARK WHISPERS", "TAUNTS 3 ENEMIES. THEY DEAL 30% LESS", wait=18, quick=0.5, most=3,
            far=90, meek=0.7, time=8, c="#b77dff",
        ),
        ability(
            20, "drain", "LIFE DRAIN", "HITS AND HEALS HER FOR HALF OF IT", wait=22, mult=7.5, part=0.5,
            c="#ff6b81",
        ),
        # james: her abilities also protect those around her. less: the damage they still take
        passive(30, "darkside", "DARKSIDE", "+20% DAMAGE. GUARDS ALLIES NEARBY", less=0.85, time=5, radius=60),
        ability(
            40, "oblation", "OBLATION", "2 ALLIES TAKE 20% LESS DAMAGE", wait=15, quick=0.5, most=2,
            less=0.8, time=10, c="#c58cff",
        ),
        # mult, r: the burst of darkness it rises from
        big_ability(
            50, "shadow", "CASTED SHADOW", "HER SHADOW RISES AND FIGHTS FOR 18S", wait=50, mult=6, r=34,
            time=18, c="#b77dff",
        ),
        # james: a zombie that can't fall. steal: share of her damage that heals her meanwhile
        passive(60, "undying", "LIVING DEAD", "FALLS - RISES AS A ZOMBIE FOR 10S", time=10, steal=1),
        # pull: how far away it still grabs them. meek: the damage enemies standing in it still do
        big_ability(
            70, "salted", "SALTED EARTH", "PULLS ENEMIES IN AND WEAKENS THEM", wait=60, mult=0.3, r=30, life=8,
            every=0.5, pull=50, meek=0.75, c="#b77dff",
        ),
        big_ability(
            80, "shadowbringer", "SHADOWBRINGER", "A WAVE OF DARKNESS CUTS A LONG LINE", wait=60, mult=8,
            len=110, wide=9, c="#e5484d",
        ),
        passive(90, "darkarts", "DARK ARTS", "BLACKEST NIGHT BREAKS - FREE SHADOWBRINGER"),
        ultimate(
            100, "onewinged", "ONE WINGED ANGEL", "+50% DAMAGE - HEALING - SHIELDS 20S", time=20, more=1.5,
            c="#e5484d",
        ),
    ],
)

GUNBREAKER = hero(
    id="gunbreaker", name="Gunbreaker", job="tank",
    # the most damage of the tanks (james)
    stats=dict(role="melee", hp=100, dmg=17.84, cd=0.95, range=12, agi=28, crit=0.15, deals=TANK_DAMAGE * 0.34),
    kit=[
        # part: of his own max HP, for all allies within radius of him (james)
        ability(
            1, "burst", "CRYSTAL BURST", "HITS A GROUP - SHIELDS NEARBY ALLIES", wait=16, mult=5.25, r=18, radius=60,
            part=0.25, c="#8fe3ff",
        ),
        # james: for the lowest ally. part: of the ally's own max HP. time: how long enemies look for someone else
        ability(
            10, "crystalcover", "CRYSTAL COVER", "HEALS AN ALLY AND ENEMIES LEAVE THEM", wait=16, quick=0.5,
            part=0.2, below=0.85, time=5, c="#8fe3ff",
        ),
        # splash: share of each cut that everyone within r of the target gets
        ability(
            20, "fang", "TRIPLE FANG", "THREE CUTS THAT HURT ALL AROUND", wait=22, mult=4.83, r=18,
            splash=0.5, c="#73eff7",
        ),
        passive(30, "loaded", "LOADED BLADE", "EVERY THIRD HIT EXPLODES"),
        # part: of max HP, healed every second. share: how much of both the lowest ally gets (james)
        ability(
            40, "iron", "IRON HEART", "GUARDS HIM AND HALF THE LOWEST ALLY", wait=30, guard=0.6, part=0.04, share=0.5,
            time=10, below=0.85, c="#94b0c2",
        ),
        big_ability(
            50, "barrel", "DOUBLE BLAST", "TWO HUGE EXPLOSIONS ALL AROUND", wait=50, mult=24, r=42,
            c="#ffcd75",
        ),
        passive(60, "reload", "RELOAD", "CRITS CUT COOLDOWNS BY 1S", cut=1),
        # part: of each ally's own max HP
        big_ability(
            70, "light", "HEART OF LIGHT", "20% SHIELD AND 15% LESS DAMAGE", wait=60, radius=60, less=0.85,
            part=0.2, time=15, c="#8fe3ff",
        ),
        big_ability(
            80, "fullreload", "FULL RELOAD", "ALL OTHER ABILITIES ARE READY AGAIN", wait=90, quick=0.5,
            c="#ffcd75",
        ),
        passive(90, "locked", "LOCKED AND LOADED", "FIRST ABILITY ON A NEW TARGET CRITS"),
        # part: shield for every ally, of their own max HP (james)
        ultimate(
            100, "gunmetal", "GUNMETAL SOUL", "BLASTS MARCH. ALL GET A 20% SHIELD", mult=2, rows=10, every=0.17, part=0.2,
            c="#ff9d4d",
        ),
    ],
)
