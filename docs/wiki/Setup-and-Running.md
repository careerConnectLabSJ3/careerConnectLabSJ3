# Setup and running

## Prerequisites

Use Git, Node.js 22.13 or newer in the Node 22 line, npm, and access to a MongoDB instance. The repository's CI uses Node 22. Use fictional accounts and resumes for development.

## Install

```sh
git clone https://github.com/careerConnectLabSJ3/careerConnectLabSJ3.git
cd careerConnectLabSJ3
git checkout develop
npm ci
npm ci --prefix src/server
npm ci --prefix src/client
```

## Configure the backend

Create `src/server/.env` locally:

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/careerConnect_db
# Optional: enable live AI features with your own provider key
# ANTHROPIC_API_KEY=replace_with_your_key
# ANTHROPIC_MODEL=provider_supported_model_id
```

Use an authorized connection string if the team uses a hosted database. Do not commit credentials. The entry point selects database `careerConnect_db`; existing environment variables take priority over `src/server/.env`, which takes priority over the repository-root `.env`.

The AI controllers default to the model identifier `claude-haiku-5-5` in this code snapshot. This is a code configuration value, not a guarantee of provider availability. Confirm access or set a supported `ANTHROPIC_MODEL` before a live demo.

## Development

In one terminal at the repository root:

```sh
npm --prefix src/server start
```

In a second terminal:

```sh
npm --prefix src/client run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to port 3000. If the backend port changes, update the proxy configuration too.

## Serve the built frontend

```sh
npm --prefix src/client run build
node src/server/bin/www.js
```

Open `http://localhost:3000` with the default port. The backend serves the generated client `dist` directory. This is a run procedure, not a production-security certification.

## Troubleshooting

| Symptom | Check |
|---|---|
| Backend cannot connect | MongoDB availability, the authorized connection string, network access, and database permissions. |
| Frontend loads but API calls fail | Backend process and Vite proxy port. |
| AI feature is unavailable | Backend key configuration; restart after changing environment variables. |
| Uploaded PDF is rejected | PDF format, file validity, and the 5 MB maximum. |
| Built site has no frontend | Run the client build before starting the backend. |

Sources: [entry point](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/bin/www.js), [Vite configuration](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/vite.config.js), [server routes](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/server.js), and [README](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/README.md).
