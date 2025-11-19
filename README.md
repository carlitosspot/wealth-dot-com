# Wealth.com Take-home

Author: Carlos Renoj

## How to setup

- git clone <repo-url>
- cd server
- npm install
- npx prisma migrate dev (This will create a fresh, empty dev.db)
- npx prisma db seed (populate dev.db file)
- npm start

## Design Decisions

### Type-Save

I chose to build the Express server with plain JavaScript to maximize efficiency and stay within the time constraints. While I typically use TypeScript in production for its type-safety benefits, the setup overhead was not justified for a simple API with a single endpoint. The frontend, however, is bootstrapped with Vite using TypeScript to demonstrate my proficiency with it in a complex UI context."

### ORM

I chose Prisma as the ORM due to its modern, schema-first approach. The declarative schema.prisma file provides a clear and single source of truth for the data model. The auto-generated Prisma Client then offers a robust and type-safe way to interact with the database, which helps accelerate development and reduce errors.
