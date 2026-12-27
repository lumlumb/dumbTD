"""Checks of the game's data and page. Run them with: python -m unittest"""

import re
import unittest

from game import page
from game.bosses import BOSSES
from game.difficulty import ROUNDS, wave_foes
from game.economy import round_copper
from game.enemies import FOE_SHOTS, FOES
from game.heroes import HEROES, JOBS
from game.rules import ARMY, MAX_ROUND, SHOT_SPD, UNLOCK, WAVES_PER_ROUND
from game.stages import MAPS

ART = (page.WEB / "js" / "hero-art.js").read_text(encoding="utf-8")
ROUNDS_JS = (page.WEB / "js" / "rounds.js").read_text(encoding="utf-8")
FONT_JS = (page.WEB / "js" / "field.js").read_text(encoding="utf-8")
FONT = {a or b or c for a, b, c in re.findall(r"""(?:'(.)'|\"(.)\"|(\w)):'[01]{15}'""", FONT_JS)}

# Saves find heroes by these. Add new ones, but never rename or remove one.
SAVED_IDS = {
    "axe", "paladin", "elf", "mage", "darkknight", "whitemage", "dragoon", "gunbreaker", "machinist", "scholar",
    "monk", "reaper", "ninja", "dancer", "falconer", "summoner", "redmage", "astrologian", "sage", "pictomancer",
}  # fmt: skip


class Heroes(unittest.TestCase):
    def test_ids_of_saved_games_still_exist(self):
        ids = [h["id"] for h in HEROES]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertLessEqual(SAVED_IDS, set(ids))

    def test_kits(self):
        abilities = [s["id"] for h in HEROES for s in h["kit"]]
        self.assertEqual(len(abilities), len(set(abilities)))
        for h in HEROES:
            with self.subTest(h["name"]):
                self.assertEqual([s["level"] for s in h["kit"]], UNLOCK)
                self.assertIn(h["job"], [j["id"] for j in JOBS])
                self.assertIn(f"  {h['id']}:", ART)
                if "shot" in h["stats"]:
                    self.assertIn(h["stats"]["shot"], {*SHOT_SPD, "orb", "light", "rune", "gem"})
                for s in h["kit"]:
                    self.assertLessEqual(set(s["name"] + s["info"]) - {" "}, FONT, s["name"])


class Rounds(unittest.TestCase):
    def test_every_round_is_complete(self):
        self.assertEqual(len(ROUNDS), MAX_ROUND)
        for r, plan in enumerate(ROUNDS, 1):
            with self.subTest(round=r):
                self.assertEqual(len(plan["waves"]), WAVES_PER_ROUND)
                self.assertGreater(plan["strength"], 0)
                for wave in plan["waves"]:
                    self.assertLessEqual(set(wave), set(FOES))
                    self.assertTrue(all(n > 0 for n in wave.values()))
                self.assertEqual(r % 5 == 0, r in BOSSES)

    def test_a_round_pays_what_it_should(self):
        for r, plan in enumerate(ROUNDS, 1):
            paid = sum(n * FOES[kind]["drop"] * plan["coin"] for wave in plan["waves"] for kind, n in wave.items())
            self.assertAlmostEqual(paid, round_copper(r))

    def test_first_wave(self):
        self.assertEqual(wave_foes(1, 1), {"goblin": 3, "gobarcher": 1})
        self.assertGreater(ARMY, 0)

    def test_enemies_have_pictures_and_shots(self):
        for kind, foe in [*FOES.items(), *BOSSES.items()]:
            self.assertRegex(ROUNDS_JS, rf"[\s{{]{kind}:")
            if "shot" in foe:
                self.assertIn(foe["shot"], FOE_SHOTS)

    def test_a_stage_every_ten_rounds(self):
        self.assertEqual([m["from_"] for m in MAPS], list(range(1, MAX_ROUND, 10)))


class Page(unittest.TestCase):
    def test_every_script_is_used(self):
        self.assertEqual(sorted(page.SCRIPTS), sorted(p.stem for p in (page.WEB / "js").glob("*.js")))

    def test_built_page_is_up_to_date(self):
        self.assertEqual(page.PAGE.read_text(encoding="utf-8"), page.build(), "run: python build.py")


if __name__ == "__main__":
    unittest.main()
