#!/usr/bin/env python3
"""
Generate docs/data/problems.json and docs/data/problems.js from main.cpp,
PE*.hpp, PE*.txt, old_version/P*.cpp, and main.exe output.
"""

import argparse
import json
import os
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS_DATA_DIR = ROOT / "docs" / "data"
EXPLANATIONS_FILE = ROOT / "scripts" / "explanations.json"
DEFAULT_TOTAL_PROBLEMS = 1021


def parse_main_cpp(main_path: Path):
    """Parse problem entries from main.cpp."""
    content = main_path.read_text(encoding="utf-8", errors="replace")
    pattern = re.compile(
        r"^(?P<commented>//)?[ \t]*cout\s*<<\s*\"Problem\s+(?P<id>\d{3})\s+\((?P<title>[^)]+)\):\s*\"\s*<<\s*(?P<call>PE\d{3}\([^;]*\))\s*<<\s*endl;[ \t]*(?://\s*(?P<note>.*))?$",
        re.MULTILINE,
    )

    entries = {}
    for m in pattern.finditer(content):
        pid = int(m.group("id"))
        commented = bool(m.group("commented"))
        title = m.group("title").strip()
        call = m.group("call").strip()
        note = (m.group("note") or "").strip()

        if not commented:
            status = "solved"
        elif "NEED IMPROVE" in note.upper():
            status = "need_improve"
        else:
            status = "unsolved"

        entries[pid] = {
            "id": pid,
            "code_id": f"PE{pid:03d}",
            "title": title,
            "call": call,
            "status": status,
            "note": note,
        }
    return entries


def run_main_exe(exe_path: Path):
    """Run main.exe and parse Problem XXX (...): <answer> lines."""
    answers = {}
    if not exe_path.exists():
        return answers

    proc = subprocess.run(
        [str(exe_path)],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        timeout=60,
    )
    ans_pattern = re.compile(r"^Problem\s+(\d{3})\s+\([^)]+\):\s*(.+?)\s*$", re.MULTILINE)
    for m in ans_pattern.finditer(proc.stdout):
        pid = int(m.group(1))
        answers[pid] = m.group(2).strip()
    return answers


def build_dataset(total_problems: int = DEFAULT_TOTAL_PROBLEMS):
    entries = parse_main_cpp(ROOT / "main.cpp")
    answers = run_main_exe(ROOT / "main.exe")
    explanations = {}
    if EXPLANATIONS_FILE.exists():
        explanations = json.loads(EXPLANATIONS_FILE.read_text(encoding="utf-8"))

    max_id = max([total_problems, 100, *entries.keys()])
    problems = []
    total_lines = 0

    for pid in range(1, max_id + 1):
        code_id = f"PE{pid:03d}"
        meta = entries.get(
            pid,
            {
                "id": pid,
                "code_id": code_id,
                "title": f"Problem {pid}",
                "call": f"{code_id}()",
                "status": "unsolved",
                "note": "",
            },
        )

        hpp_rel = f"problems/{code_id}/{code_id}.hpp"
        hpp_path = ROOT / hpp_rel
        has_hpp = hpp_path.exists()
        code = hpp_path.read_text(encoding="utf-8", errors="replace").replace("\r\n", "\n") if has_hpp else ""
        lines = len(code.splitlines()) if code else 0
        total_lines += lines

        txt_rel = f"problems/{code_id}/{code_id}.txt"
        has_input_file = (ROOT / txt_rel).exists()

        readme_path = ROOT / "problems" / code_id / "README.md"
        exp = explanations.get(str(pid))
        if readme_path.exists():
            md_text = readme_path.read_text(encoding="utf-8", errors="replace").strip()
            exp = {
                "approach": md_text,
                "complexity": exp.get("complexity", "") if exp else "",
            }

        answer = answers.get(pid)
        if answer is None and meta["status"] == "solved":
            answer = "N/A"

        problems.append(
            {
                "id": pid,
                "codeId": code_id,
                "title": meta["title"],
                "call": meta["call"] if has_hpp else None,
                "status": meta["status"],
                "note": meta["note"],
                "answer": answer,
                "explanation": exp,
                "file": hpp_rel if has_hpp else None,
                "inputFile": txt_rel if has_input_file else None,
                "lines": lines,
                "code": code,
                "eulerUrl": f"https://projecteuler.net/problem={pid}",
                "githubUrl": f"https://github.com/Justinianus2001/ProjectEuler/blob/master/{hpp_rel}" if has_hpp else None,
            }
        )

    solved_count = sum(1 for p in problems if p["status"] == "solved")
    improve_count = sum(1 for p in problems if p["status"] == "need_improve")
    unsolved_count = sum(1 for p in problems if p["status"] == "unsolved")

    payload = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "repo": {
            "owner": "Justinianus2001",
            "name": "ProjectEuler",
            "url": "https://github.com/Justinianus2001/ProjectEuler",
            "profileUrl": "https://projecteuler.net/progress=hoangle134134",
            "badgeUrl": "https://projecteuler.net/profile/hoangle134134.png",
            "language": "C++",
        },
        "stats": {
            "total": len(problems),
            "solved": solved_count,
            "needImprove": improve_count,
            "unsolved": unsolved_count,
            "totalLines": total_lines,
        },
        "problems": problems,
    }

    DOCS_DATA_DIR.mkdir(parents=True, exist_ok=True)
    json_path = DOCS_DATA_DIR / "problems.json"
    js_path = DOCS_DATA_DIR / "problems.js"

    json_text = json.dumps(payload, ensure_ascii=False, indent=2)
    json_path.write_text(json_text, encoding="utf-8")
    js_path.write_text(f"window.EULER_DATA = {json_text};\n", encoding="utf-8")

    print(
        f"Generated {json_path.relative_to(ROOT)} and {js_path.relative_to(ROOT)}: "
        f"{solved_count} solved, {improve_count} need_improve, {unsolved_count} unsolved, "
        f"{total_lines} total lines."
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Generate ProjectEuler web dataset.")
    parser.add_argument(
        "--total",
        type=int,
        default=DEFAULT_TOTAL_PROBLEMS,
        help="Total number of Project Euler problems to include in the web catalog.",
    )
    args = parser.parse_args()
    build_dataset(total_problems=args.total)
