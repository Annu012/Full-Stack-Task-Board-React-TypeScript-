import { useState, useCallback } from "react";
import type { Task } from "../types";

export function useBoard(initial: Task[]) {
  const [tasks, setTasks] = useState<Task[]>(initial);

  const addTask    = useCallback((t: Task) => setTasks(ts => [...ts, t]), []);
  const updateTask = useCallback((t: Task) => setTasks(ts => ts.map(x => x.id === t.id ? t : x)), []);
  const deleteTask = useCallback((id: string) => setTasks(ts => ts.filter(x => x.id !== id)), []);
  const moveTask   = useCallback((id: string, col: Task["col"]) =>
    setTasks(ts => ts.map(x => x.id === id ? { ...x, col } : x)), []);

  return { tasks, addTask, updateTask, deleteTask, moveTask };
}