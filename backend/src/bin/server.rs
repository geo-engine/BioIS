use std::time::Duration;

use biois::{CONFIG, server, setup_tracing};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // Container probe for `k8s/pod.yaml`. Under podman an `httpGet` probe runs `curl` inside the
    // container, and the distroless image has no `curl` (nor a shell), so the server binary
    // checks its own `/health` route instead.
    if std::env::args().nth(1).as_deref() == Some("healthcheck") {
        std::process::exit(i32::from(!is_healthy(CONFIG.server.port).await));
    }

    let _tracing_guard = setup_tracing(CONFIG.logging.clone().into());

    let service = server().await?;
    service.serve().await
}

/// Whether the server on `port` answers `GET /health` with a 2xx status within a second.
async fn is_healthy(port: u16) -> bool {
    reqwest::Client::builder()
        .timeout(Duration::from_secs(1))
        // a proxy from the container's environment must not intercept a localhost probe
        .no_proxy()
        .build()
        // only fails if the TLS backend cannot start; the panic exits non-zero, i.e. unhealthy
        .expect("a plain HTTP client always builds")
        .get(format!("http://127.0.0.1:{port}/health"))
        .send()
        .await
        .is_ok_and(|response| response.status().is_success())
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Router, http::StatusCode, routing::get};
    use tokio::net::TcpListener;

    async fn serve(status: StatusCode) -> u16 {
        let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
        let port = listener.local_addr().unwrap().port();
        let app = Router::new().route("/health", get(move || async move { status }));
        tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
        port
    }

    #[tokio::test]
    async fn it_checks_health() {
        assert!(is_healthy(serve(StatusCode::NO_CONTENT).await).await);
        assert!(!is_healthy(serve(StatusCode::INTERNAL_SERVER_ERROR).await).await);
        // nothing listens on the port of a dropped listener
        let port = TcpListener::bind("127.0.0.1:0")
            .await
            .unwrap()
            .local_addr()
            .unwrap()
            .port();
        assert!(!is_healthy(port).await);
    }
}
