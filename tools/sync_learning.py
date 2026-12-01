"""Copy the lessons listed in content/lessons.json from the learning folder.

Usage (from the repository root):

    python tools/sync_learning.py               # reads ../learning
    python tools/sync_learning.py D:/my/notes   # or another folder

Only the files named in content/lessons.json are copied, so lessons that are
kept private never end up in the repository.
"""
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "learning"
DEST = ROOT / "content" / "lessons"

manifest = json.loads((ROOT / "content" / "lessons.json").read_text(encoding="utf-8"))
listed = [lesson["file"] for lesson in manifest["lessons"]]

missing = [name for name in listed if not (SOURCE / name).is_file()]
if missing:
    sys.exit(f"Not found in {SOURCE}: {', '.join(missing)}")

DEST.mkdir(parents=True, exist_ok=True)
changed = 0
for name in listed:
    src, dst = SOURCE / name, DEST / name
    if dst.is_file() and dst.read_bytes() == src.read_bytes():
        continue
    shutil.copyfile(src, dst)
    changed += 1
    print(f"updated  {name}")

for extra in sorted(DEST.glob("*.md")):
    if extra.name not in listed:
        print(f"warning  {extra.name} is not in content/lessons.json and is not shown on the site")

print(f"{changed} file(s) updated in {DEST.relative_to(ROOT)}")
