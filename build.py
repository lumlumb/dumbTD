"""Writes the finished game page to static/index.html.

python build.py           build it
python build.py --check   only say whether static/index.html is up to date
"""

import sys

from game.page import PAGE, build

if __name__ == "__main__":
    page = build()
    if "--check" in sys.argv:
        if not PAGE.exists() or PAGE.read_text(encoding="utf-8") != page:
            sys.exit("static/index.html is out of date, or was edited by hand. Edit game/ or web/, then run: python build.py")
        print("static/index.html is up to date")
    else:
        PAGE.write_text(page, encoding="utf-8")
        print(f"wrote {PAGE.relative_to(PAGE.parent.parent)} ({len(page.encode()) // 1024} KB)")
