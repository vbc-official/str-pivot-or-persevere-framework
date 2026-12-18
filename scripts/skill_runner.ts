import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
