# Task Management System

A full-stack web application built using the **MERN stack (MongoDB, Express.js, React, Node.js)**.
This system allows users to securely register, log in, and manage their personal daily tasks.

---

## 🚀 Features

* **User Authentication**
  Secure registration and login using **JWT (JSON Web Tokens)** and **bcrypt password hashing**.

* **Task Management (CRUD)**
  Users can easily **create, view, edit, and delete** their personal tasks.

* **Data Isolation**
  Tasks are securely linked to individual users, ensuring **private and restricted task lists**.

* **Responsive UI**
  A clean, modern, and fully responsive interface styled with **Tailwind CSS**.

---

## 🛠 Tech Stack

### Frontend

* React 19 (Bundled with Vite)
* React Router DOM (Client-side routing)
* Tailwind CSS (Styling)
* Axios (API Requests)

### Backend

* Node.js & Express.js
* MongoDB & Mongoose (Database & Schema Modeling)
* JSON Web Tokens (JWT) (Stateless Authentication)
* bcryptjs (Password encryption)
* express-validator (Data validation)

---

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

* **Node.js** (v18 or higher recommended)
* **MongoDB** (Local instance or MongoDB Atlas)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone <your-repository-url>
cd Task-Management-System
```

---

## Backend Setup

Navigate to the backend directory and install dependencies.

```bash
cd backend
npm install
```

Create a `.env` file in the **backend root folder**:

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend server:

```bash
npm start
```

Server will run on:

```
http://localhost:3000
```

---

## Frontend Setup

Open a new terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
```

Create a `.env` file inside the **frontend folder**:

```
VITE_API_URL=http://localhost:3000/api/v1
```

Start the frontend development server:

```bash
npm run dev
```

Application will run on:

```
http://localhost:5173
```

---

## 📡 API Endpoints Reference

### Authentication

Base route:

```
/api/v1/users
```

| Method | Endpoint  | Description                 |
| ------ | --------- | --------------------------- |
| POST   | /register | Register a new user         |
| POST   | /login    | Login and receive JWT token |
| GET    | /all      | Get all users (Admin only)  |

---

### Tasks

Base route:

```
/api/v1/tasks
```

⚠️ All endpoints require **Bearer Token Authentication**

| Method | Endpoint | Description                      |
| ------ | -------- | -------------------------------- |
| GET    | /        | Get all tasks for logged-in user |
| POST   | /        | Create new task                  |
| PUT    | /:id     | Update task                      |
| DELETE | /:id     | Delete task                      |

---

## 📁 Project Structure

```
Task-Management-System
│
├── backend
│   ├── controllers        # Route logic (taskController.js, userController.js)
│   ├── db                 # MongoDB connection logic
│   ├── middleware         # Custom authentication middleware
│   ├── model              # Mongoose schemas (Task, User)
│   ├── routes             # API routes
│   ├── services           # Database service logic
│   ├── app.js             # Express app configuration
│   └── package.json
│
└── frontend
    ├── public             # Static assets
    ├── src
    │   ├── config         # Axios configuration
    │   ├── pages          # Dashboard, Login, Register
    │   ├── App.jsx        # React Router setup
    │   ├── index.css      # Global styles
    │   └── main.jsx       # React entry point
    │
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 📌 Future Improvements

* Task priority levels
* Due dates and reminders
* Drag-and-drop task organization
* Dark mode support

---

## 👨‍💻 Author

**Krishna Sharma**

Aspiring **Full Stack Developer** passionate about building scalable web applications.

---

## 📄 License

This project is open-source and available under the **MIT License**.
