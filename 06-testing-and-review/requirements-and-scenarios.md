# Choose the representation that answers the question

The accepted requirements remain in
[requirements.md](../.kiro/specs/consent-withdrawal/requirements.md).
The Gherkin file is an optional discussion aid. It is not executed by the C#
check programs and no BDD runner is installed by these examples.

| Need | Representation | Consent example |
| --- | --- | --- |
| Describe user value | Story or brief | An owner needs to withdraw one permission |
| State the general rule | EARS requirement | A completed repeat creates no new transition |
| Explain one acceptance situation | Plain example or Gherkin | C-001 starts Withdrawn at version 2 and stays there |
| Examine combinations | Decision table | Owner/different owner, Granted/Withdrawn, known/unknown |
| Explain change over time | State diagram | Granted becomes Withdrawn; a repeat stays Withdrawn |
| Exercise a general invariant | Property-oriented check | Unselected purposes stay unchanged across retries |

Choose one main record and add another view only when it clarifies something.
Tag scenarios with requirement references. If a scenario and its rule disagree,
resolve the intended behavior before changing code or assertions.

R4 maps to the local check named `R4 repeats without another transition` and
to `repeat avoids another transaction` in the cloud-adapter suite. The local
check exercises an in-memory implementation; the adapter check inspects fake
SDK calls. Neither establishes live event delivery or IAM behavior.

For a real Gherkin runner, step definitions would connect the examples to
actions and assertions. Reuse the application boundary rather than implementing
a second copy of the business rules in those steps. Review a compatible runner
and its version separately if the team chooses that integration.
