#include <iostream>
#include <vector>

#include "minimal/engine.h"
#include "minimal/neural_network.h"

int main() {
    const std::vector<float> expected{0.0f, 0.0f, 2.0f};
    if (minimal::relu({-1.0f, 0.0f, 2.0f}) != expected || minimal::model_ready() ||
        minimal::engine_version().empty()) {
        std::cerr << "engine_test failed\n";
        return 1;
    }
    return 0;
}
