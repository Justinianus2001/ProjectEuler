#!/usr/bin/env python3
"""
Standardize copyright header and metadata footer across all PE001.hpp..PE100.hpp
to match the format used in old_version/P*.cpp (idempotent).
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_JSON = ROOT / "docs" / "data" / "problems.json"

HEADER = (
    "/*\n"
    " * Copyright (c) Justinianus\n"
    " * https://github.com/Justinianus2001/ProjectEuler\n"
    " */\n"
)

STATUS_MAP = {
    "solved": "Solved",
    "need_improve": "Need Improve",
    "unsolved": "Unsolved",
}

HEADER_RE = re.compile(
    r"^/\*\s*\n\s*\*\s*Copyright\s*\(c\)\s*Justinianus[\s\S]*?\*/\s*\n?",
    re.MULTILINE,
)
FOOTER_RE = re.compile(
    r"\n*(?://\t(?:Title|URL|Input|Output|Status|Lang):\t.*\n?)+$",
)


def sync_all():
    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    updated = 0

    for p in data["problems"]:
        pid = p["id"]
        if not p["file"]:
            continue
        hpp_path = ROOT / p["file"]
        if not hpp_path.exists():
            hpp_path = ROOT / "problems" / p["codeId"] / f"{p['codeId']}.hpp"
        if not hpp_path.exists():
            continue

        raw = hpp_path.read_text(encoding="utf-8", errors="replace").replace("\r\n", "\n")
        body = HEADER_RE.sub("", raw)
        body = FOOTER_RE.sub("", body).strip("\n")

        output_val = p["answer"] if p["answer"] is not None else "N/A"
        status_val = STATUS_MAP.get(p["status"], "Unsolved")

        footer = (
            f"\n//\tTitle:\tProblem {pid} - {p['title']}\n"
            f"//\tURL:\t{p['eulerUrl']}\n"
            f"//\tInput:\t{p['call']}\n"
            f"//\tOutput:\t{output_val}\n"
            f"//\tStatus:\t{status_val}\n"
            f"//\tLang:\tC++\n"
        )

        new_content = f"{HEADER}{body}\n{footer}"
        if new_content != raw:
            hpp_path.write_text(new_content, encoding="utf-8")
            updated += 1

    print(f"Synchronized {updated} PE*.hpp files with standardized header & metadata footer.")


if __name__ == "__main__":
    sync_all()
