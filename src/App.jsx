import { useReducer, useState, useCallback } from "react";
import { taskReducer, initialState, ACTIONS } from "./reducers/taskReducer";
import { usePersistTasks } from "./hooks/useLocalStorage";
import { useTheme } from "./context/ThemeContext";
import Header from "./components/Header";
import BoardColumn from "./components/BoardColumn";
import AddTaskModal from "./components/AddTaskModal";
import "./App.css";

/**
 * App — root component
 *
 * Concepts used here:
 *  - useReducer     → manages all task state with explicit actions
 *  - useState       → controls modal visibility
 *  - useCallback    → stable handler references passed down to TaskCard
 *  - useContext     → via useTheme (theme + toggle)
 *  - Custom hook    → usePersistTasks syncs state ↔ localStorage
 *  - Components     → Header, BoardColumn, AddTaskModal, TaskCard
 *  - Props          → every child receives what it needs
 *  - Conditional Rendering → modal only renders when isModalOpen is true
 */

const COLUMNS = [
  { id: "todo",       label: "To Do",       accent: "#f59e0b" },
  { id: "inProgress", label: "In Progress", accent: "#3b82f6" },
  { id: "done",       label: "Done",        accent: "#10b981" },
];

export default function App() {
  // ── State ────────────────────────────────────────────────────────────────
  const [tasks, dispatch] = useReducer(taskReducer, initialState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { theme } = useTheme();

  // ── Side effects ─────────────────────────────────────────────────────────
  // Custom hook: persists tasks to localStorage and loads on mount
  usePersistTasks(tasks, dispatch, ACTIONS);

  // ── Handlers (useCallback prevents unnecessary child re-renders) ─────────
  const handleAddTask = useCallback((newTask) => {
    dispatch({ type: ACTIONS.ADD_TASK, payload: newTask });
  }, []);

  const handleDeleteTask = useCallback((id, column) => {
    dispatch({ type: ACTIONS.DELETE_TASK, payload: { id, column } });
  }, []);

  const handleMoveTask = useCallback((id, from, to) => {
    dispatch({ type: ACTIONS.MOVE_TASK, payload: { id, from, to } });
  }, []);

  const handleCompleteTask = useCallback((id, column) => {
    dispatch({ type: ACTIONS.COMPLETE_TASK, payload: { id, column } });
  }, []);

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="app" data-theme={theme}>
      <Header tasks={tasks} />

      <main className="board">
        {COLUMNS.map((col) => (
          <BoardColumn
            key={col.id}
            columnId={col.id}
            title={col.label}
            accentColor={col.accent}
            tasks={tasks[col.id]}
            onDelete={handleDeleteTask}
            onMove={handleMoveTask}
            onComplete={handleCompleteTask}
          />
        ))}
      </main>

      {/* FAB — opens add task modal */}
      <button
        className="fab"
        onClick={() => setIsModalOpen(true)}
        aria-label="Add new task"
        title="Add new task"
      >
        +
      </button>

      {/* Conditional rendering: modal only mounts when needed */}
      {isModalOpen && (
        <AddTaskModal
          onAdd={handleAddTask}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
