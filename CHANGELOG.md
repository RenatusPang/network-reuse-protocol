# Changelog

All notable changes to Network Reuse Protocol are recorded here. A changelog entry records the change; it does not by itself prove installation or business effect.

## Unreleased

### Response-time review

- Record two timing experiments with the original six prompts and a separate repeat. Retain the preceding runtime rules because the changes did not show a consistent advantage.
- Report the direction and size of paired time changes alongside totals. Keep the original quality and loading gates.

### Measured workflow revision

- Prefer a proven, authorized reader for the same environment and combine independent known inputs when each result remains visible.
- Shorten the entry body. Defer detailed evidence, validation and collaboration guidance to relevant tasks.
- Reassess affected actions when risk, scope or evidence changes. Keep any unmet gates in force.
- Reuse verified receipts against matching inputs, authority, scope and freshness. Recheck affected dependencies.
- Match recurring failures by cause and context. Verify any reused remedy and retire stale preferences.
- Add a paired-run comparison and regression suite for elapsed time, usage, tool outcomes, activation and reviewed delivery.

### Task modes and package integrity

- Use one mode table across clients. Decide per action by consequence, independent of file count.
- Build from an explicit distribution list. Reject missing, extra or linked package entries.
- Describe common tasks in Chinese and English. Test implicit selection, observable actions and delivery separately, including a negative control.
- Read version and revision from the entry point. Remove stale active labels from supporting guides and templates. Check actual pointer targets when installing.
- Compare the annotated rollback tag with its reviewed full commit as well as upstream and main history.

## 3.5.0 — 2026-12-06

Reviews all eight capabilities and promotes the improvements from [PR #2](https://github.com/RenatusPang/network-reuse-protocol/pull/2). Rollback baseline is `v3.4.1`.

- Search keeps named-source priority, provenance labels, and bounded follow-up.
- Selection applies hard gates to the proposed adaptation or build and keeps a promising choice pending when a targeted check can decide it.
- Inventory checks the effective path, scope, and content before reusing or merging same-version copies.
- Cost accounting uses each API surface's usage fields and counts disjoint billable categories once.
- Multi-agent handoff records the current writer, write scope, and starting revision for shared writes.
- Security checks the applicable authority source for delegated or resumed writes. Blocked-work handling verifies uncertain outcomes and permits replay under a documented valid idempotency guarantee.
- Acceptance records the required checks and evidence by level. Independent deliverables get their own status while required overall acceptance remains pending.
- Knowledge retention checks freshness at the point of reuse and treats overdue entries as leads.
- Release checks now derive the active version and rollback tag from metadata and validate draft ancestry against the actual `main`.

The candidate was exercised through six local Codex CLI simulations. Antigravity reviewed the design. See [verification and scope](tests/TEST-REPORT.md#whole-protocol-candidate-review--2026-12-06).

## 3.4.1 — 2026-11-22

Adds blocked-step handling. Rollback baseline: `v3.3.1`.

- A client decline, an inaccessible source, a failed hard gate, a rule conflict, or missing authority is a blocked step, not a failed task.
- Report a block once; do not restate an unchanged objection on later turns. Scope growth, a new fee, or materially new risk reopens the question; an unchanged block does not.
- Hand proceed / substitute / defer / cancel, with cost, to the operator, then stop.
- Do not rephrase the request until a client accepts it; label any substitute as a substitute.
- Deliver unaffected parts independently and report the blocked part with its own receipt.
- Never simulate blocked work, and never present a partial delivery as complete.
- Record the block in `records/` so the next session reads it instead of rediscovering it.
- The body carries one boundary line; the rule lives in `references/blocked-and-unexecutable.md` to stay inside the 5 KB budget. Core loop and hard-gate wording were compacted without dropping a rule.
- At release, verification covered structural checks on links, frontmatter, and body size. A [2026-12-06 follow-up](tests/BEHAVIOR-EVIDENCE.md#341-missing-input-continuation) verified continuation and delivery in one missing-input scenario.
- No private client extension, local research library, or unpublished decision record is published.

## 3.3.1 — 2026-11-14

Owner-authorized maintenance patch following a direct discussion with desktop Gemini. Rollback baseline: `v3.3.0` (`65319b4`).

- Add a concise quick start with distinct Codex and Claude Code directories; Node remains maintainer-only.
- Front-load retrieval reuse and bounded follow-ups without banning necessary partial, changed, post-write, or freshness reads.
- Keep source opening distinct from a new search round and stop after agreed acceptance, not after an ever-growing test checklist.
- Add targeted static and mutation regressions; do not reinterpret historical behavior failures as passes or claim measured Token savings.
- Preserve private client extensions, shared pointers, old local checkouts, and unrelated configuration; do not publish private files.

## 3.3.0 — 2026-11-04

Owner-authorized release of candidate `26db7d8`. Published as `v3.3.0`; rollback baseline `v3.2.0` (`da1a716`). Synchronize the complete package to the current Codex Skill without changing DSH or global configuration. The recorded duplicate-retrieval failure and X-access skip remain disclosed; promotion does not turn them into passes.

- Honor user-specified sources through actual retrieval; report access failures and label alternatives.
- Translate intent into professional vocabulary, failure modes, solution types, and environment before searching.
- Check core fit, closer peers, environment, existing capabilities, and evidence before concluding; allow at most one targeted follow-up for a remaining gap.
- Separate opened/checked sources, search-result-only leads, prior knowledge, and unverified inference.
- Preserve Quick mode, 1–3 focused candidates, existing authorization, security, cost, validation, and collaboration rules.
- Add five targeted search scenarios and candidate/package/status regressions; retain historical 3.2.0 evidence as history.

## 3.2.0 — 2026-11-03

Promoted from the independently reviewed candidate on branch `draft/nrp-3.2.0`. The formal release is tagged `v3.2.0`; the rollback baseline is annotated tag `v3.1.0` at `705dacf`.

- Adds a risk-proportional Universal AI Work Protocol while keeping the 3.1.0 three-step default for simple work.
- Adds bounded global search, evidence levels, hard gates, a weighted score, and four decisions: REUSE / COMPOSE / ADAPT / BUILD.
- Adds a shared resource inventory and a duplicate-install check covering models, skills, plugins, MCP servers, projects, APIs, and tools.
- Adds model routing, budget guards, a cost ledger, and a ban on invented savings percentages.
- Adds a ten-field multi-agent handoff, seven shared statuses, one-writer rules, and A2A mapping notes.
- Adds operation classes, prompt-injection handling, supply-chain review, secret hygiene, backup, and rollback.
- Adds L1–L4 acceptance and an explicit rule that passing code is not business success.
- Adds reuse-radar, decisions, references, task records, and expiry review guidance.
- Adds three read-only project scenarios and a dependency-free structural test.
- Preserves the pinned 3.1.0 release by tag and keeps the 3.1.0 three-step path as Quick mode. No production system is touched.
- Records promotion, package, client-load, behavior, and unresolved compatibility evidence separately in [tests/TEST-REPORT.md](tests/TEST-REPORT.md) and [tests/BEHAVIOR-EVIDENCE.md](tests/BEHAVIOR-EVIDENCE.md).

## 3.1.0 — 2026-10-27

Initial public release at commit `2e21d98`: a compact three-step protocol with risk-proportional depth, hard safety boundaries, and a size budget.

## 3.1.0 license correction — 2026-10-27

Commit `705dacf` corrected the copyright holder in [LICENSE](LICENSE) to RenatusPang. No protocol text changed.

## Version policy

- A release becomes active only after review, approval, a promotion change, and release checks.
- A rollback baseline is an annotated Git tag; `v3.1.0` is the rollback tag for 3.2.0.
- Changelog entries describe what changed; they do not prove installation, adoption, savings, or business effect.
