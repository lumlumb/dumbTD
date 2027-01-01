# Pixel Defense

An idle tower defense game in pixel art. The rules are written in Python; drawing and fights are JavaScript, because the
game runs in a web page.

## Run it

    pip install -r requirements.txt
    python app.py

## Change it

| What | Where |
| --- | --- |
| Heroes: stats, abilities, passives, texts | `game/heroes/` (one file per job, and the tarot cards) |
| Enemies and bosses | `game/enemies.py`, `game/bosses.py` |
| Who comes in each round, difficulty | `game/difficulty.py` |
| Stages and their colors | `game/stages.py` |
| Damage meter left of the game | `web/js/meter.js` (heals and shields name their hero in `healUp` and `giveShield`) |
| Music: a song per stage | `game/music.py` |
| Sound effects: what each ability sounds like | `game/sounds.py` (how they are made: `web/js/sfx.js`) |
| Prices, money, how long a stage lasts, pay while away | `game/economy.py` |
| Speeds, levels, armies and other general rules | `game/rules.py` |
| What an ability does, how fights work, drawing, saving | `web/js/` (the order is in `game/page.py`) |
| The page around the game, admin menu | `web/page.html`, `web/style.css` |

`static/index.html` is the finished page, the one that goes online. It is made from the files above: **don't edit it by
hand**. After a change, build and check it:

    python build.py
    python -m unittest

How a hero is written down is explained in `game/model.py`. Never rename the id of a hero: saved games use it.
