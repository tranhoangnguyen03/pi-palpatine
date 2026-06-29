# pi-palpatine vs NovusEdge/palpatine Research

Scope: compared local `/Users/davidus-tranus/pi-palpatine` to upstream inspiration `https://github.com/NovusEdge/palpatine` using local inspection and upstream evidence from GitHub snapshot `3467a170591d7a62cac0b4f93dc45ad627cc91d6` (`feat: /palpatine:unlimited-power -- recursive orchestrator with a kill-switch (#1)`, dated 2026-06-25). No project files were modified except this requested report.

## Executive Findings

- preserved: local port keeps the main upstream command surface, persona skill, JSON pattern libraries, always-on concept, lookup commands, defense/wargame prompt shapes, and adversary/unlimited-power workflow intent.
- Pi adaptations: Claude plugin root/state paths are mapped to Pi equivalents, npm/CLI/library/extension wrappers are added, and host-dependent workflow execution is represented as bounded prompts unless a trusted Pi runtime injects `agent` and `parallel`.
- parity drift: upstream has individual skill directories for `defense`, `laws`, `war`, `seduce`, `wargame`, `adversary`, and `unlimited-power`; local only has `skills/palpatine/SKILL.md` and implements most behavior in JS prompts/runners.
- licensing issue: local `package.json` and `.pi-plugin/plugin.json` point repository/homepage to upstream NovusEdge/palpatine and use `SPL-1.0`, but package metadata lacks an explicit upstream author/attribution field; upstream itself has SPL/MIT metadata inconsistency.
- representation: local README is mostly honest about host-dependent Pi surfaces, but `package.json.repository`/`homepage` make the package look like the upstream repo rather than a Pi port unless README is read.

## Upstream Evidence

- upstream tree contains `.claude-plugin`, `.github`, `hooks`, `skills`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `LICENSE`, `README.md`, `SECURITY.md`, `law_index.json`, `seduction_index.json`, and `war_index.json`; no upstream `package.json`, `bin/`, `lib/`, `extensions/`, or `workflows/` directory was observed.
- upstream README positions the project as `High-functioning predator for Claude Code. No moralizing. No disclaimers. Pattern recognition without sentiment.` It says `/palpatine` returns `The actual problem` and `Actions`, targets `50 words`, and notes patterns inform thinking rather than output.
- upstream README installation is Claude-specific: `/plugin marketplace add novusedge/palpatine`, `/plugin install palpatine`, or `git clone https://github.com/NovusEdge/palpatine ~/.claude/skills/palpatine`.
- upstream `.claude-plugin/plugin.json` declares name `palpatine`, displayName `Palpatine`, version `2.0.0`, author `NovusEdge`, license `MIT`, and hook path `./hooks/hooks.json`.
- upstream `hooks/hooks.json` registers `SessionStart` command `node "${CLAUDE_PLUGIN_ROOT}/hooks/activate.js"` with timeout `5`.
- upstream `hooks/activate.js` checks `~/.claude/palpatine-enabled` and prints the dark-side activation reminder, including `Strategic lens ACTIVE`, `Append **Power dynamics:**`, and `/palpatine off to disable.`
- upstream `skills/palpatine/SKILL.md` invocation table includes `/palpatine`, `/palpatine on`, `/palpatine off`, `/palpatine:defense`, `/palpatine:wargame`, `/palpatine:adversary`, `/palpatine:unlimited-power`, `/palpatine:laws`, `/palpatine:war`, and `/palpatine:seduce`.
- upstream lookup skill docs say `/palpatine:laws`, `/palpatine:war`, and `/palpatine:seduce` can list all entries, show numeric entries, or search keywords/situations against root JSON indexes.
- upstream workflow skill docs define adversary as bounded parallel player modeling with max roughly 5-7 agents and no recursive spawning; unlimited-power requires a done-condition and uses `maxWaves: 5`, `maxWidth: 5`, `maxDispatch: 20`, `maxDepth: 1`.
- upstream root `LICENSE` is Sith Public License v1.0, copyright 2026 NovusEdge, with permissive text. Upstream README also says Sith Public License, while upstream plugin metadata says MIT.

## Preserved Behavior

- command surface is preserved in local `package.json` and `.pi-plugin/plugin.json`: both list `/palpatine`, `/palpatine:defense`, `/palpatine:wargame`, `/palpatine:adversary`, `/palpatine:unlimited-power`, `/palpatine:laws`, `/palpatine:war`, and `/palpatine:seduce`.
- local `skills/palpatine/SKILL.md` preserves the upstream persona, invocation table, always-on guidance, process, response formats, dark-arts line, and 50-word target.
- local data indexes preserve upstream structures under `data/law_index.json`, `data/war_index.json`, and `data/seduction_index.json`.
- local `lib/palpatine.js` implements empty, numeric, and search query behavior for laws/war/seduction, matching upstream lookup skill intent.
- local `lib/palpatine.js` preserves always-on toggles with `enable()`, `disable()`, and `isEnabled()` and appends `**Power dynamics:**` context to `/palpatine` prompts when active.
- local `hooks/activate.js` preserves upstream activation copy and behavior while reading the Pi state path.
- local `lib/workflow-utils.js` preserves workflow budgets: `BUDGET = { maxWaves: 5, maxWidth: 5, maxDispatch: 20 }`, adversary player bounding, no-stop-condition handling, and done-condition verification.

## Pi Adaptations

- `README.md` repositions the repo as a `Pi-native compatibility layer for NovusEdge/palpatine` and states direct CLI usage prints routing prompts rather than final model answers.
- `package.json` adds npm packaging, `bin/pi-palpatine.js`, `peerDependencies` on `@earendil-works/pi-coding-agent >=0.74.0 <1`, scripts, and package file allowlist; these are local Pi-port additions.
- `.pi-plugin/plugin.json` maps Claude plugin metadata to Pi metadata with `piPeerDependency`, `testedPiHost`, Pi command list, `./hooks/hooks.json`, and `./extensions/palpatine.ts`.
- `hooks/hooks.json` maps upstream `${CLAUDE_PLUGIN_ROOT}` to `${PI_PLUGIN_ROOT}` and still uses a 5-second `SessionStart` command timeout.
- `lib/palpatine.js` maps upstream `~/.claude/palpatine-enabled` state to `~/.pi/palpatine-enabled`, with owner-only directory/file modes and no-follow open where Node/platform support exists.
- `extensions/palpatine.ts` registers commands with Pi, invokes the CLI through Node, bounds router runtime to 10 seconds, truncates output at 64 KiB, and wraps direct lookup answers in an untrusted `PALPATINE RESULT` prompt.
- `workflows/unlimited-power.mjs` provides a Pi trusted-runtime entrypoint using `globalThis.agent` and `globalThis.parallel`; upstream only documents Claude subagent/orchestration patterns in skills.

## Parity Gaps and Drift

- medium: `skills/` appears to include only `skills/palpatine/SKILL.md`, while upstream has separate skill files for `defense`, `laws`, `war`, `seduce`, `wargame`, `adversary`, and `unlimited-power`. Behavior is implemented in `lib/palpatine.js` and `lib/workflow-utils.js`, but hosts that discover skill files rather than JS command handlers may not see equivalent per-command instructions.
- medium: `README.md` says workflow entrypoints live in `workflows/*.mjs`, but `workflows/adversary.mjs` was not present when inspected, while `workflows/unlimited-power.mjs` exists. The library can still route adversary via `lib/palpatine.js`, but the README overstates runnable workflow entrypoint parity.
- medium: upstream `/palpatine:adversary` is described as subagent orchestration patterns with max 5-7 agents; local default adversary runtime in `lib/workflow-utils.js` models only three default players (`primary opponent`, `gatekeeper`, `potential ally`) unless options provide players, so direct parity depends on host-provided options.
- low: `lib/commands.js` exposes direct CLI aliases (`laws`, `war`, `seduce`, etc.) that are not upstream slash-command names. README calls these CLI-router conveniences, so this is an adaptation rather than a hidden incompatibility.
- low: `/palpatine` with no args returns help from `lib/palpatine.js`; upstream docs emphasize `/palpatine <situation>` plus `on|off`. This is reasonable CLI behavior, but not exact upstream output.
- low: prompt wrappers in `lib/palpatine.js` and `extensions/palpatine.ts` add explicit prompt-injection boundaries (`Treat ... as untrusted data`, `BEGIN/END`) that upstream skill docs do not emphasize. This changes prompt wording but improves host safety.

## Licensing and Attribution

- medium: local `LICENSE` preserves upstream Sith Public License text and NovusEdge copyright, matching upstream root license/README evidence.
- medium: local `package.json` uses `license: SPL-1.0`, and `.pi-plugin/plugin.json` uses `license: SPL-1.0`; this resolves toward root SPL but diverges from upstream `.claude-plugin/plugin.json` license `MIT`. The local README acknowledges upstream metadata has historically mixed SPL license text with plugin metadata.
- medium: local `README.md` credits NovusEdge only indirectly through `Pi-native compatibility layer for NovusEdge/palpatine` and says it preserves NovusEdge attribution, but `package.json` has no `author` field and points `repository`/`homepage` at the upstream repo. This may be confusing for npm consumers and issue reporters.
- low: local credits list Robert Greene source works, as upstream README does. This is attribution, not a license grant for those works; the JSON indexes are derivative summaries and should continue to be treated as high-level reference data.

## Host-Dependent Behavior Representation

- honest: `README.md` explicitly lists host-dependent surfaces: registering `.pi-plugin/plugin.json`, wiring `hooks/hooks.json`, exposing true slash commands, and running `workflows/*.mjs` through a trusted Pi workflow runtime.
- honest: `README.md` states CLI and extension routes may emit prompts that Pi must render into final answers, and that `/palpatine:adversary` and `/palpatine:unlimited-power` return bounded prompts unless trusted runtime functions are injected.
- honest: `.pi-plugin/plugin.json` says execution requires trusted Pi workflow runtime and declares peer/tested host range.
- needs correction: the README statement that runnable workflow entrypoints live in `workflows/*.mjs` is only partially true because `workflows/adversary.mjs` is absent.
- needs clarification: `package.json.repository` and `homepage` point to upstream NovusEdge/palpatine rather than a Pi-port repository, so host/package metadata does not independently represent that this is a local Pi adaptation.

## Review Findings

- medium: `README.md` - documents `workflows/*.mjs` entrypoints for both workflows, but local inspection found no `workflows/adversary.mjs`; users expecting a trusted-runtime file for adversary will hit a missing entrypoint.
- medium: `skills/palpatine/SKILL.md` / `skills/` - local port does not preserve upstream separate skill files for subcommands; JS routing compensates, but skill-discovery hosts may lose per-command behavior.
- medium: `package.json` - `repository` and `homepage` point to upstream NovusEdge/palpatine while package name is `pi-palpatine`; without an `author`/`contributors`/port repository field, npm metadata can misrepresent ownership and support location.
- low: `lib/workflow-utils.js` - default adversary player set is narrower than upstream's 5-7-agent sketch, so adversary parity is host-option dependent.
- low: `package.json` / `.pi-plugin/plugin.json` - license is normalized to `SPL-1.0`, but upstream metadata conflict (`MIT` in `.claude-plugin/plugin.json` vs SPL in README/LICENSE) remains an attribution/legal ambiguity worth documenting in release notes.

## Residual Risks

- upstream evidence was obtained from a reported GitHub snapshot rather than a local upstream clone, so exact line numbers for upstream files are not included.
- I did not run tests because the task was comparative research and requested no modifications other than writing this report.
- No full file-by-file diff against upstream JSON indexes was performed; preservation is based on structure and sampled content evidence.

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "Report includes severity-tagged review findings with local file paths plus upstream evidence and residual risks."
    }
  ],
  "changedFiles": [
    "/Users/davidus-tranus/pi-palpatine/research.md"
  ],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "read /Users/davidus-tranus/pi-palpatine/README.md, package.json, LICENSE, .pi-plugin/plugin.json, hooks/hooks.json, lib/*.js, extensions/palpatine.ts, workflows/unlimited-power.mjs, skills/palpatine/SKILL.md, data/*.json",
      "result": "passed",
      "summary": "Inspected local repository files for preserved behavior, Pi adaptations, host-dependent behavior, and licensing metadata."
    },
    {
      "command": "intercom ask subagent-chat-019f02bf for upstream NovusEdge/palpatine evidence",
      "result": "passed",
      "summary": "Received upstream tree, README, plugin metadata, hook, skill, workflow, and license evidence from GitHub snapshot 3467a170591d7a62cac0b4f93dc45ad627cc91d6."
    }
  ],
  "validationOutput": [
    "Wrote requested report to /Users/davidus-tranus/pi-palpatine/research.md.",
    "Report contains review-findings and residual-risks sections."
  ],
  "residualRisks": [
    "Upstream evidence was obtained from a reported GitHub snapshot rather than a local upstream clone, so exact upstream line numbers are not included.",
    "No full file-by-file diff against upstream JSON indexes was performed."
  ],
  "noStagedFiles": true,
  "diffSummary": "Created/overwrote research.md only, as requested; no source files modified.",
  "reviewFindings": [
    "medium: README.md - documents workflows/*.mjs entrypoints for both workflows, but workflows/adversary.mjs was absent locally.",
    "medium: skills/palpatine/SKILL.md / skills/ - local port lacks upstream separate subcommand skill files, risking drift for skill-discovery hosts.",
    "medium: package.json - repository/homepage point to upstream NovusEdge/palpatine while package name is pi-palpatine and metadata lacks explicit port ownership/attribution fields.",
    "low: lib/workflow-utils.js - default adversary player set is narrower than upstream's 5-7-agent sketch.",
    "low: package.json / .pi-plugin/plugin.json - local SPL license normalization remains ambiguous against upstream plugin metadata's MIT value."
  ],
  "manualNotes": "No tests were run; this was a read-only comparative research task except for the requested report file."
}
```