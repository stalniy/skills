#!/bin/sh
set -eu

source_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
repo_root=$(CDPATH= cd -- "$source_dir/../.." && pwd)
target_dir=$repo_root/skills/spec-baking

(cd "$source_dir" && npx --no vite build client)

python3 - "$source_dir/client/dist/index.html" "$source_dir/api/review_csp.txt" <<'PY'
import base64
import hashlib
import re
import sys
from pathlib import Path

html = Path(sys.argv[1]).read_text(encoding="utf-8")
scripts = re.findall(r"<script>(.*?)</script>", html, re.DOTALL)
if len(scripts) != 1:
    raise SystemExit(f"Expected one inline script in built client, found {len(scripts)}")
digest = base64.b64encode(hashlib.sha256(scripts[0].encode("utf-8")).digest()).decode("ascii")
Path(sys.argv[2]).write_text(f"sha256-{digest}\n", encoding="ascii")
PY

mkdir -p "$target_dir/client"
rm -rf "$target_dir/agents" "$target_dir/api" "$target_dir/bin" "$target_dir/references" "$target_dir/client/dist"
cp -R "$source_dir/agents" "$source_dir/api" "$source_dir/bin" "$source_dir/references" "$target_dir/"
find "$target_dir/api" -type d -name __pycache__ -prune -exec rm -rf {} +
cp -R "$source_dir/client/dist" "$target_dir/client/"
cp "$source_dir/SKILL.tpl.md" "$target_dir/SKILL.md"
