use axum::{
    body::{to_bytes, Body},
    http::{header, HeaderValue, Request, StatusCode},
};
use jimmy_chat_backend::routes::router;
use tower::ServiceExt;

const ORIGIN: &str = "http://localhost:5500";

async fn get_health(origin: &str) -> axum::response::Response {
    router(vec![HeaderValue::from_static(ORIGIN)])
        .oneshot(
            Request::get("/api/v1/health")
                .header(header::ORIGIN, origin)
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap()
}

#[tokio::test]
async fn health_reports_engine_through_ffi() {
    let res = get_health(ORIGIN).await;
    assert_eq!(res.status(), StatusCode::OK);
    assert_eq!(res.headers()[header::ACCESS_CONTROL_ALLOW_ORIGIN], ORIGIN);
    let bytes = to_bytes(res.into_body(), 1024).await.unwrap();
    let json: serde_json::Value = serde_json::from_slice(&bytes).unwrap();
    assert_eq!(json["status"], "ok");
    assert_eq!(json["engine_version"], "0.1.0");
    assert_eq!(json["model_ready"], false);
}

#[tokio::test]
async fn unknown_origin_gets_no_cors_header() {
    let res = get_health("https://evil.example").await;
    assert!(res
        .headers()
        .get(header::ACCESS_CONTROL_ALLOW_ORIGIN)
        .is_none());
}
