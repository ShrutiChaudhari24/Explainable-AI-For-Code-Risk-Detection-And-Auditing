# XAI Explanation Guide

This file documents the XAI outputs produced by `app.core.xai_engine` (SHAP-based).

Output structure

- `tokens`: list of tuples `(token, importance)` ordered arbitrarily. Importance is a signed float; larger absolute values indicate stronger influence.
- `lines`: list of line numbers heuristically mapped from top token importance.

Example explanation snippet

{
  "tokens": [["malloc", 0.25], ["free", -0.05], ...],
  "lines": [12, 13]
}

Mapping to frontend XAI schema

Every finding returned by `/api/analyze` includes `highlighted_lines` which are derived from `lines` in the SHAP output. Use the `tokens` array to render token-level highlights in the frontend UI.

Caveats

- SHAP token mapping is heuristic for code: it uses a word-level masker and then searches for top tokens in the original source to map to line numbers. For tightly tokenized languages, consider an AST-based mapping for precise line/token locations.
- For large files, compute SHAP explanations asynchronously to avoid blocking API responses.
