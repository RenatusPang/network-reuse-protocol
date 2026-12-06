# Blocked and unexecutable steps

> Load when an authorized step fails, cannot start, or returns an uncertain outcome.

## Diagnose the condition

| Condition | Action |
| --- | --- |
| Temporary read failure or recoverable local error | Check the cause and use a bounded retry or a reversible repair within the current authority. Follow existing retry limits. Use an equivalent authorized tool when it reaches the same required source. Stop retrying when the condition persists or the risk changes. |
| Write outcome unknown | Read the owning system's current state or receipt using the operation's identifier before retrying. Accept the write only when its full expected effect is confirmed. Retry only with authoritative evidence that the write did not land and when a retry is safe under the existing authority. A delayed or inconclusive lookup, a partial write, or a mismatched receipt leaves the write and its dependents pending. |
| Missing required input, source, access, or approval | Identify the precise prerequisite. Keep that step pending. Offer a substitute only if it is permitted and label it in the receipt. Ask for a decision when the substitute changes the requested source, deliverable, scope, cost, or risk. |
| Hard gate failure or stronger rule conflict | Pause the affected operation and explain the governing requirement. Offer an allowed alternative where available. Rephrasing or moving to another tool gives no additional authority. |
| Failed implementation verification | Pause repeated patching and consult existing solutions before revisiting the design. Diagnose missing prerequisites or uncertain writes using the matching condition above. |

## Continue independent work

Pause the affected step and its dependents. A deliverable can continue when its inputs, permissions, and verified prerequisites hold and its execution does not change or depend on the blocked or uncertain state. Check shared accounts, quotas, cross-file invariants, and downstream rules that might treat a partial artifact as final. Keep draft-only work out of delivery channels. Finish and verify independent work while any needed decision is pending. When all remaining work shares the blocked prerequisite, report the smallest action needed and stop.

Use the appropriate project record for one receipt per blocker. Record the affected step, evidence, date, available options and their cost, any decision, and what was delivered. Progress can point to the receipt. Reuse it in later turns while the condition is unchanged. Recheck when relevant evidence, authorization, scope, cost, or risk changes, or when the operator asks for a fresh check. Before resuming, verify the prerequisite and current state, including changes made since the pause. Reuse unchanged completed work and resume only the affected pending or changed parts within existing authority. Recheck consistency if the resumed work changes a combined deliverable.

Keep unverified steps pending in delivery reports. Label permitted substitute work as a substitute and identify any unfulfilled requirement.

## Receipt for a blocked step

    BLOCKED: <affected step and dependents>
    Evidence: <observed condition and date>
    Next action: <smallest prerequisite or applicable options and cost>
    Decision: <pending, deferred, canceled, or authorized>
    Delivered: <independent work and validation>

Use the existing project record or `records/` when appropriate. Retain only the details needed for a later handover.
