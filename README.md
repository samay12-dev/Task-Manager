# Team Task Manager

A full-stack web application for creating projects, assigning tasks, and tracking progress with role-based access control.

## 🚀 Key Features
- **Authentication**: Signup and Login with JWT.
- **Project & Team Management**: Admins can create projects and assign team members.
- **Task Management**: Create tasks, assign them to members, and track status (To Do, In Progress, Done).
- **Dashboard**: Overview of projects and tasks.
- **Role-based Access Control**: 
  - `Admin`: Full control over projects, members, and tasks.
  - `Member`: Can view assigned projects/tasks and update task status.

## ⚙️ Technology Stack
- **Frontend**: React (Vite), React Router v6, Axios, Lucide React (Icons), Vanilla CSS (Premium Glassmorphism Design).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).

## 🚀 Local Development

1. **Clone the repository**

2. **Install Dependencies**
   Run the following command in the root directory to install backend and frontend dependencies:
   ```bash
   npm install
   npm run build
   ```

3. **Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

4. **Start the Application**
   ```bash
   # Run both backend and frontend concurrently
   npm run dev
   ```
   Or run the production server:
   ```bash
   npm start
   ```

## 🌐 Deployment (Railway)
This project is configured as a monolithic deployment. The Express server serves the built React frontend from `frontend/dist`. 
1. Push the code to a GitHub repository.
2. Create a new project on Railway and deploy from the GitHub repo.
3. Railway will automatically run `npm run build` and `npm start`. Ensure you add your `.env` variables in the Railway dashboard.
