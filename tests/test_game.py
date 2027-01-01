"""Checks of the game's data and page. Run them with: python -m unittest"""

import re
import unittest

from game import page
from game.bosses import BOSSES
from game.difficulty import BOSS_POWER, HEAVIES, ROUNDS, light_foes, wave_foes
from game.economy import (
    BOSS_EXTRA,
    FULL_TEAM,
    LEAST_COPPER,
    LEVEL_PRICES,
    STAGE_HOURS,
    TIERS,
    fair_pay,
    level_price,
    round_coin,
    round_copper,
    round_seconds,
)
from game.enemies import FOE_SHOTS, FOES
from game.heroes import HEROES, JOBS
from game.model import INFO_WIDTH, info_width
from game.music import SONGS
from game.rules import ARMY, MAX_LEVEL, MAX_ROUND, SHOT_SPD, UNLOCK
from game.sounds import KINDS, SOUNDS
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
                    self.assertLessEqual(info_width(s["info"]), INFO_WIDTH, f"{s['info']}: too long for one line")


class Sounds(unittest.TestCase):
    def test_every_ability_has_its_own_sound(self):
        kit = [s for h in HEROES for s in h["kit"]]
        self.assertEqual({s["id"] for s in kit if not s.get("passive")} - set(SOUNDS), set())
        self.assertEqual(set(SOUNDS) - {s["id"] for s in kit}, set())
        self.assertEqual(len({tuple(s) for s in SOUNDS.values()}), len(SOUNDS))
        names = [s["name"] for s in kit if s["id"] in SOUNDS]  # the page finds the sound by the name that pops up
        self.assertEqual(len(set(names)), len(names))

    def test_every_kind_of_sound_exists(self):
        code = (page.WEB / "js" / "sfx.js").read_text(encoding="utf-8")
        self.assertEqual(KINDS, set(re.findall(r"^  (\w+)\(o,n,t\)", code, re.M)) - {"foe"})
        self.assertLessEqual({kind for kind, _ in SOUNDS.values()}, KINDS)


class Music(unittest.TestCase):
    def test_every_stage_has_its_song(self):
        self.assertEqual([s["stage"] for s in SONGS], [m["id"] for m in MAPS])

    def test_songs_add_up(self):
        for s in SONGS:
            with self.subTest(s["stage"]):
                for voice in ("bass", "arp", "kick", "snare", "hat"):
                    self.assertEqual(len(s[voice]), s["bar"], voice)
                self.assertLessEqual(set(s["order"].upper()), set(s["parts"]))
                for name, part in s["parts"].items():
                    at = 0
                    for note, steps in part["lead"]:
                        self.assertLessEqual(at % s["bar"] + steps, s["bar"], f"part {name}, bar {at // s['bar'] + 1}")
                        self.assertTrue(note == 0 or 57 <= note <= 88, note)
                        at += steps
                    self.assertEqual(at, len(part["chords"]) * s["bar"], name)


class Rounds(unittest.TestCase):
    def test_every_round_is_complete(self):
        self.assertEqual(len(ROUNDS), MAX_ROUND)
        for r, plan in enumerate(ROUNDS, 1):
            with self.subTest(round=r):
                self.assertEqual(len(plan["waves"]), r % 10 or 10)
                self.assertGreater(plan["strength"], 0)
                for wave in plan["waves"]:
                    self.assertLessEqual(set(wave), set(FOES))
                    self.assertTrue(all(n > 0 for n in wave.values()))
                self.assertEqual(r % 5 == 0, r in BOSSES)
        self.assertEqual(set(BOSS_POWER), set(BOSSES))

    def test_a_round_pays_what_it_should(self):
        for r, plan in enumerate(ROUNDS, 1):
            paid = sum(n * FOES[kind]["drop"] * plan["coin"] for wave in plan["waves"] for kind, n in wave.items())
            self.assertAlmostEqual(paid / round_copper(r), 1)

    def test_first_wave(self):
        self.assertEqual(wave_foes(1, 1), {"goblin": 3, "gobarcher": 1})
        self.assertGreater(ARMY, 0)

    def test_heavies_take_the_place_of_others(self):
        health = lambda wave: sum(n * FOES[kind]["hp"] for kind, n in wave.items())
        for r, plan in enumerate(ROUNDS, 1):
            before = [light_foes(r, wave) for wave in range(1, len(plan["waves"]) + 1)]
            for old, new in zip(before, plan["waves"]):
                heavies = sum(new.get(kind, 0) for kind in HEAVIES.values())
                self.assertEqual(sum(new.values()) < sum(old.values()), heavies > 0, r)
                self.assertGreater(sum(new.values()), 0.6 * sum(old.values()), r)
                self.assertTrue(0.95 < health(new) / health(old) < 1.6, r)
            self.assertTrue(r % 10 != 0 or any(HEAVIES[r - 9] in wave for wave in plan["waves"]))

    def test_enemies_have_pictures_and_shots(self):
        for kind, foe in [*FOES.items(), *BOSSES.items()]:
            self.assertRegex(ROUNDS_JS, rf"[\s{{]{kind}:")
            if "shot" in foe:
                self.assertIn(foe["shot"], FOE_SHOTS)

    def test_a_stage_every_ten_rounds(self):
        self.assertEqual([m["from_"] for m in MAPS], list(range(1, MAX_ROUND, 10)))


class Money(unittest.TestCase):
    def test_two_stages_and_twenty_levels_share_a_coin(self):
        for n in range(1, 101):
            self.assertEqual(round_coin(n), 1000 ** ((n - 1) // 20))
        self.assertEqual(round_coin(MAX_ROUND), 1000 ** (len(TIERS) - 1))
        self.assertEqual(len(LEVEL_PRICES), MAX_LEVEL - 1)

    def test_a_price_is_whole_coins_of_one_kind(self):  # the shop cards have room for one number
        for level, price in enumerate(LEVEL_PRICES, 2):
            self.assertEqual(price % round_coin(level), 0)
            self.assertLess(price, 1000 * round_coin(level))

    def test_the_levels_of_a_stage_take_its_hours(self):
        for stage, hours in enumerate(STAGE_HOURS):
            rounds = range(stage * 10 + 1, stage * 10 + 11)
            price = FULL_TEAM * sum(level_price(r) for r in rounds)
            for r in rounds:  # every round of a stage pays the same for its time
                seconds = price / (fair_pay(r) * BOSS_EXTRA / round_seconds(r))
                self.assertAlmostEqual(seconds / 3600 / hours, 1)
                if round_copper(r) > LEAST_COPPER:  # short copper rounds pay extra, the others whole coins
                    self.assertLessEqual(abs(round_copper(r) - max(fair_pay(r), round_coin(r))), round_coin(r) / 2)

    def test_the_boss_before_a_new_coin_drops_half_a_level_of_it(self):
        prizes = {r: plan["prize"] for r, plan in enumerate(ROUNDS, 1) if "prize" in plan}
        self.assertEqual(prizes, {r: level_price(r + 1) / 2 for r in (20, 40, 60, 80)})

    def test_every_coin_starts_small(self):
        for coin in range(1, len(TIERS)):
            prices = [level_price(20 * coin + step) // 1000**coin for step in range(1, 21)]
            self.assertEqual((prices[0], prices[-1]), (50, 950))
            self.assertEqual(prices, sorted(prices))


class Page(unittest.TestCase):
    def test_every_script_is_used(self):
        self.assertEqual(sorted(page.SCRIPTS), sorted(p.stem for p in (page.WEB / "js").glob("*.js")))

    def test_built_page_is_up_to_date(self):
        self.assertEqual(page.PAGE.read_text(encoding="utf-8"), page.build(), "run: python build.py")


if __name__ == "__main__":
    unittest.main()
