# Premier League Application

## Project overview

A Premier League application designed to provide football information, historical statistics, analytics and match predictions.

The long-term objective is to develop a commercial-quality application through incremental, tested and documented development milestones.

## Current development status

**Milestone 1 – Project foundation**

The project is currently under development.

The frontend and backend foundations have been established. PostgreSQL integration, database migrations and the provider-independent mock football data flow remain outstanding.

Real football data providers will not be integrated until the relevant licensing, historical storage, commercial redistribution and derived-data permissions have been sufficiently established.

See [Project Status](docs/PROJECT_STATUS.md) for current progress, outstanding work and known issues.

## Technology stack

| Area | Technology |
|---|---|
| Frontend | React and JavaScript |
| Frontend build tooling | Vite with SWC |
| Backend | Node.js and Express 5 |
| Database | PostgreSQL (planned) |
| Backend testing | Node.js built-in test runner |
| Frontend linting | ESLint |
| Package management | npm workspaces |
| Version control | Git and GitHub |
| Primary development IDE | WebStorm |

## Repository structure

```text
premier-league-fixtures/
├── frontend/          # React frontend application
├── backend/           # Express backend application
├── docs/              # Project documentation
│   └── reviews/       # Historical technical reviews
├── .env.example       # Example backend configuration
├── .nvmrc             # Pinned development Node.js version
├── package.json       # Root workspace configuration
├── package-lock.json  # Dependency lockfile
└── README.md
```

The project uses a single Git repository with separate frontend and backend npm workspaces.

Dependencies are managed through npm from the repository root.

## Prerequisites

The current Windows development environment uses:

- Git
- NVM for Windows
- Node.js 26.13.1
- npm 11.20.0
- WebStorm (recommended IDE)

The pinned development version of Node.js is recorded in `.nvmrc`.

The root `package.json` permits Node.js versions greater than or equal to 26.13.1 and below 27.

npm 11.20.0 is the currently verified local npm version, rather than an enforced package requirement.

PostgreSQL will be required once database integration is implemented.

## Development environment setup

### 1. Configure Node.js

NVM for Windows is the agreed Node.js version management approach for Windows development.

Avoid maintaining a separate standalone Node.js installation alongside NVM, as competing installations can cause PATH and runtime resolution problems.

Install NVM for Windows if it is not already available.

Install and select the project's pinned Node.js version:

```powershell
nvm install 26.13.1
nvm use 26.13.1
```

Verify the active environment:

```powershell
node --version
npm --version
nvm current
where.exe node
node -p "process.execPath"
```

The expected development versions are:

```text
Node.js: v26.13.1
npm:     11.20.0
```

The Node.js executable should resolve through the NVM-managed installation.

When using WebStorm, verify that the IDE and its integrated terminal use the same Node.js installation.

### 2. Clone the repository

```powershell
git clone https://github.com/simplet0m/premier-league-fixtures.git
cd premier-league-fixtures
```

### 3. Install dependencies

From the repository root:

```powershell
npm ci
```

This installs dependencies according to the committed `package-lock.json` without updating the lockfile.

A separate dependency installation inside each workspace is not required.

A clean installation using npm 11.20.0 remains to be verified.

### 4. Configure environment variables

The backend uses port 3000 by default. No `.env` file is required to use the default configuration.

For optional local configuration, copy the example environment file into the backend workspace:

```powershell
Copy-Item .env.example backend/.env
```

The example configuration is:

```dotenv
PORT=3000
```

The backend validates the port and rejects values that are not integers between 1 and 65535.

When using the documented backend workspace commands, `dotenv` loads the optional `.env` file from the backend workspace.

The frontend development proxy currently targets port 3000. Changing the backend port requires a corresponding proxy configuration change.

Never commit private credentials or local `.env` files to Git.

## Running the application

Run the frontend and backend in separate terminals from the repository root.

### Terminal 1 – Backend

```powershell
npm run dev --workspace=backend
```

Expected startup message:

```text
Premier League API listening on port 3000
```

The backend development command automatically restarts the server when source files change.

To start the backend without watch mode:

```powershell
npm run start --workspace=backend
```

### Terminal 2 – Frontend

```powershell
npm run dev
```

Open the local URL displayed by Vite in your browser.

The Vite development proxy forwards requests beginning with `/api` to:

```text
http://127.0.0.1:3000
```

The root development command starts only the frontend. The backend must be started separately.

## Verifying the backend

With the backend running, execute:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:3000/api/health
```

The expected JSON response is:

```json
{
  "status": "ok",
  "message": "Premier League API is running"
}
```

The endpoint should return HTTP 200.

## Testing and quality assurance

### Backend automated tests

```powershell
npm test --workspace=backend
```

Backend tests use the Node.js built-in test runner.

HTTP integration tests start their own server using a dynamically allocated port. A separately running development server is not required.

### Frontend linting

```powershell
npm run lint
```

The root lint command currently checks only the frontend workspace.

Backend linting remains outstanding.

### Frontend production build

```powershell
npm run build
```

The production build is generated in:

```text
frontend/dist/
```

To preview the frontend production build locally:

```powershell
npm run preview --workspace=frontend
```

The preview server is intended for local build verification, not production hosting.

### Dependency security audit

```powershell
npm audit
```

Reported vulnerabilities should be investigated before applying dependency updates.

Do not apply forced dependency updates without reviewing their impact.

### Verification requirements

Development changes should be reviewed and verified through appropriate automated tests, linting and production builds.

Current verification results and known failures are recorded in the project status document and technical review history.

## Development principles

- Deliver the application incrementally through agreed milestones.
- Keep frontend and backend responsibilities separate.
- Maintain a provider-independent internal football data model.
- Protect private credentials and sensitive configuration.
- Review and test changes before committing them.
- Keep Git commits small and focused.
- Obtain product owner approval for significant architectural decisions and additional dependencies.
- Review and understand AI-generated code before accepting it.
- Maintain accurate project documentation.

## Project documentation

| Document | Purpose |
|---|---|
| [Product Requirements](docs/PRODUCT_REQUIREMENTS.md) | Product vision and requirements |
| [Software Architecture](docs/ARCHITECTURE.md) | Architectural decisions and technical principles |
| [Project Plan](docs/PROJECT_PLAN.md) | Delivery milestones and acceptance criteria |
| [Project Status](docs/PROJECT_STATUS.md) | Current progress, outstanding work and risks |
| [Technical Reviews](docs/reviews/README.md) | Historical technical reviews and findings |

The GitHub repository and approved project documentation are the authoritative source of project information.
