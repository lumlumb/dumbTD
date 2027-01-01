"""Builds the game's single HTML page out of the Python data and the files in web/."""

import json
from pathlib import Path

from . import bosses, difficulty, economy, enemies, music, rules, sounds, stages
from .heroes import CARDS, HEROES, JOBS

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
PAGE = ROOT / "static" / "index.html"

# The scripts share one scope and run in this order, so a file can use at load time only what comes before it.
SCRIPTS = [
    "squares",
    "maps",
    "hero-art",
    "enemy-art", "enemy-art-heavy",
    "field",
    "money",
    "camp",
    "shop",
    "hero-stats",
    "rounds",
    "stage-map",
    "enemy-powers",
    "hero-effects",
    "hits",
    "pop-ups",
    "casting",
    "abilities",
    "abilities-level-10",
    "abilities-level-100",
    "summons",
    "battle",
    "health-bars",
    "ability-art",
    "ability-art-level-70",
    "battle-art",
    "ability-art-level-10",
    "draw-battle",
    "hud",
    "saving",
    "offline-pay",
    "sfx",
    "music",
    "meter",
    "main-loop",
    "input",
    "admin",
    "start",
]


PYTHON_ONLY = {"MINUTE", "STAGE", "STAGE_HOURS", "WALK_SECONDS", "WAVE_SECONDS", "BOSS_EXTRA", "LEAST_COPPER", "LEAST_SECONDS", "AWAY_SPEED", "AWAY_LEVEL", "PER_TIER", "FULL_TEAM"}


def constants(module):
    return {name: value for name, value in vars(module).items() if name.isupper() and name not in PYTHON_ONLY}


def game_data():
    """Everything the JavaScript gets from Python, by the name of the constant it becomes."""
    return {
        **constants(rules),
        **constants(economy),
        "JOBS": JOBS,
        "HEROES": [{k: v for k, v in h.items() if k not in ("stats", "kit")} for h in HEROES],
        "STATS": [h["stats"] for h in HEROES],
        "SPELLS": [[{k: v for k, v in s.items() if k != "level"} for s in h["kit"]] for h in HEROES],
        "CARDS": CARDS,
        "MAPS": stages.MAPS,
        "SONGS": music.SONGS,
        "SOUNDS": sounds.SOUNDS,
        "GOBLIN": enemies.GOBLIN,
        "FOES": enemies.FOES,
        "FOE_SHOTS": enemies.FOE_SHOTS,
        "BOSSES": bosses.BOSSES,
        "ROUNDS": difficulty.ROUNDS,
    }


def plain(value):
    """Python names such as from_ and raise_ lose their underscore: JavaScript knows them as from and raise."""
    if isinstance(value, dict):
        return {k.removesuffix("_") if isinstance(k, str) else k: plain(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [plain(v) for v in value]
    return value


def to_js(value):
    # "</" would end the script early
    return json.dumps(plain(value), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def data_script():
    """One line per constant. Long lists get a line per entry, so a change shows up as a small difference in git."""
    lines = ["// ---- made by game/page.py from the Python files in game/: change the numbers there, not here ----"]
    for name, value in game_data().items():
        if isinstance(value, list) and value and isinstance(value[0], (dict, list)):
            lines.append(f"const {name}=[\n" + ",\n".join("  " + to_js(v) for v in value) + "];")
        elif isinstance(value, dict) and all(isinstance(v, dict) for v in value.values()):
            lines.append(f"const {name}={{\n" + ",\n".join(f"  {k}:{to_js(v)}" for k, v in value.items()) + "};")
        else:
            lines.append(f"const {name}={to_js(value)};")
    return "\n".join(lines)


def build():
    scripts = [data_script()]
    for name in SCRIPTS:
        code = (WEB / "js" / f"{name}.js").read_text(encoding="utf-8").strip("\n")
        scripts.append(f"// ======== web/js/{name}.js ========\n{code}")
    page = (WEB / "page.html").read_text(encoding="utf-8")
    style = (WEB / "style.css").read_text(encoding="utf-8").strip("\n")
    return page.replace("{{style}}", style).replace("{{script}}", "\n".join(scripts))
