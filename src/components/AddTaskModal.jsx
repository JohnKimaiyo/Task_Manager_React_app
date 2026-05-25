import { useState, useRef, useEffect } from "react";

/**
 * AddTaskModal
 * Form to add a new task. Auto-focuses the title input on open.
 *
 * Concepts: useState (controlled inputs), useRef (auto-focus), useEffect, Events
 */
export default function AddTaskModal({ onAdd, onClose }) {
  // Controlled form state — each input is tied to a state variable
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  // useRef: direct DOM access to focus the input without re-rendering
  const titleRef = useRef(null);

  // useEffect: auto-focus the title field when the modal mounts
  useEffect(() => {
    titleRef.current?.focus();
  }, []); // empty deps = runs once after first render

  function handleSubmit(e) {
    e.preventDefault(); // Prevent default browser form submission

    if (!title.trim()) {
      setError("Task title is required.");
      titleRef.current?.focus();
      return;
    }

    onAdd({
      id: Date.now().toString(),
      title: title.trim(),
      priority,
      dueDate,
      completed: false,
    });

    onClose();
  }

  // Close modal when clicking the backdrop
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">Add New Task</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <div className="form-group">
            <label htmlFor="task-title" className="form-label">
              Task Title <span className="required">*</span>
            </label>
            <input
              id="task-title"
              ref={titleRef}          // useRef attached here
              type="text"
              className="form-input"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(""); // clear error on typing
              }}
            />
            {/* Conditional rendering: only shows when there's a validation error */}
            {error && <p className="form-error">{error}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-priority" className="form-label">
                Priority
              </label>
              <select
                id="task-priority"
                className="form-input"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="high">🔴 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="task-due" className="form-label">
                Due Date
              </label>
              <input
                id="task-due"
                type="date"
                className="form-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
