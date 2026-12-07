# Rust / C++ integration plan

Cargo compiles the C++ through `cxx-build` (`apps/api/build.rs`, sources in `engine/`). CMake is only for
building and testing the engine without Rust.

| Step | Phase | Work |
|------|-------|------|
| Bridge proof (done) | 1 | `engine_version`, `model_ready` reach `/health` |
| Error handling | 5 | C++ exceptions map to Rust `Result` |
| Tokenizer | 5/8 | `encode` / `decode` across the bridge |
| Engine object | 9 | Opaque `UniquePtr<Engine>`, model loaded once |
| Inference | 9 | Runs in `tokio::task::spawn_blocking`, bounded concurrency |
| Streaming | 9 | Token-by-token calls, cancellable, sent to the client |

Rules: no raw pointers in the public Rust API; the C++ side never opens network
connections; model files are read only from `models/`.

Memory target: 8 GB RAM, CPU inference. Model size is chosen in Phase 9.

## Dependencies
Axum, Tokio, tower-http, tracing (MIT); Serde, serde_json, CXX (MIT or Apache-2.0).
SQLite support is added in Phase 7.
