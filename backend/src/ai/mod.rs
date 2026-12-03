//! Safe Rust wrapper around the C++ engine. No other module touches FFI.
mod bridge;

pub fn engine_version() -> String {
    bridge::ffi::engine_version_ffi()
        .to_string_lossy()
        .into_owned()
}

pub fn model_ready() -> bool {
    bridge::ffi::model_ready()
}
