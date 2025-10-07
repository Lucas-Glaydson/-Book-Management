# 📚 Book BE

This project is part of the Capstone backend for web development.

It integrates Google APIs and a PostgreSQL database to deliver secure and scalable data management.

## 🖥️ Project setup

```bash
$ pnpm install
```

## 🐋 Run with Docker

### Example of `.env.local`

```env
POSTGRES_PORT=5432
POSTGRES_DB=books
POSTGRES_HOSTNAME=localhost
POSTGRES_USERNAME=bg
POSTGRES_PASSWORD=mypassword

JWT_KEY=myjwtkey
JWT_EXPIRES_TIME=72h

BOOK_EXTERNAL_API_URL=https://www.googleapis.com/books/v1/volumes
BOOK_HIGHLIGHTS=harry+potter;lord+of+rings;dom+quixot

CORS_ORIGINS=http://localhost:3000,http://meusite.com,http://localhost:5173
```

To start the project using Docker with a local `.env.local` file:

```bash
docker compose --env-file .env.local up -d
```

## ⚙️ Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## 🟢 See docs:

```bash
http://localhost:3000/docs
```

## 🔎 Book queries

1. **Search books (generic query):**

```bash
harry+potter
```

2. **Search by specific title:**

```bash
intitle:harry+potter
```

3. **Search by author:**

```bash
inauthor:J.K.Rowling
```

4. **Search by subject/category:**

```bash
subject:fiction
```

## 🧪 Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## ⭕ Deployment

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```
