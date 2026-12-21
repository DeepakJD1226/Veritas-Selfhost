# Performance update
- Quick edit is now the browser default: one accepted candidate plus a separate meaning review, rather than three candidates plus review. Retries may add calls.
- Ollama keeps the model resident for 15 minutes instead of five; this may use RAM/VRAM longer.
- Single-candidate review output budget is 512 tokens instead of 1600. Multi-candidate reviews retain the original budget. Context size remains stable.
- Deep mode and detector target behavior remain unchanged; API default remains deep for compatibility.
- All 90 existing tests pass. No live Ollama benchmark was possible; actual latency and quality are not verified.
