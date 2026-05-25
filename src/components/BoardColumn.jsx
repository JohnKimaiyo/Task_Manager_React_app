import TaskCard from "./TaskCard";

/**
 * BoardColumn
 * Renders one kanban column with its task cards.
 *
 * Concepts: Components, Props, JSX, Conditional Rendering
 */
export default function BoardColumn({
  title,
  columnId,
  tasks,
  accentColor,
  onDelete,
  onMove,
  onComplete,
}) {
  return (
    <div className="board-column">
      <div className="column-header" style={{ borderTopColor: accentColor }}>
        <h2 className="column-title">{title}</h2>
        <span className="column-count">{tasks.length}</span>
      </div>

      <div className="column-body">
        {/* Conditional rendering: show empty state when no tasks */}
        {tasks.length === 0 ? (
          <div className="empty-column">
            <span className="empty-icon">✦</span>
            <p>No tasks here yet</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              column={columnId}
              onDelete={onDelete}
              onMove={onMove}
              onComplete={onComplete}
            />
          ))
        )}
      </div>
    </div>
  );
}
