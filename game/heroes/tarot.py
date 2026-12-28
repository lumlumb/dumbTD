"""The Astrologian's tarot cards. What each one does is in CARD_USE in web/js/hero-effects.js.

The first three come with TAROT READER, three more with DECK BUILDER, and the last three with LOADED DECK (level 90).
james: who gets a card is random, only STRENGTH always goes to a damage dealer.

foe    the card goes to an enemy, otherwise to an ally.
mult   times the damage of the one who draws.
t      seconds a lasting card stays. The same card again starts the time over, it doesn't add up.
"""

CARDS = [
    dict(id="strength", name="STRENGTH", c="#ff7a3d", t=30),  # +25% damage. Always for a damage dealer (james)
    dict(id="lovers", name="THE LOVERS", c="#ff6f91", mult=2.4),  # heals
    dict(id="chariot", name="THE CHARIOT", c="#ffcd75", mult=2.8),  # shields
    dict(id="devil", name="THE DEVIL", c="#b77dff", foe=True, t=25, more=1.25),  # takes 25% more damage
    dict(id="tower", name="THE TOWER", c="#ff9d4d", foe=True, mult=7, r=26),  # an explosion
    dict(id="hanged", name="THE HANGED MAN", c="#73eff7", foe=True, stun=3),
    dict(id="death", name="DEATH", c="#e5484d", foe=True, part=0.15),  # of its full health, armor or not. Never a boss
    dict(id="moon", name="THE MOON", c="#8fa3ff", foe=True, t=25, less=0.75),  # deals 25% less damage
    dict(id="wheel", name="WHEEL OF FORTUNE", c="#7ed957", t=30, cut=0.25),  # cooldowns 25% shorter
]
