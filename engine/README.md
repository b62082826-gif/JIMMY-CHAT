# minimal engine (C++17)

Native code used by the Rust API through CXX (see `apps/api/build.rs`).

| Folder | Contents today |
|--------|----------------|
| `include/minimal/` | Public headers: `engine.h`, `neural_network.h` |
| `src/core/` | `engine.cpp` (version, `model_ready`) |
| `src/models/` | `neural_network.cpp` (a ReLU function, nothing more) |
| `src/inference/`, `src/tokenizer/`, `src/utils/` | Empty. Filled in later phases |
| `tests/` | `engine_test.cpp` |

There is no model and no inference yet; `model_ready()` always returns false.

Build and test without Rust, from the repository root:

    cmake --preset default
    cmake --build --preset default
    ctest --preset default
