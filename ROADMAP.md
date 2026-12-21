# Roadmap

## 0.2.0-rc.2

- Compare the public zero-price chat catalog with the [December snapshot](docs/free-models.md).
- Report provider transport failures separately and keep each selected model's
  verification independent after a provider 429.
- Keep managed OpenCode at 2.0.18. Revisit 2.6.6 after an authenticated text and
  Codex file task pass. No installer profiles were added in this revision.

## 0.2.0-rc.1 delivered scope

- [x] Authenticated local OpenCode v2 runtime and Chat/Responses transport
- [x] Official plugin relay of actual Codex tool schemas/calls/results
- [x] Native message history, namespaces, custom tool input and call identities
- [x] Real Codex file/command/follow-up/repair workflows on Space Bunny Free
- [x] Live denied approval, cancellation, timeout and recovery checks
- [x] Negative Nemotron receipts retained; experimental status is explicit
- [x] Independent Router/LiteLLM/forwarder protocol rehearsal with mock upstream
- [x] Reversible multi-model preparation and direct prepared startup; no live settings overwritten
- [x] English/Chinese documentation, MIT license, prior-art review and CI
- [x] Offline tarball installation and installed five-model CLI checks in cross-platform CI

## Follow-up: tool visibility

- [x] Official plugin removal of internal registrations and context schemas
- [x] HTTP request tool-name checks with sanitized A/B/A receipts
- [x] Full real-Codex Space Bunny hidden-tool workflow receipt
- [ ] Repeated hidden-tool workflow reliability and failure diagnosis
- [ ] Upstream-supported path for Nemotron hidden-tool requests (currently 403)

## Remaining product work

- [x] Complete client-alias workflows on Nemotron, MiMo, LongCat, Big Pickle and Bunny
- [x] Native apply_patch alias with real Codex create/edit/denial and diff-event checks against a fake model
- [ ] Per-model native patch selection/quality regression and graphical Desktop diff acceptance
- [x] Exact-scenario validation for full and focused multi-model suites, including native patch checks
- [ ] Broader repeated-task reliability beyond the small acceptance fixture
- [x] Export-only Desktop plan and five-route isolated Router/catalog validation
- [ ] Live Desktop picker migration and UI acceptance, coordinated with the user
- [x] Multiple exact models checked with independent real-client receipts
- [ ] Repeated full suites for every supported model and diagnostics for Lightning
- [ ] Long-context/multimodal validation and per-model maximum capability evidence
- [x] Preallocated session identity and cleanup after a committed creation reply is lost
- [x] Durable session intents before creation; retain ambiguous/failed cleanup through stop and crash
- [x] Explicit ownership-aware recovery for stopped/absent runtimes, exact sessions and absent intents
- [x] Real-runtime late creation after cleanup, followed by driver SIGKILL and absent-owner recovery
- [ ] Broader crash timing: live orphan runtime, spawn-recording window and interruption during recovery
- [ ] Stronger isolation of third-party plugins/MCP beyond trusted local configuration
- [x] Incremental native visible-text events, explicit failure semantics and real-client regression
- [x] Owner authorized experimental public release; complete desktop acceptance remains deferred

The experimental project is not a universal or unlimited free API gateway. Windows,
multi-user hosting, automatic key/account routing and quota circumvention are
outside the current scope. See [verification](docs/verification.md) for the exact
model boundary and [acceptance contract](docs/native-codex-target.md) for the goal.
