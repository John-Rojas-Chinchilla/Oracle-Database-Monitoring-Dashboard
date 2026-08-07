# Oracle Database Monitoring Dashboard

A web dashboard for monitoring Oracle database metrics, including SGA usage, tablespace capacity, and query statistics. This project combines a Next.js frontend with server-side API routes that query Oracle data and display real-time monitoring information.

## Project overview

- Live SGA usage visualization and traffic-light indicator
- Tablespace capacity charting and usage reporting
- Oracle database API routes implemented under `pages/api`
- Built with Next.js, React, Chart.js and Oracle DB connectivity

## Project name

`oracle-db-monitoring-dashboard`

## Prerequisites

- Node.js 18 or newer
- Oracle Client installed and configured for `oracledb`
- Access to an Oracle database with the required views
- `pnpm`, `npm`, or `yarn` installed

## Initialization

1. Clone the repository:

```bash
git clone https://github.com/your-org/MonitoreoSemaforo.git
cd MonitoreoSemaforo
```

2. Install dependencies:

```bash
pnpm install
```

3. Configure Oracle connection settings in `pages/api/configBD.js`.

> The API route files use `pages/api/connectBD.js` to connect to Oracle. Ensure the credentials, host, port and service name are correct for your environment.

## Running the application

### Development

```bash
pnpm dev
```

Then open the app in your browser:

```text
http://localhost:3000
```

### Production build

```bash
pnpm build
pnpm start
```

The app will start on the configured `localhost` port.

## Usage

- Visit the app home page to view the dashboard
- The SGA monitor updates automatically every few seconds
- The tablespace capacity chart refreshes periodically
- Use the API endpoints directly for integration tests or external monitoring

## Available API endpoints

- `GET /api/sgaInfo` — fetch current SGA usage
- `GET /api/tablespaceCapacity` — fetch tablespace capacity data
- `GET /api/tableSpacesInfo` — fetch tablespace segment statistics
- `GET /api/sentenciasInfo` — fetch query activity or statement data

## Project structure

- `components/` — reusable React UI components
- `pages/api/` — serverless API route handlers
- `src/app/` — Next.js application entrypoint and layout
- `styles/` — CSS files for each view

## Notes

- API routes are implemented in the legacy `pages/api` directory and are served by Next.js server-side functions.
- If the UI shows a 404 while fetching `/api/...`, ensure the development server is running and the browser is loading the correct local origin.
- Update `pages/api/configBD.js` with valid Oracle credentials before starting the application.
