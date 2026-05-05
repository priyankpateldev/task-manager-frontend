# Task Manager Frontend

This is the frontend client for the Task Manager application, built with React and Vite. It provides a sleek, modern interface for managing tasks.

## Features

- **Task Management**: Create, edit, list, and delete tasks easily.
- **Task Filtering**: Filter tasks based on their status or other criteria.
- **Responsive Layout**: Includes a sidebar and main content area for a structured user experience.
- **Toast Notifications**: Real-time user feedback using `react-hot-toast`.
- **Fast Development Experience**: Powered by Vite and Hot Module Replacement (HMR).

## Tech Stack

- **React(19.x)**: Component-based UI library.
- **Vite**: Next-generation, lightning-fast frontend tooling.
- **React Hot Toast**: Notifications for user actions.
- **ESLint**: Standardized code linting.
- **Vanilla CSS**: Standard CSS for maintaining layout styling across components.

## Getting Started

### Prerequisites

- Node.js (v18 or higher is recommended)
- npm

### Installation

1. Clone the repository and navigate into the frontend directory.
2. Install dependencies:
   ```bash
   npm install
   ```

### Environment Variables

If your backend is running on a different port than the default or the app requires specific configuration, make sure to set up environment variables:

1. Copy `.env.example` to `.env`.
   ```bash
   cp .env.example .env
   ```
2. Update the environment variables in `.env` as needed (e.g., pointing to the backend API URL).

### Running the Application

- **Development Server**:
  ```bash
  npm run dev
  ```
  The app will be available at `http://localhost:5173` (or the port specified by Vite).

- **Production Build**:
  ```bash
  npm run build
  ```
- **Preview Production Build**:
  ```bash
  npm run preview
  ```

## Project Structure

- `src/components/` - Reusable UI components (`Sidebar`, `TopBar`, `TaskItem`, `TaskForm`, etc.).
- `src/pages/` - Top-level page views (e.g., `Home.jsx`).
- `src/services/` - API interaction logic and network calls to the backend.
- `src/store/` - State management configuration.
- `src/conf/` - configuration for variables like API URLs.
- `src/assets/` - Static files like images or icons.

## ESLint & Formatting

This project includes ESLint for identifying and reporting on patterns across code. You can run checks with:

```bash
npm run lint
```
