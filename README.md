# 🪝 Webhook Inspector

> Create a unique URL, point any service at it, and inspect every incoming webhook request: method, headers, query params, body, IP and timestamp.

[![Live Demo](https://img.shields.io/badge/demo-hespector.vercel.app-black?logo=vercel)](https://hespector.vercel.app)
[![API](https://img.shields.io/badge/api-Render-46E3B7?logo=render&logoColor=white)](https://webhook-inspector-69sp.onrender.com)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

|              | Link                                          |
| ------------ | --------------------------------------------- |
| **Live app** | https://hespector.vercel.app                  |
| **API**      | https://webhook-inspector-69sp.onrender.com   |
| **Repo**     | https://github.com/zinebh12/Webhook-inspector |

> ⚠️ The backend runs on Render. On the free tier it can "sleep" after inactivity, so the first request may take 30–60 seconds while it wakes up.

---

## 📖 Table of Contents

1. [About](-about)
2. [Features](-features)
3. [Tech Stack](-tech-stack)
4. [Architecture](-architecture)
5. [Project Structure](-project-structure)
6. [Getting Started](-getting-started)
7. [Environment Variables](-environment-variables)
8. [Running with Docker](-running-with-docker)
9. [API Reference](-api-reference)
10. [Usage Example](-usage-example)
11. [Data Model](-data-model)
12. [Testing](-testing)
13. [CI/CD](-cicd)
14. [Deployment](-deployment)
15. [Contributing](-contributing)

---

## 📌 About

When integrating third-party services (payment providers, Git hosts, shipping APIs…), it's hard to know exactly what they send to your server. **Webhook Inspector** gives you a unique URL that captures every request sent to it and shows the full details in a clean dashboard, similar to RequestBin or webhook.site.

Use it to:

- Debug webhook payloads while building an integration
- Check the headers and signatures a provider sends
- Test your own services with `curl` or Postman
- Keep a searchable history of received requests

---

## ✨ Features

- 🔗 **Unique webhook URLs**: one dedicated endpoint per use case
- 📥 **Full request capture**: HTTP method, headers, query string, body, source IP, timestamp
- 🔀 **Any HTTP method**: GET, POST, PUT, PATCH, DELETE…
- ⚡ **Real-time updates**: new requests show up in the dashboard as they arrive
- 🔐 **Authentication**: per-user accounts and dashboards
- 🟢 **Enable / disable endpoints** without deleting them
- 🗑️ **Delete endpoints** and **clear request history**
- 🔍 **Filtering, search & pagination** across captured requests
- 🔁 **Replay / forward** a captured request to another URL
- 🎛️ **Custom response per endpoint**: status code, body and delay
- 📤 **Export** requests as JSON or cURL
- ✅ **Input validation** with Zod
- 🛡️ **Clean handling** of invalid or inactive endpoints
- 🐳 **Docker** setup and ⚙️ **GitHub Actions** workflows

---

## 🧰 Tech Stack

| Layer      | Technology                              |
| ---------- | --------------------------------------- |
| Frontend   | Next.js, React, TypeScript, TailwindCSS |
| Backend    | Node.js, Express, TypeScript            |
| Validation | Zod                                     |
| ORM        | Prisma                                  |
| Database   | PostgreSQL                              |
| Hosting    | Vercel (frontend), Render (backend)     |
| DevOps     | Docker, GitHub Actions                  |

---

## 🏗️ Architecture

```
┌────────────────────┐        ┌──────────────────────────┐        ┌──────────────┐
│  External service  │  HTTP  │   Express API (Render)   │  SQL   │  PostgreSQL  │
│ (Stripe, GitHub,   │ ─────▶ │   ANY /webhooks/:id      │ ─────▶ │   (Prisma)   │
│  curl, Postman…)   │        │   stores each request    │        │              │
└────────────────────┘        └────────────▲─────────────┘        └──────────────┘
                                           │ REST
                              ┌────────────┴─────────────┐
                              │  Next.js app (Vercel)    │
                              │  view / filter / manage  │
                              └──────────────────────────┘
```

1. You create a webhook endpoint in the dashboard and get a unique URL.
2. Any external service sends requests to that URL.
3. The API checks the endpoint exists and is active, then stores the request.
4. The dashboard fetches and displays the captured requests.

---

## 📁 Project Structure

```text
Webhook-inspector/
│
├── .github/
│   └── workflows/                 # GitHub Actions workflows
│
├── backend/
│   ├── src/
│   │   ├── controllers/           # Request controllers
│   │   ├── services/              # Business logic
│   │   ├── routes/                # API routes
│   │   ├── middleware/            # Authentication and validation
│   │   ├── lib/                   # Shared utilities and Socket.IO
│   │   └── server/                # Express application and server
│   │
│   ├── tests/                     # Backend tests
│   └── prisma/                    # Prisma configuration and contract
│
├── frontend/
│   ├── src/
│   │   ├── app/                   # Next.js App Router
│   │   ├── components/            # Reusable UI components
│   │   ├── features/              # Feature-specific components and logic
│   │   ├── lib/                   # Shared libraries and providers
│   │   ├── schema/                # Validation schemas
│   │   ├── types/                 # TypeScript types
│   │   ├── utils/                 # Utility functions
│   │   ├── services/              # API communication
│   │   └── proxy.ts               # Route protection and request handling
│   │
│   └── tests/                     # Frontend tests
│
├── docker/
│   └── compose/
│       ├── docker-compose.yml
│       └── docker-compose.dev.yml
│
├── .gitattributes
├── .gitignore
└── README.md
```
---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A PostgreSQL database (local, Docker, or hosted)
- Git

### 1. Clone

```bash
git clone https://github.com/zinebh12/Webhook-inspector.git
cd Webhook-inspector
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env      # fill in the values (see below)
npx prisma generate
npx prisma migrate dev    # creates the tables
npm run dev
```

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # set the API URL
npm run dev
```

Open `http://localhost:3000`.

---

## 🔐 Environment Variables

**Backend (`backend/.env`)**

| Variable       | Description                                | Example                                          |
| -------------- | ------------------------------------------ | ------------------------------------------------ |
| `DATABASE_URL` | PostgreSQL connection string               | `postgresql://user:pass@localhost:5432/webhooks` |
| `PORT`         | Port the API listens on                    | `3001`                                           |
| `FRONTEND_URL` | Allowed CORS origin                        | `https://hespector.vercel.app`                   |
| `BASE_URL`     | Public URL used to build webhook URLs      | `https://webhook-inspector-69sp.onrender.com`    |

**Frontend (`frontend/.env.local`)**

| Variable              | Description        | Example                                       |
| --------------------- | ------------------ | --------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | Backend API URL    | `https://webhook-inspector-69sp.onrender.com` |

---

## 🐳 Running with Docker

```bash
docker compose -f docker/docker-compose.yml up --build
```

---

## 📡 API Reference

Base URL: `https://webhook-inspector-69sp.onrender.com`

### Endpoint management

| Method   | Route            | Description                     |
| -------- | ---------------- | ------------------------------- |
| `POST`   | `/endpoints`     | Create a webhook endpoint       |
| `GET`    | `/endpoints`     | List the user's endpoints       |
| `GET`    | `/endpoints/:id` | Get one endpoint                |
| `PATCH`  | `/endpoints/:id` | Activate / deactivate           |
| `DELETE` | `/endpoints/:id` | Delete an endpoint              |

### Receiving and reading requests

| Method   | Route                     | Description                                   |
| -------- | ------------------------- | --------------------------------------------- |
| `ANY`    | `/webhooks/:id`           | **Public receiver**: captures any request     |
| `GET`    | `/endpoints/:id/requests` | List captured requests (filters, pagination)  |
| `DELETE` | `/endpoints/:id/requests` | Clear request history                         |

**Query parameters for listing requests**

| Param    | Description                    |
| -------- | ------------------------------ |
| `page`   | Page number (default `1`)      |
| `limit`  | Items per page                 |
| `method` | Filter by HTTP method          |
| `search` | Search in body / headers       |

**Status codes**

| Status | Meaning                                  |
| ------ | ---------------------------------------- |
| `200`  | Success / request captured               |
| `201`  | Endpoint created                         |
| `400`  | Validation error (Zod)                   |
| `404`  | Endpoint not found                       |
| `403` | Endpoint is inactive                     |

---

## 💡 Usage Example

1. Open https://hespector.vercel.app and create an endpoint.
2. Copy the generated URL, e.g. `https://webhook-inspector-69sp.onrender.com/webhooks/<endpoint-id>`.
3. Send a test request:

```bash
curl -X POST "https://webhook-inspector-69sp.onrender.com/webhooks/<endpoint-id>?source=demo" \
  -H "Content-Type: application/json" \
  -H "X-Custom-Header: hello" \
  -d '{"event":"order.created","orderId":42,"amount":99.9}'
```

4. Return to the dashboard: the request appears with its method, headers, query, body, IP and timestamp.

You can also paste the URL into the webhook settings of Stripe, GitHub, Shopify or any provider that supports webhooks.

---

## 🗄️ Data Model

Defined in `backend/prisma/schema.prisma`:

| Model             | Purpose                                                              |
| ----------------- | -------------------------------------------------------------------- |
| `User`            | Owns webhook endpoints                                               |
| `WebhookEndpoint` | A unique receiving URL with an active / inactive state               |
| `WebhookRequest`  | One captured request (method, headers, query, body, IP, timestamp)   |

```
User 1 ──── * WebhookEndpoint 1 ──── * WebhookRequest
```

---

## 🧪 Testing

```bash
cd backend
npm test
```

You can also test manually with Postman or cURL (see [Usage Example](#-usage-example)).

---

## ⚙️ CI/CD

GitHub Actions workflows in `.github/workflows/` run on pushes and pull requests.

---

## ☁️ Deployment

| Part     | Platform | URL                                         |
| -------- | -------- | ------------------------------------------- |
| Frontend | Vercel   | https://hespector.vercel.app                |
| Backend  | Render   | https://webhook-inspector-69sp.onrender.com |

**Frontend (Vercel):** import the repo, set the root directory to `frontend`, add `NEXT_PUBLIC_API_URL`, deploy.

**Backend (Render):** create a Web Service with root directory `backend`.

- Build: `npm install && npx prisma generate && npx prisma migrate deploy && npm run build`
- Start: `npm start`
- Add the environment variables listed above.

Set `FRONTEND_URL` on Render to your Vercel domain so CORS allows the dashboard.

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m "feat: add my feature"`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request
