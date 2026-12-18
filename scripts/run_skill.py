#!/usr/bin/env python3
"""Python runner and input validator for str-pivot-or-persevere-framework."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "392",
  "slug": "str-pivot-or-persevere-framework",
  "title": "Objective Pivot-or-Persevere Evaluation Using Leading Retention Signals",
  "description": "Evaluates whether a struggling product should persevere, narrow its ICP, or pivot using cohort retention curves, Sean Ellis PMF scores, unit economics, and remaining runway.",
  "category": "Startup, SaaS & Business Finance",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Cohort Retention Data",
      "detail": "Weekly or monthly active usage and revenue retention curves by signup cohort."
    },
    {
      "field": "PMF Survey & Churn Interviews",
      "detail": "Sean Ellis ('How disappointed would you be...') survey results and exit interviews."
    },
    {
      "field": "Segment Breakdown",
      "detail": "Retention, NPS, and payback segmented by customer size, use case, and channel."
    },
    {
      "field": "Remaining Cash Runway",
      "detail": "Current unrestricted cash, monthly burn, and minimum pivot execution window."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit Cohort Retention Flattening",
      "actions": [
        "Plot Day-1/30/60/90 or Month-1/3/6/12 retention curves for the last 6 cohorts.",
        "Check if the curve flattens above a viable floor (e.g., > 20-30% consumer, > 75-85% B2B) or decays steadily toward zero."
      ]
    },
    {
      "stepTitle": "Hunt for Hidden Bright-Spot Segments",
      "actions": [
        "Slice retention and Sean Ellis ('Very Disappointed' >= 40%) scores by persona, industry, and feature usage.",
        "Identify if one narrow ICP exhibits strong pull while other segments drag down blended averages."
      ]
    },
    {
      "stepTitle": "Diagnose Root Cause (Market vs Product vs GTM)",
      "actions": [
        "Determine whether users churn due to missing core utility (product), low pain urgency (market), or wrong buyer targeting (GTM).",
        "Verify whether CAC payback can ever work even with optimistic conversion improvements."
      ]
    },
    {
      "stepTitle": "Compare Strategic Options Against Runway",
      "actions": [
        "Evaluate three paths: (1) Persevere & Optimize, (2) Zoom-In/Customer-Segment Pivot, or (3) Full Problem/Solution Pivot.",
        "Calculate cash needed to reach the next fundable proof point under each option."
      ]
    },
    {
      "stepTitle": "Commit to Decision and 60-Day Validation Plan",
      "actions": [
        "Write a clear decision memo with explicit 60-day validation milestones and kill criteria.",
        "Communicate the rationale candidly to the team and board to maintain alignment."
      ]
    }
  ],
  "rules": [
    "Sean Ellis PMF Benchmark: >= 40% of active users respond 'Very Disappointed' if the product disappeared.",
    "Minimum Pivot Runway Rule: Initiate pivot assessment when remaining runway hits 9 months (never wait until < 3 months).",
    "Retention Curve Test: Asymptote > 0 across 3+ consecutive cohorts indicates a viable core wedge."
  ],
  "pitfalls": [
    "Confusing top-of-funnel paid growth with Product-Market Fit while Month-3 retention is near zero.",
    "Executing a 'feature-bloat persevere' for 12 months instead of confronting a weak core value proposition.",
    "Waiting until 2 months of cash remain before admitting a pivot is needed."
  ],
  "checklist": [
    "Segmented cohort retention and PMF survey diagnostic",
    "Root-cause classification (Market vs Product vs GTM)",
    "Options matrix (Persevere vs Narrow-ICP vs Full Pivot) with runway math",
    "60-day validation sprint plan with pre-committed kill criteria"
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
