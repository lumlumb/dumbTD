"""Prices, coins and pay while the game is closed.

Every name in capitals here is available to the page's JavaScript under the same name.
"""

from .rules import MAX_LEVEL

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
# Drops follow from this. It is the one place to make the game faster or slower. Within a stage every round pays the same
# for the time it takes, because a lost round starts the stage over: going back must not cost a team its income.
# A stage is over sooner than this (stage 1 in about 8 hours, 2 in 14, the others in 24) where teams beat its boss some
# levels early, since the last levels cost the most.
STAGE_HOURS = [12, 17, 26, 26, 25, 34, 35, 42, 29, 32]
# How long a round takes on average: the walk home and the pause, and then every wave. Measured
WALK_SECONDS = 4
WAVE_SECONDS = 11.5
BOSS_EXTRA = 1.08  # what a round earns on average, with the bosses, whose lost tries pay in part; measured
LEAST_COPPER = 25  # no round pays less, so that a new team soon has its next heroes
LEAST_SECONDS = 44  # and time away never pays those 25 more often than for this long, at the normal speed

# Offline pay, in milliseconds: time away earns AWAY_SPEED times as much as playing (james: about half), up to AWAY_MAX.
# A round is paid for every away_time(r), without bosses. Less than AWAY_MIN pays nothing.
MINUTE = 60_000
AWAY_MIN = 1 * MINUTE
AWAY_MAX = 8 * 60 * MINUTE
AWAY_SPEED = 0.5
AWAY_LEVEL = AWAY_MAX / 1.5  # from the second coin on: a whole night is worth 1.5 levels for the full team (james)


def waves_in(r):
    """How many waves round r has (james): 1 in the first round of a stage, 2 in the second, up to 10 with its boss."""
    return (r - 1) % STAGE + 1


def round_seconds(r):
    return WALK_SECONDS + WAVE_SECONDS * waves_in(r)


def in_tier(n):
    """The coin of level or round n, in copper, and how far into its tier n is, from 1 to PER_TIER."""
    tier, step = divmod(n - 1, PER_TIER)
    return 1000**tier, step + 1


def level_price(level):
    """What it costs to reach this level from the one before: always less than 1000, so it stays one kind of coin."""
    unit, step = in_tier(level)
    if unit == 1:
        return 40 * step  # 80 for level 2, 800 for level 20
    # every other coin starts small too (james): 50 for its first level, 240 for the 5th, 475 for the 10th, 950 for the last
    return 5 * round((50 + 900 * (step - 1) / (PER_TIER - 1)) / 5) * unit


def round_coin(r):
    """The coin that round r drops, in copper: 1 for copper, 1000 for silver, and so on."""
    return in_tier(r)[0]


def fair_pay(r):
    """What round r is worth at THE PACE, in copper, before it is made whole coins."""
    stage = (r - 1) // STAGE
    rounds = STAGE_HOURS[stage] * 3600 / round_seconds(r) * BOSS_EXTRA
    levels = range(stage * STAGE + 1, (stage + 1) * STAGE + 1)
    return sum(level_price(level) for level in levels) * FULL_TEAM / rounds


def round_copper(r):
    """What the enemies of round r pay together, in copper: at least one coin. A boss comes on top."""
    unit = round_coin(r)
    return max(round(fair_pay(r) / unit), LEAST_COPPER if unit == 1 else 1) * unit


def boss_prize(r):
    """The boss of round 20, 40, 60 or 80 also drops the next coin (james): half the price of the first level that costs it."""
    if r % PER_TIER or r >= MAX_LEVEL:
        return 0
    return level_price(r + 1) // round_coin(r + 1) // 2 * round_coin(r + 1)


def away_time(r):
    """The time away, in milliseconds, that pays for round r once."""
    if round_coin(r) > 1:
        return round(round_copper(r) / (level_price(r) * FULL_TEAM) * AWAY_LEVEL)
    seconds = round_seconds(r)
    if round_copper(r) == LEAST_COPPER:  # short copper rounds pay new teams more than their time is worth, but not all night long
        seconds = max(seconds, LEAST_SECONDS)
    return round(seconds * 1000 / AWAY_SPEED)


LEVEL_PRICES = [level_price(level) for level in range(2, MAX_LEVEL + 1)]  # the first entry is level 2
