# Incident packet: nightly archive import

## Environment

- Service: Archive Import Worker (fictional).
- Revision: `7f2c91a`.
- Runtime: Linux container, Python 3.12.
- Trigger: scheduled import of a partner CSV.
- Observed window: 2026-12-13 02:00–02:10 UTC.

## Expected behavior

Each CSV row is validated and persisted once. Invalid rows are reported; valid rows continue. The job should finish with an accurate summary.

## Relevant log excerpt

```text
02:00:01 INFO import started batch=842
02:00:02 INFO parsed rows=120
02:00:03 INFO validated rows=118 invalid_rows=2
02:00:04 ERROR database write failed: UNIQUE constraint failed: member.email
02:00:04 ERROR batch aborted
02:00:04 INFO retry scheduled attempt=2
02:00:05 ERROR database write failed: UNIQUE constraint failed: member.email
02:00:05 ERROR batch aborted
02:10:00 WARN job timeout reached
```

## Additional observations supplied by operator

- The partner resent a file that included two records already present in the archive.
- The log does not identify which row caused the constraint failure.
- The log does not show transaction boundaries, insert/update statements, retry policy configuration or whether any rows were committed before the failure.
- No source code, database snapshot or reproduction environment is supplied.
- No command has been run as part of this exercise.

## Important boundary

The packet supports a likely duplicate-key conflict as the first meaningful failure. It does not prove transaction atomicity, the exact offending row, whether partial writes occurred, or the behavior of the retry mechanism.
