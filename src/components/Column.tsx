import type { Task, Column as ColType } from "../types";
import { TaskCard } from "./TaskCard";

interface Props {
  col: string;
  tasks: Task[];
  isDragOver: boolean;
  onEdit: (t: Task) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent, col: string) => void;
  onAddTask: (col: string) => void;
}

export function Column({ col, tasks, isDragOver, onEdit, onDelete,
  onDragStart, onDragOver, onDragLeave, onDrop, onAddTask }: Props) {
  return (
    <div
      data-testid={`column-${col}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={e => onDrop(e, col)}
      style={{ background: isDragOver ? "#EEF4FF" : "#f7f7f5", borderRadius: 12,
        padding: "14px 12px", minHeight: 200,
        border: isDragOver ? "1.5px dashed #7aabf7" : "0.5px solid #e5e5e5" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontWeight: 500, fontSize: 13 }}>{col}</span>
        <span style={{ fontSize: 12, background: "#fff", border: "0.5px solid #e5e5e5",
          borderRadius: 999, padding: "1px 8px", color: "#888" }}>{tasks.length}</span>
      </div>
      {tasks.map(t => (
        <TaskCard key={t.id} task={t} onEdit={onEdit} onDelete={onDelete} onDragStart={onDragStart} />
      ))}
      <button onClick={() => onAddTask(col)}
        style={{ width: "100%", marginTop: 4, padding: 7, fontSize: 12, color: "#888",
          background: "none", border: "0.5px dashed #ccc", borderRadius: 8, cursor: "pointer" }}>
        + Add task
      </button>
    </div>
  );
}