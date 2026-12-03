#pragma once
#include <vector>

namespace jimmy {

// Rectified linear unit applied element-wise. Tensor operations arrive in Phase 8.
std::vector<float> relu(const std::vector<float>& input);

}  // namespace jimmy
