# Mise API

The backend for **Mise**, a recipe collection app. It stores users, recipes, ingredients, tags and favorites in PostgreSQL and serves them through a RESTful Express API.

**Live API:** https://mise-api-ggnj.onrender.com(https://mise-api-ggnj.onrender.com)· **Frontend repo:** https://github.com/sshaw4078/mise-frontend · **Live site:** https://mise-recipess.netlify.app

## Overview

**Problem:** Home cooks keep recipes scattered across bookmarks, screenshots and cookbooks, with no way to search them by what's in the fridge.

**Goal:** One place to store recipes with exact ingredient amounts, search them by name, tag or ingredient, and save favorites, built on a relational model that can later power a weekly meal planner and shopping list.

## Features

- Register and log in with hashed passwords (bcrypt) and JSON Web Tokens
- Browse public recipes, filtered by search text, tag or ingredient
- Create, edit and delete your own recipes; ingredients and tags save in a single transaction
- Private recipes visible only to their author
- Save and unsave favorites; list your own recipes and favorites

## Tech stack

Node.js · Express 5 · PostgreSQL (`pg`) · bcrypt · jsonwebtoken · cors · morgan · deployed on Render

## Architecture

```
app.js             Express app: cors, logging, JSON parsing, auth middleware, routers, error handlers
server.js          Connects to the database and starts the server
api/               One router per resource: users, recipes, ingredients, tags, me
db/
  client.js        Shared Postgres client (SSL in production)
  schema.sql       Table definitions
  seed.js          Demo users, recipes, ingredients, tags and favorites
  queries/         SQL functions, one file per resource
middleware/        getUserFromToken, requireUser, requireBody, handlePostgresErrors
utils/jwt.js       Creates and verifies tokens
```

**Request flow:** a request passes through `cors` → `express.json()` → `getUserFromToken` (reads the Bearer token and sets `req.user`) → the router → route guards like `requireUser` → a query function in `db/queries` → the response. Database errors are turned into clean 400 responses by `handlePostgresErrors`.

### Database schema

| Table | Purpose |
| --- | --- |
| `users` | Accounts (password stored as a bcrypt hash) |
| `recipes` | Belongs to a user; title, steps, servings, times, public/private |
| `ingredients` | Each ingredient name stored once |
| `recipe_ingredients` | Join table: which ingredients a recipe uses, with quantity and unit |
| `tags`, `recipe_tags` | Tags and the many-to-many link to recipes |
| `favorites` | Many-to-many link between users and the recipes they saved |

Design decisions are explained in [DECISIONS.md](DECISIONS.md).

## API endpoints

Routes marked 🔒 need an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/users/register` | Create an account; returns a token |
| POST | `/users/login` | Log in; returns a token |
| GET 🔒 | `/users/me` | The logged-in user's id and username |
| GET | `/recipes?search=&tag=&ingredient=` | Public recipes, optionally filtered |
| GET | `/recipes/:id` | One recipe with ingredients and tags (private ones only for their author) |
| POST 🔒 | `/recipes` | Create a recipe |
| PUT 🔒 | `/recipes/:id` | Update your own recipe (403 for anyone else) |
| DELETE 🔒 | `/recipes/:id` | Delete your own recipe |
| GET | `/ingredients?search=` | Ingredient suggestions |
| GET | `/tags` | All tags |
| GET 🔒 | `/me/recipes` | Your recipes, including private ones |
| GET 🔒 | `/me/favorites` | Your saved recipes |
| POST 🔒 | `/me/favorites/:recipeId` | Save a recipe |
| DELETE 🔒 | `/me/favorites/:recipeId` | Unsave a recipe |

Example body for `POST /recipes`:

```json
{
  "title": "Test Toast",
  "instructions": "Toast the bread.\nSpread the butter.",
  "servings": 1,
  "ingredients": [{ "name": "bread", "quantity": 2, "unit": "each" }],
  "tags": ["breakfast"]
}
```

## Getting started

Requires Node.js 22+ and PostgreSQL.

```bash
git clone https://github.com/sshaw4078/mise-backend.git
cd mise-backend
npm install
cp example.env .env          # then fill in DATABASE_URL and JWT_SECRET
createdb mise
npm run db:reset             # creates the tables and seeds demo data
npm run dev                  # http://localhost:3000
```

Demo accounts (all use password `password123`): `demo`, `maria`, `devon`.

## Credits

Started from the [FullstackAcademy capstone-backend](https://github.com/FullstackAcademy/capstone-backend) template, which provided the users table, register/login routes and auth middleware.