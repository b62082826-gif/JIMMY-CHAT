#pragma once
#include <memory>
#include <string>

#include "minimal/engine.h"
#include "rust/cxx.h"

namespace minimal {

// Adapts std::string to a type CXX can return to Rust.
inline std::unique_ptr<std::string> engine_version_ffi() {
    return std::make_unique<std::string>(engine_version());
}

}  // namespace minimal
