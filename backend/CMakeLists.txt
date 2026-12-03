# Builds the C++ engine on its own (without Rust) for development and C++ tests.
cmake_minimum_required(VERSION 3.16)
project(jimmy_engine LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_library(jimmy_engine STATIC cpp/engine.cpp cpp/neural_network.cpp)
target_include_directories(jimmy_engine PUBLIC cpp)

enable_testing()
add_executable(engine_test tests/engine_test.cpp)
target_link_libraries(engine_test PRIVATE jimmy_engine)
add_test(NAME engine_test COMMAND engine_test)
