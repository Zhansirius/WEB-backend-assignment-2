# WEB Backend — Assignment 2: Application Architecture with Express

**Name:** Zhansir Sergeyev  
**Group:** SE-2512  

---

## Objective

The objective of this assignment is to build a backend **Personal Portfolio Management System** using **Node.js** and **Express.js**. The project focuses on applying the **MVC (Model-View-Controller)** architecture, modular routing with `express.Router()`, custom middleware, centralized error handling, and testing all HTTP endpoints via **Postman**.

---

## Project Structure

```text
Asik 2/
├── controllers/
│   └── profileController.js
├── middleware/
│   ├── logger.js
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── app.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles | `200 OK` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID | `200 OK` |
| `POST` | `/api/profiles` | Create a new profile | `201 Created` |
| `PUT` | `/api/profiles/:id` | Update an existing profile by ID | `200 OK` |
| `DELETE` | `/api/profiles/:id` | Delete a profile by ID | `200 OK` |

---

## Step-by-Step Implementation

### Step 1: Downloading and Setting Up Postman

I downloaded and installed **Postman** to test all backend HTTP endpoints without a frontend interface. Inside Postman, I created a new collection called `Assignment 2` to organize and run my API requests.

![Downloading and setting up Postman](screenshots/img9.png)

### Step 2: Setting Up the Node.js and Express Environment

I created the project folder, initialized a Node.js project, and installed Express.js using the terminal:

```powershell
npm init -y
npm install express
```

Then I updated `package.json` to set `app.js` as the main entry point and added the `"start": "node app.js"` script so the server can be launched with `npm start` on port `3000`.

![Setting up Node.js and Express in terminal](screenshots/img10.png)

### Step 3: Creating the MVC Architecture

To keep routing, business logic, and data management cleanly separated, I organized the project into separate modules:

- **Model (`models/profileModel.js`):** Manages portfolio data in an in-memory JavaScript array and provides CRUD functions.
- **Controller (`controllers/profileController.js`):** Processes incoming requests, validates profile IDs, calls model methods, and returns structured JSON responses.
- **Routes (`routes/profileRoutes.js`):** Defines modular endpoints using `express.Router()` and connects them to middleware and controller handlers.
- **Middleware (`middleware/logger.js` & `middleware/validateProfile.js`):** Logs incoming HTTP requests and validates required fields (`name`, `email`, `professionalTitle`, `biography`, and optional `skills`) before creating or updating a profile.
- **Entry Point (`app.js`):** Configures `express.json()`, mounts `/api/profiles`, handles unknown routes with `404 Not Found`, and includes centralized error-handling middleware for `400 Bad Request` (malformed JSON) and `500 Internal Server Error`.

![Creating the MVC architecture](screenshots/img12.png)

### Step 4: Making Profiles

I populated `models/profileModel.js` with initial portfolio profile objects containing `id`, `name`, `email`, `professionalTitle`, `biography`, and `skills`. I also implemented functions to retrieve all profiles, find a profile by ID, create new profiles with auto-incremented IDs, update existing profiles, and delete profiles.

![Making profiles in the model](screenshots/img11.png)

### Step 5: Checking Endpoints via Postman

I started the server using `npm start` and tested all CRUD endpoints as well as error-handling scenarios in Postman:

- **Valid requests:** Verified `GET /api/profiles` (`200 OK`), `GET /api/profiles/1` (`200 OK`), `POST /api/profiles` (`201 Created`), `PUT /api/profiles/3` (`200 OK`), and `DELETE /api/profiles/3` (`200 OK`).
- **Invalid requests:** Verified `400 Bad Request` (missing required fields, invalid email, malformed JSON, non-numeric ID), `404 Not Found` (nonexistent profile ID and unknown routes), and `500 Internal Server Error` (centralized error handler).

![Checking endpoints via Postman](screenshots/img5.png)

---

## Brief Summary & Final Reflection

During this assignment, I learned how to structure a backend application using the **MVC pattern** in Node.js and Express.js instead of placing all logic in a single file. Separating routes, controllers, models, and middleware made the code easier to read, maintain, and debug. Testing both valid and invalid requests in Postman helped me verify HTTP status codes and structured JSON error responses across the entire API.