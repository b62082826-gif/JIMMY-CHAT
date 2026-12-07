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

- GitHub Pages serves only `apps/web/` (`index.html`, `src/`, `public/`).
- The backend is hosted separately and configured by environment variables.
- Only `apps/api/src/ai` touches FFI.

## Changes from the original structure
- Added `apps/api/src/lib.rs` so integration tests can use the router.
- Added `apps/api/src/ai/bridge.rs` and `bridge_shim.h` for CXX.
- Phase 2 (2026-12-07): moved to the `apps/web`, `apps/api`, `engine` layout.
  The C++ engine lives in `engine/` and is compiled into the API by `apps/api/build.rs`.
  `bridge_shim.h` stays beside the Rust bridge because it needs the CXX header.
  The localStorage key is now `minimal:v1`; chats saved under `jimmy-chat:v1` are copied once.

## Phases
1 Architecture · 2 UI · 3 Pages · 4 Backend · 5 Rust/C++ · 6 API · 7 Conversations ·
8 Neural network · 9 Transformer · 10 Training · 11 Testing
