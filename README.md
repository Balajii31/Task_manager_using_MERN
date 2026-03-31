# 📝 Task Manager — MERN Stack App

A full-stack **Task Manager** application built with the **MERN** stack (MongoDB, Express, React, Node.js) with complete CRUD operations.

---

## 📁 Project Structure

```
mern_app1/
├── backend/
│   ├── controllers/
│   │   └── taskController.js   # Business logic for CRUD
│   ├── models/
│   │   └── Task.js             # Mongoose schema & model
│   ├── routes/
│   │   └── taskRoutes.js       # Express route definitions
│   ├── .env                    # Backend environment variables
│   ├── package.json
│   └── server.js               # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── taskApi.js      # Axios API module
    │   ├── components/
    │   │   ├── TaskCard.jsx    # Single task card (edit/delete)
    │   │   ├── TaskCard.css
    │   │   ├── TaskForm.jsx    # Add / Edit form
    │   │   └── TaskForm.css
    │   ├── pages/
    │   │   ├── TasksPage.jsx   # Main page with filter & state
    │   │   └── TasksPage.css
    │   ├── App.js
    │   ├── index.js
    │   └── index.css           # Global styles
    ├── .env
    └── package.json
```

---

## ⚙️ Prerequisites

- **Node.js** v18+
- **MongoDB** running locally (default port 27017) **OR** a MongoDB Atlas URI

---

## 🚀 Getting Started

### 1. Clone / Open the project

```bash
cd mern_app1
```

### 2. Setup & run the Backend

```bash
cd backend
npm install
npm run dev
```

The API will start at **http://localhost:5000**

> To use MongoDB Atlas, edit `backend/.env`:
> ```
> MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/taskmanager
> ```

### 3. Setup & run the Frontend (new terminal)

```bash
cd frontend
npm install
npm start
```

The React app will open at **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Endpoint          | Description         |
|--------|-------------------|---------------------|
| GET    | `/api/tasks`      | Get all tasks       |
| GET    | `/api/tasks/:id`  | Get task by ID      |
| POST   | `/api/tasks`      | Create a new task   |
| PUT    | `/api/tasks/:id`  | Update a task       |
| DELETE | `/api/tasks/:id`  | Delete a task       |

### Sample Request Body (POST / PUT)

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "pending",
  "priority": "medium"
}
```

---

## ✨ Features

- ➕ **Add Task** — title, description, priority, status
- 📋 **View Tasks** — filtered by All / Pending / In-Progress / Completed
- ✏️ **Edit Task** — inline edit form per card
- 🗑️ **Delete Task** — with optimistic UI removal
- 💅 **Premium Dark UI** — glassmorphism, gradients, animations
- 🔄 **Skeleton Loading** — shimmer while fetching
- ⚠️ **Error Handling** — API and form validation errors

---

## 🛠️ Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, Hooks, Axios, Vanilla CSS |
| Backend  | Node.js, Express (MVC)              |
| Database | MongoDB with Mongoose               |
| Dev Tool | Nodemon                             |
