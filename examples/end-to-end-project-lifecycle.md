# Worked Example: Local Reading List

> This is a fictional, technology-neutral teaching example. It demonstrates document flow and traceability; it is not an implemented product, a tested application or a recommendation to use any particular stack.

## 1. Project brief

### Problem

People save articles and learning resources in multiple places, then lose track of what they intended to read.

### Users

An individual who wants a simple way to collect, organise and revisit links.

### Desired outcomes

- OUT-01 — The user can add and list saved resources.
- OUT-02 — The user can find a saved resource later.
- OUT-03 — The user can mark a resource as read or unread.
- OUT-04 — The user can export their list in a documented portable format.

### Success measures

- A new resource can be saved with a valid title and URL.
- A saved resource can be found by title.
- A resource can be marked read or unread.
- Invalid URLs are rejected with a clear message.
- The user can export their list in a documented portable format.

### Scope

In scope: add, list, search, mark read/unread, export.

Out of scope: shared accounts, social features, automatic article scraping, AI summaries, browser extensions and synchronisation.

### Constraints and assumptions

- Single-user initial release.
- No article content is copied; only user-entered metadata and URLs are stored.
- Data export must be documented.
- The first version should be operable with minimal infrastructure.
- The storage and interface technology are intentionally undecided until project constraints are reviewed.

## 2. Feature specification

### Feature: Save a resource

**User value:** The user can save a link without losing the context of why it matters.

### Requirements

1. REQ-01 (OUT-01): The user can enter a title and an absolute HTTP or HTTPS URL.
2. REQ-02 (OUT-01): The title is required and must not exceed 200 characters.
3. REQ-03 (OUT-01): The URL is validated before storage.
4. REQ-04 (OUT-01): The user may add an optional note.
5. REQ-05 (OUT-03): The system records and persists the resource's read/unread status.
6. REQ-06 (OUT-01): The resource is visible in the list after successful save.
7. REQ-07 (OUT-01): Failed validation does not create a partial record.
8. REQ-08 (OUT-02): The user can search saved resources by title.
9. REQ-09 (OUT-04): The user can export all saved resources in the documented portable format.

### Acceptance criteria

- AC-01 (REQ-01, REQ-06): Given a valid title and an absolute HTTP or HTTPS URL, when the user saves, then exactly one resource appears in the list.
- AC-02 (REQ-02, REQ-07): Given a missing title or a title longer than 200 characters, when the user saves, then the system explains the validation error and creates no resource.
- AC-03 (REQ-03, REQ-07): Given a relative, malformed or non-HTTP(S) URL, when the user saves, then the system rejects it and creates no resource.
- AC-04 (REQ-05): Given an existing resource, when the user changes its status between read and unread, then the selected status is saved and remains correct after reload.
- AC-05 (REQ-09): Given a list of resources, when the user exports, then the export contains every saved resource and can be parsed by the documented format.
- AC-06 (REQ-08): Given saved resources, when the user searches by title, then matching resources are returned and non-matching resources are excluded.
- AC-07 (REQ-04): Given an optional note, when the user saves a resource, then the note is retained with that resource; omitting the note remains valid.

### Failure and security considerations

- Treat user-entered text and URLs as untrusted input.
- Do not fetch arbitrary URLs on the server in the first release; this avoids introducing an unnecessary server-side request-forgery surface.
- Escape resource titles and notes in the presentation layer.
- Define export behavior for empty lists and malformed legacy records.

## 3. Architecture decision record

**Decision:** Use the simplest storage and interface approach that satisfies single-user access, data durability and export requirements.

**Options to evaluate:** local-only storage, a small hosted service, or an existing personal knowledge tool.

**Decision criteria:** user device needs, offline expectations, backup/export, privacy, cost, operational burden and future migration.

**Status:** Pending project-owner selection. No stack is assumed by this example.

## 4. Delivery plan

### SLICE-01 — Resource validation and save
- Related IDs: REQ-01–REQ-04, REQ-06–REQ-07; AC-01–AC-03, AC-07
- Outcome: a valid resource can be created.
- Acceptance: valid input saves once; invalid input saves nothing.
- Verification: tests for required title, 199/200/201-character boundaries, absolute HTTP(S) URL validation and optional-note persistence.
- Risk: inconsistent URL parsing across environments.
- Rollback: remove the new save path without altering existing data.

### SLICE-02 — List, search and read status
- Related IDs: OUT-02, OUT-03, REQ-05, REQ-08; AC-04, AC-06
- Outcome: the user can retrieve and update saved resources.
- Acceptance: title search returns matching items; read status survives reload.
- Verification: unit and persistence tests, including empty and large lists.
- Risk: status update accidentally overwrites notes or metadata.
- Rollback: restore the previous record state from the change transaction or backup.

### SLICE-03 — Export and release
- Related IDs: OUT-04, REQ-09; AC-05
- Outcome: the user can leave the tool without losing their data.
- Acceptance: exported records are complete and parseable.
- Verification: export completeness and parseability checks with special characters, empty notes and multiple records.
- Risk: export omits fields or corrupts Unicode.
- Rollback: disable the export release path while preserving source records.

## 5. Implementation evidence record

For a real implementation, record:

- source commit and changed files;
- data/schema changes;
- exact validation and persistence behavior;
- tests added for each acceptance criterion;
- actual commands run and their results;
- review of the complete diff;
- deployment or runtime environment, if applicable.

This example deliberately does not invent code, commit IDs, test output or deployment results. The implementation evidence must be produced by the actual project.

## 6. Verification report example

| Acceptance criterion | Method | Result in this teaching example |
|---|---|---|
| AC-01 — Valid resource saves exactly once | TEST-01: Persistence test | Not run — no implementation |
| AC-02 — Missing or overlong title creates no record | TEST-02: Validation test | Not run — no implementation |
| AC-03 — Relative, malformed or unsupported URL rejected | TEST-03: Validation test | Not run — no implementation |
| AC-04 — Read status survives reload | TEST-04: Integration test | Not run — no implementation |
| AC-05 — Export is complete and parseable | TEST-05: Export parser and completeness test | Not run — no implementation |
| AC-06 — Title search returns matching resources | TEST-06: Search test | Not run — no implementation |
| AC-07 — Optional note is retained when supplied | TEST-07: Persistence test | Not run — no implementation |

**Conclusion:** Specification and delivery plan demonstrated. Implementation and verification are not performed. This is not a release approval.

## 7. Traceability

| Brief outcome | Requirement | Acceptance evidence | Delivery slice |
|---|---|---|---|
| OUT-01 — Save resources | REQ-01–REQ-04, REQ-06–REQ-07 | AC-01–AC-03, AC-07 / TEST-01–TEST-03, TEST-07 | SLICE-01 |
| OUT-02 — Find resources | REQ-08 | AC-06 / TEST-06 | SLICE-02 |
| OUT-03 — Track reading | REQ-05 | AC-04 / TEST-04 | SLICE-02 |
| OUT-04 — Keep ownership of data | REQ-09 | AC-05 / TEST-05 | SLICE-03 |

## 8. Traceability conventions

IDs are local to a project and must remain stable within that project's artifacts. A concise chain is: OUT (brief outcome) → REQ (specification requirement) → AC (acceptance criterion) → SLICE (delivery unit) → TEST (verification check) → evidence reference. A link can be many-to-many. Do not invent missing IDs; mark gaps and resolve them before treating traceability as complete.

## 9. How to reuse this example

1. Copy the project brief structure and replace the fictional problem with an approved real problem.
2. Convert desired outcomes into observable requirements.
3. Write acceptance criteria before implementation.
4. Record architecture decisions as pending until evidence and approval exist.
5. Break delivery into slices with explicit verification and rollback.
6. Replace every teaching placeholder with actual implementation and test evidence.
7. Never copy the illustrative status values into a real verification report.
