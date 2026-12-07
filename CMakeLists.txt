# Top-level entry so CMake presets can build and test the C++ engine from the repo root.
cmake_minimum_required(VERSION 3.16)
project(minimal LANGUAGES CXX)

enable_testing()
add_subdirectory(engine)
