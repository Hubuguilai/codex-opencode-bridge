# Free OpenCode models in Codex

Use the Codex app and its file tools with a model from OpenCode. The bridge runs
locally and keeps your existing providers and login in place.

**December 21, 2026** · All 10 zero-price chat models failed the first text check
on our signed-in connection. We recommend waiting for a verified result before
a new install. [See the results by model](docs/free-models.md).

[中文说明](docs/README.zh-CN.md) · [Installation runbook](docs/agent-install.md)

![OpenCode models connected to Codex — concept illustration](docs/assets/readme-cover.png)

*Big Pickle is shown as an example; other candidates are listed below.*

## Free models in the OpenCode catalog

| Installer support | Models with zero text input and output prices |
| --- | --- |
| Existing profiles | Big Pickle (setup default), MiMo V2.6 Flash (experimental) |
| No installer profile | DeepSeek V4.1 Flash 1214, Iceman, Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, Hy4 Flash, SubQ Savant 1.4, Muse Ember 1.1, Flint 1.1 |

We tested each ID with official OpenCode 2.0.18 and 2.6.6. Neither run reached
the Codex file task. No provider HTTP 429 was observed. The connection errors
leave the account's available quota unknown.

[Exact IDs and catalog changes](docs/free-models.md) ·
[Signed-in test results](docs/receipts/free-models-live-20261221.json) ·
[Troubleshooting](docs/troubleshooting.md)

## 1. Let Codex install it

You need an installed Codex app and a working model to run the installation
prompt in a **local** chat. This installation guide targets **macOS Apple Silicon**.

Open a local chat in any project folder—even an empty one—and send this whole prompt:

```text
Install and configure codex-opencode-bridge in Codex on this Mac:
https://github.com/Hubuguilai/codex-opencode-bridge
Download the main branch, read README and docs/agent-install.md, and perform the
installation. I have not downloaded the project or prepared dependencies; handle those
for me rather than only giving instructions. Install Big Pickle by default and verify
each selected model. Check docs/free-models.md before selecting another model.
Use the maintained installer and preserve existing GPT models, other providers, login
and settings. You may run necessary model checks, but do not buy subscriptions, add
credit or enable paid fallback. If login or system authorization is needed, give me
one specific action at a time. Keys go only into a local login window, never this chat.
Report actual test results and the model name to select after reopening Codex.
Diagnose failures and repair reversible issues; state anything that still needs me.
```

The installer checks Big Pickle by default. Stop if verification fails and
check the reported error before trying again. No Go purchase is required.

If a login or an Apple developer-tools dialog is needed, complete that one action,
then return to the same chat so Codex can continue.

![Default installation workflow: paste the README prompt, reopen Codex after checks pass, and choose Big Pickle](docs/assets/readme-install-flow.png)

*The illustration shows the default Big Pickle route. If you installed another model, select that one instead.*

## 2. Reopen Codex and pick your model

After Codex reports passing checks, **fully quit and reopen the app**.
In the model menu beside the message box, select your installed model.
For the default installation, choose:

**Big Pickle (OpenCode Native Bridge)**

Start a new chat in an empty folder and send:

```text
Create hello.txt in this folder, write hello, then read it back to check the contents.
```

This checks that the selected model can use file tools, not just answer a greeting.
Once that works, try a small task in your own project: explain a script, edit a
function, or fix a failing check.

## What is verified?

In September, Big Pickle completed text and file tasks in an isolated setup.
The [December check](docs/free-models.md) could not reproduce that result.
The managed runtime stays on 2.0.18 until a newer version passes both checks.

The full first-time desktop installation on a separate Mac or a new macOS user
account, including reopening the app and observing its model menu, has not been
independently verified. This is an experimental prerelease, **0.2.0-rc.2**.

[Checks and receipts](docs/onboarding-verification.md) ·
[Verified scope and known limitations](docs/public-release.md)

## Questions and recovery

<details>
<summary>Is the default model free? Do I need an API key?</summary>

OpenCode controls login requirements, free access, regional availability and
rate limits. A successful login alone cannot confirm access to a model.

This gives Codex an OpenCode model option; it does not add quota to your GPT
subscription. No shared account or key is supplied.

If your selected route needs authentication, Codex provides a local login step.
Enter keys only there, never into chat. Buying Go, enabling billing or adding
credit is not a required installation step for the default route.

[Account and key instructions](docs/opencode-access.en.md)

</details>

<details>
<summary>Can I use images or another OpenCode model?</summary>

Big Pickle is for text, coding and file tasks; it does not support images.

The historical Muse Spark 1.3 Contributor Free profile supports image transport,
but its free ID is absent from the December 21 API catalog. It is no longer a
suggested new installation. Existing installations must recheck access before
using it; do not substitute the paid Muse model.

Big Pickle is the default onboarding route. MiMo V2.6 Flash Free has an
experimental text/tool profile. Other current candidates need maintained profiles
and verification first. The name “VL” does not enable images in this bridge.
Native audio, video and PDF input is unsupported. Intel Macs are untested;
Windows/Linux desktop setup is not covered by this guide.

[Model capabilities and evidence](docs/advanced.en.md)

</details>

<details>
<summary>The install failed, or the model appears but a task fails</summary>

Return to the installation chat and send:

```text
Diagnose my codex-opencode-bridge installation. Locate the existing checkout and
installation record, then read docs/agent-install.md and docs/troubleshooting.md.
Do not overwrite configuration or reinstall blindly. Check status, services,
model registration and the exact failing model/input. Distinguish download failures,
missing dependencies, OpenCode login, region/model permissions, rate limits,
unsupported images and stream errors. Never print keys, auth files or private
conversation logs. Use only the maintained reversible recovery commands. Tell me
what failed, what you repaired and verified, and the one action I need to take.
```

A menu entry or a running service alone does not confirm that a model works.
Use the actual task check and reported failure to decide what to do next.

</details>

<details>
<summary>How do I update or remove it?</summary>

Ask the same Codex installation chat to check health, upgrade and verify, or
uninstall while preserving your other models and login.
It should follow the [maintained runbook](docs/agent-install.md).

</details>

If you find it useful, give it a star. If something fails,
[open an issue](https://github.com/Hubuguilai/codex-opencode-bridge/issues) with the
model name and a redacted error message—leave out keys and private chat logs.
