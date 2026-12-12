# Acceptance criteria — Network Reuse Protocol

> **Active release criteria.** Results and exact counts are recorded in [TEST-REPORT.md](TEST-REPORT.md). Passing these checks supports L1 and named L2 claims only.

## Engineering tests

| # | Test | Command or method | Pass condition |
| --- | --- | --- | --- |
| 1 | Skill file structure | [check-protocol.mjs](check-protocol.mjs) | frontmatter parses; required fields and files exist |
| 2 | Markdown format | [check-protocol.mjs](check-protocol.mjs) | fences balanced; no trailing whitespace or tabs; headings present |
| 3 | File references and relative paths | [check-protocol.mjs](check-protocol.mjs) | every local Markdown link resolves inside the release |
| 4 | Directory structure | [check-protocol.mjs](check-protocol.mjs) | required paths exist; stale candidate tree removed |
| 5 | Resource inventory template | [check-protocol.mjs](check-protocol.mjs) | all inventory fields and duplicate-check steps present |
| 6 | Task handoff template | [check-protocol.mjs](check-protocol.mjs) | ten fields, seven statuses, transitions present |
| 7 | Cost ledger template | [check-protocol.mjs](check-protocol.mjs) | actual/estimated, baseline, evidence, cap fields present |
| 8 | Four-level validation cases | [check-protocol.mjs](check-protocol.mjs) | L1–L4 definitions and at least four cases present |
| 9 | Three project scenarios | [check-protocol.mjs](check-protocol.mjs) | 东方有线, 小红书聚光, 描眉画目 GEO all covered |
| 10 | rollback baseline integrity | Git tag and commit check | annotated rollback tag matches the reviewed full commit in the checker |
| 11 | Cross-platform compatibility | [../COMPATIBILITY.md](../COMPATIBILITY.md) review | seven standards mapped; no forced dependency; limits stated |
| 12 | Release tags and main | git rev-parse and ls-remote | tracking main matches origin, checkout contains main, and local and remote rollback tag objects agree |

## Structural acceptance

The current version, optional revision and rollback version come from [SKILL.md](../SKILL.md). Keep historical results in [TEST-REPORT.md](TEST-REPORT.md) and [BEHAVIOR-EVIDENCE.md](BEHAVIOR-EVIDENCE.md). Past release approvals apply only to those releases.

- Check the shared mode table and version-neutral guidance. Verify the active entry and any forwarding path separately on each client.
- Run the structural suite from a full Git checkout. Missing Git evidence must be SKIP with exit 2. A wrong known commit must fail even when both tags agree.
- Build from the [distribution list](package-files.mjs). Run the checker inside an isolated package named `network-reuse-protocol`. Reject private extras, missing files and links. Use a clean checkout for distribution.
- Run [search and metadata](test-search-regression.mjs), [package isolation](test-package-boundary.mjs), [wrong rollback](test-rollback-pin.mjs) and [missing Git](test-missing-git.mjs) regressions.

For efficiency changes run [the paired comparison regression](test-compare-runs.mjs) as well. Keep the activation and delivery checks independent of performance. A lower token total is not a measured price reduction.

## Behavioral acceptance

Use the [scenario suite](test-cases.md), including named-source retrieval, bounded research, normal tasks, and a simple negative control. Record client version, effective source or hash, prompting method, observations, checks and remaining gaps. Report tool denials, missing trace evidence and timeouts independently from the delivered output.

L1 covers files and structure. L2 covers observed client behavior. A synthetic plan or a correct answer does not establish L3 business outcomes, L4 stability or measured savings. Keep live operations outside these fixtures.
