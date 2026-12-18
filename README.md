# Objective Pivot-or-Persevere Evaluation Using Leading Retention Signals (Khung đánh giá chuyển hướng (Pivot) hay kiên trì dựa trên tín hiệu giữ chân)

> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-pivot-or-persevere-framework` | **License:** MIT

- **EN:** Evaluates whether a struggling product should persevere, narrow its ICP, or pivot using cohort retention curves, Sean Ellis PMF scores, unit economics, and remaining runway.
- **VI:** **Khung đánh giá chuyển hướng (Pivot) hay kiên trì dựa trên tín hiệu giữ chân** - Đánh giá khách quan xem sản phẩm đang gặp khó nên tiếp tục kiên trì, thu hẹp tệp ICP hay chuyển hướng dựa trên đường cong giữ chân cohort, điểm PMF Sean Ellis, kinh tế đơn vị và runway.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Objective Pivot-or-Persevere Evaluation Using Leading Retention Signals** (**Khung đánh giá chuyển hướng (Pivot) hay kiên trì dựa trên tín hiệu giữ chân**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Growth has stalled for 2+ quarters despite shipping new features and marketing experiments.
- Debating whether to burn the remaining 9-12 months of runway on incremental tweaks or make a decisive pivot.
- Preparing a transparent board recommendation on product-market fit status.

**Sample Prompts (EN / VI):**
- *"Use `str-pivot-or-persevere-framework` to execute Objective Pivot-or-Persevere Evaluation Using Leading Retention Signals for my current project."*
- *"Áp dụng skill `str-pivot-or-persevere-framework` (Khung đánh giá chuyển hướng (Pivot) hay kiên trì dựa trên tín hiệu giữ chân) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Objective Pivot-or-Persevere Evaluation Using Leading Retention Signals."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Judge Product-Market Fit by flattening cohort retention and organic pull, not vanity signups or press.
- Isolate whether a small sub-segment already loves the product before discarding the entire codebase.
- Pivot with enough runway left (>= 6-9 months) to validate and reach traction on the new direction.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Cohort Retention Data** | Weekly or monthly active usage and revenue retention curves by signup cohort. |
| **PMF Survey & Churn Interviews** | Sean Ellis ('How disappointed would you be...') survey results and exit interviews. |
| **Segment Breakdown** | Retention, NPS, and payback segmented by customer size, use case, and channel. |
| **Remaining Cash Runway** | Current unrestricted cash, monthly burn, and minimum pivot execution window. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Cohort Retention Data": "<Weekly or monthly active usage and revenue reten>",
  "PMF Survey & Churn Interviews": "<Sean Ellis ('How disappointed would you be...') >",
  "Segment Breakdown": "<Retention, NPS, and payback segmented by custome>",
  "Remaining Cash Runway": "<Current unrestricted cash, monthly burn, and min>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit Cohort Retention Flattening
  - Plot Day-1/30/60/90 or Month-1/3/6/12 retention curves for the last 6 cohorts.
  - Check if the curve flattens above a viable floor (e.g., > 20-30% consumer, > 75-85% B2B) or decays steadily toward zero.

### Step 2: Hunt for Hidden Bright-Spot Segments
  - Slice retention and Sean Ellis ('Very Disappointed' >= 40%) scores by persona, industry, and feature usage.
  - Identify if one narrow ICP exhibits strong pull while other segments drag down blended averages.

### Step 3: Diagnose Root Cause (Market vs Product vs GTM)
  - Determine whether users churn due to missing core utility (product), low pain urgency (market), or wrong buyer targeting (GTM).
  - Verify whether CAC payback can ever work even with optimistic conversion improvements.

### Step 4: Compare Strategic Options Against Runway
  - Evaluate three paths: (1) Persevere & Optimize, (2) Zoom-In/Customer-Segment Pivot, or (3) Full Problem/Solution Pivot.
  - Calculate cash needed to reach the next fundable proof point under each option.

### Step 5: Commit to Decision and 60-Day Validation Plan
  - Write a clear decision memo with explicit 60-day validation milestones and kill criteria.
  - Communicate the rationale candidly to the team and board to maintain alignment.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Sean Ellis PMF Benchmark: >= 40% of active users respond 'Very Disappointed' if the product disappeared.
- Minimum Pivot Runway Rule: Initiate pivot assessment when remaining runway hits 9 months (never wait until < 3 months).
- Retention Curve Test: Asymptote > 0 across 3+ consecutive cohorts indicates a viable core wedge.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Confusing top-of-funnel paid growth with Product-Market Fit while Month-3 retention is near zero.
- [!] Executing a 'feature-bloat persevere' for 12 months instead of confronting a weak core value proposition.
- [!] Waiting until 2 months of cash remain before admitting a pivot is needed.

### Verification Checklist
- [ ] Segmented cohort retention and PMF survey diagnostic
- [ ] Root-cause classification (Market vs Product vs GTM)
- [ ] Options matrix (Persevere vs Narrow-ICP vs Full Pivot) with runway math
- [ ] 60-day validation sprint plan with pre-committed kill criteria

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/str-pivot-or-persevere-framework.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\str-pivot-or-persevere-framework` (Windows) or `~/.gemini/config/plugins/str-pivot-or-persevere-framework` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/str-pivot-or-persevere-framework/` into `.agents/skills/str-pivot-or-persevere-framework` or `.claude/skills/str-pivot-or-persevere-framework`.

### Repository Layout / Cấu trúc tệp
```text
str-pivot-or-persevere-framework/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/str-pivot-or-persevere-framework/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
