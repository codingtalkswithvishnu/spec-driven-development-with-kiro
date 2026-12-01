# Check the same application at different boundaries

From the repository root:

```text
dotnet run --project 01-local-consent/tests/Consent.Checks
dotnet run --project 06-testing-and-review/Cloud.Checks
node tools/check-mcp.mjs
```

The first command checks local behavior, including failure and concurrency cases.
The second reports 33 cloud adapter checks. It checks API input and ownership
decisions, transactional request construction, publisher retries, and consumer
duplicate/stale-event and partial-batch handling with fake SDK clients; it makes
no AWS calls. The third checks the fixture server's JSON-RPC handshake, both
documents, and rejected invalid requests. They verify different boundaries.

For cloud deployment, follow folder 05 and collect separate evidence. A compiled
handler and synthesized template cannot verify Cognito permissions, deployed
transactions, IAM effectiveness, event recovery, or costs in your account.

For an independent review, provide the accepted spec, relevant diff, and check
results. Ask the reviewer to identify missing evidence and likely failure cases.
Review changes to assertions separately from changes to the implementation.
Record cloud checks not executed as pending rather than complete.

## Requirements, scenarios, and workflow review

Read [requirements-and-scenarios.md](requirements-and-scenarios.md) for the
distinction between EARS, concrete examples, and executable checks.
`consent-withdrawal.feature` is an optional Gherkin discussion example, not a
test runner integration.

The repository's `.kiro/agents/consent-reviewer.json` exposes reading tools only.
Supply a diff and actual evidence; it cannot run a shell command itself. It has
no dependency on an optional personal skill or a documentation MCP server.

The `.kiro/workflows/consent-change.workflow.json` recipe is optional. Review it
before use, enable workflows for your supported Kiro session, and ask Kiro to
run `validate_workflow` before launching it. Supply a bounded `task`, an accepted
`specPath`, and a NEW `runDirectory` under `.kiro/workflow-runs/` in an isolated
worktree. The run directory must not be reused. The recipe does not create a
worktree, push commits, deploy, or post externally.

One implementation step changes application code. Two independent review steps
write separate reports. Verification reruns the relevant checks and controls a
two-attempt cap; unresolved requirements return to a person. Native Kiro runtime
execution still needs signed-in validation. Local material checks establish file
structure, not account eligibility or an available workflow-agent registry.
