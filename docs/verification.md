# Verification and model support

## 0.2.0-rc.2

[December 21 results](free-models.md) cover the signed-in text checks on
OpenCode 2.0.18 and 2.6.6. No live task passed. The [local HTTP fixture](receipts/provider-errors-20261221.json) exercised
seven failures on both runtimes in text and native-tools mode, with JSON and
streaming responses. It never contacted an inference provider.

To repeat the local check with the managed binary, set `OPENCODE_BIN` and run
`node scripts/provider-error-runtime-check.mjs --live-runtime native-tools`.
Use `text` for the other mode. To check an isolated official binary, point
`OPENCODE_BIN` to it and append its expected version, e.g. `2.6.6`.
This check alone cannot qualify a runtime upgrade.

## Evidence from 0.2.0-rc.1 and earlier

## October 17 catalog and new-model check

The [current model catalog](free-models.md) supersedes the October 1 discovery
list. Nemotron 3 Ultra is absent from the current API and needs revalidation;
its existing profile and historical evidence remain available.

Fresh no-login GLM 5.3 Flash Free and DeepSeek V4.1 Flash Free probes on official
OpenCode 2.0.18 failed at text, before file-tool verification. Neither receives
an installer profile. See the [sanitized receipt](receipts/free-models-probe-20261017.json)
for the route and repeat check. These failures do not diagnose provider access
or certify a different runtime/account. Existing successful tests below remain
source-specific historical evidence.

## Current release gate

The simple desktop installer remains incomplete. See [release-readiness.json](release-readiness.json).
The 2026-09-30 source adds Muse preparation, a read-only prerequisite doctor,
and recursive tool-schema repair inside the native bridge. Direct official-runtime
Muse image plus recursive namespace-tool input passed, without Router code.
The latest completed local unit suite has 222 tests. This does not replace the pending
clean-machine desktop and full workflow acceptance gates.

On 2026-09-30, the unified installer completed a real macOS LaunchAgent and
real Router catalog lifecycle in isolated client state: install, repeat, uninstall,
reinstall and recovery after an injected post-health failure. The local token and
adopted native source file survived. [Receipt](receipts/desktop-lifecycle.json).
No model inference, Router service restart, signed-in GPT or actual Desktop picker
was tested in that lifecycle run. It reuses a downloaded pinned Router; it does
not certify the full first-time Router setup or a clean operating system.

Muse's [near-capacity test](muse-capacity.md) and [image test](images.md) apply
to the described exact routes and source revisions. Big Pickle's new installer
profile uses the catalog's 200k context / 160k input rather than a local 1M override.

## Historical support matrix (source-specific, not current release certification)

All new alias suites below used the same runtime source digest
`e0c3f0b79b53bbf2ead5992d2441511b2ccac1c7265021f1036b62e3e9944298`.
Each complete suite has seven gates: creation, same-thread follow-up, repair,
approval denial, cancellation, deadline and recovery. These are small fixtures,
not a production success-rate estimate or full GPT feature parity.

| Exact model / route | Evidence | Current status |
|---|---|---|
| `opencode/nemotron-3-ultra-free`, client aliases | Two consecutive complete suites, plus a focused repair | Passed this text/tool workflow scope |
| `opencode/space-bunny-free`, client aliases | Complete suite; earlier guarded/hidden suites also passed | Passed this text/tool workflow scope |
| `opencode/mimo-v2.6-flash-free`, client aliases | Complete suite and focused repair | Passed this text/tool workflow scope |
| `opencode/longcat-2.5-preview-free`, client aliases | Complete suite and focused repair | Passed this text/tool workflow scope |
| `opencode/big-pickle`, client aliases | Complete suite | Passed this text/tool workflow scope |
| `opencode/nemotron-3.5-lightning-free`, client aliases | Repair reached client calls but timed out without fixing the fixture | Experimental; failed workflow gate |
| `opencode/ling-3.0-flash-fin-free` | Suite failed; separate short diagnostic reported provider HTTP 400, endpoint unavailable | Unavailable in this run |
| `opencode/jev-1.13-free` | Absent from default runtime inventory; explicit temporary registration succeeded, but text generation returned provider HTTP 500 | Not verified; upstream failure |
| `opencode/deepseek-v4-flash-free` | Absent from runtime inventory; repair failed before a client command | Not verified; do not confuse with paid/Go DeepSeek routes |
| `opencode/muse-spark-1.3-contributor-free` | See newer image/capacity and standalone schema tests above | Ten-scenario frozen-source suite passed; see the newer full receipt below |
| Attached user images | Muse only; see newer evidence above | Implemented and tested |
| Image tool results | Muse: actual Codex `view_image` call and completed answer; see [receipt](receipts/muse-tool-image.json) | Verified targeted workflow |
| Audio/PDF/video, hosted search, adjustable reasoning | Explicitly rejected | Unsupported |

[Client-alias semantics](client-aliases.md) explain why file aliases show command
execution instead of a native patch diff. Original supplied Codex tools remain
available. All actions still execute in Codex under client permissions.

The [initialized runtime inventory](receipts/free-model-runtime-inventory.json)
contained eight free-labelled/zero-cost candidates. It differed from both the
public Zen API list and models.dev. Model listing is not an access guarantee;
the bridge does not provide accounts, unlimited access or quota circumvention.

## Real client method

`node scripts/native-acceptance.mjs --live` starts the installed official OpenCode
runtime, an isolated bridge, and a real Codex app-server with ephemeral threads.
It uses fresh markers and temporary files, checks generated files independently,
re-runs the repaired test, refuses approvals, interrupts a live turn, injects a
short deadline, and verifies a subsequent turn completes. Tool actions run in the
Codex workspace. Original OpenCode workspace executors remain blocked; optional
alias names transfer back to the client instead.

Use `BRIDGE_INTERNAL_TOOLS=client-aliases` and set `BRIDGE_TEST_MODEL` to an
exact model ID from the table for the new workflow evidence. The default guarded
mode does not include alias translation.
`BRIDGE_TOOL_TRANSPORT=codemode` opts into the experimental dispatcher.
OpenCode 2.0.18 / Codex 0.157.1 / Node 24.4.1 / macOS were exercised live.
The 32k catalog value is an acceptance-test budget, not the provider's maximum.

## Receipts and negative evidence

Sanitized receipts are under [receipts/](receipts/). They contain model/runtime
versions, checks, timing and failure messages, not keys, prompts, raw tool output
or personal workspace paths. Later receipts include a source digest. Early
receipts do not identify every intermediate uncommitted revision; they are
exploratory history, not an exact release-build certificate.

- [Multi-model complete suites: Bunny, Nemotron, MiMo](receipts/alias-full-matrix/matrix.json).
- [Additional suites: LongCat, Big Pickle and failed Ling](receipts/alias-extra-full-matrix/matrix.json).
- [Initial repair screen including unsuccessful models](receipts/free-model-repairs/matrix.json).
- [First complete Nemotron alias suite](receipts/nemotron-alias-suite.json).
- [Earlier read/shell-only alias failure](receipts/nemotron-alias-repair.json).
- [Jev explicit registration diagnostic](receipts/jev-explicit-registration.json).
- [Ling endpoint diagnostic](receipts/ling-endpoint-diagnostic.json).
- [Space Bunny release-candidate suite with source digest](receipts/space-bunny-rc-suite.json).
- [Space Bunny first complete suite](receipts/space-bunny-first-suite.json).
- [Nemotron initial suite](receipts/nemotron-initial-suite.json).
- [Nemotron corrective suite](receipts/nemotron-corrective-suite.json).
- [Nemotron native-history repair failure](receipts/nemotron-native-history-repair.json).
- [Nemotron Code Mode repair timeout](receipts/nemotron-codemode-repair.json).
- [Isolated Router protocol rehearsal](receipts/router-rehearsal.json).

Different revisions and prompts must not be pooled into a model benchmark or a
claimed production success rate. The original plain-text v0.1 smoke and first
native feasibility probes remain described in [development history](native-tool-progress.md).

## Offline and integration checks

The transport milestone is commit `9f2a02e`; its source digest matches the new
live receipts. Subsequent multi-model preparation changes only configuration
artifact generation and the CLI, not the model transport. The final local suite
has 55 tests, including catalog/default/allowlist alignment, duplicate refusal,
argument injection and client-alias execution boundaries.

`npm run check` and `npm test` cover authentication, SSE/event identities,
cancellation/cleanup, schema validation, native message history, runtime guards,
bounded corrective retry and reversible preparation. CI runs on macOS/Linux and
Node 22/24; live model tests are deliberately not part of CI.

The optional `scripts/router-rehearsal.mjs --router-root /installed/codex-router`
uses generated credentials and a mock upstream through the actual Router,
LiteLLM gateway and API forwarder. It confirms original native catalog entries
remain intact, upstream model mapping, namespace/call identity, reasoning fields,
and removal of temporary state. It does not execute a Desktop GUI turn or prove
that a live menu has been migrated.

## Native streaming follow-up

Native streaming now uses the official live event API, with final snapshot
reconciliation and chronological message queries. Space Bunny passed a complete
real Codex suite on the streaming implementation. The first event implementation
had a reader shutdown timeout; explicit reader cancellation was then tested with
successive Responses and Chat requests. See [streaming evidence](native-streaming.md)
for revision-specific receipts and the limits of each test. Nemotron Code Mode
repair was also repeated on this source: two commands ran, then internal-tool
selection caused failure; no broader compatibility upgrade is claimed.

## Hidden internal tools follow-up

The bridge now offers opt-in `BRIDGE_INTERNAL_TOOLS=hidden`. The actual outgoing
HTTP tool list was checked in a guarded/hidden/guarded comparison. Nemotron
returned 200/403/200; Space Bunny returned 200/200/200 with correct client calls.
Space Bunny also passed two consecutive complete hidden-tool Codex suites. A prior development
run had a follow-up failure; reliability remains under investigation.
See [implementation and evidence](tool-surface.md). This replaces the earlier
assumption that removing the internal surface requires an upstream API change:
the official plugin API can remove it, but model access restrictions remain.

## Release boundary

The private candidate now has complete real-client evidence for five exact
models, rather than only a control model. The new behavior is opt-in; historical
guarded/hidden/Code Mode failures remain in the receipt set. Multi-model results
do not upgrade untested modalities, long context, provider availability, UI
integration or all future runtime versions.

Remaining release work includes broader tasks and repetitions, human-readable
file-edit UI parity, live Desktop picker acceptance and crash-recovery hardening.
No public release, account sharing, live-router restart or active Desktop-model
migration has occurred.


## Prepared startup and lost creation reply

The next implementation adds `serve-prepared` and preallocated session IDs.
[Real prepared startup](receipts/prepared-startup.json) passed two start/stop
cycles, exact five-model listing, rejection of missing/inherited wrong tokens,
second-instance isolation and removal after stop. No model generation was sent.
Its receipt hashes source and CLI files; it predates the session-ID change, which
does not change prepared startup.

[HTTP fault injection](receipts/session-cleanup-probe.json) used official OpenCode
2.0.18, accepted the client-selected ID, deliberately dropped the committed
creation response, and verified deletion of that exact session while preserving
an unrelated control. No model prompt was sent. Unit tests cover mismatched IDs
and disconnection paths. Persistent process-crash recovery remains incomplete.

A [new Nemotron full-suite attempt](receipts/nemotron-preallocated-session-suite.json)
was stopped by upstream access/quota rejection at generation time. Cancel/deadline
checks passed, but this is **not** a passing full model regression for the new
source. The earlier five-model success remains tied to its recorded revision.
The updated harness now stops a suite on access/quota denial, records its exact
HTTP status when available, and stops the remaining model matrix after HTTP 429.
It does not rotate identities or retry quota failures.

Local syntax checks and 59 offline tests pass at this milestone. See
[operations](operations.md) for reproducible commands and exact limits.


## Five-model Desktop integration preview

`prepare-router` exports a reviewable additions-only provider/model plan and a
combined menu preview. In the current local snapshot it preserved 53 entries and
added five. Unit tests check identity conflicts, original-file preservation and
absence of the bridge token in every output artifact. There were 61 offline tests at that milestone. [The five-route rehearsal](receipts/router-five-model-rehearsal.json)
validated the exported entries in the real installed Router stack against a mock
upstream, including completed call identity/namespace/arguments and real Codex
catalog parsing. It also verifies the source documents remain unchanged.

Actual live registration, service refresh, application restart and graphical
picker acceptance are still pending. The export must be revalidated against its
source hashes before applying. See [Desktop integration](desktop-integration.md).


## CLI installation regression

The CLI validates the complete command before configuration or filesystem
operations. Four subprocess regressions fail against the CLI from `a347585`
and pass with the strict parser: unknown/missing/duplicate arguments; preserving
a preparation when an unsupported `--dry-run` is supplied to removal; exact
multi-model selection with equals syntax/options before the path; and help with
no token creation or runtime launch. These use temporary directories only.

Syntax checks and all 65 offline tests passed at that milestone. This improves installation
behavior; it adds no new evidence of provider availability or graphical picker
activation.


## Durable session intents

Syntax checks and all 69 offline tests passed at the durable-intent milestone. The new tests verify intent
persistence before creation, refusal to call upstream on journal-write failure,
retention on failed deletion or ambiguous creation, and readable exact identity
after a separate process is killed with SIGKILL. The latter uses a fake upstream;
it proves persistence, not automatic recovery of a real model task.

[The official-runtime fault probe](receipts/session-journal-probe.json) dropped a
committed creation reply and verified exact target deletion, preservation of an
unrelated session, and retention of the ambiguous intent through runtime stop.
[Prepared startup](receipts/prepared-startup-journal.json) still passed two cycles,
second-instance isolation and removal after clean stop. Both use OpenCode 2.0.18
and send zero model generation requests. They record source hashes separately
from the older model-generation receipts. Automatic recovery replay and ownership
verification remain unimplemented; see [operations](operations.md).


## Explicit ownership-aware recovery

`recover-prepared` now uses version-2 intents and per-runtime ownership records.
All 76 offline tests pass, including rejection of possibly live/reused PIDs,
identity/location mismatches, legacy records, symlinked intents, recovery locks
and unconfirmed deletion. Unknown files remain intact after session cleanup.

[The real recovery CLI probe](receipts/recovery-probe.json) uses OpenCode 2.0.18
without generation. It creates an owned session, an already-absent intent and an
unrelated control; stops the original runtime; runs the new CLI; then starts a
fresh verifier runtime. Both intended IDs are absent, the unrelated session is
preserved, and the preparation is removable. The receipt hashes source plus CLI.
This exercises confirmed-stop recovery, not arbitrary crash timing or a real
model request committing late. Forced-process termination persistence has separate
unit evidence; full crash/recovery timing coverage remains open.

[The same-source prepared startup regression](receipts/prepared-startup-recovery.json)
also passes two normal cycles, second-instance isolation and clean removal with
all five configured model routes. This startup check sends no generation calls.


## Creation after cleanup and abrupt driver exit

[The deterministic crash probe](receipts/crash-recovery-probe.json) expands the
real-runtime evidence at the same source/CLI hash as the explicit recovery probe.
A local proxy drops creation before forwarding it, lets the bridge finish its
original interrupt/delete cleanup (DELETE returns 404), and only then commits the
staged creation into official OpenCode 2.0.18. No prompt reaches inference.

The probe stops its owned runtime child without writing a stopped ownership
record, kills the driver with SIGKILL, and verifies both recorded PIDs are absent.
The actual `recover-prepared` CLI then clears the late-created session and its
work directory. A fresh verifier runtime confirms the target is absent and an
unrelated control survives; preparation removal succeeds. Thus the evidence covers
one concrete late-commit and abrupt-driver-exit sequence, not arbitrary crash
scheduling or a live orphan runtime. Crashes during recovery and the child-spawn
ownership-recording window remain unproven. All 76 offline tests still pass.


## Native patch alias and real Codex file events

The optional client-alias mode now registers `apply_patch` when the client supplies
one compatible original custom patch tool. Patch bytes, original identity and
namespace are retained; the plugin captures the call before runtime execution.
The supplied patch format/description is included in alias guidance. Command/file
aliases retain their distinct semantics and are not converted into patches.

[The real Codex client probe](receipts/patch-client-probe.json) uses Codex 0.157.1
with a deterministic fake model and the actual plugin hook implementation. Create
and update each produce a native fileChange item with diff content and exact file
bytes; denial produces an approval request, leaves the file absent and returns the
real tool result. No commandExecution occurs. There is no provider inference, and
this is not a visual Desktop test or a live OpenCode registry/model validation.

All 79 offline tests pass, including patch alias registration/replacement,
ambiguous target rejection, byte preservation and backend custom-call identity.
The updated model-facing tool surface and preference need per-model live
regression; older five-model passes remain bound to their recorded source.


## Expanded live acceptance contract (not yet run live)

The live harness now includes patch-create, patch-update and patch-denial in the
full suite and exposes a focused `--patch-only` mode in both single-model and
matrix entrypoints. These require native file/diff events, exact bytes, no command
execution, no upstream workspace writes and respect for a single denied approval.
The default full suite therefore expands from seven to ten named scenarios.

The matrix now rejects missing/duplicate scenarios, missing named checks, wrong
modes/model identities, changed source, quota-denied receipts and mixed source
hashes. Unknown or conflicting mode flags are rejected before runtime creation.
All 83 offline tests pass, including deliberate partial-success fixtures that
must fail the verifier. No live generation was run for this harness update:
upstream access has not been confirmed restored. Existing historical generation
receipts have not been upgraded to the new contract.


## Distributable installation

`npm run test:package` creates an actual local npm tarball, installs it offline
into an isolated temporary prefix with lifecycle scripts disabled, and uses its
installed executable. It verifies help has no configuration side effects, token
permissions are private, five-model preparation preserves an existing catalog,
Router plan export remains unapplied, and removal succeeds. The package must
include the runtime/plugin/template/docs assets and contain no known local-state
filenames, credential patterns or personal paths. Pattern scanning is not an
exhaustive secret audit.

[The local candidate receipt](receipts/package-check.json) passes with no provider
requests. Its tarball checksum describes that pre-commit package snapshot, not a
published release checksum. The check now runs in CI for macOS/Linux and Node
22/24 against each checked-out commit. Local syntax checks and 83 offline tests
also pass. This verifies distribution/setup behavior, not live model access or
Desktop installation; no package or repository was published.


## Distinguishable upstream denials

Provider HTTP 401, 403 and 429 now produce separate fixed, non-sensitive messages
with the exact status in both JSON and Responses SSE failure output. The existing
machine code remains unchanged. Regression tests exercise all three statuses,
check that private provider text is absent, and confirm one upstream session per
request rather than automatic retries. All 85 offline tests and the local package
installation check pass. No new model request was made.

The old Nemotron denial receipt lacks the exact status. A read-only inspection of
available local runtime logs did not recover a matching HTTP status for that run;
it remains unclassified and must not be called proven quota exhaustion.


## Current official-runtime access control

[One Nemotron control](receipts/nemotron-official-control.json) used the same existing
identity and exact model through official OpenCode 2.0.18 session creation in Plan
mode, with no bridge client-tool plugin. The request asked for a fixed short text
reply and returned HTTP 403. No further provider requests followed this denial.
This confirms current access rejection on this specific control path and shows the
new patch alias is not necessary for that rejection. It does not retroactively
classify the older failure, prove exhausted quota, test other models, or establish
behavior of every official GUI/agent mode. A current five-model pass remains absent.


## 2026-09-29 current four-model live regression

User-authorized real Codex/OpenCode full-suite attempts ran serially on commit `04d9f52`, with identical source SHA `8d8f543c0f402110ea01c53e3b8fdda3b0c5520332a08b5ac9cfe84ee3da3da1` and no source changes during execution. Receipts: `receipts/live-four-20260929-recheck/`. These requests used the native-tools bridge with client aliases, not the existing Bunny direct API route.

- Space Bunny Free: 9/10 scenarios passed. Initial create failed when an OpenCode internal tool was selected and blocked. Follow-up, repair, command denial, native patch create/update/denial, cancel, timeout, and recovery passed. Later success does not erase the initial failure; full acceptance remains failed.
- MiMo V2.6 Flash Free, LongCat 2.5 Preview Free, and Big Pickle: each independently returned HTTP 403 on its initial create request. Remaining scenarios for that model were not run. This establishes present access rejection on the tested route, not quota exhaustion or successful current compatibility.
- No HTTP 429 was observed; a 403 for one model did not prevent independent testing of the next model. Nemotron was not retried in this cohort.
- No model achieved current full-suite acceptance in this cohort. Historical passes remain historical. No Desktop configuration or active services were changed.


## 2026-09-29 session identity regression fixed

The preceding 403 diagnosis was incomplete. Big Pickle failed with UUID-derived preallocated IDs even without the plugin, while official CLI and server-generated IDs succeeded. Native-format preallocation fixes access without changing credentials or tool guards. [Controlled diagnosis](session-id-regression.md) and [current matrix](receipts/native-id-four-models/matrix.json).

Latest results: Big Pickle 10/10, MiMo V2.6 Flash Free 10/10, LongCat 9/10 (patch-update exact content), Nemotron 9/10 (repair generation failed). All four have identical source digests and no 403. Matrix remains failed. 87 offline tests, syntax, package installation, and real-runtime crash recovery passed. Existing historical failures are retained; Desktop activation is still pending.


## Desktop summary mismatch

The earlier acceptance harness explicitly set reasoning summary to none, missing the actual Desktop global detailed preference. A real user request therefore failed with 422 before inference despite earlier passing fixtures. Added strict-by-default, explicit summary-omission policy; enabled only on the local Big Pickle service, preserving global GPT settings. 88 offline tests and syntax checks passed. Real Codex CLI through the installed Router with the existing detailed preference returned the expected greeting marker without errors. This is a real-client check, not proof of a successful user GUI turn.

The same real-client route also executed one command to read a temporary random-marker file and returned its exact contents, with no client errors. Receipt: `receipts/desktop-summary-client.json`.


## 2026-09-30 exploratory Big Pickle rerun

The [receipt](receipts/big-pickle-exploratory-20260930.json) records nine passing
scenarios and one repair-turn timeout. The repaired Python tests passed, but the
turn did not complete within the historical 180-second whole-turn budget. Source
files also changed during that run, so it does not certify a frozen release.
Later acceptance runs must use an immutable source copy. The harness now records
both per-request and whole-turn deadlines; an explicit
`BRIDGE_ACCEPTANCE_TURN_TIMEOUT_MS=300000` may allow a multi-request tool turn five
minutes without changing the production per-request timeout. The old failure is
retained; increasing a deadline does not retroactively make it pass.


## Muse frozen-source full suite, 2026-09-30

The [full receipt](receipts/muse-frozen-workflows-20260930.json) passed all ten
scenarios against the exported source at `3a096e9e011c6ba59dd760c7de036833f20b9d94`.
Source remained unchanged. Whole-turn budget was 300 seconds; individual model
requests retained the 180-second limit. Creation, follow-up, repair, command and
patch denials, native patch create/update, cancellation, forced timeout and
recovery all passed. Image checks are separate receipts. This certifies those
fixtures on that source, not clean-machine setup or general GPT equivalence.


## Big Pickle frozen-source full suite, 2026-09-30

The [full receipt](receipts/big-pickle-frozen-workflows-20260930.json) passed all ten
scenarios on the same immutable `3a096e9` source and source SHA as the Muse suite.
There were no source changes during execution. Whole-turn and per-request budgets
were 300 and 180 seconds respectively. File creation, same-thread continuation,
repair, denied commands, native patch create/update/denial, cancellation, forced
timeout and recovery all passed. The earlier exploratory timeout remains recorded.

These two full suites exercise real Codex app-server tools and official OpenCode
2.0.18, with client aliases enabled. They do not establish a clean Desktop install,
GUI picker selection, signed-in GPT preservation, reboot, upgrade, long-context
compression or general model reliability. Later installer and documentation changes
are not included in this exact source certificate; final release reconciliation
remains required. Big Pickle remains text-only.


## Independent service code releases

New desktop installations copy shipped runtime assets into a private content-addressed
release directory. The service entrypoint points there rather than at the mutable
checkout. Repeat installation verifies and retains the chosen release. Edited or
symlinked release files fail verification without being overwritten; older receipts
retain their legacy service paths pending explicit migration. Status checks verify
release integrity separately from service health. This provides the version-selection foundation for the upgrade commands described below.

[The real lifecycle receipt](receipts/desktop-release-lifecycle.json) verifies the
recorded service entrypoint uses the independent release, then repeats installation,
uninstall, reinstall and recovery from an injected health-stage failure. It preserves
the local token and adopted catalog source, and cleans up its test service. This
uses isolated client state and real macOS launchd; it does not restart the shared
Router, call models, verify a GUI picker or certify clean-machine installation.
The receipt identifies the captured code copy by its content hash.


## Health-checked upgrade, rollback and interrupted-upgrade recovery

`upgrade`, `rollback` and `recover-upgrade` now journal the original installation
before stopping its service. Upgrade selects a separately verified code release
and pinned OpenCode runtime; rollback retains both versions. New startup failure
restores the previous installation and checks its health. Recovery failure keeps
the journal for an explicit retry. Active requests block a normal upgrade. Finish
client tasks first: the health check is not an atomic ban on new requests.

The [real lifecycle test](receipts/desktop-upgrade-lifecycle.json) passed upgrade,
rollback, injected startup-check failure with automatic restoration, and injected
recovery-check failure followed by explicit recovery. Tokens, model configuration
and adopted native catalog source remained intact. The candidate differs by a
harmless source marker; this verifies service/version lifecycle, not new model
behavior or arbitrary future schema migrations. The test did not call providers
or restart the shared Router service.

The [initial negative receipt](receipts/desktop-upgrade-launchd-failure.json) records
a rapid rollback failing during macOS service bootstrap. Explicit recovery later
succeeded. The service installer now retries only launchctl's transient status 5
for a bounded interval; it never retries model generation. The later full real
lifecycle passed. A separate subprocess test kills the upgrade driver with SIGKILL
after the stopping callback and verifies journal recovery with simulated services;
it is not a real launchd crash-timing certificate.

Legacy service migration, shared Router upgrade and configuration-format migrations
remain pending. Clean-machine installation, actual Desktop selection, reboot and
post-upgrade model workflows still require their own acceptance evidence.


## Transactional model-directory changes

The Router component can now replace this installation's model selection without
removing its provider or credentials. [The isolated real-publisher receipt](receipts/router-model-update.json)
checks removing Muse, adding it again, publication-failure rollback, exact retention
of provider and credential state, an unrelated user model and the adopted native
catalog source. User-edited model entries and plan artifacts stop the operation
without overwriting those edits. Source hashes identify the tested implementation.

The test exposed an earlier rollback-check bug: when mutation failed before forward
publication, restored state was incorrectly checked against the intended new model
set. Restore now explicitly disables those forward-only checks. The regression
covers this case without depending on a prior publication attempt.

At this component milestone, service allowlist updates and a user command were
still pending. The subsequent desktop coordinator is described below. No service restart, model inference or Desktop GUI
verification occurred in this component test.


## Coordinated installed model selection

`models --models ID,ID` and `recover-models` now coordinate prepared files, the
running bridge service and Router publication with a durable original-state record.
Individual configuration files are replaced atomically; recovery recognizes mixed
before/after files after interruption and refuses unrelated user edits. The local
token, ports, code release and runtime remain selected as before.

[The real lifecycle receipt](receipts/desktop-model-selection.json) verifies Muse
removal and addition in both the running service's authenticated model inventory
and the published catalog. It also verifies repeat install keeps the selected
models, startup-check failure restores the old selection, failure after successful
publication restores both sides, and an explicit recovery succeeds after an injected
recovery failure. Token and native catalog source preservation and test-service
cleanup passed. No model inference or Desktop GUI verification occurred; shared
Router service restart was disabled for this isolated test.

The commands require independent managed code releases and owned registration
artifacts; older installation migration remains separate unfinished work. A model
inventory match verifies routing configuration, not account entitlement or task
quality. Actual Desktop selection and post-change model workflows remain required.


## Installed-client verification command

`verify --live --route bridge` uses the installed bridge service and its model catalog with a real
Codex app-server, ephemeral threads and temporary workspace files. Per model it
checks a random exact text response and independently verifies a tool-created JSON
file against data read from an input file. For a vision model it additionally sends
a locally generated PNG whose random six digits are absent from the prompt and file
name. Image understanding requires the correct final answer with no tool execution.

The command records no raw model output, prompts or credentials. It writes private
receipts identifying the selected installed code release, per-check outcomes and
redacted error categories. Account/permission/quota denial stops remaining model
checks. It does not modify the existing Desktop login or select a GUI model.

The [initial real run](receipts/installed-verification-initial-image-failure.json)
passed text and client file tasks for both primary models but failed Muse's image
assertion, so the overall result remains failed. That runner concatenated all agent
messages; the updated runner uses the protocol's final-answer phase, with legacy
unknown-phase fallback. The historical failure does not establish that commentary
concatenation caused that specific failure; no raw answer was retained.

This command checks the installed bridge directly, not the shared Router forwarding
path or actual Desktop picker. It does not substitute for full ten-scenario model
acceptance, image tool-result validation, permissions or long-context tests.


The [subsequent installed-client run](receipts/installed-client-verification.json)
passed both models' text and client-file checks and Muse's uploaded-image check.
The image answer matched all six random digits with zero tool events. The associated
[installation lifecycle run](receipts/installed-verification-lifecycle.json) also
completed its service/configuration tests and cleaned up its temporary service.
These are direct installed-bridge client results; Router forwarding and GUI selection
remain explicitly unverified. The earlier image failure is retained.


## Full installed Router path and image capability checks

`verify --live` now defaults to the registered Router route, using the protected
caller credential and the actually published model catalog. `--route bridge`
retains the direct diagnostic path. The optional test harness starts a separate
Router frontend, pinned LiteLLM gateway and API forwarder with isolated state and
ports, and uses the actual published gateway configuration. It does not restart
the user's Router or Codex app.

Two real Router runs passed both models' text/file checks but failed Muse's image
check: [first failure](receipts/router-client-verification-2026-09-30-failed.json)
and [repeated failure](receipts/router-client-verification-2026-09-30-repeated-failure.json).
The repeated failure contained no six-digit answer and indicated that the model
could not see the image. The earlier raw answers were not retained, so these
receipts do not establish where image loss or refusal occurred.

The first run also exposed upstream Router's virtual vision advertisement:
Big Pickle's catalog entry gained image input through a separate vision model.
That passing check is **not evidence of native Big Pickle vision**. Newly generated
bridge entries set `visionBridge: false`; the verifier independently uses the
installation plan's declared modalities and records any extra Router capability.
Existing installations are not silently modified by this source change.

A [subsequent real run](receipts/router-client-verification-2026-09-30-single-pass.json)
passed all text/file checks and Muse's uploaded image. A private inspection saw one
media part in the bridge's native message manifest for that image turn. Its
[service lifecycle](receipts/router-client-single-pass-lifecycle.json) passed too.
This single pass does not erase the previous failures or establish their cause.

A separate [mock-upstream protocol test](receipts/router-image-protocol-2026-09-30.json)
confirmed exact image bytes and model identity survive the Router for uploaded
images and image tool results. That older rehearsal generates a minimal gateway
configuration; it is protocol evidence, not real model/actual-publication acceptance.
Its Router dirty flag reflects an untracked installation marker; tracked source
was unchanged. The new full lifecycle test uses the actual published gateway file.

A remaining release blocker is strict unsupported-media handling: pinned upstream
Router can replace images for a text-only route with explanatory text even when
virtual vision is disabled. The bridge itself rejects unsupported media, but this
upstream behavior must be resolved before claiming lossless rejection through the
whole Desktop path. No shared user Router source was patched by these tests.

The [three-image continuation](receipts/router-client-verification-2026-09-30-three-images.json)
then passed both models' text/file checks and three successive independent random
image challenges in the same Muse client thread. Every image final answer exactly
matched six digits with no client tool events. Its [lifecycle receipt](receipts/router-client-three-images-lifecycle.json)
also passed. This validates the isolated complete route with virtual vision disabled
for these entries; it is not a causal proof for the earlier failures, a success-rate
estimate, a test of the user's existing Desktop thread, or a clean-user certification.


## Recorded strict-image Router compatibility

The installer now applies `runtime/router-compatibility.json` through an exact-file
hash check, private source backups and a durable partial-application record. Only
bridge-owned model entries opt in with `bridgeStrictImages: true`; unrelated
models retain upstream behavior. Unknown source edits are refused before source
mutation. A changed backup or ownership record also stops automated work.

The [strict-media protocol receipt](receipts/router-strict-media-protocol.json)
verifies that both the Router frontend and direct API forwarder reject Big Pickle
uploaded images and image tool results with HTTP 422, without any upstream request.
Muse's two image representations retain exact bytes through the same components.
This resolves the previous strict-rejection blocker for the tested newly managed
routes. It does not update the user's pre-existing manual route or certify all
unsupported audio/video/file transformations.

A [real-client regression](receipts/router-strict-media-client-verification.json)
through the actually published gateway configuration passed both models' text/file
checks and Muse's random uploaded image. It records compatibility ID
`strict-image-input-v1`, not unmodified upstream source. Its [lifecycle run](receipts/router-strict-media-client-lifecycle.json)
passed and removed its isolated service. A subsequent [managed lifecycle run](receipts/router-strict-managed-lifecycle.json)
exercised the additional compatibility preflight in model changes without inference.

The 155-test unit suite includes interrupted source application/resumption,
modified source/backup preservation, read-only compatibility inspection and
refreshing older model capability profiles even when the chosen IDs are unchanged.
The `models` command performs that profile refresh under its existing transaction
and rollback mechanism. Actual migration of the original manual user service and
a real older managed registration remain separate pending acceptance work.


## Router dependency preparation recovery

The installer now serializes operations for a Router destination, publishes a
protected source receipt with the downloaded checkout, and tracks dependency
worker PIDs/process groups. Preparation retries require unchanged source (or the
exact shipped compatibility change) and an absent worker. A crash cannot turn an
unknown checkout into an implicitly accepted existing installation.

The [real preparation recovery test](receipts/router-preparation-recovery.json)
downloaded the pinned source, caused an actual npm failure with a new empty cache
in offline mode, then successfully retried npm and applied compatibility without
repeating Git fetch. It deliberately intercepted desktop setup before execution,
then verified that an ordinary setup failure remained blocked. It changed no
client configuration, started no LaunchAgent and made no model request. This is
not a clean-machine or complete first-time setup certificate.

Later unit coverage also checks the pinned setup contract: exit 2 means unfinished
preflight/configuration and may retry after source/worker validation; ordinary
failure, timeout or a missing completion result does not prove rollback. Actual
setup crash recovery and final clean-user installation remain open. The 161-test
suite includes concurrent-driver exclusion, worker preservation, source-edit
refusal, dependency/compatibility continuation and the retryable setup exit.
Node preflight, installer gating and package metadata now share the documented
22.19 minimum; unsupported Node stops before dependency/configuration mutation.


## Provider error boundaries and runtime policy

An official OpenCode 2.0.18 runtime was exercised against a local HTTP fault
provider in both [text](receipts/provider-errors-text.json) and
[native-tools](receipts/provider-errors-native-tools.json) modes. Each covered
context overflow, rejected tool schema, unknown invalid request, authentication,
access and rate limit errors, with both JSON and Responses streaming requests.
All 24 requests preserved the expected safe category, omitted private fixture
text, and never sent response.completed for a failure. Each request reached the
local provider exactly once; no hidden retry or context compaction occurred.
These are real-runtime protocol tests, not real-provider inference or capacity
certification. The original [failed text-mode run](receipts/provider-errors-before.json)
is retained: it timed out at 429 because the legacy path lacked the retry hook
already present in native-tools mode.

Both modes now explicitly disable runtime auto-compaction; Codex retains control
of its conversation. Output exhaustion is classified separately from input
overflow. Unknown runtime errors remain broad and do not imply quota exhaustion.
The unit suite passed 168 tests. Desktop reconnect behavior, full context overflow
and current-release model workflows remain separate acceptance gates.


## Older owned model profile refresh

The [real managed-profile lifecycle receipt](receipts/legacy-managed-profile-lifecycle.json)
starts from profiles missing both strict-image flags, registered normally before
ownership hashes are created. The unchanged model selection is then refreshed
through the public model-change implementation. It verifies the published owned
profiles, a second no-op refresh, credential/native catalog preservation, actual
LaunchAgent health and the complete install/upgrade/rollback/model-change/removal
lifecycle. Cleanup passed and no model requests were made.

This reproduces an older **owned profile**, using current bridge code and the
pinned compatible Router. It does not migrate unowned manual services, old code
without independent releases, or user-edited profiles. Those remain separate work.

Installed verification now also asks a vision model to open a separate random
image through Codex `view_image`. A pass requires the actual imageView event for
the expected path, exact six-digit recognition and no command/file-operation
fallback. Uploaded-image recognition alone cannot pass this new check.

A subsequent [actual Router/client run](receipts/legacy-profile-router-client-failure.json)
after that profile refresh passed text and file tasks for both primary models,
then failed with stream_interrupted during Muse uploaded-image recognition.
The tool-returned-image check was not reached. Its [lifecycle record](receipts/legacy-profile-router-lifecycle-failure.json)
confirms cleanup after failure. Earlier successes do not override this negative
result; current vision reliability remains unresolved. The private optional
client diagnostic callback now retains the exact failing stage and local error
message for investigation; public receipts contain only categories and checks.


## Image failure diagnostic follow-up

The [next diagnostic run](receipts/router-image-diagnostic-failure.json) again
passed both primary models’ text/file tasks, but Muse completed its uploaded-image
turn without reading the image and failed the assertion. This differs from the
preceding stream interruption and does not prove a shared root cause. The
[lifecycle receipt](receipts/router-image-diagnostic-lifecycle.json) confirms
cleanup. The expected digits were not present in the final answer.

Runtime wire diagnostics now record counts of recognized native image parts,
inline data images and remote image URLs in message content. They exclude raw
images, URLs, text, tool arguments, schemas and credentials. This helps locate a
missing-image boundary, but counts alone neither verify byte identity nor prove
that a provider actually interpreted the image.

The [wire-instrumented follow-up](receipts/router-wire-image-stream-failure.json)
again passed text/file tasks but failed during Muse uploaded-image streaming.
[Metadata captured at failure](receipts/router-wire-image-metadata.json) shows
one inline native image part in OpenCode’s primary provider request. This rules
out complete image omission before that boundary for this request; it does not
prove byte identity, provider perception or the reason the stream ended. Cleanup
[completed](receipts/router-wire-image-stream-lifecycle.json). Service diagnostics
now distinguish fixed request_deadline, client_disconnected and request_failed_*
codes without persisting user/provider content.


## Direct-route image and gateway error isolation

The [direct prepared-bridge run](receipts/muse-direct-image-diagnostic.json)
passed Muse text/file tasks and reached a completed uploaded-image answer that
failed recognition. One inline image was present at the provider boundary; no
deadline/disconnect warning occurred. This demonstrates that failed image
recognition can also occur without Router; its root cause remains unresolved.

Separately, a [local fault fixture](receipts/gateway-terminal-error-before.json)
proved that the API forwarder preserves response.failed, but the full gateway
path converts it to untyped error data with a generic 500 code. An actual Codex
client accepts the original terminal failure but cannot identify this transformed
event. This explains loss of error detail, not the underlying provider failure.

The proposed gateway stream transform restores a failed Responses event only
for untyped error objects on the bridge route. It recovers recognized safe
status categories, uses a fixed generic message otherwise, never logs raw error
content, bounds frame buffering and never fabricates response.completed.
`node scripts/gateway-error-rehearsal.mjs --router-root /absolute/pinned/router`
tests it on a disposable Router copy, including actual Codex rate-limit/timeout
classification. The [prototype receipt](receipts/gateway-terminal-error-prototype.json)
passed both categories and confirms the source Router was preserved. This is a prototype integration, not an installed compatibility
upgrade: shipping and migrating the version-bound Router change remain pending.


## Managed terminal-error compatibility v2

The [managed migration receipt](receipts/gateway-terminal-error-managed.json)
supersedes the prototype installation boundary: a disposable copy of a verified
v1 dependency was upgraded by ensureRouterCompatibility, with no absolute
project import or manual source injection. Both fault categories survived the
full Router path and were recognized by the real Codex client. Original source
was preserved. No model inference occurred in this fault test.

The [actual macOS lifecycle receipt](receipts/gateway-v2-managed-lifecycle.json)
passed install/repeat, owned-profile refresh, upgrade/rollback, injected failures,
recovery, model changes and uninstall using v2. It used real LaunchAgents and
catalog publication in isolated state, with Router service restarts suppressed
to avoid affecting the live user. Thus it does not certify a live shared Router
restart or the Desktop picker. Unit coverage checks compatibility preflight,
interrupted migration, publication after healthy startup, same-code dependency
refresh and restoring the previous bridge after publication fails.


## Image byte integrity and task-history isolation

The [minimal image probes](receipts/minimal-image-path-diagnostic.json) passed
real Muse inference for uploaded and synthetic tool-result images. These probes
do not execute Codex tools. An in-memory comparison confirms that the provider
request contains the same bytes and ordering as bridge input; only counts and
a boolean are retained, never image hashes or payloads.

A [fresh actual Codex image-only diagnostic](receipts/fresh-codex-image-diagnostic.json)
also passed an uploaded image and a real imageView event. Its receipt explicitly
marks omitted text/file checks; this diagnostic mode is not used by installed
verification and cannot substitute for full acceptance.

The bridge now tells the model, only when native image content is present, that
filesystem/tool restrictions do not remove access to already attached pixels.
This preserves all history, tools and images and does not ask the model to invent
unclear details. The [full direct Codex sequence](receipts/full-codex-image-guidance-direct.json)
then passed text, file tasks, upload recognition and an actual tool-returned
image, with image-byte equality. An [earlier attempt](receipts/image-hint-file-stage-failure.json)
failed during file-task generation before images; it remains recorded. This
bounded pass does not establish the prompt addition as the root-cause fix or
prove long-conversation vision reliability.

The subsequent [installed full Router client sequence](receipts/image-guidance-router-client.json)
passed both models’ text/file tasks and Muse’s uploaded and actual tool-returned
image. [Integrity metadata](receipts/image-guidance-router-integrity.json) confirms
that the final provider request retained both historical and new image bytes in
order. The [real isolated lifecycle](receipts/image-guidance-router-lifecycle.json)
then passed upgrade/rollback/model changes/removal and cleanup. These results
cover the tested client path; they do not certify the original manual installation,
Desktop selection, arbitrary long histories or sustained load. Prior failures
remain available and the exact cause of their variability is not proven.


## Legacy source preflight and context preservation

The [read-only legacy source receipt](receipts/legacy-router-source-preflight.json)
confirms the current manual Router uses the pinned baseline, and that its
modified forwarder can be reconciled with the shipped repair without textual
conflicts. Both source files remained unchanged. No code, service, model route
or credential was adopted. Textual mergeability does not establish behavioral
compatibility with unrelated local changes.

Preparation now supports explicit validated context preferences used by migration
code. They persist through model removal/re-addition and Router plan/publication
updates, while image capabilities remain tied to the supported model profile.
The description identifies these as user-requested, uncertified settings. The
normal Big Pickle default remains 200k context / 160k compaction; preservation of
an older 1M / 891289 configuration is not a new capacity claim.

The [real isolated context-preservation lifecycle](receipts/legacy-context-managed-lifecycle.json)
passed installation, repeated installation, profile refresh, upgrade/rollback,
injected recovery and model removal/re-addition with Big Pickle kept at the
explicit 1M / 891289 preference. Published Router metadata and prepared catalog
retained the values and text-only capability. Native catalog and credential
preservation passed; the service was removed afterwards. No inference or
long-context capacity measurement occurred in this test.


## Legacy route adoption component — 2026-09-30

The route transaction passed an isolated rehearsal using actual Router APIs:
endpoint replacement, managed-repeat validation, original credential and 1M /
891289 preferences preserved, strict-image profiles published, and restoration
after an injected publication failure. Unit tests additionally cover unrelated
entries, token mismatch, symlinks, source drift and changed model preferences.
The initial rehearsal's native-catalog assertion failed because its isolated
Codex home was signed out; the corrected test explicitly uses a synthetic login
status probe to exercise signed-in catalog publication without account secrets.
This is not evidence of real signed-in GPT or Desktop picker preservation.
[Scoped receipt](receipts/legacy-route-adoption.json). Full service migration and
process-crash recovery remain pending.

## Modified-source reconciliation — 2026-09-30

Six additional tests cover explicit merge application, preservation of local edits
and Git index/HEAD, same-version recognition, conflict/stale-preflight refusal,
corrupted evidence, unsupported future compatibility, interrupted writes, and
recovery after a child process is killed with SIGKILL. A disposable checkout with
the actual current compatibility-file customizations also passed merge, syntax,
interruption/resume and repeated compatibility inspection.
[Scoped receipt](receipts/source-reconciliation.json). These tests do not restart
the active Router or certify actual service migration or all local customizations.

## Legacy service migration coordinator — 2026-09-30

The internal coordinator passed a real macOS LaunchAgent and pinned-runtime
rehearsal with actual Router publication in isolated state. It starts and checks
a separate candidate, publishes its route, retires the original service, and
creates a managed installation record. Checks passed for a deliberately failed
post-publication cutover, healthy legacy restoration, retry, repeat, preserved
credentials/1M/891289 preferences/native catalog, and recovery from a reconstructed
post-retirement journal boundary. All test services were stopped.
[Receipt](receipts/desktop-migration.json), [scope](legacy-migration.md).

Earlier rehearsal failures were not passes: empty visibility lists were rejected
by the real Router; immediate health checking raced restored-service startup;
and the newly added readiness helper initially lacked its coordinator dependency
binding. These were corrected before the final successful run. Unit coverage now
includes the empty-list constraint and delayed startup, plus edited-credential
refusal. The final local suite has 215 passing tests.

This does not certify coordinator SIGKILL recovery, actual account login, shared
Router restart, current Desktop workflows, or clean-user installation. The source
reconciliation SIGKILL test and this reconstructed service-recovery boundary have
different scopes. A complete user-facing migration command is not yet published.

## Legacy migration SIGKILL checkpoints — 2026-09-30

A real isolated launchd/runtime/Router-publication run killed the migration worker
with SIGKILL at seven checkpoints and recovered: partial preparation, healthy
candidate, provider-only write, model write, completed publication, legacy
retirement, and completed journal before the installation record. Credentials
and original route/model state were checked after rollback; the last checkpoint
completed the missing installation bookkeeping instead. All test services were
stopped. [Receipt](receipts/desktop-migration-crash-recovery.json).

The first attempts exposed a 120-second recovery timeout: the pinned Router's
overlay lock has a ten-minute stale horizon. Adoption/recovery now record a
sidecar identifying their exact lock directory and owner during mutation. Early
recovery requires the fingerprinted pinned lock implementation, a dead owner,
matching filesystem identity, a fresh empty lock, and the pre-publication phase.
Live, aged, publishing, unknown or replaced locks remain under native recovery.
The sidecar never sits inside the Router lock directory and does not obstruct
its normal release. Publication can have child workers, so those leases are
explicitly excluded from early reclamation.

SIGKILL also exposed a late macOS unload racing restoration. Recovery now
rechecks loading and explicitly starts a non-running owned service while waiting
for health. Interrupted preparation is retained in private history, with ports
checked before a new preparation. The latest suite has 222 passing tests.

Only the seven listed process boundaries are certified by this run. Dependency
installation, arbitrary publication-child termination, power loss, source-merge
plus full cutover, shared Router restart, actual account/GUI and clean-user
installation remain outside this evidence. No active user service was migrated.
