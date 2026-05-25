// ─── Action Types ───────────────────────────────────────────────────────────
export const ACTIONS = {
  ADD_TASK: "ADD_TASK",
  DELETE_TASK: "DELETE_TASK",
  MOVE_TASK: "MOVE_TASK",
  COMPLETE_TASK: "COMPLETE_TASK",
  EDIT_TASK: "EDIT_TASK",
  SET_TASKS: "SET_TASKS",
};

// ─── Initial State ───────────────────────────────────────────────────────────
export const initialState = {
  todo: [
    {
      id: "1",
      title: "Set up project structure",
      priority: "high",
      dueDate: "2025-05-01",
      completed: false,
    },
    {
      id: "2",
      title: "Design the UI layout",
      priority: "medium",
      dueDate: "2025-05-03",
      completed: false,
    },
  ],
  inProgress: [
    {
      id: "3",
      title: "Build task reducer",
      priority: "high",
      dueDate: "2025-04-30",
      completed: false,
    },
  ],
  done: [
    {
      id: "4",
      title: "Plan the app features",
      priority: "low",
      dueDate: "2025-04-25",
      completed: true,
    },
  ],
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
export function taskReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK: {
      return {
        ...state,
        todo: [action.payload, ...state.todo],
      };
    }

    case ACTIONS.DELETE_TASK: {
      const { id, column } = action.payload;
      return {
        ...state,
        [column]: state[column].filter((task) => task.id !== id),
      };
    }

    case ACTIONS.MOVE_TASK: {
      const { id, from, to } = action.payload;
      const task = state[from].find((t) => t.id === id);
      if (!task) return state;
      return {
        ...state,
        [from]: state[from].filter((t) => t.id !== id),
        [to]: [{ ...task, completed: to === "done" }, ...state[to]],
      };
    }

    case ACTIONS.COMPLETE_TASK: {
      const { id, column } = action.payload;
      return {
        ...state,
        [column]: state[column].map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        ),
      };
    }

    case ACTIONS.EDIT_TASK: {
      const { id, column, updates } = action.payload;
      return {
        ...state,
        [column]: state[column].map((t) =>
          t.id === id ? { ...t, ...updates } : t
        ),
      };
    }

    case ACTIONS.SET_TASKS: {
      return action.payload;
    }

    default:
      return state;
  }
}
