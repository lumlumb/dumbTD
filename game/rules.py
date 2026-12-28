"""The general rules of the game, the same for every hero and every round.

Every name in capitals here is available to the page's JavaScript under the same name.
"""

# ---- levels ----
MAX_LEVEL = 100
# The kit of a hero has one ability or passive for each of these levels, in this order.
UNLOCK = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
# Each level adds the same amount every time (linear): a share of the starting value, and flat points for crit.
UP = dict(hp=0.1, mp=0.02, dmg=0.1, agi=0.02, crit=0.005)
LATE = 50  # above this level, a hero with `late` in its stats gains only that share of the usual damage per level

# ---- fighting ----
CRIT_MULT = 2
MP_REGEN = 2  # mana a second, for casters and healers. Their mana is full at the start of a round
REST = 6  # seconds a hero rests after any cast
HEAL_REST = 5  # the same for healers
PATIENCE = 16  # group attacks wait for a group or a boss, but no longer than this many seconds
REGROUP_REST = 5  # between waves mana and cooldowns recover this much faster
SMALL_HIT = 0.45  # what armor leaves of a hit that is too small for it
SHOT_SPD = dict(arrow=170, bullet=240, ring=150, quarrel=220, duo=140, star=130, laser=260, paint=120)  # heroes' shots

# ---- rounds ----
MAX_ROUND = 100  # ten stages of ten rounds
WAVES = 3  # up to the mini boss of a stage, its rounds 1 to 5
LATE_WAVES = 5  # after it, rounds 6 to 10 (james). A boss comes with the last wave
VMAX = 100  # health of the camp
SPEED = 2  # normal game speed; the admin menu can change it until the page is reloaded
FAST = 10  # total speed once one side is wiped out

# ---- walking ----
# Heroes set off as soon as a wave starts, and the fighting starts in the middle of the field (james).
MARCH = dict(hero=18, foe=27)  # pixels a second until the first blow of a wave, the same for everyone on a side, so that they meet in the middle
HERO_PACE = 0.65  # walking speed of every hero after that, on top of the agility it starts with: levels don't make anyone walk faster
FOE_PACE = 2.2  # walking speed of every enemy and boss after that, on top of its own spd
MEET = 0.58  # enemies that shoot, and helpers of the heroes, stay around here: 0 = top, 1 = the camp
BEHIND = dict(melee=8, ranged=14, caster=20, healer=26)  # pixels behind the foremost hero of the front
CHARGE = 60  # an enemy marches straight down until a hero is this close, then goes for that hero
TANK_PULL = 40  # an enemy goes for a tank instead of the nearest hero, unless the tank is this many pixels further away (james)
SLIDE = 110  # how fast a hero slides when knocked back
STEADY = 2.2  # seconds before the same hero can be knocked back again

# ---- armies ----
# Every wave brings ARMY times as many enemies as game/difficulty.py says, each with a share of the health, damage and
# copper, so the totals of a round stay what they would be without it. Bosses are not divided.
ARMY = 3
ARMY_HP = 0.32
ARMY_DMG = 0.27  # a little under 1/ARMY: more of them reach the heroes at once
FRONT = 13  # they march in ranks: how many side by side
RANK_GAP = 1.6  # seconds between two ranks

# ---- burning ground and graves ----
MOST_FIRES = 16
FIRE_LIFE = 4
FIRE_TICK = 0.5
MOST_GRAVES = 40  # heaps of bones the lich can raise
MOST_RAISED = 18
