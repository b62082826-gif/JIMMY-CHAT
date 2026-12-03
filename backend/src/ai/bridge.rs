#[cxx::bridge(namespace = "jimmy")]
pub mod ffi {
    unsafe extern "C++" {
        include!("bridge_shim.h");

        fn engine_version_ffi() -> UniquePtr<CxxString>;
        fn model_ready() -> bool;
    }
}
