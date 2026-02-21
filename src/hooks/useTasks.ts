import { useState } from 'react';
import { Task } from '../types/task';

interface UseTasksReturn {
  tasks: Task[];
  handleAddTask: (description: string) => void;
  handleCompleteTask: (id: string) => void;
  handleDeleteTask: (id: string) => void;
}

// Encapsulates task state so App.tsx only handles layout and composition
const useTasks = (): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddTask = (description: string): void => {
    const trimmed = description.trim();
    if (trimmed.length === 0) return;

    const newTask: Task = {
      id: Date.now().toString(),
      description: trimmed,
      completed: false,
      createdAt: new Date(),
    };

    setTasks((prev: Task[]) => [...prev, newTask]);
  };

  // Toggles completed (not just sets true) so the user can undo
  const handleCompleteTask = (id: string): void => {
    setTasks((prev: Task[]) =>
      prev.map((task: Task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const handleDeleteTask = (id: string): void => {
    setTasks((prev: Task[]) => prev.filter((task: Task) => task.id !== id));
  };

  return { tasks, handleAddTask, handleCompleteTask, handleDeleteTask };
};

export default useTasks;
