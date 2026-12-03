use axum::Json;
use serde::Serialize;

use crate::services::system;

#[derive(Serialize)]
pub struct Health {
    status: &'static str,
    engine_version: String,
    model_ready: bool,
}

pub async fn health() -> Json<Health> {
    let info = system::engine_info();
    Json(Health {
        status: "ok",
        engine_version: info.version,
        model_ready: info.model_ready,
    })
}
