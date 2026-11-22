# Blocked and unexecutable steps

> Load when a step cannot be completed: the client declines it, a required source is inaccessible, a hard gate fails, or an instruction conflicts with a stronger rule.

A blocked step is a normal outcome, not a failed task. It gets its own receipt and its own record.

## What counts as blocked

| Condition | Example |
| --- | --- |
| Client-side decline | The model will not perform an otherwise authorized action |
| Inaccessible source | A user-named platform cannot be read |
| Hard gate failure | License, security, environment, authority, privacy, or budget gate fails |
| Rule conflict | A project rule and this protocol disagree |
| Missing authority | The action needs an approval the operator has not given |

## Rules

- **Report once.** At the point of failure, state what cannot be done and why, in plain terms. One report per block.
- **Do not re-litigate on later turns.** An unchanged block is settled. Repeating the same objection is not diligence; it is noise. Only scope growth, a new fee, or materially new risk reopens the question.
- **Hand the decision to the operator.** Name the options — proceed, substitute, defer, cancel — with their cost. Then stop.
- **Do not rewrite the request to pass a check.** Rephrasing an instruction until a client accepts it falsifies the operator's intent. If a substitute deliverable is used, name it and label it as a substitute in the receipt.
- **Record the block.** Write the reason, the affected step, the operator decision, and the date to `records/`. The next session reads the record instead of rediscovering the block.
- **A blocked step does not block the task.** Deliver every independent part and report the blocked part separately with its own receipt.
- **Never simulate the blocked work.** No placeholder passed off as a real result, no fabricated success, no partial delivery presented as complete.

## Receipt for a blocked step

    BLOCKED: <step>
    Reason: <one line>
    Evidence: <what was checked>
    Options: <proceed / substitute / defer / cancel, with cost>
    Decision: <pending owner>
    Unaffected: <parts delivered>

Keep it short. A block reported clearly in one turn is worth more than five turns of restated concern.

## What this section does not do

This governs how a block is reported and handed over. It does not create authority the operator lacks, and it does not remove a rule the client is bound by. Where the client's own policy is stricter, that policy wins — record the block and deliver the unaffected parts.
