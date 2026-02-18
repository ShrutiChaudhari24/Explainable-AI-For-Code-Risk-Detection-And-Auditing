# Dataset Schema

This document describes the expected schema for the provided dataset used to train the vulnerability detection model.

Primary columns (required):

- `code` (string): The source code snippet to be audited. In the provided CSV this column contains small code fragments (C/C++/Python/etc.).
- `label` (int): Binary label where `1` indicates a vulnerable/non-compliant snippet and `0` indicates safe/compliant.

Common additional columns (optional):

- `id` (int): Unique identifier for the row.
- `cwe` (string): CWE identifier for the vulnerability type (if known).
- `standard` (string): Compliance standard or rule reference (e.g., CERT-C, ISO-17961, OWASP).
- `rule_id` (string): Rule identifier from static analysers.
- `risk_level` (string): Human-assigned risk level (High/Medium/Low).
- `rationale` (string): Short rationale describing the issue.
- `function_name` (string): Name of the function where the issue occurs.
- `project` (string): Project or module name.

Notes and processing rules

- The training script `backend/train.py` will attempt to find the `code` and `label` columns automatically. If your CSV uses different names, rename them or pass a preprocessed CSV with `text` and `labels` columns.
- Labels will be coerced to integers. Non-numeric or missing labels are treated as `0`.
- Code snippets are treated as plain text; tokenization is handled by the model tokenizer (CodeBERT by default).

Example row (CSV):

id,label,cwe,standard,rule_id,risk_level,rationale,function_name,project,code
1,1,CWE-190,CERT-C,INT30-C,High,Integer overflow,op_b1a2c5,drivers,"int op_b1a2c5(int a,int b){ return a*b; }"

If you need assistance adapting the CSV file to the expected format, I can add a small preprocessing utility to normalize column names and remove problematic rows.
