"""Generate standalone lab pages from index.html.

Run from the code-quest folder: python make_pages.py
Each lab page includes ALL of that lab's missions, blocks, explanations,
bug game and stickers on one page. index.html stays the main menu.
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent
src = (HERE / "index.html").read_text(encoding="utf-8")

APP_TAG = '  <script src="app.js?v=11"></script>'
assert APP_TAG in src, "app.js script tag not found"

PAGES = [
    ("blocks.html", "lab", "Blocks Lab"),
    ("python.html", "pythonLab", "Python Lab"),
    ("js.html", "jsLab", "JavaScript Lab"),
    ("obby.html", "obbyLab", "Obstacle Builder"),
    ("guide.html", None, "Parent & Teacher Guide"),
]

for filename, lab_id, label in PAGES:
    html = src
    if lab_id:
        inject = '  <script>window.CR_LAB = "%s";</script>\n' % lab_id
    else:
        inject = '  <script>window.CR_PAGE = "guide";</script>\n'
    html = html.replace(APP_TAG, inject + APP_TAG, 1)
    # Hash links on a standalone page must go back to the main page.
    for old, new in [
        ('href="#lab"', 'href="blocks.html"'),
        ('href="#pythonLab"', 'href="python.html"'),
        ('href="#jsLab"', 'href="js.html"'),
        ('href="#obbyLab"', 'href="obby.html"'),
    ]:
        html = html.replace(old, new)
    for anchor in ("home", "worlds", "learn", "stickers", "exam", "parents"):
        html = html.replace('href="#%s"' % anchor, 'href="index.html#%s"' % anchor)

    html = html.replace(
        "<title>Green Frog Kids — learn coding with fun</title>",
        "<title>%s — Green Frog Kids</title>" % label,
        1,
    )
    (HERE / filename).write_text(html, encoding="utf-8")
    print("wrote", filename, len(html))
