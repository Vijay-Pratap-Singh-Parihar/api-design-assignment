# API Design Assignment Backend

Complete backend system built with Node.js, Express, TypeScript, MongoDB, GraphQL, and Kong API Gateway.

## 1) Project overview

This project demonstrates:
- A secured Record Label REST API for artists.
- A Book Info Service exposed in three paradigms: REST, RPC, and GraphQL.
- OpenAPI 3.1.1 documentation for artist APIs.
- Kong API Gateway with rate limiting and request-size limiting.

## 2) Tech stack

- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- GraphQL + `express-graphql`
- Kong API Gateway (DB-less mode, Docker)

## 3) Setup instructions

1. Clone repository and enter directory:
   - `git clone <repo-url>`
   - `cd api-design-assignment`
2. Install dependencies:
   - `npm install`
3. Create environment file:
   - Copy `.env.example` to `.env`
4. Start MongoDB locally (or update `MONGODB_URI` in `.env`).

## 4) How to run locally

- Development mode:
  - `npm run dev`
- Typecheck:
  - `npm run typecheck`
- Build:
  - `npm run build`
- Start built app:
  - `npm run start`

Server default URL: `http://localhost:4000`

## 5) API endpoints summary

### Artists (Basic Auth protected)
- `GET /artists?offset=0&limit=10`
- `POST /artists`
- `GET /artists/:artistname`

### Books REST
- `GET /books/:id`
- `POST /books`

### Books RPC
- `POST /getBook`
- `POST /createBook`

### GraphQL
- `POST /graphql`

## 6) GraphQL usage

Query:
```graphql
query {
  book(id: "BOOK_ID") {
    id
    title
    author
  }
}
```

Mutation:
```graphql
mutation {
  createBook(title: "Dune", author: "Frank Herbert") {
    id
    title
    author
  }
}
```

## 7) Kong setup instructions

Files:
- `kong/docker-compose.yml`
- `kong/kong.yml`

Run Kong stack:
1. `cd kong`
2. `docker compose up -d`

Kong proxy URL: `http://localhost:8000`

Configured gateway behavior:
- Mode: DB-less declarative config (`kong.yml`)
- Route prefix: `/api`
- Upstream Node app: `http://host.docker.internal:4000`
- Plugins:
  - Rate limiting: 100 requests/minute
  - Request size limit: 2 MB

Example through gateway:
- `GET http://localhost:8000/api/artists?offset=0&limit=5`

## 8) Sample requests/responses

### Artists API

Create artist:
```bash
curl -X POST http://localhost:4000/artists \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQ=" \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Adele\",\"genre\":\"Pop\",\"albumCount\":4,\"username\":\"adele_label\"}"
```

List artists:
```bash
curl -X GET "http://localhost:4000/artists?offset=0&limit=10" \
  -H "Authorization: Basic YWRtaW46cGFzc3dvcmQ="
```

### REST books
```bash
curl -X POST http://localhost:4000/books \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"1984\",\"author\":\"George Orwell\"}"
```

```bash
curl -X GET http://localhost:4000/books/<BOOK_ID>
```

### RPC
```bash
curl -X POST http://localhost:4000/createBook \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Clean Code\",\"author\":\"Robert Martin\"}"
```

```bash
curl -X POST http://localhost:4000/getBook \
  -H "Content-Type: application/json" \
  -d "{\"id\":\"<BOOK_ID>\"}"
```

### GraphQL
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"mutation { createBook(title: \\\"Sapiens\\\", author: \\\"Yuval Noah Harari\\\") { id title author } }\"}"
```

## 9) Architecture explanation

Layered architecture:
- `models/`: MongoDB schema definitions.
- `services/`: business logic and data access.
- `controllers/`: request/response handling.
- `routes/`: HTTP routing and endpoint grouping.
- `middlewares/`: cross-cutting concerns (auth, logging, error handling).
- `graphql/`: schema and resolvers for GraphQL API.
- `config/`: environment and database bootstrapping.

This separation keeps code testable, maintainable, and production-ready.

## 10) REST vs RPC vs GraphQL

- **REST**
  - Resource-oriented URLs and HTTP semantics.
  - Great for cacheable, standard CRUD workflows.

- **RPC**
  - Action-oriented endpoint design (operation based).
  - Useful for explicit command-style operations.

- **GraphQL**
  - Client requests exact fields; flexible query model.
  - Ideal for reducing over-fetching/under-fetching in rich clients.

## Additional docs

- OpenAPI 3.1.1 spec: `docs/openapi.yaml`