# Node.js Task Management System

A simple Node.js application for user authentication and task management. Users can register, log in, and manage their tasks.

## **Technologies Used**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JSON Web Token (JWT)
- Multer (for file uploads)
- Bcrypt (for password hashing)

## **Setup & Installation**
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables in `.env` (ensure MongoDB connection string and JWT secret are configured).
4. Start the server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:8080`.

---

## **API Documentation**

### **1. Authentication (Public)**

#### **Register User**
- **URL:** `/api/register`
- **Method:** `POST`
- **Content-Type:** `multipart/form-data`
- **Body:**
  - `firstname`: String
  - `lastname`: String
  - `email`: String (Required)
  - `password`: String (Required)
  - `gender`: Enum ('male', 'female', 'other')
  - `profileImage`: File (Optional)

#### **Login User**
- **URL:** `/api/login`
- **Method:** `POST`
- **Body:**
  - `email`: String (Required)
  - `password`: String (Required)
- **Response:** Returns a JWT token for authorization.

---

### **2. User Management (Protected)**
*Requires `authoration` header with Bearer token (e.g., `authoration Bearer <token>`)*

#### **Update User**
- **URL:** `/api/user/update-user/:id`
- **Method:** `PATCH`
- **Content-Type:** `multipart/form-data`
- **Body:** Any field defined in the User model (firstname, lastname, profileImage, etc.).

#### **Delete User (Soft Delete)**
- **URL:** `/api/user/delete-user/:id`
- **Method:** `DELETE`

---

### **3. Task Management (Protected)**
*Requires `authoration` header with Bearer token (e.g., `authoration Bearer <token>`)*

#### **Create Task**
- **URL:** `/api/task/create-task`
- **Method:** `POST`
- **Body:**
  - `title`: String (Required)
  - `description`: String
  - `status`: Enum ('pending', 'in_progress', 'completed')
  - `dueDate`: Date

#### **Get All Tasks**
- **URL:** `/api/task/get-all-tasks`
- **Method:** `GET`
- **Description:** Returns all tasks belonging to the authenticated user.

#### **Get Task by ID**
- **URL:** `/api/task/get-task/:id`
- **Method:** `GET`

#### **Update Task**
- **URL:** `/api/task/update-task/:id`
- **Method:** `PATCH`
- **Body:** Any field defined in the Task model (title, description, status, etc.).

#### **Delete Task (Soft Delete)**
- **URL:** `/api/task/delete-task/:id`
- **Method:** `DELETE`

---

## **Database Models**

### **User Model**
- `firstname`, `lastname`, `email`, `password`, `role`, `gender`, `profileImage`, `isDelete`.

### **Task Model**
- `title`, `description`, `status`, `dueDate`, `user` (reference to User), `isDelete`, `timestamps`.
