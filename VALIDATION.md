# What has been checked

Checked on 1 December 2026. These results apply to this companion revision.
They describe local execution, not a live AWS deployment or healthcare certification.
GitHub Actions records the independent Linux result for each pushed commit.

## Executed results

| Check | Result | What it establishes |
| --- | --- | --- |
| Local consent suite | 13/13 passed | Selected ownership, state, repeat, failure, concurrency, and record-consistency rules in the in-memory model |
| Cloud adapter suite | 33/33 passed, no AWS calls | API decisions and transaction construction; publisher failure handling; consumer duplicate, stale-event, and partial-batch decisions with fake SDK clients |
| MCP protocol check | Passed | Initialization handshake, both fixed documents, rejected unknown tools/arguments, and invalid JSON/request responses |
| Learning-material check | Passed | Portable documentation configuration, restricted reviewer declarations, workflow structure and inputs, and scenario requirement references |
| .NET Release publish | Passed | The three cloud handlers compile into the deployment artifact |
| CDK clean install and synthesis | Passed | Locked dependencies install and produce a CloudFormation template without account lookups |
| Template assertions | Passed | Runtime, JWT-protected route, queues, partial-batch responses, and selected IAM constraints are present |
| Dependency scans | No findings in the executed scans | npm audit found zero vulnerabilities; NuGet reported no vulnerable cloud-project packages, including transitive dependencies |
| PowerShell helper parsing | Passed, four helpers | Helper syntax is accepted; this does not exercise AWS CLI or a deployed API |
| Starter exercise | Passed | The starter compiles, initially fails all 13 unfinished behavior checks, preserves existing brief/notes, and refuses an existing code destination |
| Repository boundary | Passed | Only permitted companion files are included; basic credential-pattern scan passed |

Local tools: .NET SDK 10.0.404, Node.js 24.23.0, and PowerShell 7.7.0 on
macOS ARM64. CI uses .NET 10 and Node.js 24 on Linux. Infrastructure dependencies
are locked: aws-cdk-lib 2.278.0 and the CDK CLI 2.1149.0. Synthesis uses the
library's `Runtime.DOTNET_10` declaration.

## Version-overflow regression

A boundary check reproduced an unchecked integer wrap in the original local
store: a Granted consent at `int.MaxValue` changed to a negative version.
The store now uses checked arithmetic before mutating records. The new check
requires an overflow to leave the consent, audit, and outbox unchanged.
A corresponding cloud-adapter check confirms failure before a transaction is
submitted. The existing completed-repeat check also asserts status, version,
audit count, and outbox count, rather than accepting a successful response alone.

## Reproduce the checks

From the repository root:

```text
dotnet run --project 01-local-consent/tests/Consent.Checks
dotnet run --project 06-testing-and-review/Cloud.Checks
node tools/check-mcp.mjs
node tools/check-learning-materials.mjs
dotnet publish 05-aws-consent/function/Consent.Cloud.csproj -c Release -o 05-aws-consent/function/publish --no-self-contained
dotnet list 05-aws-consent/function/Consent.Cloud.csproj package --vulnerable --include-transitive
node tools/check-repo.mjs
```

Then, from `05-aws-consent/infra`:

```text
npm ci --ignore-scripts
npm run synth -- --quiet
node check-template.mjs
npm audit --audit-level=moderate
```

Stop and investigate a failed command. On Windows, use `npm.cmd` if PowerShell
blocks the `npm.ps1` wrapper; the arguments remain the same.

The previous bundled minimatch advisory is absent from the current locked
installation after the CDK update. Audit data changes; run your own current
scan. A scan with no findings does not establish that every dependency is safe.

## Kiro and scenario boundaries

The saved workflow was checked against the documented node structure, declared
inputs, IDs, and bounded loop. It has not been executed in a signed-in Kiro
client. Run Kiro's `validate_workflow`, resolve agent-registry errors and warnings,
and inspect effective permissions before a small authorized run. The status
file is agent-written evidence to review, not independent release acceptance.
The reviewer configuration likewise needs effective-tool inspection in your
client; its prompt alone is not an access boundary.

The Gherkin file illustrates acceptance examples linked to R1–R6. No BDD runner
or step definitions are installed; the C# suites provide executable assertions.
Documentation MCP configuration is an optional example. `mcpdoc` is a third-party
bridge serving official content; the example constrains its MCP dependency to
`mcp<2` for compatibility. A JSON parse does not prove server startup or retrieval
in your Kiro environment.

## Checks still required in the target environment

- Observe the hook firing and the MCP server connecting in a signed-in Kiro client.
- Validate the reviewer and workflow, then inspect their actual access and outputs.
- Deploy in an authorized development account and verify effective IAM permissions.
- Exercise valid, wrong-owner, invalid/expired-token, unknown-record, repeated,
  and conflicting requests against the protected route.
- Inspect committed consent, audit, and outbox records after accepted changes
  and confirm rejected changes leave no partial state.
- Observe the complete stream-to-bus-to-queue-to-consumer path, delayed delivery,
  duplicates, obsolete versions, failure destinations, and recovery.
- Run the PowerShell sign-in, fixture, request, and administrative replay helpers
  against that deployment. Their live behavior has not been verified here.
- Validate monitoring actions, backup restoration, measured load/cost, retention,
  and resource cleanup for the intended environment.

No AWS resources were deployed during this review. Offline fake-client checks
do not execute DynamoDB expressions, transactions, JWT verification, or IAM.
The runtime path still needs live evidence even when its template synthesizes.
