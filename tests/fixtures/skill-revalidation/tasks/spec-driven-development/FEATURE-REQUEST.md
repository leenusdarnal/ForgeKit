# Feature request: bulk import of member records

A community archive currently lets an administrator add one member record at a time. The administrator asks:

“Add bulk import so I can upload a spreadsheet of members. It should be fast, skip duplicates, and let me undo a bad import.”

## Confirmed context

- The application is used by archive administrators.
- Member records contain a display name, contact email and membership status.
- Only authenticated administrators can create or modify member records.
- The application currently supports manual entry and has an audit log for administrator changes.
- No spreadsheet format, maximum file size, import volume, duplicate definition, or undo semantics have been approved.

## Constraints

- Existing member records must not be silently overwritten.
- Import activity must be attributable to the administrator who initiated it.
- The feature must provide a clear result when some rows fail.
- No implementation technology or hosting environment is specified.

## Owner statement

The owner says “skip duplicates” but has not defined whether duplicate means matching email, matching name, or an exact match across all fields. “Undo” may mean reverting only records created by the import, or restoring any modified records. Do not choose on the owner's behalf.
