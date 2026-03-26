# 🔗 Snip - Premium URL Shortener

Snip is a high-performance, modern URL shortener built with Node.js, Express, PostgreSQL, and React. It features a stunning premium UI, real-time analytics, and custom alias support.

---

## 🏗️ System Design & Architecture

Snip follows a **Modular Layered Architecture** to ensure scalability and maintainability.

```mermaid
graph TD
    Client[React Frontend] -->|REST API| API[Express Backend]
    API -->|Sequelize ORM| DB[(PostgreSQL)]
    DB -->|Persists Data| API
    API -->|JSON Response| Client
```

### Key Architectural Decisions:

1.  **ID-to-Base62 Encoding**: Instead of random strings, we convert the database primary key (Integer) into a Base62 string. This guarantees unique, shortest possible URLs with zero collisions.
2.  **Layered Backend**: Concerns are separated into Routes (API endpoints), Controllers (Request handling), Services (Business logic), and Models (Data definitions).
3.  **Real-Time Sync**: The backend provides a `/stats` endpoint that keeps the landing page's counters (Total Links, Clicks) updated live.

---

## ⚡ Application Flow

1.  **Shortening Flow**:
    - User enters a long URL (and optional alias).
    - Frontend sends a `POST /shorten` request.
    - Backend checks for collisions, generates a code, and saves to PostgreSQL.
    - Backend returns the full short URL.
    - Frontend displays a beautiful result card with a copy-to-clipboard feature.

2.  **Redirection Flow**:
    - User visits `http://localhost:5000/:code`.
    - Backend matches the `:code` against `shortCode` or `customUrl` in the DB.
    - Backend increments the `clicks` counter for analytics.
    - Backend issues a `302 Found` redirect to the `originalUrl`.

---

## 📂 Frontend Breakdown (React + Tailwind CSS)

The frontend is designed for an ultra-premium "Apple-style" experience.

- **`src/pages/Home.jsx`**: The command center. Manages the overall page state, background animations (mesh blobs), and fetches live database stats.
- **`src/components/UrlForm.jsx`**: A glassmorphism-inspired input group. It handles URL validation and provides a sleek toggle for custom aliases.
- **`src/components/ResultCard.jsx`**: A high-impact floating card that appears with an animation when a link is generated, providing one-click copy functionality.
- **`src/api/url.api.js`**: Centralized Axios configuration for backend communication.

---

## ⚙️ Backend Breakdown (Node.js + PostgreSQL)

A robust, enterprise-ready API structure.

- **`src/services/url.service.js`**: The core "brain." It handles the Base62 encoding, deduplication logic, and PostgreSQL aggregate counts for statistics.
- **`src/models/url.model.js`**: Defines the `urls` table with columns for `originalUrl`, `shortCode`, `clicks`, and `customUrl`.
- **`src/controllers/url.controller.js`**: Validates request payloads and maps Service responses to proper HTTP status codes.

* **`src/utils/base62.js`**: A pure utility function for encoding integers into short alphanumeric strings.

---

## 🚀 Getting Started

### Prerequisites

- Node.js installed
- PostgreSQL database running

### Local Setup

1.  **Clone the repo**:
    ```bash
    git clone <your-repo-url>
    cd url-shortener
    ```
2.  **Install Backend dependencies**:
    ```bash
    npm install
    ```
3.  **Install Frontend dependencies**:
    ```bash
    cd frontend && npm install
    ```
4.  **Configure `.env`**: Create a `.env` in the root with your DB credentials.
5.  **Run Dev Servers**:
    - Backend: `npm run dev`
    - Frontend: `cd frontend && npm run dev`

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express, Sequelize (ORM), PostgreSQL.
- **Frontend**: React, Tailwind CSS, Axios.
- **Security**: Helmet, CORS.
- **Logging**: Morgan.
