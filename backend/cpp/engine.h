#pragma once
#include <string>

namespace jimmy {

// Version of the native engine.
std::string engine_version();

// True only when a trained model is loaded. Always false until Phase 9.
bool model_ready() noexcept;

}  // namespace jimmy
