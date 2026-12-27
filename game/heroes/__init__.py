"""All heroes of the game, one file per job."""

from . import casters, healers, melee, ranged, tanks
from .tarot import CARDS

# The shop has one row per job, in this order. A job nobody has yet shows a SOON card.
JOBS = [
    dict(id="tank", label=["TANKS"]),
    dict(id="melee", label=["MELEE"]),
    dict(id="ranged", label=["RANGED"]),
    dict(id="caster", label=["CASTERS"]),
    dict(id="healer", label=["HEALERS"]),
]

# The order inside a shop row, from left to right.
HEROES = [
    tanks.WARRIOR,
    tanks.PALADIN,
    ranged.BARD,
    casters.BLACK_MAGE,
    tanks.DARK_KNIGHT,
    healers.WHITE_MAGE,
    melee.DRAGOON,
    tanks.GUNBREAKER,
    ranged.MACHINIST,
    healers.SCHOLAR,
    melee.MONK,
    melee.REAPER,
    melee.NINJA,
    ranged.DANCER,
    ranged.FALCONER,
    casters.SUMMONER,
    casters.RED_MAGE,
    healers.ASTROLOGIAN,
    healers.SAGE,
    casters.PICTOMANCER,
]

__all__ = ["CARDS", "HEROES", "JOBS"]
