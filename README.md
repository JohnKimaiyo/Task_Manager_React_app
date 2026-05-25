# TaskFlow — React Concepts Practice Project

A kanban-style task manager that exercises every core React concept from your list.

## Getting Started

```bash
npm install
npm start
```

---

## Concept Map

| Concept | Where it lives |
|---|---|
| **Components** | `Header`, `BoardColumn`, `TaskCard`, `AddTaskModal` — each is its own component |
| **JSX** | Every `.jsx` file — all UI written in JSX |
| **Props** | `BoardColumn` receives `tasks`, `title`, `onDelete`, etc. from `App` |
| **State** | `useState` in `AddTaskModal` for controlled form inputs |
| **Events** | `onChange`, `onSubmit`, `onClick` throughout — especially in `TaskCard` and `AddTaskModal` |
| **Conditional Rendering** | Modal only renders when `isModalOpen` is true; empty state in `BoardColumn`; overdue styling in `TaskCard` |
| **useState** | Form fields in `AddTaskModal`; modal visibility in `App` |
| **useEffect** | Auto-focus input on modal open; localStorage save/load in `usePersistTasks` |
| **useRef** | `titleRef` in `AddTaskModal` — focuses the input without a re-render |
| **useContext** | `useTheme()` reads theme and toggle from `ThemeContext` — used in `Header` and `App` |
| **useReducer** | `taskReducer` in `App` handles `ADD_TASK`, `DELETE_TASK`, `MOVE_TASK`, `COMPLETE_TASK` |
| **useMemo** | `stats` in `Header` — total/completed/percentage only recalculates when `tasks` changes |
| **useCallback** | `handleDeleteTask`, `handleMoveTask`, etc. in `App` — stable references passed to `TaskCard` |

---

## Project Structure

```
src/
├── reducers/
│   └── taskReducer.js      # ACTIONS, initialState, taskReducer
├── context/
│   └── ThemeContext.js      # ThemeProvider + useTheme custom hook
├── hooks/
│   └── useLocalStorage.js  # usePersistTasks — syncs state to localStorage
├── components/
│   ├── Header.jsx           # Stats bar (useMemo) + theme toggle
│   ├── BoardColumn.jsx      # Kanban column with empty state
│   ├── TaskCard.jsx         # Single task — move, complete, delete
│   └── AddTaskModal.jsx     # Controlled form with auto-focus
├── App.jsx                  # Root — wires everything together
├── App.css                  # All styles + CSS variables for light/dark
└── index.js                 # Entry point — wraps App in ThemeProvider
```

---

## Features

- **3-column kanban board** — To Do, In Progress, Done
- **Add tasks** — title, priority (high/medium/low), due date
- **Move tasks** between columns
- **Complete tasks** — checkbox toggle
- **Delete tasks**
- **Overdue detection** — flags tasks past their due date
- **Live stats** — total, done count, completion percentage
- **Dark/light mode toggle** — persists via localStorage
- **Persistent tasks** — saved to localStorage on every change

---

## How to extend this project

Once comfortable, try adding:
- **Drag and drop** between columns (react-dnd or @dnd-kit)
- **Edit task** inline — adds a second form view to `TaskCard`
- **Filter/search** bar — filter by priority or keyword
- **Due date countdown** — "3 days left" relative labels
- **Custom hooks** — extract `useTaskStats` from `Header`
- **React Router** — add a `/completed` archive page
