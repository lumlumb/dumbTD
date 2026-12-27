"""Who comes in each round, how strong they are, and the copper they bring."""

import math
from itertools import pairwise

from .economy import round_coin, round_copper
from .enemies import FOES
from .rules import MAX_ROUND, WAVES_PER_ROUND

# The rule for difficulty (james): eight heroes who average level 10 are enough for stage 1 (rounds 1 to 10), level 20
# for stage 2, and so on, one level a round. TOUGH is what makes it true: how much stronger or weaker every enemy is
# than the +8% a round and its kind say, measured with mixed teams of eight at that level, and blended for the rounds
# in between. It goes down because the later kinds and the bigger waves are already harder.
TOUGH = {
    1: 1, 5: 1.6, 10: 2.79, 15: 1.3, 20: 1.3, 25: 1.07, 30: 0.88, 35: 0.7, 40: 0.55, 45: 0.66, 50: 0.53,
    51: 0.66, 55: 0.74, 60: 0.66, 61: 0.7, 65: 0.7, 70: 0.61, 71: 0.7, 75: 0.65, 80: 0.58, 81: 0.65, 85: 0.86,
    90: 0.95, 91: 0.88, 95: 1.1, 100: 0.82,
}  # fmt: skip

# How many times stronger (health and damage) the boss itself is on top of that, not its army. The goal (james): an average
# team of eight beats the boss of round 10 at about level 10, round 20 at 20, and so on up to 100. A team on AUTO tries a
# boss hundreds of times, so luck counts: a single try at the level of the round is won far less than 1 time in 50. The
# bosses in between (5, 15, 25...) are a bit easier on purpose, so that the last one of a stage is what a team has to grow
# for. From round 80 on levels add little, so who is in the team decides more, and teams land further apart.
# Careful with 20, 40, 60, 80 and 100: levels past them cost coins that only the next stage drops, so a weak team can't
# grow out of a boss there that is too strong. 60 and 80 are set so that nearly every mixed team at that level wins at
# least 1 try in 100.
BOSS_POWER = {
    5: 3, 10: 1.6, 15: 1.5, 20: 1.4, 25: 1.5, 30: 1.2, 35: 2, 40: 1.35, 45: 1.5, 50: 1.65, 55: 1.6, 60: 1.35,
    65: 1.9, 70: 1.85, 75: 1.7, 80: 1.4, 85: 1.9, 90: 1.5, 95: 1.9, 100: 1.55,
}  # fmt: skip

TROLL_ROUND, ORC_ROUND, DEAD_ROUND = 11, 21, 31  # goblins from round 1. From 31 on every stage has its own enemies

# Who comes from round 41 on, by the first round of the stage. For each kind: how many in the first wave of that round,
# and every how many rounds one more joins (another one each wave).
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
    """How many of each kind come in a wave (1, 2, 3) of round r, before ARMY."""

    def more(start, every):  # one more every few rounds, and one more each wave
        return (r - start) // every + wave - 1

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
            **some("goblin", 6 + wave, "gobarcher"),
            **some("troll", 2 + more(ORC_ROUND, 3), "trollspear"),
            **some("orc", 4 + more(ORC_ROUND, 2), "orcarcher"),
        }
    if r >= TROLL_ROUND:
        return {
            **some("goblin", 6 + more(TROLL_ROUND, 3), "gobarcher"),
            **some("troll", 3 + more(TROLL_ROUND, 3), "trollspear"),
        }
    return some("goblin", 4 + math.floor((r - 1) * 0.7) + wave - 1, "gobarcher")


def plan_round(r):
    waves = [wave_foes(r, wave) for wave in range(1, WAVES_PER_ROUND + 1)]
    shares = sum(n * FOES[kind]["drop"] for wave in waves for kind, n in wave.items())
    copper = round_copper(r)
    # coin: the copper of an enemy with drop=1. unit: the kind of coin that drops, always whole ones
    plan = dict(waves=waves, strength=strength(r), easing=easing(r), copper=copper, coin=copper / shares, unit=round_coin(r))
    return {**plan, "boss": BOSS_POWER[r]} if r in BOSS_POWER else plan


ROUNDS = [plan_round(r) for r in range(1, MAX_ROUND + 1)]
