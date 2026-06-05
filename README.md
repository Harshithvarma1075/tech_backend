# Tech Backend API

Express.js backend API for the Tech Stack project.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Server will run on `http://localhost:3000`

## Production

```bash
npm start
```

## API Endpoints

- `GET /api/technologies` - Get all technologies
- `GET /api/technologies/:id` - Get a specific technology by ID
- `GET /health` - Health check endpoint

## Deployment on Render

1. Push this folder to a GitHub repository
2. Connect your repository to Render
3. Set the following:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add environment variables in Render dashboard if needed

## Environment Variables

- `PORT` - Port to run the server on (default: 3000)
