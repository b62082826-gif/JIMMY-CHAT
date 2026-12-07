// Compiles the C++ engine (../../engine) into the Rust binary through CXX.
fn main() {
    cxx_build::bridge("src/ai/bridge.rs")
        .file("../../engine/src/core/engine.cpp")
        .file("../../engine/src/models/neural_network.cpp")
        .include("../../engine/include")
        .include("src/ai")
        .std("c++17")
        .compile("minimal_engine");

    for path in ["src/ai", "../../engine/include", "../../engine/src"] {
        println!("cargo:rerun-if-changed={path}");
    }
}
