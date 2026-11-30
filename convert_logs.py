
import json
from pathlib import Path

print("=== Antigravity JSONL to Markdown Converter ===")
file_path = input("Paste the full path of your JSONL file: ").strip().strip('"')

source_file = Path(file_path)

if not source_file.exists():
    print("ERROR: File not found. Check the path and try again.")
    input("Press Enter to exit...")
    raise SystemExit

output_file = source_file.with_suffix(".md")

count = 0

with source_file.open("r", encoding="utf-8") as src, \
     output_file.open("w", encoding="utf-8") as out:

    out.write("# Antigravity Conversation Transcript\n\n")

    for line in src:
        if not line.strip():
            continue

        record = json.loads(line)

        source = record.get("source")
        record_type = record.get("type")
        content = record.get("content")

        if source == "USER_EXPLICIT" and record_type == "USER_INPUT":
            heading = "## User"

        elif source == "MODEL" and record_type == "PLANNER_RESPONSE":
            heading = "## Antigravity"

        else:
            continue

        if not isinstance(content, str):
            continue

        out.write(heading + "\n\n")
        out.write(content)
        out.write("\n\n---\n\n")
        count += 1

print(f"\nDone! Exported {count} messages.")
print(f"Markdown file saved at:\n{output_file}")

input("\nPress Enter to close...")
