# Redux Toolkit Todo

A simple Todo application built with React, Vite, Redux Toolkit, React Redux, and Tailwind CSS.

## Features

- Add new todos from an input form
- Remove todos from the list
- Manage todo state with Redux Toolkit
- Connect React components to Redux using React Redux hooks
- Styled with Tailwind CSS utility classes

## Tech Stack

- React
- Vite
- Redux Toolkit
- React Redux
- Tailwind CSS
- Oxlint

## Getting Started

### Prerequisites

Install Node.js and npm on your machine.

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

After the server starts, open the local URL shown in your terminal.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Lint the Project

```bash
npm run lint
```

## Project Structure

```text
reduxToolkitTodo/
├── public/
├── src/
│   ├── app/
│   │   └── store.js
│   ├── components/
│   │   ├── AddTodo.jsx
│   │   └── Todos.jsx
│   ├── features/
│   │   └── todo/
│   │       └── todoSlice.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Redux Flow

The Redux store is configured in `src/app/store.js`.

Todo state and reducers are defined in `src/features/todo/todoSlice.js`:

- `addTodo` creates a todo with a generated ID and text value.
- `removeTodo` deletes a todo by ID.

The app is wrapped with the Redux `Provider` in `src/main.jsx`, which makes the store available to all components.

## Components

- `AddTodo.jsx`: Handles the todo input form and dispatches `addTodo`.
- `Todos.jsx`: Reads todos from the Redux store and dispatches `removeTodo`.
- `App.jsx`: Renders the page heading, add form, and todo list.
