/**
 * useTasks.ts — Custom hook that bridges Redux state with components
 *
 * This hook exposes { tasks, loading, error, handleAddTask, handleCompleteTask, handleDeleteTask }
 * so screens don't need to know about Redux internals.
 *
 * On mount it dispatches fetchInitialTasks to load data from the API.
 * A cancellation pattern prevents updating state if the component unmounts
 * before the fetch completes (avoids the "update unmounted component" warning).
 */

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import {
  selectTasks,
  selectLoading,
  selectError,
  addTask,
  completeTask,
  deleteTask,
  fetchInitialTasks,
} from '../store/tasksSlice';
import { Task } from '../types/task';

interface UseTasksReturn {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  handleAddTask: (description: string) => void;
  handleCompleteTask: (id: string) => void;
  handleDeleteTask: (id: string) => void;
}

const useTasks = (): UseTasksReturn => {
  const tasks = useAppSelector(selectTasks);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);
  const dispatch = useAppDispatch();

  // ----- Fetch tasks on mount -----
  // useEffect with an empty dependency array [] runs once when the component mounts.
  // We dispatch the async thunk to load initial tasks from the API.
  //
  // Race condition cleanup pattern:
  // If the component unmounts before the fetch resolves, we abort the thunk.
  // createAsyncThunk returns a promise with an .abort() method — calling it
  // dispatches a "rejected" action with an AbortError, which our reducer handles
  // gracefully (it just sets loading to false).
  useEffect(() => {
    const promise = dispatch(fetchInitialTasks());

    // Cleanup: if the component unmounts before the thunk finishes,
    // abort the request. This prevents dispatching fulfilled/rejected
    // actions into a component that no longer exists.
    return () => {
      promise.abort();
    };
  }, [dispatch]);

  const handleAddTask = (description: string): void => {
    const trimmed = description.trim();
    if (trimmed.length === 0) return;

    dispatch(addTask({ description: trimmed, completed: false }));
  };

  const handleCompleteTask = (id: string): void => {
    dispatch(completeTask(id));
  };

  const handleDeleteTask = (id: string): void => {
    dispatch(deleteTask(id));
  };

  return { tasks, loading, error, handleAddTask, handleCompleteTask, handleDeleteTask };
};

export default useTasks;
