# LocalMart — Grocery Store E-Commerce Application

LocalMart is a full-stack e-commerce web application designed for a neighborhood grocery store. It features a modern React frontend and a Node.js Express & MongoDB backend.

## Project Structure

This repository is organized as a monorepo containing two main parts:
- **`app/`**: The frontend web application built using **React 19, TypeScript, Vite, Tailwind CSS**, and UI components from shadcn/ui.
- **`backend/`**: The backend REST API service built with **Node.js, Express, MongoDB (Mongoose)**, featuring user authentication (JWT), role-based access control, cart/wishlist management, and product ordering.

---

## Getting Started (Local Development)

### 1. Prerequisites
Ensure you have the following installed on your system:
- **Node.js** (v18 or higher recommended)
- **MongoDB** (Running locally on default port `27017` or a remote MongoDB Atlas URI)

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Configure the environment variables:
   - Copy the `.env.example` file to create a `.env` file:
     ```bash
     cp .env.example .env
     ```
   - Keep the default settings for local development. If your MongoDB runs on a different URI, update the `MONGO_URI` variable in your new `.env` file.
4. **Seed the database** (mandatory to populate mock products and test users):
   ```bash
   npm run seed
   ```
   *This seeds a default admin (`admin@localmart.com` / `adminpassword`), a regular user (`john.smith@email.com` / `userpassword`), and 20+ grocery products.*
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will run on [http://localhost:5000](http://localhost:5000).*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd app
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on [http://localhost:3000](http://localhost:3000).*

---

## Crucial Note on Frontend-Backend Integration

Currently, the frontend and backend are co-located in this project, but **the frontend is running in client-side mock mode**:
- Authentication states, cart actions, and product search are managed in the frontend's React Contexts (`app/src/context/`) and persist locally using `localStorage`.
- The backend contains a fully functional REST API service (`backend/routes/`) that is ready to be consumed.
- **To connect them**: You would need to replace the local state logic inside `app/src/context/AuthContext.tsx`, `CartContext.tsx`, and `WishlistContext.tsx` with HTTP requests (`fetch` or `axios`) targeting your backend's API endpoints (e.g. `http://localhost:5000/api/auth/login`, `http://localhost:5000/api/products`).

---

## Pushing to GitHub

We have configured a root-level `.gitignore` that keeps your secrets (`.env`) and massive folders (`node_modules`) out of Git tracking.

To push this codebase to a new GitHub repository:
1. Initialize the Git repository at the root of the project:
   ```bash
   git init
   ```
2. Stage all files (which will safely respect the `.gitignore`):
   ```bash
   git add .
   ```
3. Create your initial commit:
   ```bash
   git commit -m "Initial commit: LocalMart E-Commerce Frontend and Backend"
   ```
4. Create a new repository on GitHub (do not initialize with README or gitignore).
5. Rename the default branch, add the remote repository URL, and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

---

## Deployment Strategy

### 1. Deploying the Backend API
You can host the Express backend on platforms like **Render**, **Railway**, or **Heroku**:
1. Connect your GitHub repository to the platform.
2. Set the build commands:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
3. Configure the environment variables in the host dashboard:
   - `NODE_ENV=production`
   - `JWT_SECRET=your_production_secure_secret_key`
   - `MONGO_URI` (Set this to a remote database cluster URL, such as **MongoDB Atlas**)
   - `PORT=5000` (Most hosts set this dynamically, which the code handles)

### 2. Deploying the Database
- Create a free cluster on **MongoDB Atlas**.
- Whitelist the IP addresses of your hosting provider (or set to `0.0.0.0/0` for cloud services like Render).
- Copy the Connection String and set it as `MONGO_URI` in the backend environment configuration.

### 3. Deploying the Frontend
You can host the static Vite React app on **Vercel**, **Netlify**, or **GitHub Pages**:
1. Connect your repository to the hosting platform.
2. Configure build settings:
   - Root Directory: `app`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. If you integrate the backend, configure any environment variables for the API host URL (e.g. `VITE_API_URL`) so the frontend makes requests to the deployed backend instead of `localhost`.
