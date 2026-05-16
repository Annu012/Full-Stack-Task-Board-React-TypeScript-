import type { Task } from "../types";
import { Badge } from "./Badge";

const PRIORITIES: Record<string, string> = { High: "#A32D2D", Medium: "#854F0B", Low: "#0C447C" };
const PRIORITY_BG: Record<string, string> = { High: "#FCEBEB", Medium: "#FAEEDA", Low: "#E6F1FB" };

const today = () => new Date().toISOString().split("T")[0];
const isOverdue = (due: string, col: string) => col !== "Done" && due && due < today();

interface Props {
  task: Task;
  onEdit: (t: Task) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
}

export function TaskCard({ task, onEdit, onDelete, onDragStart }: Props) {
  const over = isOverdue(task.due, task.col);
  return (
    <div
      data-testid="task-card"
      draggable
      onDragStart={e => onDragStart(e, task.id)}
      style={{ background: "#fff", border: "0.5px solid #e5e5e5", borderRadius: 10,
        padding: "12px 14px", marginBottom: 10, cursor: "grab", userSelect: "none" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span className="task-title" style={{ fontWeight: 500, fontSize: 14, flex: 1, paddingRight: 8 }}>
          {task.title}
        </span>
        <div style={{ display: "flex", gap: 4 }}>
          <button onClick={() => onEdit(task)} title="Edit">✏️</button>
          <button onClick={() => onDelete(task.id)} title="Delete">🗑️</button>
        </div>
      </div>
      {task.desc && <p style={{ fontSize: 12, color: "#666", margin: "0 0 8px" }}>{task.desc}</p>}
      <div style={{ marginBottom: 6 }}>{task.labels.map(l => <Badge key={l} label={l} />)}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ background: PRIORITY_BG[task.priority], color: PRIORITIES[task.priority],
          fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 999 }}>
          {task.priority}
        </span>
        {task.due && (
          <span style={{ fontSize: 11, color: over ? "#A32D2D" : "#888",
            background: over ? "#FCEBEB" : "transparent", padding: over ? "2px 6px" : 0, borderRadius: 4 }}>
            {over ? "⚠ " : "📅 "}{task.due}
          </span>
        )}
      </div>
    </div>
  );
}