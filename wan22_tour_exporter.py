"""Generate a cloud-GPU Wan2.2 Image-to-Video batch manifest from building floor/room specs.

Note: Wan2.2-TI2V-5B requires >=24 GB VRAM and Wan2.2-I2V-A14B requires >=80 GB VRAM per
Wan2.2-main/README.md. Run the generated commands on a cloud GPU with downloaded model weights
and real property photographs (`--image`) so architectural room layout stays faithful.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
DATA_JS = APP_DIR / "data" / "properties.js"
OUT_MANIFEST = APP_DIR / "wan22_cloud_manifest.json"


def load_properties_via_node() -> list[dict]:
    """Evaluate data/properties.js cleanly using Node (zero regex fragility)."""
    js_code = (
        f"import({DATA_JS.as_uri()!r}).then(m => process.stdout.write(JSON.stringify(m.PROPERTIES)))"
    )
    res = subprocess.run(["node", "--input-type=module", "-e", js_code], capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def build_manifest(properties: list[dict], *, task: str = "ti2v-5B", ckpt_dir: str = "./Wan2.2-TI2V-5B") -> list[dict]:
    if task not in ("ti2v-5B", "i2v-A14B"):
        raise ValueError(f"Unsupported task {task!r}; expected ti2v-5B or i2v-A14B")
    size = "1280*704" if task == "ti2v-5B" else "1280*720"
    offload = "--offload_model True --convert_model_dtype --t5_cpu" if task == "ti2v-5B" else "--offload_model True --convert_model_dtype"

    jobs: list[dict] = []
    for prop in properties:
        for fl in prop["floors"]:
            for unit in fl["units"]:
                for rm in unit["rooms"]:
                    slug = re.sub(r"[^a-z0-9_]+", "_", f"{prop['id']}_{fl['id']}_{unit['id']}_{rm['id']}".lower())
                    img_path = f"./site_photos/{prop['id']}/{slug}.jpg"
                    prompt = (
                        f"Photorealistic architectural interior walkthrough inside {rm['name']} ({rm['dimsFt']}) "
                        f"on {fl['label']} (+{fl['elevationFt']} ft) of {prop['name']} in {prop['city']}, "
                        f"featuring {', '.join(rm.get('fixtures', []))}. Smooth stabilized camera pan toward "
                        f"the {rm['windowDir']} window showing {rm['viewTitle']}."
                    )
                    cmd = (
                        f"python generate.py --task {task} --size {size} --ckpt_dir {ckpt_dir} "
                        f"{offload} --image {img_path} --prompt \"{prompt}\""
                    )
                    jobs.append({
                        "property_id": prop["id"],
                        "floor": fl["label"],
                        "unit": unit["name"],
                        "room": rm["name"],
                        "window_dir": rm["windowDir"],
                        "view_title": rm["viewTitle"],
                        "expected_input_photo": img_path,
                        "cloud_command": cmd,
                    })
    return jobs


def self_test() -> None:
    props = load_properties_via_node()
    assert len(props) >= 2, "Expected >=2 sample properties"
    m5 = build_manifest(props, task="ti2v-5B", ckpt_dir="./Wan2.2-TI2V-5B")
    m14 = build_manifest(props, task="i2v-A14B", ckpt_dir="./Wan2.2-I2V-A14B")
    assert len(m5) > 20 and len(m5) == len(m14)
    assert all("--size 1280*704" in j["cloud_command"] and "--image " in j["cloud_command"] for j in m5)
    assert all("--size 1280*720" in j["cloud_command"] for j in m14)
    print(f"SELF-TEST OK: {len(props)} properties, {len(m5)} room camera jobs validated.")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--task", default="ti2v-5B", choices=("ti2v-5B", "i2v-A14B"))
    ap.add_argument("--ckpt-dir", default="./Wan2.2-TI2V-5B")
    ap.add_argument("--out", type=Path, default=OUT_MANIFEST)
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()

    if args.self_test:
        self_test()
        return 0

    props = load_properties_via_node()
    manifest = build_manifest(props, task=args.task, ckpt_dir=args.ckpt_dir)
    args.out.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {len(manifest)} Wan2.2 cloud render jobs -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
