# Repository setup quick guide

This document is a short entry point. Follow the complete Project Starter Guide in PROJECT-STARTER-GUIDE.md for the full process.

## 1. Create the project repository

Create a repository in the hosting service of your choice. Decide visibility, ownership, licence, default branch and access controls. Do not assume it must be GitHub.

## 2. Establish project context

Copy and complete templates/project-brief.md and templates/agent-instructions.md. Place adapted agent instructions in the file or location recognized by your chosen coding agent. Keep the instructions under version control so the team and agent use the same source of truth.

## 3. Inspect before selecting tools

Document the problem, constraints, users, data, scale, security, budget, team capabilities and operational expectations. Use STACK-SELECTION.md to compare technology options.

## 4. Ask the agent to plan first

Have the agent inspect the repository and produce:
- a summary of what exists;
- questions, assumptions and risks;
- a proposed architecture and rationale;
- a phased implementation plan;
- acceptance criteria and verification steps.

Do not approve implementation based on a stack list or generated file tree alone.

## 5. Implement in verified slices

Work on one coherent outcome at a time. Require tests or other evidence for each acceptance criterion. Review the diff and keep project documentation current.

## 6. Prepare for release

Apply the quality gates in QUALITY-GATES.md, complete the release checklist and document known limitations, rollback and operational ownership.
