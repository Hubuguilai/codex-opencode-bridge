# Experimental open-source scope — 0.2.0-rc.2

> **December 21, 2026** · None of the ten zero-price chat IDs returned text
> in the signed-in check. See [current results](free-models.md) before installing.
> Older examples involving Muse Spark describe a historical profile.

The owner authorized public experimental distribution on 2026-09-30 under the
repository's MIT license. This is a macOS-first trial, not a stable release or a
guarantee of feature parity with native GPT. GitHub visibility and the prerelease
page are the authoritative publication state; this file records intended scope.

Start with [the README](../README.md) or [中文教程](README.zh-CN.md).
The setup default remains Big Pickle. The managed runtime remains on 2.0.18
pending a successful signed-in text and file check on a newer version.
See the [December comparison](receipts/free-models-live-20261221.json).

## Historical evidence

- 227 tests and macOS/Linux Node 22/24 CI passed for the onboarding implementation.
- Fresh temporary-home preparation without Node and repeat preparation passed.
- Real Codex through the isolated Router passed Big Pickle text/file tasks;
  managed installation repeat and uninstall passed.
- Earlier receipts cover Muse uploaded/tool-result images and bounded lifecycle
  and recovery scenarios. See [verification](verification.md) and
  [onboarding evidence](onboarding-verification.md) for exact revisions and limits.
- A pattern scan of 750 reachable historical Git blobs before publication found
  no matching key, private-key or maintainer-path patterns. This is not a complete
  secret or security audit.

## Still unverified or unsupported

- A separate clean Mac/user following the prompt through first Router setup,
  app restart and actual desktop model selection.
- A complete signed-in OpenCode registration/dashboard walkthrough; the guide's
  labels and paths were checked against official documentation and source.
- Automatic migration of arbitrary existing manual installations; full long-context,
  concurrent load and arbitrary crash-point certification.
- Windows/Linux desktop setup and native audio/video/PDF input.

The bridge uses the user's own access through the official OpenCode runtime.
No shared account, key, unlimited quota, or regional-access workaround is supplied.
Review upstream model data-use terms. Use the managed uninstall command rather
than deleting the checkout; see [security and lifecycle](security.md).

历史私有候选记录保留用于追溯，不代表公开版本仍需协作者邀请。
公开版本的目标是收集真实试用反馈；尚未完成的验收没有被改写成已通过。
