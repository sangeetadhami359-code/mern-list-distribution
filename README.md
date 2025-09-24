# MERN Stack Machine Test Application

This application is a full-stack solution for managing agents and distributing tasks via CSV uploads, built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Admin Login**: Secure authentication using JWT for admin users.
- **Agent Management**: Admins can create new agent accounts.
- **CSV Upload & Distribution**: Admins can upload a CSV of tasks, which are then automatically and equally distributed among the first 5 agents.
- **File System Handling**: The backend temporarily stores uploaded CSV files in a local `uploads` directory for processing and securely deletes them after the data is saved to the database.
- **View Distributed Lists**: Admins can view the tasks assigned to each agent on the dashboard.

## Prerequisites

- Node.js (v18.x or later)
- npm
- MongoDB (running locally or a cloud instance)

## Setup Instructions

1.  **Backend Setup:** Navigate to the `backend` directory, install dependencies, and set up environment variables.
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file in the `backend` directory and add the following variables:
    ```
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=a_strong_secret_for_jwt
    PORT=5000
    ```

2.  **Frontend Setup:** In a new terminal, navigate to the `frontend` directory, install dependencies, and set up its environment variable.
    ```bash
    cd frontend
    npm install
    ```
    Create a `.env` file in the `frontend` directory:
    ```
    REACT_APP_API_URL=http://localhost:5000
    ```

## Running the Application

1.  **Start the Backend Server:**
    In the `backend` directory:
    ```bash
    npm run dev
    ```
    The server will start in development mode on `http://localhost:5000` and automatically restart on file changes.

2.  **Seed the Admin User:**
    Before logging in for the first time, you must create an admin user. In a new terminal, from the `backend` directory, run:
    ```bash
    npm run seed
    ```
    This will create an admin with the following credentials:
    - **Email**: `admin@example.com`
    - **Password**: `password123`

3.  **Start the Frontend Application:**
    In the `frontend` directory's terminal:
    ```bash
    npm start
    ```
    The React app will open in your browser at `http://localhost:3000`. You can now log in using the admin credentials.

## Folder Structure

The project is organized into a `backend` for the server-side logic and a `frontend` for the client-side user interface.

```
mern-list-distribution/
├── backend/
│   ├── controllers/  # Handles request logic
│   ├── models/       # Mongoose schemas for the database
│   ├── routes/       # API endpoint definitions
│   ├── uploads/      # Temporary storage for uploaded files
│   ├── node_modules/
│   ├── .env          # Environment variables
│   └── server.js     # Main server entry point
│
└── frontend/
    ├── public/       # Static assets like index.html and images
    ├── src/
    │   ├── api/        # Axios instance for API calls
    │   ├── components/ # Reusable React components
    │   ├── hooks/      # Custom React hooks (e.g., for authentication)
    │   ├── App.js      # Main application component
    │   └── index.js    # Frontend entry point
    ├── node_modules/
    └── .env          # Environment variables for the client
```

## Video Demonstration

[Link to a working video demonstration hosted on Google Drive/YouTube]