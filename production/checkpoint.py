"""Refresh the local state and evidence ledger before synchronizing a study."""
import argparse
import json
import hashlib
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("revision")
parser.add_argument("completed")
parser.add_argument("next_action")
args = parser.parse_args()
rev = args.revision
branch = "rebirth/m2-the-explorer"
def git(*arguments):
    return subprocess.check_output(["git","-C",str(root),*arguments],text=True).strip()
previous = git("rev-parse","origin/"+branch)
scene = f"assets/mote/source/M2-anatomy-{rev}.blend"
renders = sorted(str(p.relative_to(root)) for p in (root/"assets/mote/renders").glob(rev+"-*.png"))
if not (root/scene).is_file() or not renders:
    raise SystemExit("Missing editable source or render evidence")
comparison = sorted(str(p.relative_to(root)) for p in (root/"assets/mote/comparisons").glob(rev+"-*.png"))
record = {"project":"Project MOTE — M2 The Explorer","schema_version":1,"phase":1,
          "milestone":"Facial and anatomical reconstruction","active_branch":branch,
          "latest_synchronized_commit":previous,"verification_scope":"Last verified remote commit before writing this record. Resolve current remote branch head with git ls-remote.",
          "last_completed_task":args.completed,"current_unfinished_task":args.next_action,"canonical_source_asset_version":rev,
          "required_asset_locations":["references/original/M2-Rebirth.jpg",scene],
          "latest_render_locations":renders,"comparison_locations":comparison,
          "known_blockers":["Static likeness requires further sculpting and reference-matched review"],
          "astra_exit_checkpoint":False,"recommended_next_action":args.next_action}
(root/"CHECKPOINT.json").write_text(json.dumps(record,indent=2,ensure_ascii=False)+"\n")
(root/"HANDOFF.md").write_text(f"""# Resume M2 — The Explorer

Things Unimagined's M2 has a gold-edged violet hood and split embroidered cloak around a warm ivory face and luminous torso. The locked attachment is `references/original/M2-Rebirth.jpg`. The older PNG on main shows a different costume.

Phase 1, anatomical study {rev}. {args.completed}. Current authored file is `{scene}`. {args.next_action}. See VALIDATION.md for visible defects. The source and camera lights are packed inside the scene. There is no approved master, runtime export or deployed rebirth viewer. The Astra exit checkpoint remains open.

Use git clone --branch {branch} https://github.com/nativesequence/mote.git then run git lfs install --local, git lfs pull and git lfs checkout. Verify the files with sha256sum -c production/assets.sha256. The archival branch is archive/pre-rebirth-d62af84. The verified remote commit before this record was {previous}. Resolve the branch tip with git ls-remote origin refs/heads/{branch} and compare with git rev-parse HEAD. The record cannot embed its own commit hash.

Open with blender {scene}. To render the latest face use the command in ASSET_PIPELINE.md with revision {rev}. Compare the outputs listed in CHECKPOINT.json against the front crop and hero. Offline rendering is the rebirth entry point. For the historical application, run npm ci then npm run dev. Continue this study across model changes.
""")
(root/"STATE.md").write_text(f"# Phase 1, revision {rev}\n\n{args.completed}.\n\nOpen task: {args.next_action}. Signature clothing, finished body, full material development and the static gate remain outstanding.\n")
(root/"NEXT.md").write_text(f"# Next production task\n\n{args.next_action}. Edit {scene} in a new revision. Render the stored cameras with production/render.py, compare against the locked JPEG, save the new evidence and update VALIDATION.md. Advance to costume only after facial likeness and the neutral body silhouette pass.\n")
assets = sorted(p for path in ["references","assets/mote"] for p in (root/path).rglob("*") if p.is_file() and not p.name.endswith(".blend1"))
(root/"production/assets.sha256").write_text("".join(f"{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.relative_to(root)}\n" for p in assets))
