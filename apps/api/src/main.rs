use axum::http::HeaderValue;
use minimal_backend::routes;
use tracing_subscriber::EnvFilter;

const DEFAULT_BIND: &str = "127.0.0.1:8080";
const DEFAULT_ORIGINS: &str = "http://localhost:5500,http://127.0.0.1:5500";

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::fmt()
        .with_env_filter(
            EnvFilter::try_from_default_env().unwrap_or_else(|_| "info,tower_http=debug".into()),
        )
        .init();

    let bind = std::env::var("MINIMAL_BIND").unwrap_or_else(|_| DEFAULT_BIND.into());
    let origins = std::env::var("MINIMAL_ALLOWED_ORIGINS")
        .unwrap_or_else(|_| DEFAULT_ORIGINS.into())
        .split(',')
        .map(str::trim)
        .filter(|o| !o.is_empty())
        .map(HeaderValue::from_str)
        .collect::<Result<Vec<_>, _>>()?;

    if origins.iter().any(|o| o == "*") {
        return Err("MINIMAL_ALLOWED_ORIGINS must list exact origins, not *".into());
    }

    let listener = tokio::net::TcpListener::bind(&bind).await?;
    tracing::info!(%bind, "minimal backend listening");
    axum::serve(listener, routes::router(origins))
        .with_graceful_shutdown(async {
            let _ = tokio::signal::ctrl_c().await;
        })
        .await?;
    Ok(())
}
