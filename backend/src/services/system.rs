use crate::ai;

pub struct EngineInfo {
    pub version: String,
    pub model_ready: bool,
}

pub fn engine_info() -> EngineInfo {
    EngineInfo {
        version: ai::engine_version(),
        model_ready: ai::model_ready(),
    }
}
