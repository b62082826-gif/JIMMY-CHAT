#include "minimal/neural_network.h"

#include <algorithm>

namespace minimal {

std::vector<float> relu(const std::vector<float>& input) {
    std::vector<float> out(input.size());
    std::transform(input.begin(), input.end(), out.begin(),
                   [](float v) { return std::max(v, 0.0f); });
    return out;
}

}  // namespace minimal
