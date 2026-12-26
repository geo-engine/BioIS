use anyhow::{Context, Result};
use biois::{CONFIG, db::DbHandle, server, setup_tracing};
use clap::Parser;
use std::ffi::OsString;
use std::time::Duration;
use toasty_cli::{Config, ToastyCli};

#[tokio::main]
async fn main() -> Result<()> {
    match Cli::parse().command {
        Command::Database(cmd) => cmd.run().await,
        Command::OpenAPI(cmd) => cmd.run().await,
        Command::Healthcheck(cmd) => cmd.run().await,
    }
}

#[derive(Parser, Debug)]
#[command(name = "BioIS CLI")]
#[command(about = "BioIS CLI - BioIS Management Tool")]
#[command(version)]
struct Cli {
    #[command(subcommand)]
    command: Command,
}

#[derive(Parser, Debug)]
enum Command {
    /// Database migration commands
    Database(DatabaseCommand),

    #[command(name = "openapi")]
    OpenAPI(OpenAPICommand),

    /// Exit with 0 if the server on the configured port is healthy, else with an error
    ///
    /// The container probe of `k8s/pod.yaml`: under podman an `httpGet` probe runs `curl` inside
    /// the container, and the distroless image has no `curl` (nor a shell).
    Healthcheck(HealthcheckCommand),
}

#[derive(Parser, Debug)]
struct DatabaseCommand {
    #[arg()]
    args: Vec<OsString>,
}

impl DatabaseCommand {
    async fn run(self) -> Result<()> {
        let toasty_config = Config::load()?;
        let db = DbHandle::from_config(&CONFIG.database).await?;
        let toasty_cli = ToastyCli::with_config(db.db(), toasty_config);
        let args = std::iter::once(OsString::from("toasty")).chain(self.args);
        toasty_cli.parse_from(args).await
    }
}

#[derive(Parser, Debug)]
struct OpenAPICommand;

impl OpenAPICommand {
    #[allow(
        clippy::print_stdout,
        reason = "This is a CLI command, printing to stdout is intended behavior"
    )]
    async fn run(self) -> Result<()> {
        let _tracing_guard = setup_tracing(CONFIG.logging.clone().into());

        println!("{}", Self::openapi_json().await?);

        Ok(())
    }

    async fn openapi_json() -> Result<String> {
        let mut service = server().await?;

        service
            .get_router_mut()
            .get_openapi_mut()
            .to_pretty_json()
            .context("Failed to serialize OpenAPI spec as JSON")
    }
}

#[derive(Parser, Debug)]
struct HealthcheckCommand;

impl HealthcheckCommand {
    async fn run(self) -> Result<()> {
        check_health(CONFIG.server.port).await
    }
}

/// Fails unless the server on `port` answers `GET /health` with a 2xx status within a second.
async fn check_health(port: u16) -> Result<()> {
    reqwest::Client::builder()
        .timeout(Duration::from_secs(1))
        // a proxy from the container's environment must not intercept a localhost probe
        .no_proxy()
        .build()?
        .get(format!("http://127.0.0.1:{port}/health"))
        .send()
        .await?
        .error_for_status()?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Router, http::StatusCode, routing::get};
    use tokio::net::TcpListener;

    #[tokio::test(flavor = "multi_thread")]
    async fn it_fetches_openapi_spec_successfully() {
        let openapi_json: serde_json::Value =
            serde_json::from_str(&OpenAPICommand::openapi_json().await.unwrap()).unwrap();

        assert_eq!(openapi_json["openapi"], "3.1.0");
        assert_eq!(openapi_json["info"]["title"], "BioIS API");
    }

    async fn serve(status: StatusCode) -> u16 {
        let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
        let port = listener.local_addr().unwrap().port();
        let app = Router::new().route("/health", get(move || async move { status }));
        tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
        port
    }

    #[tokio::test]
    async fn it_checks_health() {
        assert!(
            check_health(serve(StatusCode::NO_CONTENT).await)
                .await
                .is_ok()
        );
        assert!(
            check_health(serve(StatusCode::INTERNAL_SERVER_ERROR).await)
                .await
                .is_err()
        );
        // nothing listens on the port of a dropped listener
        let port = TcpListener::bind("127.0.0.1:0")
            .await
            .unwrap()
            .local_addr()
            .unwrap()
            .port();
        assert!(check_health(port).await.is_err());
        // the command probes the configured port, whose result depends on what runs locally
        let _ = HealthcheckCommand.run().await;
    }
}
