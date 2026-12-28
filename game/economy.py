"""Prices, coins and pay while the game is closed.

Every name in capitals here is available to the page's JavaScript under the same name.
"""

from .rules import LATE_WAVES, MAX_LEVEL, WAVES

START_COPPER = 30
HERO_STEP = 25  # the first hero is free, then 25, 50, 75... copper in any order

# All money is stored as copper; 1000 of a tier = 1 of the next. n = name, c = color, h = light color.
TIERS = [
    dict(n="Copper", c="#c8793c", h="#e8a46a"),
    dict(n="Silver", c="#a9b3c1", h="#f4f4f4"),
    dict(n="Gold", c="#ffcd75", h="#fff2c2"),
    dict(n="Platinum", c="#73eff7", h="#e6fdff"),
    dict(n="Diamond", c="#b77dff", h="#f0e2ff"),
]

# Each tier belongs to two stages and to the 20 levels a team gains there (james): rounds 1 to 20 drop copper, which pays
# for levels up to 20, rounds 21 to 40 drop silver for levels 21 to 40, and so on up to diamond.
PER_TIER = 20
FULL_TEAM = 8
STAGE = 10  # rounds in a stage, and the levels a team gains there

# THE PACE (james): hours of play at the normal speed that it takes to earn the ten levels of each stage for a full team.
# Drops follow from this. It is the one place to make the game faster or slower.
STAGE_HOURS = [16, 14, 24, 24, 24, 24, 24, 24, 24, 24]  # stage 1 needs only its first levels and is over in a few hours
ROUND_SECONDS = {WAVES: 44, LATE_WAVES: 70}  # how long a round takes by its waves, with the walk home and the pause; measured
BOSS_EXTRA = 1.08  # what a round earns on average, with the bosses, whose lost tries pay in part; measured
LEAST_COPPER = 25  # no round pays less, so that a new team soon has its next heroes

# Offline pay, in milliseconds: time away earns AWAY_SPEED times as much as playing (james: about half), up to AWAY_MAX.
# A round is paid for every away_time(r), without bosses. Less than AWAY_MIN pays nothing.
MINUTE = 60_000
AWAY_MIN = 1 * MINUTE
AWAY_MAX = 8 * 60 * MINUTE
AWAY_SPEED = 0.5


def waves_in(r):
    """How many waves round r has: more once the mini boss of its stage is beaten."""
    return LATE_WAVES if (r - 1) % STAGE >= STAGE // 2 else WAVES


def away_time(r):
    """The time away, in milliseconds, that pays for round r once."""
    return round(ROUND_SECONDS[waves_in(r)] * 1000 / AWAY_SPEED)


def in_tier(n):
    """The coin of level or round n, in copper, and how far into its tier n is, from 1 to PER_TIER."""
    tier, step = divmod(n - 1, PER_TIER)
    return 1000**tier, step + 1


def level_price(level):
    """What it costs to reach this level from the one before: always less than 1000, so it stays one kind of coin."""
    unit, step = in_tier(level)
    if unit == 1:
        return 40 * step  # copper starts small, for new teams: 80 for level 2, 800 for level 20
    return (475 + 25 * step) * unit  # 500 for the first level of a tier, 975 for the last


def round_coin(r):
    """The coin that round r drops, in copper: 1 for copper, 1000 for silver, and so on."""
    return in_tier(r)[0]


def round_copper(r):
    """What the enemies of round r pay together, in copper. A boss comes on top."""
    unit, _ = in_tier(r)
    rounds = STAGE_HOURS[(r - 1) // STAGE] * 3600 / ROUND_SECONDS[waves_in(r)] * BOSS_EXTRA
    pay = level_price(r) * FULL_TEAM * STAGE / rounds
    return max(round(pay / unit) * unit, LEAST_COPPER)


LEVEL_PRICES = [level_price(level) for level in range(2, MAX_LEVEL + 1)]  # the first entry is level 2
