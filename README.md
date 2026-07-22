# 📝 Mini Blog Backend

A lightweight, secure, and fully functional Mini Blog backend application built using **Node.js**, **Express.js**, and **MongoDB**. This project follows the **MVC (Model-View-Controller)** architecture and implements robust User Authentication (JWT) and Authorization.

---

## 🚀 Features

- **User Authentication:** Secure Signup and Login using `bcrypt` for password hashing and `JSON Web Tokens (JWT)` stored in secure `httpOnly` cookies.
- **Full CRUD Operations:** Authenticated users can create, read, update, and delete blog posts.
- **Resource Authorization:** Custom middleware (`isAuthor`) ensures that users can only edit or delete their *own* blog posts.
- **Dynamic Views:** Rendered server-side using **EJS (Embedded JavaScript)** templates.
- **RESTful Routes:** Implements HTTP method overriding to support `PUT/DELETE` requests directly from HTML forms.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (using Mongoose ODM)
- **View Engine:** EJS (Embedded JavaScript)
- **Security:** Bcrypt (Password Hashing), JWT (jsonwebtoken), Cookie-parser
- **Environment Management:** Dotenv

---

## 📁 Project Structure

```text
├── config/
│   └── db.js                # Database connection setup
├── controllers/
│   ├── authControllers.js   # Handles Login, Signup, and Middlewares
│   └── homeControllers.js   # Handles Blog CRUD operations
├── models/
│   ├── authModels.js        # User Mongoose Schema
│   └── blogModels.js        # Blog Mongoose Schema
├── public/                  # Static files (CSS)
├── routers/
│   ├── authRoutes.js        # Auth routing (Login/Signup pages & actions)
│   └── homeRoutes.js        # Blog routing (CRUD endpoints)
├── views/                   # EJS Templates (home, login, signup, editpost)
├── app.js                   # Application entry point
└── .env                     # Environment variables (Ignored in Git)
```

---

## 🔌 API Endpoints

### Authentication Routes
- `GET /signup` - Renders the registration page
- `POST /signup` - Registers a new user
- `GET /login` - Renders the login page
- `POST /login` - Authenticates user & sets JWT cookie

### Blog Post Routes
- `GET /posts` - View all blog posts (Populates author details)
- `POST /posts` - Create a new blog post *(Protected)*
- `GET /posts/:id/edit` - Render edit form for a specific post *(Protected & Owner Only)*
- `POST /posts/:id/edit` - Update a blog post *(Protected & Owner Only)*
- `DELETE /posts/:id` - Delete a blog post *(Protected & Owner Only)*

---

## 🤖 Acknowledgments & AI Usage

- **Frontend Styling:** The CSS styles for the EJS views were generated/assisted by AI to speed up the development process and focus entirely on building a robust backend logic.

---
## 🛡️ License

This project is open-source and available under the [MIT License](LICENSE).
