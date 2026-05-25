/**
 * TaskCard
 * Displays a single task. Handles move, delete, and complete actions.
 *
 * Concepts: Props, JSX, Conditional Rendering, Events
 */

const COLUMN_ORDER = ["todo", "inProgress", "done"];
const COLUMN_LABELS = { todo: "To Do", inProgress: "In Progress", done: "Done" };
const PRIORITY_COLORS = { high: "priority-high", medium: "priority-medium", low: "priority-low" };

export default function TaskCard({ task, column, onDelete, onMove, onComplete }) {
  const currentIndex = COLUMN_ORDER.indexOf(column);

  const canMoveLeft = currentIndex > 0;
  const canMoveRight = currentIndex < COLUMN_ORDER.length - 1;

  // Format due date for display — shows "Overdue" in red if past today
  const today = new Date().toISOString().split("T")[0];
  const isOverdue = task.dueDate && task.dueDate < today && !task.completed;

  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      {/* Priority badge — only renders if priority is set (conditional rendering) */}
      {task.priority && (
        <span className={`priority-badge ${PRIORITY_COLORS[task.priority]}`}>
          {task.priority}
        </span>
      )}

      <div className="task-card-body">
        <label className="task-label">
          {/* Controlled checkbox — event handler updates state via reducer */}
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onComplete(task.id, column)}
            className="task-checkbox"
          />
          <span className="task-title">{task.title}</span>
        </label>

        {/* Due date — only shown if it exists (conditional rendering) */}
        {task.dueDate && (
          <p className={`task-due ${isOverdue ? "overdue" : ""}`}>
            📅 {isOverdue ? "Overdue · " : ""}{task.dueDate}
          </p>
        )}
      </div>

      <div className="task-card-actions">
        {/* Move left button — only shown if there's a previous column */}
        {canMoveLeft && (
          <button
            className="action-btn move-btn"
            onClick={() =>
              onMove(task.id, column, COLUMN_ORDER[currentIndex - 1])
            }
            title={`Move to ${COLUMN_LABELS[COLUMN_ORDER[currentIndex - 1]]}`}
          >
            ← {COLUMN_LABELS[COLUMN_ORDER[currentIndex - 1]]}
          </button>
        )}

        {/* Move right button — only shown if there's a next column */}
        {canMoveRight && (
          <button
            className="action-btn move-btn"
            onClick={() =>
              onMove(task.id, column, COLUMN_ORDER[currentIndex + 1])
            }
            title={`Move to ${COLUMN_LABELS[COLUMN_ORDER[currentIndex + 1]]}`}
          >
            {COLUMN_LABELS[COLUMN_ORDER[currentIndex + 1]]} →
          </button>
        )}

        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(task.id, column)}
          title="Delete task"
          aria-label="Delete task"
        >
          🗑
        </button>
      </div>
    </div>
  );
}
