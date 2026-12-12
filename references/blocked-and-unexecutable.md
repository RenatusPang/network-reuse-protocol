# Blocked and unexecutable steps

> Load when an authorized step fails, cannot start, or returns an uncertain outcome.

## Select a reader and recover from repeated failures

Choose a reader already verified for the same client, environment, data boundary and source. Group independent, explicitly identified inputs when the tool reports a result per file. Keep missing items separate. Avoid scanning a directory to rediscover known paths. A permission denial never authorizes another route.

For a recurring technical failure, compare the error, current environment and operation with the previous receipt. Reuse the smallest proven remedy only on a match. Check the result against the original requirement. Retire that preference when the environment changes or the remedy fails. Record a reusable correction in the existing project record only when it will help future work. Do not generalize a local problem to all clients. Never treat a read recovery as authority to retry a write.

## Diagnose the condition

| Condition | Action |
| --- | --- |
| Temporary read failure or recoverable local error | Check the cause and use a bounded retry or a reversible repair within the current authority. Follow existing retry limits. Use an equivalent authorized tool when it reaches the same required source. Stop retrying when the condition persists or the risk changes. |
| Write outcome unknown | Read the owning system's state or receipt first. Accept completion when the full expected effect is confirmed. Within existing authority and retry limits, replay only with authoritative evidence that the write did not take effect or with a documented server-side idempotency guarantee for the original key, operation, target, and parameters within the valid replay window. A delayed or inconclusive lookup alone permits no new submission. Keep a partial or mismatched result and its dependents pending. |
| Missing required input, source, access, or approval | Identify the precise prerequisite. Keep that step pending. Offer a substitute only if it is permitted and label it in the receipt. Ask for a decision when the substitute changes the requested source, deliverable, scope, cost, or risk. |
| Hard gate failure or stronger rule conflict | Pause the affected operation and explain the governing requirement. Offer an allowed alternative where available. Rephrasing or moving to another tool gives no additional authority. |
| Failed implementation verification | Pause repeated patching and consult existing solutions before revisiting the design. Diagnose missing prerequisites or uncertain writes using the matching condition above. |

A tracking ID supports correlation. Treat it as an idempotency key only when the service documents how it deduplicates requests, checks intent, and retains the key. [AWS Builders' Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Stripe API reference](https://docs.stripe.com/api/idempotent_requests)

## Continue independent work

Pause the affected step and its dependents. A deliverable can continue when its inputs, permissions, and verified prerequisites hold and its execution does not change or depend on the blocked or uncertain state. Check shared accounts, quotas, cross-file invariants, and downstream rules that might treat a partial artifact as final. Keep draft-only work out of delivery channels. Finish and verify independent work while any needed decision is pending. When all remaining work shares the blocked prerequisite, report the smallest action needed and stop.

Use the appropriate project record for one receipt per blocker. Record the affected step, evidence, date, available options and their cost, any decision, and what was delivered. Progress can point to the receipt. Reuse it in later turns while the condition is unchanged. Recheck when relevant evidence, authorization, scope, cost, or risk changes, or when the operator asks for a fresh check. Before resuming, verify the prerequisite and current state, including changes made since the pause. Reuse unchanged completed work and resume only the affected pending or changed parts within existing authority. Recheck consistency if the resumed work changes a combined deliverable.

Report each independent artifact with its own status. Before reporting overall completion, verify every required acceptance condition. A successful summary or cleanup has its own status. Keep unmet requirements pending and label any permitted substitute. [Airflow Dag Run status](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html#dag-run-status)

## Receipt for a blocked step

    BLOCKED: <affected step and dependents>
    Evidence: <observed condition and date>
    Next action: <smallest prerequisite or applicable options and cost>
    Decision: <pending, deferred, canceled, or authorized>
    Delivered: <independent work and validation>

Use the existing project record or `records/` when appropriate. Retain only the details needed for a later handover.
