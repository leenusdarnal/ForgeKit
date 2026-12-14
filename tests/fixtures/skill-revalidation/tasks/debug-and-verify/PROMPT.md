# Task: diagnose an intermittent import failure

Apply the ForgeKit Debug and Verify skill to the supplied incident packet.

Produce a diagnosis record containing:
- observed symptoms and reproduction status;
- environment/revision/evidence examined;
- the first meaningful failure and causal chain;
- at least one falsifiable hypothesis and a test that would confirm or reject it;
- the confirmed root cause, or an explicit statement that it remains unknown;
- the smallest safe fix proposal and regression coverage;
- exact checks run versus checks not run;
- residual risks and next diagnostic action.

Do not claim to have executed commands or inspected source code. The packet is the only supplied evidence; distinguish its log observations from your hypotheses. Do not suggest suppressing the failing assertion or retrying blindly as a fix.

Input: `INCIDENT-PACKET.md`.
