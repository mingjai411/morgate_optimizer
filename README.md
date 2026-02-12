# Mortgage Optimizer

A Next.js application for optimizing mortgage repayment scenarios.

## Features

- **Scenario Planning**: Create and compare different mortgage repayment strategies.
- **Visualization**: Interactive charts to visualize interest savings and amortization schedules.
- **User Accounts**: Secure user authentication to save and manage your scenarios.

## Prerequisites

- Node.js (v18 or higher)
- npm

## Getting Started

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/morgate_optimizer.git
    cd morgate_optimizer
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Configure environment variables:**

    Copy the example environment file to `.env`:

    ```bash
    cp .env.example .env
    ```

    You can update `DATABASE_URL` and `JWT_SECRET` in `.env` if needed, but the defaults will work for local development with SQLite.

4.  **Setup the database:**

    Run the Prisma migrations to create the SQLite database and tables:

    ```bash
    npx prisma migrate dev
    ```

5.  **Run the development server:**

    ```bash
    npm run dev
    ```

6.  **Open the application:**

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components.
- `lib/`: Utility functions and configuration (Prisma, Auth).
- `prisma/`: Database schema and migrations.
