"""How heroes are written down.

A hero has an id, a name, a job, its stats at level 1 and a kit of eleven, one for each level in UNLOCK.

id     what saves use to find a hero or an ability: never change or reuse one. Names and texts can change freely.
card   the name on the shop card, when it needs a hyphen to fit.

stats
  hp, dmg   at level 1. How they grow is in game/rules.py (UP).
  late      share of the usual damage each level above LATE (game/rules.py) adds, for heroes who fade late. 1 when left out.
  deals     share of all damage that gets through: attacks, abilities and helpers. Not for heals and shields. 1 when left out.
  agi       agility: attack speed, and at its starting value also the walking speed (levels make nobody walk faster).
  cd        seconds between attacks at the starting agility, so twice the agility means twice the attacks.
  crit      chance of a hit that does CRIT_MULT times the damage.
  mp        mana, for casters and healers only. Everyone else has cooldowns only.
  range     how far a normal attack reaches, in pixels. shot: what flies. splash: also hits everyone that close.

kit
  Heroes cast on their own, in place of a normal attack.
  wait      seconds before it can be cast again.
  cost      mana, for casters and healers only.
  mult      damage compared to a normal attack. Areas (life) deal it every `every` seconds.
  r, radius, reach, len, wide, far     sizes in pixels.
  time      how long an effect lasts, in seconds.
  c         its color.
  info      the line on the hero's card. It has to fit on ONE line, about 30 characters: at most INFO_WIDTH pixels, see
            info_width below. Only characters the pixel font has.

The effect of an ability, everything that isn't a number here, is the function with its id in web/js/abilities.js.
"""

GOLD = "#ffcd75"

INFO_WIDTH = 114  # pixels between the edges of the hero's card (TIP in web/js/shop.js)


def info_width(text):
    """How wide the card draws a text, the same as slimWidth in web/js/field.js: a letter takes 4 pixels, thin ones less."""
    return sum({" ": 3, "I": 2, ".": 2, "'": 2}.get(ch, 4) for ch in text) - 1


def hero(*, id, name, job, stats, kit, card=None, **extra):
    return dict(id=id, name=name, tag=card or name.upper(), job=job, stats=stats, kit=kit, **extra)


def ability(level, id, name, info, *, wait, **numbers):
    return dict(level=level, id=id, name=name, info=info, wait=wait, **numbers)


def passive(level, id, name, info, **numbers):
    """Always on."""
    return dict(level=level, id=id, name=name, info=info, passive=True, c=GOLD, **numbers)


def big_ability(level, id, name, info, *, wait, **numbers):
    """Goes first, as soon as it is ready and worth it."""
    return ability(level, id, name, info, wait=wait, big=True, **numbers)


def ultimate(level, id, name, info, *, wait=120, **numbers):
    """The level 100 ability. Nothing copies, repeats, resets, prolongs or gives away one of these, but shorter
    cooldowns do count. save=True: kept for when the team is in trouble. The others wait for a boss or an army.
    """
    return big_ability(level, id, name, info, wait=wait, top=True, **numbers)
