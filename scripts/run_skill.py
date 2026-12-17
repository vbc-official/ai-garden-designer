#!/usr/bin/env python3
"""Python CLI runner for ai-garden-designer."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "slug": "ai-garden-designer",
  "title": "AI Garden Designer - Plan balcony, courtyard, and backyard gardens by sunlight, climate zone, soil, and care schedule | Thiết kế ban công và sân vườn theo hướng nắng, khí hậu, bố cục cây trồng và lịch chăm sóc",
  "description": "Plan balcony, courtyard, and backyard gardens by sunlight, climate zone, soil, and care schedule. Thiết kế ban công và sân vườn theo hướng nắng, khí hậu, bố cục cây trồng và lịch chăm sóc. Target: Homeowners, Urban Gardeners / Chủ nhà, Người trồng cây ban công.",
  "prompts": [
    "Thiết kế mới ban công hoặc sân vườn (New Balcony & Yard Layout): Khi người dùng muốn bố trí cây xanh cho ban công chung cư, sân thượng, khoảng sân nhỏ hoặc góc giếng trời",
    "Chọn cây theo hướng nắng & khí hậu (Sun & Climate Plant Selection): Khi cần danh sách cây chịu nắng gắt hướng Tây, cây ưa bóng râm hoặc cây phù hợp khí hậu nhiệt đới gió mùa / ôn đới",
    "Lập lịch chăm sóc & tưới tiêu (Care & Maintenance Calendar): Khi người dùng hay quên tưới, cây hay bị úng/cháy lá hoặc cần lịch bón phân theo mùa"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
