"""Builds the animation room: every animation of a hero against a target dummy, played by the game's own code.

    python tools/animation-room/build.py out.html
"""

import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent.parent))

from game.page import build  # noqa: E402

game = build()
script = game[game.index("<script>") + 8 : game.index("// ---- who sees the admin menu ----")]  # the room has no admin menu
room = (HERE / "room.html").read_text(encoding="utf-8")
Path(sys.argv[1]).write_text(room.replace("{{game}}", script), encoding="utf-8")
