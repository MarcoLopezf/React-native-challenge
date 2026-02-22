export interface Task {
  id: string;
  description: string;
  completed: boolean;
  // Stored as ISO string (not Date) because Redux requires all state to be serializable.
  // Date objects are non-serializable — they can't be cleanly converted to/from JSON.
  // Use new Date(createdAt) when you need Date methods like toLocaleDateString().
  createdAt: string;
}
