"""Who comes in each round, how strong they are, and the copper they bring."""

import math
from itertools import pairwise

from .economy import away_time, boss_prize, round_coin, round_copper, waves_in
from .enemies import FOES
from .rules import MAX_ROUND

# The rule for difficulty (james): eight heroes who average level 10 are enough for stage 1 (rounds 1 to 10), level 20
# for stage 2, and so on, one level a round. TOUGH is what makes it true: how much stronger or weaker every enemy is
# than the +8% a round and its kind say, measured with mixed teams of eight at that level, and blended for the rounds
# in between. It goes down because the later kinds and the bigger waves are already harder.
TOUGH = {
    1: 1, 5: 1.6, 10: 2.6, 15: 1.3, 20: 1.3, 25: 1.07, 30: 0.88, 35: 0.7, 40: 0.55, 45: 0.66, 50: 0.53,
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
    5: 2.5, 10: 0.8, 15: 1.05, 20: 1.02, 25: 0.9, 30: 1, 35: 1, 40: 0.98, 45: 0.9, 50: 0.72, 55: 0.6, 60: 0.54,
    65: 0.72, 70: 0.9, 75: 0.9, 80: 0.76, 85: 0.72, 90: 0.75, 95: 0.85, 100: 0.97,
}  # fmt: skip
LOW_LEVEL = 1.15
FIRST_LEVELED = 10  # the boss of round 5 doesn't look at levels: new teams meet it at level 1

TROLL_ROUND, ORC_ROUND = 11, 21  # goblins from round 1. From 31 on every stage has its own enemies

# Who comes from round 31 on, by the first round of the stage. first = how many in the first wave of that round, wave = how
# many more in every other wave after it, kinds = the share of each kind. Before the heavies, see below.
# Ranged enemies (james): stages 1 to 3 only have archers and spear throwers, 3 in 10. From stage 4 on every stage has
# archers or the like and casters, and more of both as the stages go on: from 38% of a wave in stage 4 to 54% in stage 10.
LATER = {
    31: dict(first=21, wave=4, kinds=dict(skeleton=36, ghoul=14, ghost=12, skelarcher=24, bonemage=14)),
    41: dict(first=18, wave=4, kinds=dict(wolf=42, giant=18, winterwolf=6, rockgiant=6, frostarcher=14, frostshaman=14)),
    51: dict(first=21, wave=5, kinds=dict(waterling=32, golem=16, windling=10, sentinel=24, fireling=18)),
    61: dict(first=18, wave=5, kinds=dict(trooper=52, rifleman=16, walker=8, cannon=3, drone=5, warmage=16)),
    71: dict(first=20, wave=5, kinds=dict(imp=26, hound=12, brute=7, gargoyle=5, fiendarcher=28, hexer=22)),
    81: dict(first=19, wave=6, kinds=dict(voidling=26, fallen=13, echo=9, echoshot=18, voideye=10, voidmage=24)),
    91: dict(first=20, wave=5, kinds=dict(whelp=24, cultist=12, drake=10, cultarcher=18, wyvern=10, cultmage=26)),
}
# The heavies (james: "units with more HP, to compensate, lower enemy count per wave a little"), by the first round of their stage.
# HEAVY_SHARE of a wave become heavies, and each takes the place of the others that have 1 / HEAVY_EXTRA of its health together.
# So a wave has about a fifth fewer enemies and about an eighth more health than before. The heavies also hit hard, to make up for
# the blows of the missing ones: with weaker hits teams won 83% of the boss rounds, it was 76% before there were heavies.
# The small waves of the first rounds have none: a heavy would take the place of more than HEAVY_ROOM of them.
HEAVIES = {
    1: "hobgoblin", 11: "stonetroll", 21: "ironclad", 31: "bonecolossus", 41: "mammoth",
    51: "colossus", 61: "juggernaut", 71: "magmabeast", 81: "voidhulk", 91: "dragonturtle",
}  # fmt: skip
HEAVY_SHARE = 0.07
HEAVY_ROOM = 0.45
HEAVY_EXTRA = 1.45
MORE = 1.1  # and how many more in every wave with each round


def split(n, shares):
    """n enemies divided by shares, in whole ones. Every kind comes at least once."""
    exact = {kind: n * share / sum(shares.values()) for kind, share in shares.items()}
    counts = {kind: max(1, math.floor(x)) for kind, x in exact.items()}
    for kind in sorted(exact, key=lambda k: counts[k] - exact[k])[: max(0, n - sum(counts.values()))]:
        counts[kind] += 1
    return counts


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


def light_foes(r, wave):
    """The wave before the heavies take their places."""

    grown = (wave - 1) // 2

    def more(start, every):  # one more every few rounds, and one more every other wave
        return (r - start) // every + grown

    def some(kind, n, ranged):  # about 3 in 10 of a kind fight from afar, in every wave of every round
        shooters = max(1, math.floor(n * 0.3 + 0.5))
        return {kind: n - shooters, ranged: shooters}

    start = max((first for first in LATER if first <= r), default=None)
    if start:
        stage = LATER[start]
        return split(math.floor(stage["first"] + (r - start) * MORE) + stage["wave"] * grown, stage["kinds"])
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


def wave_foes(r, wave):
    """How many of each kind come in a wave (1 to waves_in(r)) of round r, before ARMY."""
    foes = light_foes(r, wave)
    heavy = HEAVIES[max(first for first in HEAVIES if first <= r)]
    n = sum(foes.values())
    places = FOES[heavy]["hp"] / HEAVY_EXTRA / (sum(FOES[kind]["hp"] * k for kind, k in foes.items()) / n)
    heavies = min(max(1, math.floor(n * HEAVY_SHARE + 0.5)), math.floor(n * HEAVY_ROOM / places))
    if not heavies:
        return foes
    return {**split(n - math.floor(heavies * places + 0.5), foes), heavy: heavies}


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
    if boss_prize(r):
        plan |= dict(prize=boss_prize(r))
    return plan


ROUNDS = [plan_round(r) for r in range(1, MAX_ROUND + 1)]
