# Bunqueue Embedded Example

This example runs background jobs with [bunqueue](https://bunqueue.dev) in embedded mode.
Hono serves the HTTP requests and bunqueue stores jobs in a local SQLite file.

## Setup

1. Install [Bun](https://bun.com/).

2. Install dependencies:

```bash
bun install
```

3. Start the server:

```bash
bun run start
```

## Endpoints

| Method | Path      | Description                         |
| ------ | --------- | ----------------------------------- |
| POST   | `/report` | Queue a job that generates a report |
| POST   | `/email`  | Queue a job that emails the report  |
| GET    | `/health` | Health check                        |

```bash
curl -X POST http://localhost:3000/report
# returns {"jobId":"...","status":"queued"}

curl -X POST http://localhost:3000/email
# returns {"jobId":"...","status":"queued"}

curl http://localhost:3000/health
# returns {"status":"ok"}
```

Run `/report` first. The email job reads the generated report.

## Environment Variables

| Variable      | Default     | Description                          |
| ------------- | ----------- | ------------------------------------ |
| `PORT`        | `3000`      | HTTP port                            |
| `STORAGE_DIR` | `./storage` | Queue database and generated reports |

---

Not affiliated with or endorsed by the bunqueue project.
