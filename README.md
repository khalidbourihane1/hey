# Hey

A dependency-free Node.js web application configured for Alloy development sessions.

## Run with Alloy Compose

```sh
docker compose -f docker-compose.alloy.yaml up -d
```

The application listens on port `3000`. Alloy proxies it at `http://localhost:8080`.

The service health endpoint is available at `/health`.
