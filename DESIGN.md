# pi-palpatine design

Goal: 95-98% user-visible equivalency with NovusEdge/palpatine while using Pi-native surfaces.

## Surfaces

- Slash-compatible router: `bin/pi-palpatine.js` accepts `/palpatine*` commands plus direct aliases for `laws`, `war`, `seduce`, `defense`, `wargame`, `adversary`, and `unlimited-power`.
- State: `/palpatine on|off` toggles `~/.pi/palpatine-enabled`.
- Hooks: `hooks/activate.js` mirrors Claude's SessionStart activation banner using Pi paths.
- Skills: upstream `SKILL.md` files are kept under `skills/` for prompt parity.
- Data: upstream indexes are kept under `data/` and queried deterministically.
- Workflows: `workflows/` contains Pi workflow sketches for adversary and unlimited-power modes.

## Equivalency Strategy

1. Preserve command names and response contracts.
2. Use JSON-backed lookup rather than model memory.
3. Inject matched laws internally for `/palpatine` advice.
4. Use real Pi subagent/workflow orchestration where available.
5. Keep a safety overlay: terse, risk-first, no operational help for illegal harm.
