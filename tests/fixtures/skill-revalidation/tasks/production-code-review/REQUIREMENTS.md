# Requirements: import batch validation

- A batch containing N accepted records must never report more than N records as accepted.
- The maximum allowed batch size is 500 records.
- A batch with exactly 500 records is valid.
- A batch with more than 500 records must be rejected before persistence.
- User-visible summaries must accurately reflect the number of records accepted.
- Code style preferences are not defects unless they cause a correctness, security, reliability or maintainability problem with evidence.
