# Zenith Stats

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/MRSL00/zenith-stats)

A visually stunning, minimalist, and real-time analytics dashboard for web applications, built entirely on the Cloudflare edge network using Workers and Durable Objects.

Zenith Stats offers a lightning-fast, single-page interface to provide key insights into web application performance. The dashboard features a clean, grid-based layout showcasing essential metrics through elegant stat cards, interactive charts, and a detailed data table. The aesthetic is strictly minimalist, emphasizing clarity, generous white space, and a refined color palette to make data consumption effortless and enjoyable.

## ✨ Key Features

-   **Real-Time Analytics:** Get up-to-the-second insights on your application's performance.
-   **Minimalist UI/UX:** A clean, uncluttered interface designed for clarity and focus on data.
-   **Built on the Edge:** Powered by Cloudflare Workers and Durable Objects for unparalleled speed and reliability.
-   **Interactive Visualizations:** Includes time-series line charts, bar charts, and KPI cards powered by Recharts.
-   **Responsive Design:** Flawless experience across all devices, from mobile to desktop.
-   **Customizable Date Ranges:** Filter your analytics data by specific timeframes.
-   **Single-Page Application:** A seamless and fast user experience without page reloads.

## 🚀 Technology Stack

-   **Frontend:** React, Vite, TypeScript, Tailwind CSS
-   **UI Components:** shadcn/ui, Lucide React (Icons), Framer Motion (Animations)
-   **Charts:** Recharts
-   **State Management:** Zustand
-   **Backend:** Hono on Cloudflare Workers
-   **Persistence:** Cloudflare Durable Objects
-   **Tooling:** Bun, ESLint, TypeScript

## 📂 Project Structure

The project is organized into three main directories:

-   `src/`: Contains the React frontend application, including pages, components, hooks, and utility functions.
-   `worker/`: Holds the Hono backend application that runs on Cloudflare Workers, including API routes and Durable Object entity definitions.
-   `shared/`: Includes TypeScript types and interfaces shared between the frontend and the backend to ensure type safety.

## 🏁 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

-   [Bun](https://bun.sh/) installed on your machine.
-   A [Cloudflare account](https://dash.cloudflare.com/sign-up).
-   [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) installed and authenticated.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd zenith_stats
    ```

2.  **Install dependencies:**
    This project uses Bun for package management.
    ```bash
    bun install
    ```

## 💻 Development

To start the local development server for both the frontend and the backend worker, run:

```bash
bun dev
```

This command will:
-   Start the Vite development server for the React application.
-   Start a local `workerd` instance for the Hono backend.
-   Open your browser to the application, typically at `http://localhost:3000`.

Changes to both frontend and backend code will trigger automatic reloads.

## ☁️ Deployment

This application is designed for seamless deployment to the Cloudflare network.

1.  **Build the application:**
    First, build the frontend assets and worker script.
    ```bash
    bun build
    ```

2.  **Deploy to Cloudflare:**
    Use the Wrangler CLI to deploy your application.
    ```bash
    bun deploy
    ```

This command will upload your static assets to Cloudflare Pages and your worker script to Cloudflare Workers, making your dashboard live.

Alternatively, you can deploy directly from your GitHub repository with a single click:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/MRSL00/zenith-stats)

## 🏛️ Architecture Overview

Zenith Stats operates on a modern serverless architecture:

-   The **Frontend** is a static single-page application built with React and served via Cloudflare Pages.
-   The **Backend** is a Hono application running on a Cloudflare Worker, exposing a RESTful API.
-   **State Persistence** is handled by a single Cloudflare Durable Object class, which acts as the source of truth for all statistics. This avoids the need for a traditional database, simplifying the infrastructure and leveraging the power of the Cloudflare edge.