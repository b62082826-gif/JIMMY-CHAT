fn main() {
    cxx_build::bridge("src/ai/bridge.rs")
        .file("cpp/engine.cpp")
        .file("cpp/neural_network.cpp")
        .include("cpp")
        .std("c++17")
        .compile("jimmy_engine");

    for path in ["src/ai/bridge.rs", "cpp"] {
        println!("cargo:rerun-if-changed={path}");
    }
}
