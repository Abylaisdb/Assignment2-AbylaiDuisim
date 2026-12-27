# Assignment 2: Web Application Architecture with Express

**Student:** Abylai Duisim
**Group:** SE-2530
**Last digit of student ID:** 5
**Variant:** 5 (Events, `/api/events`, filter `city`)

## Install and run
```bash
npm install
npm start       # http://localhost:3000 (or PORT)
npm run dev     # restarts on changes
```

## Endpoints
| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/` | 200 info | |
| GET | `/api/events?city=Astana` | 200 list | |
| GET | `/api/events/:id` | 200 | 404 |
| POST | `/api/events` | 201 + Location | 400 |
| PUT | `/api/events/:id` | 200 | 400, 404 |
| PATCH | `/api/events/:id` | 200 | 400, 404 |
| DELETE | `/api/events/:id` | 204 | 404 |

Unsupported method on a known path: 405 + `Allow`. Unknown path: 404.

## Architecture
A request first gets an ID, is registered by the logger and has its JSON body parsed by `express.json()`. The router matches the method and path and, for POST, PUT and PATCH, runs the validation middleware with the model's rules. The controller reads `req`, calls the model and chooses the status code. The model reads and writes `data/events.json`. Errors, including rejected promises, go to the single error handler registered last.

## What Express replaced
1. My own route table and `matchPath()` function: `express.Router()` and `:id` parameters.
2. `parseBody()` that collected stream chunks: `express.json()`.
3. `sendJson()` with `writeHead` and `JSON.stringify`: `res.status().json()`.
4. Manual `new URL()` parsing of the query string: `req.query`.
5. The `try/catch` around the whole server: Express 5 passes async errors to the error handler.

## AI usage statement
Claude (Anthropic) was used to tests
