"""The ten stages of ten rounds each: who comes, and the colors of the map. The ground is painted in web/js/maps.js.

name    what the map menu calls it.
from_   the first round of the stage. (The underscore is only there because `from` is a Python word.)
light   pale ground: loose text and effects get a dark outline so they show.
air     what drifts through the air: n pieces in the colors c.
sq      the squares: ring = dark border, away = a square whose hero is being dragged,
        face, rim, hi, crack = the stone tile, plus = the + on an empty one.
"""


def stage(**colors):
    return colors


MAPS = [
    stage(
        id="night", name="Night Field", who="goblins", from_=1, ground="#21263d", shade="#171a2a", soil="#4e4038",
        soil2="#43362f", road="#6b5a4a", road2="#7d6a58", tree="#257179",
        sq=dict(
            ring="#191c30", away="#22273f", face="#2c3352", rim="#3f4870", hi="#363e60", crack="#252b47",
            plus="#4a5578",
        ),
    ),
    stage(
        id="forest", name="Troll Forest", who="trolls and goblins", from_=11, ground="#1c3329", shade="#0f1d18", soil="#3f3b2c",
        soil2="#353224", road="#5b5340", road2="#6d644c", tree="#1f6046",
        sq=dict(
            ring="#101f19", away="#1b2f27", face="#2b4038", rim="#4a6b52", hi="#38534a", crack="#22342d",
            plus="#5d8268",
        ),
    ),
    stage(
        id="barrens", name="Barrens", who="orcs, trolls and goblins", from_=21, light=True, ground="#b08a56",
        shade="#7d5d38", soil="#8f6d45", soil2="#80603b", road="#a58253", road2="#b89463", tree="#7f8038",
        sq=dict(
            ring="#3b2a20", away="#8f6e45", face="#54402f", rim="#cfa873", hi="#665040", crack="#443325",
            plus="#9c7c58",
        ),
    ),
    stage(
        id="graveyard", name="Graveyard", who="undead", from_=31, fog=True, ground="#2f2b3b", shade="#17141f", soil="#3d3640",
        soil2="#322c36", road="#575060", road2="#6a6273", tree="#4a4152",
        sq=dict(
            ring="#17141f", away="#292534", face="#3b3848", rim="#666079", hi="#4a465a", crack="#2d2a38",
            plus="#7d7693",
        ),
    ),
    stage(
        id="mountains", name="Frozen Mountains", who="giants and wolves", from_=41, light=True,
        air=dict(n=70, c=["#f4f8ff", "#dcecfa"], vx=-9, vy=26, sway=7), ground="#8ba6c4", shade="#5f7a9c",
        soil="#7a6f73", soil2="#6b6166", road="#96898a", road2="#aa9d9c", tree="#2f6460",
        sq=dict(
            ring="#2c3c58", away="#7590b0", face="#465d80", rim="#c4d9ec", hi="#58719a", crack="#374c6c",
            plus="#9db8d6",
        ),
    ),
    stage(
        id="ruins", name="Ancient Ruins", who="golems and elementals", from_=51,
        air=dict(n=34, c=["#ffe38a", "#8ff0dc"], vx=3, vy=-7, sway=10, alpha=0.7), ground="#35504f",
        shade="#1c302f", soil="#4c4a40", soil2="#413f37", road="#6a6554", road2="#7d7763", tree="#4a7a48",
        sq=dict(
            ring="#162827", away="#2d4645", face="#46605c", rim="#86a394", hi="#58746d", crack="#364d4a",
            plus="#8fb0a0",
        ),
    ),
    stage(
        id="city", name="Burning City", who="soldiers and war machines", from_=61,
        air=dict(n=46, c=["#ff9d4d", "#ffcd75", "#ff5a3d", "#8a7f86"], vx=6, vy=-20, sway=8, alpha=0.8),
        ground="#3b343c", shade="#1d181f", soil="#40353a", soil2="#352b30", road="#5d4c4c", road2="#725d58",
        tree="#6b7488",
        sq=dict(
            ring="#17131a", away="#332c34", face="#4c444e", rim="#8a7a78", hi="#5f5560", crack="#383139",
            plus="#a08a80",
        ),
    ),
    stage(
        id="lava", name="Lava Fields", who="demons", from_=71,
        air=dict(n=50, c=["#ff7a3d", "#ffcd75", "#ff5a3d"], vx=4, vy=-24, sway=9, alpha=0.85),
        ground="#3b2326", shade="#1d1013", soil="#46302c", soil2="#392622", road="#6a4a3c", road2="#83604a",
        tree="#2c1c22",
        sq=dict(
            ring="#180c10", away="#331e21", face="#4a2f31", rim="#a5623f", hi="#5e3b3a", crack="#371f22",
            plus="#c07a4a",
        ),
    ),
    stage(
        id="islands", name="Broken Islands", who="creatures of the void", from_=81,
        air=dict(n=44, c=["#c58aff", "#ff8ff0", "#7dffe0", "#f4f8ff"], vx=-4, vy=-9, sway=14, alpha=0.8),
        ground="#51497a", shade="#231c42", soil="#4a4164", soil2="#3d3556", road="#6d6190", road2="#857aa8",
        tree="#7a4fc0",
        sq=dict(
            ring="#1c1638", away="#453d6b", face="#5d5488", rim="#a89ada", hi="#6f659c", crack="#443b68",
            plus="#b8aae6",
        ),
    ),
    stage(
        id="peak", name="Volcano Peak", who="dragons and their cult", from_=91,
        air=dict(n=60, c=["#c9bfc0", "#8f8488", "#ff9d4d", "#e8e0dc"], vx=-6, vy=15, sway=10, alpha=0.75),
        ground="#574a50", shade="#2a2126", soil="#54463f", soil2="#473a35", road="#75635a", road2="#8c786c",
        tree="#6b5a5f",
        sq=dict(
            ring="#211a20", away="#4b3f45", face="#5f525a", rim="#c0a08a", hi="#74656c", crack="#483c43",
            plus="#cbb09a",
        ),
    ),
]
