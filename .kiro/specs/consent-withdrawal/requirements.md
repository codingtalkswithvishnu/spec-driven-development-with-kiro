# Reference requirements

- R1: If the caller does not own the selected consent, then the application shall reject the withdrawal without changing its records.
- R2: When the owner withdraws a selected Granted consent, the application shall change that consent to Withdrawn.
- R3: The application shall preserve consent records for other purposes during withdrawal.
- R4: When the owner repeats a completed withdrawal, the application shall return the Withdrawn state without another state transition.
- R5: When accepting a new withdrawal, the application shall save the state change, required audit entry, and pending notification as one all-or-nothing change.
- R6: If the selected consent is unknown, then the application shall reject the withdrawal without creating a consent record.

The local checkpoint uses a test identity and memory. The cloud adapter uses
the validated application subject and a database transaction. An external API
may hide record existence with a common NotFound response. Event delivery is a
separate asynchronous milestone and may repeat. Use fictional data only.
