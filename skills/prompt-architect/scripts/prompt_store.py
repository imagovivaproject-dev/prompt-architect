#!/usr/bin/env python3
"""Local history and export manager for Prompt Architect (zero external dependencies)."""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_STORE_DIR = Path.home() / ".gemini" / "prompt-architect" / "history"


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", text.strip().lower()).strip("-")
    return slug[:48] or "untitled"


def get_store_dir(custom_dir: str | None) -> Path:
    store = Path(custom_dir).expanduser() if custom_dir else DEFAULT_STORE_DIR
    store.mkdir(parents=True, exist_ok=True)
    return store


def cmd_save(args: argparse.Namespace) -> int:
    store = get_store_dir(args.store_dir)
    if args.prompt_file:
        prompt_text = Path(args.prompt_file).read_text(encoding="utf-8")
    elif args.prompt_text:
        prompt_text = args.prompt_text
    else:
        prompt_text = sys.stdin.read()

    if not prompt_text.strip():
        print("Error: prompt content is empty.", file=sys.stderr)
        return 1

    spec_text = ""
    if args.spec_file:
        spec_text = Path(args.spec_file).read_text(encoding="utf-8")

    tasks_text = ""
    if args.tasks_file:
        tasks_text = Path(args.tasks_file).read_text(encoding="utf-8")

    now = datetime.now(timezone.utc)
    ts = now.strftime("%Y%m%d-%H%M%S")
    entry_id = f"{ts}_{slugify(args.title)}"
    record = {
        "id": entry_id,
        "title": args.title,
        "app_type": args.type,
        "provider": args.provider,
        "created_at": now.isoformat(),
        "tags": [t.strip() for t in (args.tags or "").split(",") if t.strip()],
        "prompt": prompt_text,
        "spec": spec_text,
        "tasks": tasks_text,
    }
    out_file = store / f"{entry_id}.json"
    out_file.write_text(json.dumps(record, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({"saved": True, "id": entry_id, "path": str(out_file)}, ensure_ascii=False))
    return 0


def cmd_list(args: argparse.Namespace) -> int:
    store = get_store_dir(args.store_dir)
    entries = []
    for path in sorted(store.glob("*.json"), reverse=True):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            continue
        if args.type and data.get("app_type") != args.type:
            continue
        if args.provider and data.get("provider") != args.provider:
            continue
        entries.append(
            {
                "id": data.get("id", path.stem),
                "title": data.get("title", ""),
                "app_type": data.get("app_type", ""),
                "provider": data.get("provider", ""),
                "created_at": data.get("created_at", ""),
                "tags": data.get("tags", []),
            }
        )
    print(json.dumps(entries, indent=2, ensure_ascii=False))
    return 0


def resolve_entry_path(store: Path, entry_id: str) -> Path:
    if not re.fullmatch(r"[a-zA-Z0-9_-]{1,120}", entry_id):
        raise ValueError(f"Invalid prompt ID: '{entry_id}'")
    resolved = (store / f"{entry_id}.json").resolve()
    if resolved.parent != store.resolve():
        raise ValueError(f"Path traversal blocked for ID: '{entry_id}'")
    return resolved


def cmd_get(args: argparse.Namespace) -> int:
    store = get_store_dir(args.store_dir)
    try:
        target = resolve_entry_path(store, args.id)
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    if not target.exists():
        print(f"Error: prompt '{args.id}' not found.", file=sys.stderr)
        return 1
    print(target.read_text(encoding="utf-8"))
    return 0


def cmd_export(args: argparse.Namespace) -> int:
    store = get_store_dir(args.store_dir)
    try:
        target = resolve_entry_path(store, args.id)
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    if not target.exists():
        print(f"Error: prompt '{args.id}' not found.", file=sys.stderr)
        return 1
    data = json.loads(target.read_text(encoding="utf-8"))
    out_dir = Path(args.out).expanduser()
    out_dir.mkdir(parents=True, exist_ok=True)

    exported = []
    prompt_path = out_dir / "PROMPT.md"
    prompt_path.write_text(data.get("prompt", ""), encoding="utf-8")
    exported.append(str(prompt_path))

    spec_content = data.get("spec", "").strip()
    if spec_content:
        spec_path = out_dir / "SPEC.md"
        spec_path.write_text(spec_content, encoding="utf-8")
        exported.append(str(spec_path))

    tasks_content = data.get("tasks", "").strip()
    if tasks_content:
        tasks_path = out_dir / "TASKS.md"
        tasks_path.write_text(tasks_content, encoding="utf-8")
        exported.append(str(tasks_path))

    print(json.dumps({"exported": exported, "id": args.id}, ensure_ascii=False))
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Prompt Architect local history & export manager.")
    parser.add_argument("--store-dir", help="Custom history directory (default: ~/.gemini/prompt-architect/history)")
    sub = parser.add_subparsers(dest="command", required=True)

    p_save = sub.add_parser("save", help="Save a finalized prompt to local history.")
    p_save.add_argument("--title", required=True, help="Project or prompt title")
    p_save.add_argument(
        "--type",
        default="web-app",
        help="App type or composite '+' tags (e.g. web-app, mobile-app+booking-services, desktop-app+audio-app+midi-app)",
    )
    p_save.add_argument("--provider", default="universal", help="Target provider (gemini, anthropic, openai, universal)")
    p_save.add_argument("--tags", default="", help="Comma-separated tags")
    p_save.add_argument("--prompt-file", help="Path to file containing the prompt")
    p_save.add_argument("--prompt-text", help="Inline prompt text (or pipe via stdin)")
    p_save.add_argument("--spec-file", help="Optional path to SPEC.md")
    p_save.add_argument("--tasks-file", help="Optional path to TASKS.md (Project Kit)")
    p_save.set_defaults(func=cmd_save)

    p_list = sub.add_parser("list", help="List saved prompts.")
    p_list.add_argument("--type", help="Filter by app type")
    p_list.add_argument("--provider", help="Filter by provider")
    p_list.set_defaults(func=cmd_list)

    p_get = sub.add_parser("get", help="Get full JSON record for a saved prompt.")
    p_get.add_argument("id", help="Prompt ID")
    p_get.set_defaults(func=cmd_get)

    p_exp = sub.add_parser("export", help="Export PROMPT.md (and SPEC.md if present) to a directory.")
    p_exp.add_argument("id", help="Prompt ID")
    p_exp.add_argument("--out", required=True, help="Target output directory")
    p_exp.set_defaults(func=cmd_export)

    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
