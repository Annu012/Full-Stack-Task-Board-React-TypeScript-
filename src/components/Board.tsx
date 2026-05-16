import { useRef, useState } from "react";
import type { Task, Column as ColType } from "../types";
import { useBoard } from "../hooks/useBoard";
import { Column } from "./Column";
import { Model } from "./Model";

const COLS: ColType[] = ["Todo", "In Progress", "Review", "Done"];
const uid = () => Math.random().toString(36).slice(2, 9);

const INITIAL: Task[] = [
  { id: "t1", title: "Set up CI pipeline", desc: "Configure GitHub Actions for automated test runs", col: "Done", priority: "High", labels: ["DevOps"], due: "2025-05-10" },
  { id: "t2", title: "Design kanban UI", desc: "Wireframe and component hierarchy", col: "Review", priority: "Medium", labels: ["Design"], due: "2025-05-18" },
  { id: "t3", title: "Implement drag & drop", desc: "Mouse event handlers across columns", col: "Review", priority: "High", labels: ["Feature"], due: "2025-05-20" },
  { id: "t4", title: "Write unit tests", desc: "Jest + RTL for all core components", col: "In Progress", priority: "High", labels: ["Testing"], due: "2025-05-20" },
  { id: "t5", title: "Add persistent storage", desc: "Hook up storage API to board state", col: "In Progress", priority: "Medium", labels: ["Feature"], due: "2025-05-22" },
  { id: "t6", title: "Fix label filter bug", desc: "Multi-label filter not resetting correctly", col: "Todo", priority: "High", labels: ["Bug"], due: "2025-05-19" },
  { id: "t7", title: "API integration tests", desc: "Cover POST/PATCH/DELETE task flows", col: "Todo", priority: "Medium", labels: ["Testing", "Docs"], due: "2025-05-25" },
  { id: "t8", title: "Responsive layout pass", desc: "Ensure columns stack on mobile", col: "Todo", priority: "Low", labels: ["Design"], due: "2025-05-28" },
];

export default function Board() {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useBoard(INITIAL);
  const [modal, setModal] = useState<Partial<Task> | null>(null);
  const [search, setSearch] = useState("");
  const [filterLabel, setFilterLabel] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [dragOver, setDragOver] = useState<string | null>(null);
  const dragId = useRef<string | null>(null);

  const filtered = tasks.filter(t =>
    (!search || t.title.toLowerCase().includes(search.toLowerCase())) &&
    (!filterLabel || t.labels.includes(filterLabel as any)) &&
    (!filterPriority || t.priority === filterPriority)
  );

  const onDragStart = (e: React.DragEvent, id: string) => { dragId.current = id; };
  const onDrop = (e: React.DragEvent, col: string) => {
    e.preventDefault();
    if (dragId.current) { moveTask(dragId.current, col as ColType); dragId.current = null; }
    setDragOver(null);
  };

  const saveTask = (t: Task) => {
    tasks.find(x => x.id === t.id) ? updateTask(t) : addTask({ ...t, id: uid() });
    setModal(null);
  };

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontWeight: 500, fontSize: 22, margin: "0 0 4px" }}>Task board</h1>
      <p style={{ color: "#888", margin: "0 0 20px", fontSize: 13 }}>{tasks.length} tasks</p>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search…" style={{ flex: 1, minWidth: 140, padding: "8px 12px", border: "0.5px solid #ddd", borderRadius: 8 }} />
        <select value={filterLabel} onChange={e => setFilterLabel(e.target.value)} style={{ padding: "8px 12px", border: "0.5px solid #ddd", borderRadius: 8 }}>
          <option value="">All labels</option>
          {["Bug","Feature","Design","Docs","DevOps","Testing"].map(l => <option key={l}>{l}</option>)}
        </select>
        <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)} style={{ padding: "8px 12px", border: "0.5px solid #ddd", borderRadius: 8 }}>
          <option value="">All priorities</option>
          {["High","Medium","Low"].map(p => <option key={p}>{p}</option>)}
        </select>
        <button onClick={() => setModal({})} style={{ padding: "8px 18px", background: "#1a56db", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 500 }}>+ New task</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
        {COLS.map(col => (
          <Column key={col} col={col}
            tasks={filtered.filter(t => t.col === col)}
            isDragOver={dragOver === col}
            onEdit={setModal}
            onDelete={deleteTask}
            onDragStart={onDragStart}
            onDragOver={e => { e.preventDefault(); setDragOver(col); }}
            onDragLeave={() => setDragOver(null)}
            onDrop={onDrop}
            onAddTask={col => setModal({ col: col as ColType })}
          />
        ))}
      </div>

      {modal !== null && (
        <Model
          task={modal.id ? modal as Task : { col: (modal.col as ColType) || "Todo", priority: "Medium", labels: [], due: "", title: "", desc: "" }}
          onSave={saveTask}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}