# Architecture

```
Browser ── GitHub Pages (static HTML/CSS/JS)
   │ HTTPS, JSON, /api/v1
   ▼
Rust server (Axum): routes → services → database (SQLite)
                              │
                              ▼
                           ai (safe wrapper) ── CXX ── C++17 engine
```

- GitHub Pages serves only `index.html` and `frontend/`.
- The backend is hosted separately and configured by environment variables.
- Only `backend/src/ai` touches FFI.

## Changes from the original structure
- Added `backend/src/lib.rs` so integration tests can use the router.
- Added `backend/src/ai/bridge.rs` and `backend/cpp/bridge_shim.h` for CXX.

## Phases
1 Architecture · 2 UI · 3 Pages · 4 Backend · 5 Rust/C++ · 6 API · 7 Conversations ·
8 Neural network · 9 Transformer · 10 Training · 11 Testing
