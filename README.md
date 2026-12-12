# Network Reuse Protocol 3.5.0 · 全网复用模式

**Active release.** 3.5.0 reviews all eight capabilities and tightens solution gates, resource identity, usage accounting, handoffs, authorization, acceptance, and evidence freshness. The protocol keeps a compact default for simple tasks and loads focused guidance for decisions that need it.

The canonical skill is [SKILL.md](SKILL.md). It uses Agent Skills frontmatter and has no executable runtime dependency. Loading its rules and optional references may consume context, plan quota, or API usage. No comparable measurement exists, so no savings percentage is claimed.

## Unreleased review revision

Check [SKILL.md](SKILL.md) for the published baseline and the optional review revision. This checkout includes changes beyond the published tag. Compare the effective entry files across clients, including the mode table and any revision. Preserve local records and scoped extensions outside the shared table. A pointer counts only after its target is read.

The [follow-up timing review](tests/BEHAVIOR-EVIDENCE.md#response-time-by-task--2026-12-12) records both experiments and why the earlier runtime was retained. The [six paired examples](tests/BEHAVIOR-EVIDENCE.md#paired-runs-with-ordinary-prompts--2026-12-12) report actual timing, token counters, failed calls and delivery limits. To compare revisions, keep the same [cases](tests/test-cases.md#x14--paired-measurements) and check [measured usage](references/cost-control.md#compare-matched-runs) alongside delivery. The optional comparison tool needs only Node.js and two normalized JSON files. The Skill itself remains Markdown.

To test discovery, run [the same ordinary tasks](tests/test-cases.md#x11--everyday-work-without-a-skill-name) in fresh sessions and check [the evidence](COMPATIBILITY.md#headless-handoffs-and-verification). Keep a simple editing task as a negative control.

For distribution build from a reviewed checkout with `node tests/build-package.mjs <empty-parent>`. Only [listed files](tests/package-files.mjs) belong in the package. Validate that clean distribution before adding local extensions. The manifest controls paths. Review the contents of listed files separately and never distribute a customized installation.

## Quick start

1. Download the complete tagged release, unpack it, and name the folder `network-reuse-protocol`. Keep its supporting files; `SKILL.md` must be directly inside that folder. No new model, MCP server, API key, or paid service is required by this package.
2. Use the directory supported by your client; choose one scope, not duplicate copies:

| Client | Current project | All projects for this user |
| --- | --- | --- |
| Codex | `.agents/skills/network-reuse-protocol/` | `~/.agents/skills/network-reuse-protocol/` |
| Claude Code | `.claude/skills/network-reuse-protocol/` | `~/.claude/skills/network-reuse-protocol/` |
| Muse | `~/workspace/custom-skills/network-reuse-protocol/` | `~/workspace/custom-skills/network-reuse-protocol/` |

On Windows, `~` means your user home directory. Inspect an existing installation or shared pointer before copying: do not rename another client's Skill, overwrite local records, or silently replace a customized copy. Older or customized clients may use a different path; follow the installed client's supported layout.

3. In a new session, explicitly ask the agent to use `network-reuse-protocol` and report the path and version it actually read. Other clients can use their supported Skill import or read [SKILL.md](SKILL.md) with accessible references. File readability is not proof of automatic discovery or enforcement.

**Node.js is only needed for maintainer checks**, not for reading the protocol. Maintainers can run `node tests/check-protocol.mjs` from a Git checkout or `node tests/check-package.mjs` from a complete package directory named `network-reuse-protocol`. Do not install Node solely to use this Markdown Skill.

Directory references, checked 2026-11-14: [OpenAI local Skill locations](https://developers.openai.com/codex/skills), [Claude Code Skill locations](https://code.claude.com/docs/en/skills), and the [Agent Skills package specification](https://agentskills.io/specification). These document layout, not a claim that every client was tested here.

## Status

| Item | State |
| --- | --- |
| Version | 3.5.0 |
| Channel | active |
| Supersedes | 3.4.1 |
| Rollback baseline | annotated Git tag `v3.4.1`; earlier tags retained |
| License | MIT |
| Release tag | `v3.5.0` |
| Production systems touched | none |

## What changes in 3.5.0

The [changelog](CHANGELOG.md) summarizes each capability. The [candidate review](tests/TEST-REPORT.md#whole-protocol-candidate-review--2026-12-06) records the evidence and what remains unverified.

## Inherited 3.4.1 blocked-step handling

As published, 3.4.1 added one rule family: **blocked steps**. A client decline, an inaccessible source, a failed hard gate, a rule conflict, or missing authority is treated as a blocked step with its own receipt, record, and handover — not as a failed task, and not as a reason to reopen the same question every turn.

- Report a block once; do not restate an unchanged objection on later turns.
- Hand proceed / substitute / defer / cancel, with cost, to the operator; then stop.
- Do not rephrase the request until a client accepts it; label any substitute as a substitute.
- Deliver unaffected parts independently; a blocked step does not block the task.
- Never simulate blocked work or present a partial delivery as complete.
- Record the block in `records/` so the next session reads it instead of rediscovering it.

Details: [references/blocked-and-unexecutable.md](references/blocked-and-unexecutable.md). The body carries one boundary line and the reference carries the full rule, so the protocol body stays within its size budget. See [Verification status](#verification-status) for the scope of the behavior check.

### Inherited 3.3.1 improvements

3.3.1 added the client-specific quick start and moved bounded retrieval rules ahead of the search workflow. Complete unchanged reads are reused; partial reads, changed sources, post-write checks, and explicit freshness requests retain narrow exceptions. Source opening is distinct from another search round.

### Inherited 3.3.0 improvements

3.2.0 already encouraged problem-based search. 3.3.0 makes a user-named source a required actual retrieval or an explicit incomplete check; translates the goal into useful professional terms; checks for closer candidates before stopping; and distinguishes opened sources, search-only leads, prior knowledge, and inference. A general search is not a silent substitute.

Quick remains direct. Standard keeps 1–3 focused candidates and uses at most one targeted follow-up only for a decision-changing gap. No new tool, service, model, permission, or runtime is required. Evidence and limits are in [tests/BEHAVIOR-EVIDENCE.md](tests/BEHAVIOR-EVIDENCE.md).

## Eight capabilities

| Capability | Where it lives | Default depth |
| --- | --- | --- |
| Global mature-solution search | [references/global-search.md](references/global-search.md) | Standard and high-risk |
| Mature-solution decision | [references/evidence-and-scoring.md](references/evidence-and-scoring.md) | Any choice between options |
| Resource inventory and duplicate-install prevention | [references/resource-inventory.md](references/resource-inventory.md) | Before any install |
| AI cost control | [references/cost-control.md](references/cost-control.md) | When tokens, APIs, or paid tools are involved |
| Multi-AI collaboration | [references/multi-agent-handoff.md](references/multi-agent-handoff.md) | Only when work is actually split |
| Execution and security governance | [references/security-governance.md](references/security-governance.md) | Always; depth follows risk |
| Independent L1–L4 acceptance | [references/validation.md](references/validation.md) | L1/L2 always; L3/L4 when claimed |
| Long-term knowledge retention | [references/knowledge-retention.md](references/knowledge-retention.md) | Only for durable, reusable results |

## Read order

1. [SKILL.md](SKILL.md) — the active protocol body.
2. [DESIGN.md](DESIGN.md) — design rationale, modes, and tradeoffs.
3. [COMPATIBILITY.md](COMPATIBILITY.md) — Agent Skills, AGENTS.md, MCP, A2A, Open Responses, OpenSandbox, and OpenEnv mappings.
4. [references/README.md](references/README.md) — load only the reference the task needs.
5. [templates/README.md](templates/README.md) — copy a template into a project only when it reduces work.
6. [tests/TEST-REPORT.md](tests/TEST-REPORT.md), [tests/BEHAVIOR-EVIDENCE.md](tests/BEHAVIOR-EVIDENCE.md), [tests/test-cases.md](tests/test-cases.md), and [tests/acceptance-criteria.md](tests/acceptance-criteria.md) — verification evidence and limits.

## Complete release package

Build the complete release in a directory named `network-reuse-protocol`; the directory name must match the Skill `name`. Update only the intended client path and preserve local records and rollback data. The complete package contains:

    network-reuse-protocol/
      SKILL.md
      README.md
      DESIGN.md
      COMPATIBILITY.md
      reuse-radar.md
      CHANGELOG.md
      LICENSE
      decisions/
      records/
      references/
      templates/
      tests/

The repository-only file `tests/build-package.mjs` is a maintainer builder and is not included in the installed package. No MCP server, SDK, runtime, plugin, or paid service is required. AGENTS.md, MCP, and A2A users can reference the same Markdown files without installing the Skill.

## Verification status

Document structure, isolated package references, and release status are checked by [tests/check-protocol.mjs](tests/check-protocol.mjs) and [tests/check-package.mjs](tests/check-package.mjs). **3.5.0 candidate evidence.** Codex CLI exercised six synthetic sessions covering blocked-step continuation, read retries, uncertain writes, idempotent replay, scoped acceptance, the eight-capability audit, and authority checks. Antigravity performed design review. [Review, observations, and limits](tests/TEST-REPORT.md#whole-protocol-candidate-review--2026-12-06).

Historical 3.3.0 behavior checks used explicitly loaded candidate files in an isolated Codex CLI session.

The five new scenario expectations were observed, including actual GitHub discovery of a direct existing-site redesign solution after a focused repair. A separate efficiency check failed because the client repeated successful reads/queries. X content access was unavailable. The evidence report preserves both failures and limits; this is not an all-pass behavior or savings claim.

**Historical v3.4.1 behavior check passed for one missing-input scenario.** On 2026-12-06, Codex CLI explicitly loaded the tagged Skill, left a delivery date unverified when its sole source was missing, and saved and checked the independent ticket summary. The result covers continuation and delivery in that one scenario. [Scenario evidence and limits](tests/BEHAVIOR-EVIDENCE.md#341-missing-input-continuation).

Historical 3.2.0 evidence: the four short behavior scenarios were run against the reviewed candidate in Codex CLI `0.166.0-alpha.5.1` with `deepseek/deepseek-flash`; they were not rerun for promotion. Other clients, automatic enforcement, real business flow (L3), long-term stability (L4), and savings remain unverified. The three project scenarios in [tests/test-cases.md](tests/test-cases.md) are read-only designs; no production account, ad plan, work order, or GEO publication was operated. See [tests/BEHAVIOR-EVIDENCE.md](tests/BEHAVIOR-EVIDENCE.md).

## Rollback

The rollback baseline is annotated tag `v3.4.1`; `v3.3.1`, `v3.3.0` (`65319b4`), `v3.2.0`, and `v3.1.0` (`705dacf`) are also retained. Restore a verified pre-update local snapshot; remove only files listed as newly added by that installation. Keep local records and other clients intact. To withdraw the remote release, revert the promotion merge in a new commit; never reset shared history or move published tags.

## License

MIT. See [LICENSE](LICENSE).
