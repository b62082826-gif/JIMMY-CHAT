#include <iostream>
#include <vector>

#include "engine.h"
#include "neural_network.h"

int main() {
    const std::vector<float> expected{0.0f, 0.0f, 2.0f};
    if (jimmy::relu({-1.0f, 0.0f, 2.0f}) != expected || jimmy::model_ready() ||
        jimmy::engine_version().empty()) {
        std::cerr << "engine_test failed\n";
        return 1;
    }
    return 0;
}
