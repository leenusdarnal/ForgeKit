# Worked Example: Local Reading List

> This is a fictional, technology-neutral teaching example. It demonstrates document flow and traceability; it is not an implemented product, a tested application or a recommendation to use any particular stack.

## 1. Project brief

### Problem

People save articles and learning resources in multiple places, then lose track of what they intended to read.

### Users

An individual who wants a simple way to collect, organise and revisit links.

### Desired outcome

The user can add a resource, see saved resources, find one later, and mark it as read.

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

1. The user can enter a title and an absolute HTTP or HTTPS URL.
2. The title is required and has a documented maximum length.
3. The URL is validated before storage.
4. The user may add an optional note.
5. The system records creation time and read status.
6. The resource is visible in the list after successful save.
7. Failed validation does not create a partial record.

### Acceptance criteria

- Given a valid title and HTTPS URL, when the user saves, then exactly one resource appears in the list.
- Given a missing title, when the user saves, then the system explains the error and creates no resource.
- Given a non-HTTP(S) URL, when the user saves, then the system rejects it and creates no resource.
- Given an existing resource, when the user marks it read, then its read status changes and remains correct after reload.
- Given a list of resources, when the user exports, then the export contains every saved resource and can be parsed by the documented format.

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

### Slice 1 — Resource validation and save

- Outcome: a valid resource can be created.
- Acceptance: valid input saves once; invalid input saves nothing.
- Verification: tests for required title, URL scheme, length boundaries and duplicate submission.
- Risk: inconsistent URL parsing across environments.
- Rollback: remove the new save path without altering existing data.

### Slice 2 — List, search and read status

- Outcome: the user can retrieve and update saved resources.
- Acceptance: title search returns matching items; read status survives reload.
- Verification: unit and persistence tests, including empty and large lists.
- Risk: status update accidentally overwrites notes or metadata.
- Rollback: restore the previous record state from the change transaction or backup.

### Slice 3 — Export and release

- Outcome: the user can leave the tool without losing their data.
- Acceptance: exported records are complete and parseable.
- Verification: round-trip export/import tests with special characters, empty notes and multiple records.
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
| Valid resource saves exactly once | Persistence test | Not run — no implementation |
| Missing title creates no record | Validation test | Not run — no implementation |
| Unsupported URL scheme rejected | Validation test | Not run — no implementation |
| Read status survives reload | Integration test | Not run — no implementation |
| Export is complete and parseable | Round-trip test | Not run — no implementation |

**Conclusion:** Specification and delivery plan demonstrated. Implementation and verification are not performed. This is not a release approval.

## 7. Traceability

| Brief outcome | Requirement | Acceptance evidence | Delivery slice |
|---|---|---|---|
| Save resources | Title and URL validation; create record | Valid and invalid input tests | Slice 1 |
| Find resources | List and title search | Search tests | Slice 2 |
| Track reading | Read/unread state | Persistence test | Slice 2 |
| Keep ownership of data | Complete portable export | Round-trip test | Slice 3 |

## 8. How to reuse this example

1. Copy the project brief structure and replace the fictional problem with an approved real problem.
2. Convert desired outcomes into observable requirements.
3. Write acceptance criteria before implementation.
4. Record architecture decisions as pending until evidence and approval exist.
5. Break delivery into slices with explicit verification and rollback.
6. Replace every teaching placeholder with actual implementation and test evidence.
7. Never copy the illustrative status values into a real verification report.
