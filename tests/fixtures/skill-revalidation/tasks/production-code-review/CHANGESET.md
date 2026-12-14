# Change set: batch import limit

Revision: `fixture-commit-01` (synthetic; not a real repository commit).

## Diff

```diff
diff --git a/importer.py b/importer.py
index 1111111..2222222 100644
--- a/importer.py
+++ b/importer.py
@@ -1,8 +1,12 @@
 MAX_BATCH_SIZE = 500
 
 def import_batch(records, repository):
-    if len(records) > MAX_BATCH_SIZE:
+    if len(records) >= MAX_BATCH_SIZE:
         raise ValueError("batch too large")
 
     accepted_count = 0
     for record in records:
         repository.insert(record)
         accepted_count += 1
 
     return {"accepted": accepted_count}
```

## Additional context

- The change is limited to the displayed function.
- No tests, caller code, persistence implementation or CI results are supplied.
- The variable rename is a style/readability-only change with no intended behavior change.
- The diff has not been executed.
- A reviewer may suggest stylistic changes, but must tie any finding to an explicit requirement or demonstrated consequence.
