# Builds the C++ engine on its own (without Rust) for development and C++ tests.
cmake_minimum_required(VERSION 3.16)
project(minimal_engine LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_library(minimal_engine STATIC
    src/core/engine.cpp
    src/models/neural_network.cpp)
target_include_directories(minimal_engine PUBLIC include)

enable_testing()
add_executable(engine_test tests/engine_test.cpp)
target_link_libraries(engine_test PRIVATE minimal_engine)
add_test(NAME engine_test COMMAND engine_test)
