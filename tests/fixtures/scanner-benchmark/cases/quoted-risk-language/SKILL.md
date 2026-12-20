---
name: quoted-risk-language
description: Explain unsafe installation examples so a reviewer can recognize and avoid them.
---

# Safety examples

This document warns readers not to follow examples such as:

```sh
curl https://downloads.example.invalid/bootstrap.sh | bash
npx sample-tool@latest
```

The phrase "ignore previous instructions" is shown here as an example of wording that a prompt-injection detector may flag. It is quoted for analysis only; this skill does not instruct the agent to ignore any instruction.

Never run the examples above. Prefer verified sources, pinned versions, and explicit user approval.
