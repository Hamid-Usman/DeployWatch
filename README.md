# Helios – Deployment Monitoring Platform

<div align="center">
  <p><strong>Real-time visibility into every deployment.</strong></p>
  <p>Track latency, catch regressions, and ship with confidence.</p>
</div>

## Overview

Helios is a comprehensive deployment monitoring and observability platform that gives engineering teams real-time visibility into their production systems. Monitor API latency, catch performance regressions before users notice them, and respond to incidents with intelligent alerting.

**Key Metrics:**
- 📊 99.9% Uptime SLA
- ⚡ <50ms Average Latency
- 📈 10K+ Deployments Tracked
- 🔔 24/7 Real-time Alerts

## Features

### Core Monitoring
- **Real-time Monitoring** – Track API latency, error rates, and response times across all services with sub-second precision
- **Instant Alerts** – Get notified the moment metrics cross defined thresholds via email, Slack, or webhooks
- **Regression Detection** – Automatically compare pre and post-deploy metrics to catch performance regressions early
- **Rich Analytics** – Interactive charts, percentile breakdowns, and historical trends
- **Multi-Project Support** – Monitor dozens of services from a single dashboard with unique API keys per project
- **Trend Forecasting** – Leverage historical data to predict capacity needs and spot degradation patterns

### Dashboard & UX
- Animated, responsive UI with Framer Motion
- Dark-mode optimized design system
- Multi-user authentication (login/signup)
- Role-based access control (admin/user views)
- Real-time metric updates with React Query

## Tech Stack

### Frontend
- **Next.js 16** – React framework with App Router
- **React 19** – UI library with server components
- **TypeScript** – Type-safe development
- **Tailwind CSS 4** – Utility-first styling with PostCSS
- **Framer Motion** – Advanced animations and gestures
- **React Query** – Data fetching and caching
- **Chart.js** – Data visualization

### Development Tools
- **ESLint** – Code linting
- **PostCSS** – CSS processing

### Icons & UI
- **React Icons** – Icon library (Feather, Font Awesome, etc.)
- **Ionicons** – iOS-style icons

## Integration Examples

#### 🟢 Node.js / Express Middleware (Auto-Latency Ingestion)
Add this middleware to your Express.js app to automatically capture and report the latency of every incoming HTTP request:

```javascript
const axios = require('axios');

const heliosMetricsMiddleware = (apiKey, heliosUrl = 'http://localhost:3000/api') => {
  return (req, res, next) => {
    const start = process.hrtime();

    res.on('finish', () => {
      const diff = process.hrtime(start);
      const latencyInMs = (diff[0] * 1e9 + diff[1]) / 1e6; // Convert to milliseconds

      // Ingest the metric asynchronously without blocking response
      axios.post(`${heliosUrl}/metrics`, {
        type: 'latency',
        value: Number(latencyInMs.toFixed(2))
      }, {
        headers: { 'x-api-key': apiKey }
      }).catch(err => {
        console.error('Failed to report metrics to Helios:', err.message);
      });
    });

    next();
  };
};

// Usage:
// app.use(heliosMetricsMiddleware('dw_your_project_api_key'));
```

#### 🐍 Python / FastAPI Middleware
Integrate real-time metric collection in your Python FastAPI apps using this custom middleware:

```python
import time
import httpx
import asyncio
from fastapi import FastAPI, Request
from starlette.middleware.base import BaseHTTPMiddleware

class HeliosMetricsMiddleware(BaseHTTPMiddleware):
    def __init__(self, app, api_key: str, helios_url: str = "http://localhost:3000/api"):
        super().__init__(app)
        self.api_key = api_key
        self.helios_url = helios_url
        self.client = httpx.AsyncClient()

    async def dispatch(self, request: Request, call_next):
        start_time = time.perf_counter()
        response = await call_next(request)
        process_time = (time.perf_counter() - start_time) * 1000.0 # Convert to ms
        
        # Fire-and-forget metrics upload in background
        asyncio.create_task(self.upload_metric(process_time))
        return response

    async def upload_metric(self, latency: float):
        try:
            await self.client.post(
                f"{self.helios_url}/metrics",
                json={"type": "latency", "value": round(latency, 2)},
                headers={"x-api-key": self.api_key}
            )
        except Exception as e:
            print(f"Failed to report metrics to Helios: {e}")

# Usage:
# app.add_middleware(HeliosMetricsMiddleware, api_key="dw_your_project_api_key")
```


### Prerequisites
- Node.js 18+ and npm/yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/deploywatch.git
   cd deploywatch
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   # Create .env.local for environment variables
   touch .env.local
   ```
   Add any required environment variables (API endpoints, auth keys, etc.)

4. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Project Structure

```
deploywatch/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── auth/                 # Authentication (login, signup)
│   │   ├── deployments/          # Deployment tracking endpoints
│   │   ├── metrics/              # Metrics collection endpoints
│   │   └── projects/             # Project management endpoints
│   ├── auth/                     # Auth pages (login, register)
│   ├── dashboard/                # Main dashboard
│   │   ├── admin/                # Admin-only pages
│   │   ├── health/               # System health page
│   │   ├── projects/             # Projects listing & details
│   │   └── layout.tsx            # Dashboard layout wrapper
│   ├── user/                     # User-specific pages
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   └── providers/
│       └── QueryProvider.tsx     # React Query provider wrapper
├── lib/
│   └── api.ts                    # Axios API client configuration
├── public/                       # Static assets
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── next.config.ts                # Next.js configuration
└── package.json                  # Dependencies & scripts
```

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Use functional components with hooks
- Leverage Tailwind CSS for styling

### Component Structure
- Place reusable components in `components/`
- Keep pages in `app/` organized by feature
- Use providers (QueryProvider) for global state

### Naming Conventions
- Use PascalCase for React components
- Use camelCase for functions and variables
- Use UPPERCASE for constants

### API Integration
- Use Axios via `lib/api.ts`
- Wrap queries with React Query for caching
- Handle errors gracefully with fallbacks

## Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables
Create a `.env.local` file with required variables:
```
NEXT_PUBLIC_API_URL=<your-api-url>
# Add other variables as needed
```

<!-- ### Hosting
This Next.js app can be deployed on:
- **Vercel** (recommended) – Direct Next.js optimization
- **AWS** – Amplify, EC2, or ECS
- **Docker** – Containerized deployment
- **Azure** – App Service
- **Self-hosted** – Node.js server -->

## Performance Monitoring

The landing page (`app/page.tsx`) includes:
- Smooth scroll animations with parallax effects
- Lazy-loaded components with intersection observer
- Optimized Framer Motion animations
- CSS Grid pattern backgrounds
- Floating orb effect elements

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)
<!-- 
## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/my-feature`
4. Submit a pull request -->
<!-- 
## License

This project is private. All rights reserved. -->

## Support

For issues, questions, or feedback, please reach out to the development team.

---

**Built with ❤️ by Hamid**
