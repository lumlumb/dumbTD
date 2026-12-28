"""Who comes in each round, how strong they are, and the copper they bring."""

import math
from itertools import pairwise

from .economy import away_time, round_coin, round_copper, waves_in
from .enemies import FOES
from .rules import MAX_ROUND

# The rule for difficulty (james): eight heroes who average level 10 are enough for stage 1 (rounds 1 to 10), level 20
# for stage 2, and so on, one level a round. TOUGH is what makes it true: how much stronger or weaker every enemy is
# than the +8% a round and its kind say, measured with mixed teams of eight at that level, and blended for the rounds
# in between. It goes down because the later kinds and the bigger waves are already harder.
TOUGH = {
    1: 1, 5: 1.6, 10: 2.79, 15: 1.3, 20: 1.3, 25: 1.07, 30: 0.88, 35: 0.7, 40: 0.55, 45: 0.66, 50: 0.53,
    51: 0.66, 55: 0.74, 60: 0.66, 61: 0.7, 65: 0.7, 70: 0.61, 71: 0.7, 75: 0.65, 80: 0.58, 81: 0.65, 85: 0.86,
    90: 0.95, 91: 0.88, 95: 1.1, 100: 0.82,
}  # fmt: skip

# The goal for bosses (james): an average team of eight beats the boss of round 10 at about level 10, round 20 at 20, and so
# on up to 100. Two numbers make it true:
# BOSS_POWER is how many times stronger (health and damage) the boss itself is on top of its round, not its army. A team at
# the level of the round wins about 3 tries in 4 there: the ten waves are part of the work.
# LOW_LEVEL is how many times stronger it gets for every level the heroes on the squares are below that, on average. Three
# levels short a team almost never wins. Without it teams that try a boss hundreds of times on AUTO get lucky long before.
# A stronger boss instead would hold weak teams at 20, 40, 60 and 80 for good: levels beyond those cost coins that only the
# next stage drops.
BOSS_POWER = {
    5: 2.5, 10: 0.95, 15: 0.95, 20: 0.95, 25: 0.95, 30: 0.95, 35: 0.95, 40: 0.9, 45: 0.95, 50: 0.85, 55: 0.8, 60: 0.8,
    65: 0.75, 70: 0.75, 75: 0.85, 80: 0.85, 85: 0.85, 90: 0.85, 95: 0.85, 100: 0.85,
}  # fmt: skip
LOW_LEVEL = 1.15
FIRST_LEVELED = 10  # the boss of round 5 doesn't look at levels: new teams meet it at level 1

TROLL_ROUND, ORC_ROUND, DEAD_ROUND = 11, 21, 31  # goblins from round 1. From 31 on every stage has its own enemies

# Who comes from round 41 on, by the first round of the stage. For each kind: how many in the first wave of that round,
# and every how many rounds one more joins (another one every other wave).
LATER = {
    41: dict(wolf=(9, 3), winterwolf=(4, 5), giant=(3, 5), rockgiant=(2, 5)),
    51: dict(waterling=(8, 3), golem=(4, 5), sentinel=(3, 5), fireling=(4, 5), windling=(2, 6)),
    61: dict(trooper=(9, 3), rifleman=(4, 5), walker=(2, 5), drone=(2, 6), cannon=(1, 6)),
    71: dict(imp=(9, 3), hexer=(4, 5), hound=(3, 5), brute=(2, 5), gargoyle=(2, 6)),
    81: dict(voidling=(8, 3), fallen=(3, 5), voideye=(2, 6), voidmage=(2, 6), echo=(2, 6), echoshot=(2, 6)),
    91: dict(whelp=(8, 3), cultist=(4, 4), cultmage=(4, 6), wyvern=(2, 6), drake=(2, 5)),
}


def toughness(r):
    if r in TOUGH:
        return TOUGH[r]
    for (a, x), (b, y) in pairwise(TOUGH.items()):
        if a < r < b:
            return x * (y / x) ** ((r - a) / (b - a))
    raise ValueError(f"TOUGH doesn't cover round {r}")


def strength(r):
    """How many times the health and damage of a round 1 goblin the enemies of round r have."""
    return (1 + 0.08 * (r - 1)) * toughness(r)


def easing(r):
    """Armies hit softer in rounds 1 to 4, where one or two heroes stand alone."""
    return min(1, 0.5 + 0.1 * r)


def wave_foes(r, wave):
    """How many of each kind come in a wave (1 to waves_in(r)) of round r, before ARMY."""

    grown = (wave - 1) // 2

    def more(start, every):  # one more every few rounds, and one more every other wave
        return (r - start) // every + grown

    def some(kind, n, ranged):  # about 3 in 10 of a kind fight from afar, in every wave of every round
        shooters = max(1, math.floor(n * 0.3 + 0.5))
        return {kind: n - shooters, ranged: shooters}

    start = max((first for first in LATER if first <= r), default=None)
    if start:
        return {kind: n + more(start, every) for kind, (n, every) in LATER[start].items()}
    if r >= DEAD_ROUND:
        return dict(
            skeleton=9 + more(DEAD_ROUND, 3),
            skelarcher=4 + more(DEAD_ROUND, 5),
            ghoul=3 + more(DEAD_ROUND, 4),
            bonemage=3 + more(DEAD_ROUND, 5),
            ghost=2 + (r - DEAD_ROUND) // 4,
        )
    if r >= ORC_ROUND:
        return {
            **some("goblin", 7 + grown, "gobarcher"),
            **some("troll", 2 + more(ORC_ROUND, 3), "trollspear"),
            **some("orc", 4 + more(ORC_ROUND, 2), "orcarcher"),
        }
    if r >= TROLL_ROUND:
        return {
            **some("goblin", 6 + more(TROLL_ROUND, 3), "gobarcher"),
            **some("troll", 3 + more(TROLL_ROUND, 3), "trollspear"),
        }
    return some("goblin", 4 + math.floor((r - 1) * 0.7) + grown, "gobarcher")


def plan_round(r):
    waves = [wave_foes(r, wave) for wave in range(1, waves_in(r) + 1)]
    shares = sum(n * FOES[kind]["drop"] for wave in waves for kind, n in wave.items())
    copper = round_copper(r)
    # coin: the copper of an enemy with drop=1. unit: the kind of coin that drops, always whole ones
    plan = dict(
        waves=waves, strength=strength(r), easing=easing(r), copper=copper, coin=copper / shares, unit=round_coin(r), away=away_time(r)
    )
    if r in BOSS_POWER:
        plan |= dict(boss=BOSS_POWER[r], low=LOW_LEVEL if r >= FIRST_LEVELED else 1)
    return plan


ROUNDS = [plan_round(r) for r in range(1, MAX_ROUND + 1)]
