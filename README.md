# Wealth.com - Full-Stack Take-Home Assignment

By Carlos Renoj

## Project Overview

This repository contains the solution for the full-stack take-home assignment. It is a complete, end-to-end application featuring:

- A **Node.js/Express backend API** that serves data from a SQLite database.
- A **React/Vite frontend** (written in TypeScript) that consumes the API and displays the data in the required hierarchical format.

The entire project was built and documented within the suggested 2-hour timeframe.

### Final Output

Here is a screenshot of the final running application:
<img width="640" height="936" alt="Screenshot 2025-11-19 at 6 56 33 PM" src="https://github.com/user-attachments/assets/0301d15f-5ef8-41cf-928a-a07775279919" />


---

## Core Technologies Used

- **Backend:** Node.js, Express, Prisma (ORM), SQLite
- **Frontend:** React, Vite, TypeScript
- **Tooling:** Git, npm, Prettier/ESLint

---

## Setup and Running Instructions

### Prerequisites

- Node.js (v22 or later recommended)
- npm

### Instructions

This project is a monorepo with two main parts: `/server` and `/client`. You will need two separate terminal windows to run both the backend and frontend concurrently.

**1. Clone the Repository:**

```bash
git clone https://github.com/carlitosspot/wealth-dot-com.git
cd wealth-dot-com
```

**2. Backend Server Setup:**

```bash
# Navigate to the server directory
cd server

# Install dependencies
npm install

# Create and migrate the database. This will create a dev.db file.
npx prisma migrate dev

# Seed the database with the provided JSON data
npx prisma db seed

# Start the backend server (runs on http://localhost:3001)
npm start
```

**3. Frontend Client Setup:**

```bash
# In a new terminal, navigate to the client directory
cd client

# Install dependencies
npm install

# Start the frontend development server (runs on http://localhost:5173)
npm run dev
```

Once both are running, open your browser to `http://localhost:5173` to view the application.

---

## Architectural Decisions & Reasoning

My approach was guided by the evaluation criteria, focusing on building a clean, performant, and maintainable solution while making pragmatic trade-offs to fit the time constraint.

### 1. Backend: Pragmatic JavaScript

I chose to build the Express server with **plain JavaScript** to maximize efficiency. While I typically use TypeScript in production for its robust type-safety benefits, the setup overhead was not justified for a simple API with a single endpoint. This decision allowed me to focus more time on the data model and API logic.

### 2. Data Layer: Modern & Schema-First with Prisma

I selected **Prisma** as the ORM for its modern, schema-first approach.

- The declarative `schema.prisma` file provides a clear, single source of truth for the data model, making it highly readable and maintainable.
- For pragmatism and speed, I used **SQLite** as the database, which is fully supported by Prisma and requires zero setup overhead. The data model is designed to be portable to a production database like PostgreSQL with minimal changes.

### 3. API Design: Preventing Over-fetching

The API endpoint (`GET /api/assets`) is designed to be efficient. Instead of returning the entire asset object from the database, I used Prisma's `select` option to retrieve **only the fields necessary for the frontend's list view**. This is a critical best practice that prevents over-fetching, reduces the JSON payload size, and improves application performance. A more detailed endpoint (e.g., `GET /api/assets/:id`) would be created in a real application to serve the full object.

### 4. Frontend: Type-Safe & Efficient Data Transformation

The frontend was bootstrapped with **Vite and TypeScript** to demonstrate my proficiency in building type-safe, modern UIs.

- The primary challenge was transforming the flat array of assets from the API into the required hierarchical view.
- I accomplished this using a `useMemo` hook, which is a React best practice that efficiently memoizes the complex grouping computation, ensuring it only re-runs when the source data changes. This is far more performant than re-calculating on every render.

---

## Trade-offs and Future Improvements

To deliver a high-quality solution within the 2-hour timeframe, I made several deliberate trade-offs:

- **No Automated Tests:** The immediate next step in a production environment would be to add a full suite of tests, including unit tests for the data transformation logic and integration tests for the API endpoint.
- **Minimal Error Handling:** While the UI handles loading and basic API error states, a production app would have a more robust error handling and logging strategy.
- **No Authentication/Authorization:** The API is public for the sake of the assignment. In a real-world scenario, I would implement proper authentication and authorization.
- **Simple Frontend State:** For this application, `useState` was sufficient. For a more complex application, I would use a dedicated state management library like Redux Toolkit or Zustand.

---

## API Documentation

### `GET /api/assets`

- **Description:** Retrieves a list of all assets, optimized for the main overview display.
- **Method:** `GET`
- **Success Response (200 OK):**
  ```json
  [
    {
      "id": "cmi6m5kt70000xz9tcb43z8s4",
      "nickname": "Cash Test",
      "balanceCurrent": 5000,
      "primaryAssetCategory": "Cash",
      "wealthAssetType": "Cash"
    },
    ...
  ]
  ```
