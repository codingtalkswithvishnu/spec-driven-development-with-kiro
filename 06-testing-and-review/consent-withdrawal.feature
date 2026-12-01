# Discussion examples linked to the accepted rules, not wired to a BDD runner.
Feature: Withdraw an existing consent for one purpose

  @R1 @R2
  Scenario: An owner withdraws Granted consent
    Given P-001 owns consent C-001 for research-demo
    And C-001 is Granted at version 1
    When P-001 requests withdrawal of C-001
    Then C-001 is Withdrawn at version 2

  @R4
  Scenario: An owner repeats a completed withdrawal
    Given P-001 owns consent C-001 for research-demo
    And C-001 is Withdrawn at version 2
    When P-001 requests withdrawal of C-001 again
    Then C-001 remains Withdrawn at version 2
    And no additional withdrawal transition is recorded

  @R1
  Scenario: Another caller cannot change a withdrawn consent
    Given P-001 owns consent C-001 for research-demo
    And C-001 is Withdrawn at version 2
    When P-002 requests withdrawal of C-001
    Then the request is rejected
    And C-001 remains Withdrawn at version 2
