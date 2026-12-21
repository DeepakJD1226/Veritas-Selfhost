# Reliability patch

- Normal editing is now the default; optional detector setup no longer blocks ordinary use.
- Model HTTP errors are handled before JSON parsing; empty successful responses have an explicit error.
- Detector readiness checks cannot race to overwrite an active request.
- Windows setup uses the same direct loopback transport as the backend.
- Browser checks character limits and reports unreadable gateway responses and hosted disconnects.
- Requests disconnected before model processing are cancelled.

Run `npm test` for regression tests. On Windows install Node.js 22+ and Ollama, run SETUP_WINDOWS.bat, then START_WINDOWS.bat. Optional detector: SETUP_TARGET_WINDOWS.bat. Real model inference, browser interaction and Render deployment were not verified in the patch environment. Detector scores are not proof of authorship or guaranteed to match external tools.
