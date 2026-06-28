# pi-palpatine Recon

## Scope
- Reviewed `/Users/davidus-tranus/pi-palpatine` as a Pi-native compatibility layer for upstream `NovusEdge/palpatine`.
- The local directory is not a git checkout (`git status` fails with `fatal: not a git repository`), so local history/remotes are unavailable.
- Upstream comparison used a fresh shallow clone of `https://github.com/NovusEdge/palpatine` at `3467a17`.

## Architecture
- Package is a small CommonJS Node CLI/plugin package with one npm script: `npm test` -> `node tests/smoke.js`; binary entry is `pi-palpatine` -> `bin/pi-palpatine.js`. See `package.json:11`, `package.json:12`, `package.json:26`.
- Core router and business logic live in `lib/palpatine.js`; it loads JSON reference data from `data/`, caches parsed indexes, manages always-on state at `~/.pi/palpatine-enabled`, builds bounded prompts, and optionally executes injected workflow runtimes. See `lib/palpatine.js:5`, `lib/palpatine.js:14`, `lib/palpatine.js:16`, `lib/palpatine.js:381`.
- CLI wrapper is intentionally thin: `bin/pi-palpatine.js` imports `route`, awaits async results, stringifies object outputs, writes stdout, and sets nonzero exit on errors. See `bin/pi-palpatine.js:2`, `bin/pi-palpatine.js:8`.
- Pi extension is TypeScript and shells out to the Node CLI with a 10s timeout and 64KiB output cap, then sends the generated prompt/result into Pi as a user message. See `extensions/palpatine.ts:10`, `extensions/palpatine.ts:11`, `extensions/palpatine.ts:29`, `extensions/palpatine.ts:74`.
- Hook integration is a session-start command configured in `hooks/hooks.json` that runs `hooks/activate.js`; activation prints a banner only when the state file exists. See `hooks/hooks.json:1`, `hooks/activate.js:6`, `hooks/activate.js:10`.
- Workflow sketches in `workflows/adversary-board.mjs` and `workflows/unlimited-power.mjs` duplicate the runtime-capable logic for hosts that provide `agent` and `parallel`; the library also provides fallback prompt builders when no trusted workflow runtime is injected. See `lib/palpatine.js:285`, `lib/palpatine.js:307`, `lib/palpatine.js:327`, `lib/palpatine.js:334`.
- Static prompt/skill content lives under `skills/*/SKILL.md`; data libraries live under `data/law_index.json`, `data/war_index.json`, and `data/seduction_index.json`.

## Public Surfaces
- npm binary: `pi-palpatine`, exported from `package.json:12`.
- CLI/slash-compatible commands routed by `lib/palpatine.js:381`: `/palpatine`, `/palpatine:laws`, `/palpatine:war`, `/palpatine:seduce`, `/palpatine:defense`, `/palpatine:wargame`, `/palpatine:adversary`, `/palpatine:unlimited-power`, plus direct aliases `laws`, `war`, `seduce`, `defense`, `wargame`, `adversary`, `unlimited-power`. See `lib/palpatine.js:385` through `lib/palpatine.js:396`.
- Pi plugin manifest lists the same slash commands and extension/hook paths. See `.pi-plugin/plugin.json:1`.
- Node module exports include `route`, lookup functions, state toggles, prompt helpers, and workflow runners. See `lib/palpatine.js:400`.
- Pi extension registers each command with descriptions and delegates to `runRouter`. See `extensions/palpatine.ts:99`, `extensions/palpatine.ts:106`.
- Always-on state surface: `/palpatine on|off` writes/removes `~/.pi/palpatine-enabled`, and session-start hook observes that file. See `lib/palpatine.js:34`, `lib/palpatine.js:40`, `README.md:70`.

## Test Coverage
- Coverage is a single smoke test file using Node `assert`; no test framework dependency. See `tests/smoke.js:1`, `tests/smoke.js:28`.
- Covered: lookup behavior, prompt routing, always-on state isolation, production ignoring `PALPATINE_STATE_FILE`, prompt injection/data-block containment, input capping, adversary runtime execution and invalid players, unlimited-power stop condition/plans/verifier/replan handling, async CLI workflow output, activation hook state isolation, extension timeout behavior, and README/package host-runtime wording. See representative tests at `tests/smoke.js:41`, `tests/smoke.js:53`, `tests/smoke.js:80`, `tests/smoke.js:96`, `tests/smoke.js:118`, `tests/smoke.js:198`.
- Validation run: `npm test` passed; output ended with `smoke tests passed`.
- Gaps: no TypeScript compile/typecheck for `extensions/palpatine.ts`; no direct tests that load/register the extension inside a real Pi host; no tests importing/running `workflows/*.mjs` directly; no JSON schema validation of `data/*.json` beyond exercised lookups; no CI metadata present in this local tree.

## Docs
- `README.md` explains behavior, examples, installation, command list, always-on state, parity, host-dependent surfaces, and test command. See `README.md:44`, `README.md:55`, `README.md:79`, `README.md:108`.
- `DESIGN.md` gives a concise surface/equivalency strategy and explicitly mentions a safety overlay. See `DESIGN.md:1`.
- `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, and `LICENSE` exist.
- Skill docs are extensive and mostly upstream-compatible, but still include Claude Code-specific language in places, especially `skills/adversary/SKILL.md` references to "Claude Code Agent Patterns" while this is a Pi plugin.

## Upstream Comparison
- Upstream `NovusEdge/palpatine` at `3467a17` is a Claude-oriented plugin with `.claude-plugin/plugin.json`, root-level `law_index.json`, `war_index.json`, `seduction_index.json`, hooks including `hooks/match-laws.js`, and the same skill set.
- Local repo adapts this into Pi surfaces: `.pi-plugin/plugin.json`, `package.json`, `bin/pi-palpatine.js`, `lib/palpatine.js`, `extensions/palpatine.ts`, `data/` directory, tests, and `workflows/*.mjs` are local/Pi additions.
- Local repo appears to preserve upstream skill files and reference libraries conceptually, while moving indexes under `data/` and adding deterministic lookup/routing/workflow behavior.
- Upstream has GitHub/community metadata (`.github/` templates and marketplace metadata) not present locally; local has `DESIGN.md`, `plan.md`, `progress.md`, and `context.md` not present upstream.
- One upstream-specific artifact is absent locally: `hooks/match-laws.js`; local matching is implemented in `lib/palpatine.js` (`matchedLaws`) instead. See `lib/palpatine.js:155`.

## Findings
- medium: `extensions/palpatine.ts:18` - `splitArgs` passes the entire argument string as one argv item, so shell-like quoting is not honored. The core router rejoins argv, so current behavior mostly works for text prompts, but this is surprising for a CLI-compatible surface and may diverge if future commands need structured args/options.
- medium: `extensions/palpatine.ts:29` - the Pi extension can only call the CLI fallback path; it never injects `workflowRuntime`, so `/palpatine:adversary` and `/palpatine:unlimited-power` registered in the extension return bounded prompts rather than executing workflows. README documents this as host-dependent, but the command descriptions still say "Executes only when Pi provides..." without an implemented bridge in this extension.
- medium: `workflows/adversary-board.mjs` and `workflows/unlimited-power.mjs` - workflow implementations duplicate substantial logic from `lib/palpatine.js`. This creates drift risk because smoke tests exercise the library runtime paths, not direct workflow modules.
- low: `skills/adversary/SKILL.md` - documentation still says "Claude Code Agent Patterns", which is confusing in a Pi-native package and weakens the parity/adaptation story.
- low: `package.json:23` - `@earendil-works/pi-coding-agent` is only a peer dependency and there is no dev dependency or typecheck script, so `extensions/palpatine.ts` can regress type compatibility without local validation.
- low: repository root includes operational artifacts `plan.md`, `progress.md`, and an existing `context.md`; if this is intended as a distributable plugin, these look like agent/run artifacts rather than product docs.

## Residual Risks
- Could not use local git history because the target directory is not a git repository.
- Network upstream comparison was shallow and file-list oriented; I did not perform a full semantic diff of every upstream skill/data line.
- Tests pass locally, but validation does not prove behavior in a real Pi plugin loader/session runtime.
