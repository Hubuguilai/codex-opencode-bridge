# Free chat models checked on 2026-12-21

**0 of 10 passed text on either runtime.** The Codex file check requires a
successful text response, so all ten file checks remain untested. Existing
profiles stay in place. No model was added or silently substituted.

## Catalog and signed-in results

The [inference catalog](https://opencode.ai/inference/v1/models) returned the
same ten zero-price chat IDs with and without a signed-in connection. We require
`type=chat` and numeric zero prices for both text input and output. This counts
Big Pickle even without a `-free` suffix and excludes decision models such as
`jev-1.13-free`. The [pricing page](https://opencode.ai/docs/console/models/)
also listed `tidepool-alpha-free`, which was absent from this API snapshot.
We sent no requests to that ID.

| Catalog name | Exact ID | Installer profile | 2.0.18 | 2.6.6 |
| --- | --- | --- | --- | --- |
| Big Pickle | `opencode/big-pickle` | Default | Transport | Transport |
| MiMo V2.6 Flash | `opencode/mimo-v2.6-flash-free` | Experimental | Transport | Transport |
| DeepSeek V4.1 Flash 1214 | `opencode/deepseek-v4.1-flash-free` | None | Transport | Transport |
| Iceman | `opencode/iceman-free` | None | Transport | Transport |
| Nemotron 3.5 Super VL | `opencode/nemotron-3.5-super-vl-free` | None | Transport | Transport |
| Nemotron 3.5 Lightning | `opencode/nemotron-3.5-lightning-free` | None | Transport | Transport |
| Hy4 Flash | `opencode/hy4-flash-free` | None | Transport | Transport |
| SubQ Savant 1.4 | `opencode/subq-savant-1.4-free` | None | Unspecified | Transport |
| Muse Ember 1.1 | `opencode/muse-ember-1.1-free` | None | Unspecified | Transport |
| Flint 1.1 | `opencode/flint-v1.1-free` | None | Unspecified | Transport |

**Transport** means OpenCode returned `provider.transport` without a provider
HTTP status. **Unspecified** means generation failed without a structured cause.
The bridge produced 502 in both cases. No provider 429 was observed. These
results cannot establish a quota reset time, a shared limit or a general outage.

We confirmed the saved account with the official CLI and used isolated client
state with no paid fallback. For each exact ID and runtime, a real Codex client
requested a random text marker through the bridge. A passing reply would have
triggered reading a temporary file, computing a sum, writing the result and
checking its contents. We did not assess images, maximum context or the Desktop
picker. The managed OpenCode version stays at **2.0.18**. Version **2.6.6** passed
local error simulations but did not complete a live text or file task.

The probes preceded the 0.2.0-rc.2 error mapping. Their recorded code is
`generation_failed`. This revision exposes a structured transport failure as
`upstream_transport` and keeps the original category when the cause is unknown.
See [troubleshooting](troubleshooting.md).

[Catalog snapshot](receipts/free-models-catalog-20261221.json) ·
[Signed-in results by runtime](receipts/free-models-live-20261221.json)

## Changes since October 29

- The list gained Iceman, Hy4 Flash, SubQ Savant 1.4, Muse Ember 1.1 and Flint 1.1.
- `flint-40b-free`, `beam-free` and `glm-5.3-flash-free` were absent.
  Flint 1.1 has a different ID. The bridge keeps existing selections intact.
- DeepSeek V4.1 Flash now shows the 1214 name under the same ID.
  The old Muse Spark image profile does not apply to Muse Ember.
- Historical Space Bunny, LongCat, Nemotron 3 Ultra and Muse Spark profiles
  remain available to existing installations. Avoid them for new setups.

## Check for catalog changes

Run `npm run models:check` from a checkout. It reads the public catalog once
without signing in, running inference, updating profiles or modifying the
snapshot. It compares exact IDs, display names, recommended APIs and advertised
tool support. A model can leave the list because of a price or type change,
missing price data or removal. Check upstream before updating documentation.

| Exit | Result |
| --- | --- |
| 0 | The observed list matches the dated snapshot. |
| 1 | A difference needs review. |
| 2 | The catalog could not be verified. |

Only add a profile after both signed-in checks succeed on that ID. Keep real
results separate from catalog changes and synthetic tests. A 429 ends the check
for that ID. Continue once for each remaining explicitly selected ID.

## Historical checks

The sections below describe older revisions and access conditions. Use the
December table above for the latest comparison.

[October 29 catalog](receipts/free-models-catalog-20261029.json) ·
[October 17 catalog](receipts/free-models-catalog-20261017.json) ·
[October 1 catalog](receipts/free-models-catalog-20261001.json)

### October 30 independent model checks

Attempted all six remaining candidates independently through pinned official
OpenCode 2.0.18, the bridge and a real Codex app-server, with fresh no-login
runtime/client state. MiMo's quota rejection did not skip the other five models.

| Model | Text gate | File-tool gate |
| --- | --- | --- |
| MiMo V2.6 Flash Free | rate_limit (HTTP 429 category) | Not reached |
| DeepSeek V4.1 Flash Free | generation_failed | Not reached |
| Beam Free | generation_failed | Not reached |
| Nemotron 3.5 Super VL Free | generation_failed | Not reached |
| Nemotron 3.5 Lightning Free | provider.quota, HTTP 429, free usage limit | Not reached |
| GLM 5.3 Flash Free | generation_failed | Not reached |

No model passed both gates; no new installer profiles were added. The four
unclassified generation failures are not counted as quota errors. A further
DeepSeek diagnostic exposed only an idle failed outcome, without a provider error
or HTTP status; its cause remains unknown. These are dated route-specific results,
not proof of permanent model retirement.

The observation does not establish whether free models share one quota pool.
Use one bounded check per distinct candidate; after a model returns 429, stop that
model for the round and continue checking the other candidates independently.
Do not retry the limited model immediately or change identity/network to avoid
its restriction. See the [sanitized six-model receipt](receipts/free-models-live-20261030.json).

### October 29 live probe

Used pinned **official OpenCode 2.0.18 → bridge → real Codex app-server** with
fresh isolated runtime/client state and no provider login. The two gates were an
exact-text response and a real client-tool read/compute/write/verify task.

| Model | Text gate | File-tool gate | Outcome |
| --- | --- | --- | --- |
| Flint 40B Free | Failed: `generation_failed` | Not reached | Not added to installer profiles. |
| Big Pickle | Failed: upstream `rate_limit` (HTTP 429 category) | Not reached | Stopped requests; historical successes remain historical. |
| Other six current candidates | Not run after quota stop | Not run | No new compatibility conclusion. |

No model passed both gates in this run. The failure category does not establish
Flint's root cause or permanent unavailability. Runtime discovery also failed to
identify the Big Pickle control, so it is not used as evidence of model absence.
There were no quota retries, alternate identities, paid fallback or service/config
changes. Temporary runtime and client state were cleaned up. Existing model
profiles remain unchanged. See the [sanitized live receipt](receipts/free-models-live-20261029.json).

### October 29 quota diagnosis

A separate diagnostic through the same fresh no-login official runtime reproduced
Big Pickle's rejection. OpenCode's original structured error was
`type: provider.quota`, `status: 429`, with the message “Free usage limit reached.”
This identifies an upstream free-usage allowance restriction, not the bridge's
local concurrency guard. The runtime exposed only type, message and status; it
did not expose a reset timestamp or Retry-After value.

The [upstream service response](https://github.com/anomalyco/opencode/issues/58186)
describes free limits by account, workspace and network. This isolated no-login
probe cannot determine which counter applies. A
[separate report](https://github.com/anomalyco/opencode/issues/59027) observed a
00:00 UTC reset, but that does not establish this route's exact reset time.
Do not infer remaining allowance or a guaranteed recovery time from HTTP 429.

Retry after a daily boundary rather than looping immediately. Resume with pending
models and keep passed and failed results separately. A quota error stops only
that exact model for the round; continue one check of each other distinct model.
The initial October 29 global-stop policy was overly conservative and is replaced
by the independent October 30 checks above. Only add an installer profile after both text and real
client-file-tool gates pass. See the
[sanitized diagnosis](receipts/free-model-quota-diagnosis-20261029.json).

### October 17 compatibility probe

GLM 5.3 Flash Free and DeepSeek V4.1 Flash Free were each tried through the pinned
**official OpenCode 2.0.18 → bridge → real Codex app-server** route in fresh,
isolated client/runtime state with no provider login or credentials. Both failed
at the first text check with `generation_failed`; neither reached the file-tool
check. A second diagnostic attempt reproduced the text failures. The runtime's
model/provider discovery responses in this environment did not report either ID.

These observations do not identify a root cause or prove that authenticated
routes fail. They establish that this fresh no-login route did not pass. Neither
model is added to the maintained installer. No silent model substitution, image
support or maximum-context claim is introduced. The pinned runtime remains
2.0.18; an upgrade needs a separate successful compatibility check.

[Sanitized compatibility receipt](receipts/free-models-probe-20261017.json).
No existing Codex/Router/OpenCode configuration or service was changed. The probe
used temporary state and owned child processes, which were cleaned up afterward.

The October 17 probe above is historical and route-specific; it is not a fresh
October 29 result or proof that every authenticated route fails. Historical
experiments also appear in [source-specific workflow evidence](verification.md).
No models.dev metadata or model capacity was refreshed in these checks.

[English README](../README.md) · [中文 README](README.zh-CN.md)
