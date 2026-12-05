# MCP Tool Contracts — WINARA 10.7

Status: proposed interface contract only. No generation tool is exposed by the current diagnostic server.

## Design principles

1. One tool has one clear job; avoid overlapping tools that cause repeated analysis or contradictory outputs.
2. Tools accept short, flexible product input. Do not force a long questionnaire.
3. The orchestration layer decides the next stage; users can also request a specific stage directly.
4. The same canonical 10.7 engine must serve web and MCP adapters.
5. Never imply that an MCP tool call itself loads or enforces the complete master prompt in the client model.
6. Until engine integration and access control are tested, expose diagnostics only.

## Proposed tool set

### 1. `winara_analyze_product`
Purpose: product intake, product intelligence, Smart Research decision, target-buyer insight and initial opportunities.

Input:
- `product_name?`: string
- `product_description?`: string
- `product_url?`: URL
- `product_image_reference?`: string/reference supplied by the client
- `platforms?`: array of supported platform names
- `creator_context?`: short optional context

Rules:
- At least one usable product input is required.
- Do not ask for information already supplied.
- Research when available and material; distinguish verified facts, seller claims and assumptions.
- Ask no more than one decisive follow-up question.
- Return concise product understanding, likely buyer motivations, unknowns and recommended next step.

### 2. `winara_build_strategy`
Purpose: 3M strategy, buyer insight, differentiated angles, editorial selection and hooks.

Input:
- `product_context`: structured result/reference from product analysis
- `goal?`: idea | angles | hooks | full_strategy
- `hook_count?`: integer
- `previous_angles?`: optional list
- `creator_preferences?`: optional short text

Rules:
- Respect exact hook-count policy from master Section 6.
- Never treat paraphrases or rhetorical changes as new angles.
- Return a manageable shortlist and one recommended direction when user has not chosen.
- Do not produce scripts unless explicitly requested.

### 3. `winara_create_script`
Purpose: turn a selected angle into a natural, ready-to-speak affiliate script using the Human Script Execution addendum.

Input:
- `product_context`: structured product facts/context
- `selected_angle`: selected strategy/angle
- `format?`: one_take | voice_over | text_only | demo
- `duration_seconds?`: integer
- `tone?`: optional style direction
- `cta_goal?`: optional action goal

Rules:
- Include one strongest hook in the script opening; do not add a separate hook list unless requested.
- Give a clear reason to buy.
- Preserve spoken naturalness and factual accuracy.
- Do not invent personal experience, product performance or testimonials.
- Do not add long visual directions when the user only requests script text.

### 4. `winara_create_publish_package`
Purpose: create only the requested supporting assets: visual direction, text overlay, CTA, captions and hashtags.

Input:
- `script_or_content`: approved script/content
- `platforms`: one or more supported platforms
- `include_visual_direction?`: boolean
- `include_captions?`: boolean
- `include_hashtags?`: boolean

Rules:
- Platform-specific adaptation, not blind copy-paste.
- Captions are created only when requested or when a complete package is selected.
- Avoid duplicate platform captions with only minor wording changes.

### 5. `winara_evaluate_content`
Purpose: objective content/script evaluation, targeted revision suggestions, or metric-based performance analysis.

Input:
- `content`: text to evaluate
- `mode`: evaluate | revise | performance_analysis
- `metrics?`: optional structured performance data
- `revision_goal?`: optional instruction

Rules:
- Evaluation alone must not silently rewrite the content.
- Revision must preserve strong parts and change only what needs improvement.
- Performance analysis must separate observed data from hypotheses.

## Cross-tool data contract

Product context should carry:
- product identity and input provenance;
- verified facts;
- seller/manufacturer claims;
- assumptions and unknowns;
- source references and retrieval timestamp when research is used;
- buyer insight hypotheses;
- platform constraints;
- strategy-core version.

Do not store personal or sensitive data unless strictly required. Do not include API keys, tokens, or private buyer credentials in tool inputs or outputs.

## Error behavior

- Missing non-critical information: proceed with explicit limits.
- One material unknown blocks correctness: return one concise clarification request.
- Unsupported platform/format: explain limitation and offer closest supported format.
- Strategy runtime unavailable: return a clear unavailable error; never fabricate a completed result.

## Release gate

These contracts become implementation requirements only after Product Intake and Human Script Execution addenda are audited against the canonical source and the regression suite is defined.