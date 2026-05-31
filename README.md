#  Modern React Todo Application

A sleek, responsive, and performance-optimized Task Management application built with **React.js** and styled with modern CSS parameters. This project features full state management persistence across reloads, modular component architecture, and clean UI/UX feedback.

 **Live Demo:** [todo-app-swart-theta-63.vercel.app](https://todo-app-swart-theta-63.vercel.app)

---

##  Features

- **Full CRUD Operations:** Seamlessly add, view, edit, and delete tasks in real-time.
- **State Persistence:** Integrated with browser `localStorage` to preserve your task list even after a page refresh or browser closure.
- **Production-Ready UI:** A polished dark-mode interface styled with interactive hover states, crisp typography, and responsive flexbox layouts.
- **Mobile Responsive:** Completely optimized for screens of all sizes, from widescreen desktop monitors to mobile devices.
- **Component-Driven Architecture:** Built with clean separation of concerns using modular, reusable React functional components.

---

##  Tech Stack

- **Frontend:** React.js (Functional Components & Hooks)
- **State Management:** React `useState` & `useEffect` Hooks
- **Styling:** Custom Vanilla CSS3 (featuring CSS Custom Properties/Variables)
- **Icons:** FontAwesome v6 (Solid Elements)
- **Deployment:** Vercel

---

##  Project Architecture

```text
src/
├── components/
│   ├── TodoInput.jsx   # Handles user input and task injection logic
│   ├── TodoList.jsx    # Dynamically maps and structures the active task array
│   └── TodoCard.jsx    # Individual task row configuration with Edit/Delete event listeners
├── App.jsx             # Root wrapper housing core state management and CRUD handlers
├── index.css           # Global stylesheet with responsive breakpoints and dark-mode variables
└── main.jsx            # Application entry point
