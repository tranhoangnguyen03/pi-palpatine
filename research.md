# pi-palpatine vs NovusEdge/palpatine Research

## Scope

Compared local repo `/Users/davidus-tranus/pi-palpatine` against upstream inspiration `https://github.com/NovusEdge/palpatine` using local file inspection and upstream metadata/content research. No project source files were modified; this report is the only intended write.

## Prioritized Findings

- medium: `README.md:98` and `LICENSE:1` preserve the upstream SPL license text, but upstream plugin metadata declares `MIT` while local plugin metadata declares `SPL-1.0`, creating a parity and attribution/licensing ambiguity. Upstream evidence: `.claude-plugin/plugin.json:9` says `license: MIT`; upstream `README.md:3` and upstream `LICENSE` say Sith Public License. Local evidence: `.pi-plugin/plugin.json:15` says `SPL-1.0`, `package.json:25` says `SPL-1.0`, and `LICENSE:4` keeps `Copyright (c) 2026 NovusEdge`. Impact: consumers get inconsistent license signals versus upstream, and the package may appear to relicense upstream-derived content without explaining the upstream metadata conflict.

- medium: Local repo omits upstream repository governance/security surfaces from the root distribution. Upstream root includes `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, and `SECURITY.md`; local files inspected do not include those surfaces. Local `README.md:87` claims parity for command, skill, data, always-on, and workflow surfaces, but does not disclose omission of governance/security docs. Impact: lower operational parity for users who expect upstream contribution/security channels, especially if this is published as a plugin/package.

- medium: Always-on behavior is only partially equivalent because upstream claims the enabled lens flags dynamics in relevant conversations without explicit invocation, while local implementation depends on Pi host hook wiring and prompt routing. Upstream evidence: `README.md:53`-`README.md:57` documents `/palpatine on/off`, and `hooks/activate.js:8`-`hooks/activate.js:16` prints active instructions when `~/.claude/palpatine-enabled` exists. Local evidence: `hooks/hooks.json:6` uses `${PI_PLUGIN_ROOT}/hooks/activate.js`, `hooks/activate.js:7` checks `~/.pi/palpatine-enabled`, and `README.md:89` lists hook registration as host-dependent. Impact: direct CLI parity exists for state toggles, but user-visible always-on behavior is not guaranteed unless Pi registers SessionStart hooks and expands `${PI_PLUGIN_ROOT}` correctly.

- low: User-visible command parity is intentionally adapted rather than exact: local slash commands route through a Node CLI and often return prompts for Pi to render, whereas upstream Claude skills describe direct skill execution. Upstream evidence: `skills/palpatine/SKILL.md:69`-`skills/palpatine/SKILL.md:82` lists the command surface; local evidence: `.pi-plugin/plugin.json:7`-`.pi-plugin/plugin.json:16` registers the same slash-compatible commands, `lib/commands.js:1`-`lib/commands.js:48` defines aliases, and `README.md:12` says direct CLI usage prints the routing prompt rather than the final model answer. Impact: behavior differs for CLI users and for hosts lacking extension/runtime support, but the divergence is disclosed.

- low: Workflow surfaces are present but host-runtime execution is intentionally bounded and not equivalent to upstream Claude subagent execution. Upstream `skills/unlimited-power/SKILL.md` describes recursive subagent waves with a done-condition and budget; local `lib/palpatine.js:358`-`lib/palpatine.js:495` implements an injected-runtime path and otherwise returns a prompt, while `README.md:41`-`README.md:43` discloses that workflow commands emit prompts unless a trusted Pi runtime injects `agent` and `parallel`. Impact: parity is adequate for prompt/sketch compatibility, but users expecting automatic orchestration from slash commands may see only a prompt.

- low: The local package correctly moves Claude-specific paths to Pi-specific paths, but the behavior is therefore intentionally non-portable with upstream state/data instructions. Upstream uses `${CLAUDE_PLUGIN_ROOT}` and `~/.claude/palpatine-enabled`; local `skills/laws/SKILL.md:22` uses `${PI_PLUGIN_ROOT}/data/law_index.json`, `skills/palpatine/SKILL.md:88` uses `~/.pi/palpatine-enabled`, and `lib/palpatine.js:8` sets the default state file under `~/.pi`. Impact: this is expected for Pi-native operation, but it is a deliberate divergence from upstream documentation and should remain clearly documented.

## Parity Assessment

- Commands: The local plugin exposes upstream's main command set: `/palpatine`, `/palpatine:defense`, `/palpatine:wargame`, `/palpatine:adversary`, `/palpatine:unlimited-power`, `/palpatine:laws`, `/palpatine:war`, and `/palpatine:seduce` in `.pi-plugin/plugin.json:7`-`.pi-plugin/plugin.json:16`. `lib/commands.js:1`-`lib/commands.js:48` adds direct aliases such as `laws`, `war`, and `seduce` for CLI convenience.

- Skills: Local `skills/palpatine/SKILL.md:69`-`skills/palpatine/SKILL.md:82` preserves the upstream invocation table with Pi-specific state paths. Lookup skill files use local `data/` paths, e.g. `skills/laws/SKILL.md:20`-`skills/laws/SKILL.md:29`.

- Data indexes: Local router expects upstream-shaped JSON indexes in `data/law_index.json`, `data/war_index.json`, and `data/seduction_index.json` via `lib/palpatine.js:18`-`lib/palpatine.js:28`, and lookup handlers expect `laws`, `strategies`, `seducer_types`, and `phases` keys in `lib/palpatine.js:117`, `lib/palpatine.js:137`, and `lib/palpatine.js:157`.

- Always-on: Local state and hook are Pi-native: `lib/palpatine.js:9` sets `~/.pi/palpatine-enabled`, `lib/palpatine.js:36`-`lib/palpatine.js:50` safely enables/disables state, and `hooks/activate.js:7`-`hooks/activate.js:16` emits the active lens instruction.

- Workflows: Local has both prompt fallback and optional injected runtime execution. `lib/palpatine.js:358`-`lib/palpatine.js:400` covers adversary; `lib/palpatine.js:420`-`lib/palpatine.js:495` covers unlimited-power with max waves/width/dispatch, timeout, verifier, and terminal statuses.

## Intentional Divergences

- Claude plugin metadata is replaced by Pi metadata: upstream `.claude-plugin/plugin.json` becomes local `.pi-plugin/plugin.json`, with Pi peer dependency fields at `.pi-plugin/plugin.json:17`-`.pi-plugin/plugin.json:18`.

- State path changes from `~/.claude/palpatine-enabled` upstream to `~/.pi/palpatine-enabled` locally, documented in `README.md:77` and implemented in `lib/palpatine.js:9`.

- Hook environment changes from `${CLAUDE_PLUGIN_ROOT}` upstream to `${PI_PLUGIN_ROOT}` locally in `hooks/hooks.json:6`.

- Local direct CLI returns routing prompts for model-rendered modes, documented in `README.md:12`, while deterministic lookup commands return direct text from `lib/palpatine.js:116`-`lib/palpatine.js:180`.

- Local workflow execution requires a trusted host-injected runtime, documented in `README.md:41`-`README.md:43`, instead of assuming Claude Code subagent mechanics.

## Missing Or Reduced Surfaces

- Missing root governance docs from upstream: `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, and `SECURITY.md` were present upstream but not found in the local repo during inspection.

- Marketplace install parity is intentionally absent: upstream README documents Claude plugin marketplace install commands, while local `README.md:35`-`README.md:39` documents `npm link`, CLI smoke tests, and Pi plugin registration.

- True slash-command execution is host-dependent: local `README.md:89`-`README.md:92` lists plugin loader registration, SessionStart hook wiring, slash command exposure, and workflow runtime as host-dependent surfaces.

## Licensing And Attribution

- Local credits are present in `README.md:98`-`README.md:103` and credit Robert Greene-derived pattern libraries.

- Local `LICENSE:4` preserves `Copyright (c) 2026 NovusEdge`, which is good attribution to upstream origin.

- The unresolved issue is license metadata consistency: upstream has an internal conflict (`MIT` in plugin metadata, SPL in README/LICENSE), and local resolves it to SPL without documenting why. If published, add a note explaining that upstream source license text is SPL despite the upstream plugin metadata saying MIT, or align metadata with upstream after legal/product review.

## User-Visible Behavior

- Lookup commands should be mostly direct and deterministic: `/palpatine:laws`, `/palpatine:war`, and `/palpatine:seduce` are marked `directAnswer: true` in `lib/commands.js:36`-`lib/commands.js:48`, and extension wrapping preserves exact output through `extensions/palpatine.ts:124`-`extensions/palpatine.ts:132`.

- Advice/defense/wargame commands are prompt-routing surfaces: `mainAdvice`, `defensePrompt`, and `wargamePrompt` in `lib/palpatine.js:191`-`lib/palpatine.js:230` instruct Pi to produce final answers and treat user blocks as untrusted data.

- Extension execution is robustly bounded: `extensions/palpatine.ts:12`-`extensions/palpatine.ts:15` sets a 10s router timeout and 64 KiB output cap, and `extensions/palpatine.ts:80`-`extensions/palpatine.ts:118` terminates long-running CLI calls.

- Direct CLI users will not see upstream-style final advice for model-rendered modes; they see the prompt that should be sent to Pi, as disclosed in `README.md:12`.

## Residual Risks

- Upstream was researched from current GitHub `main`; if upstream changes after this run, line references and parity conclusions may drift.

- Exact byte-for-byte equality of JSON indexes and skill files was not attested here; the assessment verifies surface shape and local router expectations, not full content diff.

- Pi host behavior could not be validated without a live Pi plugin loader/runtime, so hook expansion, slash registration, and injected workflow execution remain host-dependent.

- License conclusions are not legal advice; the upstream MIT-vs-SPL conflict should be resolved by maintainers before distribution.

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "Concrete prioritized findings include severities and file references such as README.md:98, LICENSE:1, .pi-plugin/plugin.json:15, package.json:25, hooks/hooks.json:6, hooks/activate.js:7, lib/palpatine.js:358, and extensions/palpatine.ts:124."
    }
  ],
  "changedFiles": [
    "research.md"
  ],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "read package.json, README.md, .pi-plugin/plugin.json, lib/palpatine.js, lib/commands.js, extensions/palpatine.ts, LICENSE, bin/pi-palpatine.js, hooks/activate.js, hooks/hooks.json, skills/palpatine/SKILL.md, skills/laws/SKILL.md, skills/unlimited-power/SKILL.md",
      "result": "passed",
      "summary": "Inspected local files read-only using file reads."
    },
    {
      "command": "intercom upstream research requests",
      "result": "passed",
      "summary": "Collected upstream file tree, command surfaces, plugin metadata, hooks, license conflict, and line references from helper sessions."
    }
  ],
  "validationOutput": [
    "Research report written to /Users/davidus-tranus/pi-palpatine/research.md as requested.",
    "No tests were run because the task was comparative research and requested no source modifications."
  ],
  "residualRisks": [
    "Upstream GitHub main may change after this run, causing line-reference drift.",
    "No byte-for-byte diff of all upstream JSON/skill content was performed.",
    "Pi host plugin loader and workflow runtime behavior were not executed in this environment.",
    "License assessment is not legal advice; upstream MIT-vs-SPL metadata conflict remains unresolved."
  ],
  "noStagedFiles": true,
  "diffSummary": "Added research.md only; no project source files modified.",
  "reviewFindings": [
    "medium: README.md:98 / LICENSE:1 / .pi-plugin/plugin.json:15 - local SPL metadata diverges from upstream plugin metadata MIT while preserving upstream SPL license text, creating licensing ambiguity.",
    "medium: repository root - upstream CODE_OF_CONDUCT.md, CONTRIBUTING.md, and SECURITY.md are absent locally.",
    "medium: hooks/hooks.json:6 / hooks/activate.js:7 / README.md:89 - always-on parity depends on Pi host hook registration and PI_PLUGIN_ROOT expansion.",
    "low: README.md:12 / lib/commands.js:1 - local CLI often emits prompts rather than upstream-style final model answers.",
    "low: lib/palpatine.js:358 / lib/palpatine.js:420 - workflow execution requires an injected trusted runtime and otherwise falls back to prompts."
  ],
  "manualNotes": "The report intentionally treats Pi-specific path/runtime changes as disclosed divergences rather than defects unless they affect user-visible parity."
}
```
