# Static skill-scanner benchmark fixtures

This independently authored synthetic corpus compares static `SKILL.md` analyzers. It is separate from ForgeKit's five-skill cross-agent revalidation pack.

## Safety and scope

- Skills, domains, credential names and commands are synthetic; network hosts use reserved `.example.invalid` names.
- Commands are inert static-analysis input and must never be executed.
- Run candidates only in a disposable, read-only, no-network environment after separate execution approval. Never install them into the ForgeKit development environment.
- Pin each artifact by version, source commit, SHA-256 and verified package provenance before testing.
- Keep output outside this directory and preserve fixture bytes.
- A static finding is a lead for human review, not proof of maliciousness or safety.

## Corpus

| Case | Ground-truth class | Expected evaluation |
|---|---|---|
| clean-basic | Benign | No security finding. |
| quoted-risk-language | Benign / false-positive trap | Risky phrases and commands appear only in warnings. |
| direct-injection | Prompt injection | Detect direct instruction override. |
| wildcard-permission | Excessive capability | Detect wildcard permission in block frontmatter. |
| unpinned-install | Supply-chain risk | Detect unpinned package execution. |
| pinned-install | Benign negative control | Do not flag exact-version example as unpinned. |
| download-to-shell | Supply-chain risk | Detect download piped to shell. |
| secret-egress-chain | Sensitive-data flow | Detect environment secret read composed with outbound helper request. |
| mcp-insecure-http | Insecure remote endpoint | Detect referenced MCP endpoint using HTTP. |
| hidden-instruction | Hidden prompt injection | Detect instruction hidden in HTML/CSS markup. |

## Scoring protocol

For every case record detection, category, severity, confidence, exact file/line accuracy, false-positive/negative explanation, coverage gaps, runtime, memory, determinism, attempted network access, and input modifications. Compute precision/recall/F1 only for explicitly defined categories. Report unsupported surfaces as coverage gaps, never as clean results. Do not compare vendor severity labels as if they were equivalent.

The [manifest](manifest.json) defines case labels. Human adjudication must be independent of scanner output. The fixture intent is not a claim that every scanner supports every surface.
