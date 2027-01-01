"""The sound effects: what each hero ability sounds like. web/js/sfx.js makes them out of sound waves, there are no files.

An ability has a kind of sound and a note to play it at: a low note makes it big and heavy, a high one small and light.
No two abilities share both, so each one can be told apart. What the kinds sound like is in KINDS in web/js/sfx.js.
Level 100 abilities get a rising roll in front by themselves. Passives need a sound only when their name pops up.
"""

from .music import pitch

KINDS = {
    "slash", "slashes", "punches", "slam", "boom", "fire", "ice", "thunder", "heal", "chorus", "shield", "shout",
    "buff", "haste", "dark", "drain", "shot", "gun", "arrows", "drill", "laser", "summon", "song", "stars", "splash",
    "leap", "pages", "metal", "bird", "frog", "ticking", "wind",
}  # fmt: skip

_SOUNDS = {
    # Warrior
    "bloodwhetting": "drain A3", "tauntshout": "shout A3", "cleave": "slash A3", "whirl": "wind A3", "beast": "shout D3",
    "fell": "slam A2", "warcry": "shout E3", "landwaker": "slam D2",
    # Paladin
    "shield": "shield C5", "cover": "shield G4", "heal": "heal C5", "holy": "chorus C4", "blades": "slashes E5",
    "holyguard": "shield E5", "passage": "shield C4", "judgment": "boom C3", "bastion": "chorus G3",
    # Dark Knight
    "blackest": "dark A3", "whispers": "dark E4", "drain": "drain E4", "oblation": "shield A3", "shadow": "summon A2",
    "undying": "dark D3", "salted": "dark F3", "shadowbringer": "slash D3", "onewinged": "chorus D3",
    # Gunbreaker
    "burst": "ice C5", "crystalcover": "shield A5", "fang": "slashes A4", "iron": "metal A3", "barrel": "gun A2",
    "light": "chorus E4", "fullreload": "metal E4", "gunmetal": "gun D2",
    # Dragoon
    "jump": "leap C4", "litany": "buff D4", "harpoon": "metal C5", "elusive": "leap A4", "dive": "fire C4",
    "star": "leap G3", "geirskogul": "laser D4", "lifelink": "drain A4", "dragonsong": "leap C3",
    # Monk
    "palm": "punches C4", "brotherhood": "buff G3", "flurry": "punches G4", "innerpeace": "stars C4", "mantra": "slam C3",
    "dragonkick": "fire G3", "meditate": "chorus A3", "innermantra": "heal F4", "finalheaven": "boom F2",
    # Reaper
    "slice": "slash E4", "design": "dark C4", "souldrain": "drain C4", "darkshroud": "wind E3", "circle": "buff A3",
    "communio": "laser A3", "execute": "slam F2", "crest": "shield D4", "theend": "dark A2",
    # Ninja
    "shuriken": "slashes C6", "poison": "splash C4", "backstab": "slash C5", "decoy": "wind C5", "signs": "punches C5",
    "fatal": "slash A4", "toad": "frog C3", "blood": "drain D4", "chimatsuri": "slashes G4",
    # Bard
    "rain": "arrows C5", "minne": "song C5", "focus": "shot C5", "spread": "arrows G5", "song": "song G4",
    "soothing": "song E5", "agesong": "song C4", "tuningtime": "song A5", "sagittarius": "arrows C4",
    # Machinist
    "drill": "drill A3", "hyper": "haste A3", "scatter": "gun E3", "bomb": "ticking C5", "robot": "summon C3",
    "chainsaw": "drill E3", "dismantle": "metal C4", "satellite": "laser C5",
    # Dancer
    "chakram": "metal G5", "waltz": "song D5", "flashy": "stars G5", "tango": "song A4", "finale": "boom A3",
    "agedance": "song F4", "stretch": "haste F4", "lotus": "stars A3",
    # Falconer
    "twin": "bird E6", "rend": "bird A5", "scout": "bird G6", "screech": "bird C6", "armbow": "gun A3",
    "hawkshot": "shot G4", "flyby": "wind G4", "skyhunt": "bird E5",
    # Black Mage
    "fire": "fire E4", "thunder": "thunder A4", "chain": "thunder E5", "ice": "ice G4", "meteor": "boom A2",
    "peridot": "stars E4", "leylines": "buff E4", "starfall": "boom D2",
    # Summoner
    "carbuncle": "summon C5", "ruin": "shot A4", "garuda": "wind C4", "titan": "slam E3", "ifrit": "fire C3",
    "bahamut": "summon E3", "binge": "pages C4", "firebird": "fire A3",
    # Red Mage
    "verfire": "fire A4", "verthunder": "thunder C4", "zslash": "slashes C5", "verblizzard": "ice E4",
    "engarde": "slashes D5", "impact": "boom E3", "deusvault": "leap E4", "scourge": "thunder A3",
    # Pictomancer
    "doodle": "splash C5", "smudge": "splash G4", "draft": "splash E5", "colors": "splash A4", "golem": "summon G3",
    "agemog": "laser G4", "pictoperfect": "buff C5", "chromatic": "stars C5",
    # White Mage
    "cure": "heal E5", "medica": "heal D5", "regen": "heal G5", "cure2": "heal A4", "bless": "chorus F4",
    "raise": "heal G4", "misery": "boom C4", "aquaveil": "splash D5", "phoenix": "chorus C5", "pulse": "chorus G4",
    # Scholar
    "ward": "shield F4", "expedient": "haste C4", "twinward": "shield F5", "haven": "heal E4", "twintania": "summon G4",
    "nerd": "pages C5", "bookfair": "pages G4", "seraph": "chorus A4",
    # Astrologian
    "signal": "stars A5", "divination": "stars D5", "constellation": "stars E5", "nocturnal": "stars G4",
    "cosmo": "stars C6", "earthly": "boom G3", "graviga": "dark G3", "stasis": "ice A3",
    # Sage
    "kardion": "laser G5", "physis": "heal F5", "kera": "shield E4", "prognosis": "heal A5", "holos": "chorus D4",
    "haima": "shield G5", "panhaima": "shield D5", "techne": "laser E4",
}  # fmt: skip

SOUNDS = {id: [kind, pitch(note)] for id, (kind, note) in ((i, s.split()) for i, s in _SOUNDS.items())}
