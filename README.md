# NewsExplorer — API

Backend API for the NewsExplorer application: user authentication and saving news articles.

This is Stage 2 of the TripleTen final project. The frontend lives in [news-explorer-frontend](https://github.com/artem-mik25/news-explorer-frontend).

## Features

- User registration and login with JWT authorization
- Passwords stored as bcrypt hashes (never returned to the client)
- Saving and deleting news articles (owner-only deletion)
- Request validation with celebrate/Joi before controllers
- Centralized error handling with custom error classes
- Request and error logging with winston
- Security: helmet headers and rate limiting

## Routes

| Method | Route                  | Description                          |
| ------ | ---------------------- | ------------------------------------ |
| POST   | `/signup`              | Create a user (email, password, name)|
| POST   | `/signin`              | Log in, returns a JWT                |
| GET    | `/users/me`            | Current user's email and name        |
| GET    | `/articles`            | Articles saved by the current user   |
| POST   | `/articles`            | Save an article                      |
| DELETE | `/articles/:articleId` | Delete a saved article (owner only)  |

All routes except `/signup` and `/signin` require a `Bearer` token.

## Running locally

```bash
npm install
npm run dev   # starts on localhost:3000 with hot reload
```

Requires MongoDB running locally (`mongodb://localhost:27017/newsexplorer_db`).

## Production

The server address and JWT secret are taken from environment variables (`.env`, not committed). In development, the code runs without a `.env` file using safe defaults.

API deployed at: https://artemmik25.mooo.com/api
