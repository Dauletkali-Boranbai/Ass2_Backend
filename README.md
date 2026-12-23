# Assignment 2 — Personal Portfolio Management System with Express.js

**Name:** Dauletkali Boranbay
**Group:** SE-2513
**Course:** WEB Technologies 2 (Back End)

## Objective

To build a REST API with Node.js and Express that manages portfolio profiles, and to practise MVC architecture, modular routing, middleware and centralized error handling. There is no frontend: Postman is the client.

## How to run

```bash
npm install
npm start
```

The server listens on http://localhost:3000. Data is stored in a JavaScript array, so it returns to the two initial profiles after a restart.

## Project structure

| Path | Responsibility |
|---|---|
| `server.js` | Starts the server on port 3000 |
| `app.js` | Connects middleware and routes, handles unknown routes and errors |
| `routes/profileRoutes.js` | Connects each method and path to a controller function |
| `controllers/profileController.js` | Reads the request, calls the model, sends the response |
| `models/profileModel.js` | Stores the profiles and changes them; knows nothing about HTTP |
| `middleware/logger.js` | Prints the method, URL and status of every request |
| `middleware/validateId.js` | Checks that `:id` is a positive integer |
| `middleware/validateProfile.js` | Checks the request body before create and update |
| `postman/` | Postman collection with 16 requests and tests |

Path of a request:

```
Postman → logger → express.json() → route → validation → controller → model
                                                             ↓
                                                       JSON response
```

## API endpoints

| Method | Endpoint | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/api/profiles` | Retrieve all profiles | 200 | – |
| GET | `/api/profiles?skill=express` | Retrieve profiles with this skill | 200 | – |
| GET | `/api/profiles/:id` | Retrieve one profile | 200 | 400, 404 |
| POST | `/api/profiles` | Create a profile | 201 | 400, 409 |
| PUT | `/api/profiles/:id` | Update a profile | 200 | 400, 404, 409 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 | 400, 404 |

Any endpoint returns 500 if an unexpected server error happens.

### Profile fields

| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | number | set by the server | ID |
| `name` | string | yes | Name |
| `email` | string | yes | Email |
| `title` | string | yes | Professional title |
| `bio` | string | yes | Biography |
| `skills` | array of strings | no | Skills, `[]` by default |

Example body for POST and PUT:

```json
{
  "name": "Dauletkali Boranbay",
  "email": "dauletkali@example.com",
  "title": "Software Engineering Student",
  "bio": "Second-year student who builds web services.",
  "skills": ["JavaScript", "Express"]
}
```

PUT replaces the whole profile, so it needs all required fields. If `skills` is not sent, it becomes empty. The `id` always comes from the URL and cannot be changed through the body.

Each email can belong to only one profile. The comparison ignores letter case. If the email is already used by another profile, POST and PUT return 409 Conflict.

The optional `skill` query parameter filters the list. It must match the whole skill name, and letter case is ignored. If no profile matches, the response is an empty array.

### Error format

Every error is JSON with an `error` message. Validation errors also have a `details` list.

```json
{
  "error": "Validation failed",
  "details": ["title is required and must be a non-empty string"]
}
```

## Steps

The images in steps 1–4 show real command output and source code rendered as images. The images in steps 5–6 are Postman screenshots.

### Step 1. Project setup

The project was initialized with npm, and Express was installed with `npm install express`.

![Project setup](screenshots/00-setup.png)

### Step 2. Express server

`server.js` starts the application on port 3000. `express.json()` parses JSON bodies into `req.body`. The logger prints one line for each finished request.

![Server output](screenshots/00-server.png)

### Step 3. MVC architecture and modular routing

The route file contains only paths and handlers. HTTP logic is in the controller, and data logic is in the model, so the array could be replaced with a database without changing the routes.

![Project files and routes](screenshots/00-mvc-structure.png)

### Step 4. Middleware and centralized error handling

The order in `app.js` matters: logger, JSON parser, routes, 404 handler, error handler. Express recognizes the error handler by its four parameters. Errors with a 4xx status, such as malformed JSON from `express.json()`, keep their status. All other errors become 500, and their details are printed only in the terminal.

![app.js](screenshots/00-app.png)

### Step 5. Postman: CRUD operations

To repeat the tests, import `postman/portfolio-api.postman_collection.json`, start the server and send the requests in order.

**GET /api/profiles — 200 OK**

![Get all profiles](screenshots/01-get-all.jpg)

**GET /api/profiles/1 — 200 OK**

![Get profile by id](screenshots/02-get-by-id.jpg)

**POST /api/profiles — 201 Created**

![Create profile](screenshots/03-create.jpg)

**PUT /api/profiles/3 — 200 OK**

![Update profile](screenshots/04-update.jpg)

**DELETE /api/profiles/3 — 200 OK**

![Delete profile](screenshots/05-delete.jpg)

**GET /api/profiles?skill=express — 200 OK**

![Filter by skill](screenshots/17-filter-by-skill.jpg)

### Step 6. Postman: invalid requests

**POST with missing fields and a wrong email — 400 Bad Request**

![Invalid fields](screenshots/06-invalid-fields.jpg)

**POST with malformed JSON — 400 Bad Request**

![Malformed JSON](screenshots/07-malformed-json.jpg)

**PUT with an empty object — 400 Bad Request**

![Empty body](screenshots/08-empty-body.jpg)

**GET with a non-numeric id — 400 Bad Request**

![Invalid id](screenshots/09-invalid-id.jpg)

**GET a missing profile — 404 Not Found**

![Get missing profile](screenshots/10-get-missing.jpg)

**PUT a missing profile — 404 Not Found**

![Update missing profile](screenshots/11-update-missing.jpg)

**DELETE a missing profile — 404 Not Found**

![Delete missing profile](screenshots/12-delete-missing.jpg)

**Unknown route — 404 Not Found**

![Unknown route](screenshots/13-unknown-route.jpg)

**POST with a used email — 409 Conflict**

![Create with a used email](screenshots/15-create-used-email.jpg)

**PUT with a used email — 409 Conflict**

![Update with a used email](screenshots/16-update-used-email.jpg)

**Unexpected server error — 500 Internal Server Error**

For this test, `throw new Error('Test error')` was temporarily added to `getProfiles` in a separate copy of the project. The client receives only a general message. The collection expects 200 here, so its tests fail in this screenshot.

![Server error](screenshots/14-server-error.jpg)

## Summary and reflection

In this assignment I worked with a REST API for portfolio profiles built with Node.js and Express. The project uses the MVC pattern: the model stores the data, the controller handles requests and responses, and the routes connect URLs to controller functions.

At first I was confused when I opened `http://localhost:3000` and saw `Route GET / not found`. Then I understood that this is correct, because the API only has routes under `/api/profiles`, and all other addresses return 404.

I also learned how status codes are used: 400 for invalid data, 404 for a missing profile, 409 for an email that is already used, and 500 for a server error.

The data is stored in an array, so it is lost after a restart. The next improvement would be to connect a database.
