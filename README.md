<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
</p>

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Run with Docker

To start the project using Docker with a local `.env.local` file:

```bash
docker compose --env-file .env.local up -d
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## See docs:

```bash
http://localhost:3000/docs
```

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

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```
