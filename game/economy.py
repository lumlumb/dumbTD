"""Prices, coins and pay while the game is closed.

Every name in capitals here is available to the page's JavaScript under the same name.
"""

START_COPPER = 30
HERO_STEP = 25  # the first hero is free, then 25, 50, 75... in any order
UP_STEP = 5  # a level costs 5, 10, 15... copper

# All money is stored as copper; 1000 of a tier = 1 of the next. n = name, c = color, h = light color.
TIERS = [
    dict(n="Copper", c="#c8793c", h="#e8a46a"),
    dict(n="Silver", c="#a9b3c1", h="#f4f4f4"),
    dict(n="Gold", c="#ffcd75", h="#fff2c2"),
    dict(n="Platinum", c="#73eff7", h="#e6fdff"),
    dict(n="Diamond", c="#b77dff", h="#f0e2ff"),
]

# Offline pay, in milliseconds: every AWAY_ROUND of time away pays what the enemies of the highest cleared round drop
# (bosses not counted), up to AWAY_MAX of time and only after AWAY_MIN.
# A full AWAY_MAX is worth about 3 levels for each of eight heroes who keep up with the rounds, at any stage: it pays
# 120 copper times the round, and a level for all eight costs 40 times their level.
MINUTE = 60_000
AWAY_MIN = 1 * MINUTE
AWAY_ROUND = 144 * MINUTE
AWAY_MAX = 8 * 60 * MINUTE


def round_copper(r):
    """What the enemies of round r pay together. A boss comes on top.

    A level for eight heroes costs 40 copper times their level, so a round pays about that much, and the first rounds
    pay more to recruit the eight.
    """
    return max(36 * r, 180 + 16 * r)
