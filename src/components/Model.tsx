import { useState } from "react";
import type { Task, Priority, Column, Label } from "../types";

const COLS: Column[] = ["Todo", "In Progress", "Review", "Done"];
const PRIORITIES: Priority[] = ["High", "Medium", "Low"];
const LABELS: Label[] = ["Bug", "Feature", "Design", "Docs", "DevOps", "Testing"];

const LABEL_COLORS: Record<Label, { bg: string; text: string }> = {
  Bug:     { bg: "#FAECE7", text: "#993C1D" },
  Feature: { bg: "#E1F5EE", text: "#0F6E56" },
  Design:  { bg: "#EEEDFE", text: "#3C3489" },
  Docs:    { bg: "#E6F1FB", text: "#185FA5" },
  DevOps:  { bg: "#FBEAF0", text: "#993556" },
  Testing: { bg: "#EAF3DE", text: "#3B6D11" },
};

interface Props {
  task: Partial<Task>;
  onSave: (t: Task) => void;
  onClose: () => void;
}

export function Model({ task, onSave, onClose }: Props) {
  const [form, setForm] = useState<Partial<Task>>({
    title: "",
    desc: "",
    col: "Todo",
    priority: "Medium",
    labels: [],
    due: "",
    ...task,
  });

  const set = <K extends keyof Task>(key: K, value: Task[K]) =>
    setForm(f => ({ ...f, [key]: value }));

  const toggleLabel = (label: Label) =>
    set(
      "labels",
      form.labels?.includes(label)
        ? form.labels.filter(l => l !== label)
        : [...(form.labels ?? []), label]
    );

  const isValid = form.title?.trim().length! > 0;

  const handleSave = () => {
    if (!isValid) return;
    onSave(form as Task);
  };

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        background: "rgba(0,0,0,0.35)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      <div style={{
        background: "#fff", borderRadius: 14, padding: "24px 28px",
        width: 440, maxWidth: "95vw",
        border: "0.5px solid #ddd", boxSizing: "border-box",
      }}>
        <h3 style={{ margin: "0 0 20px", fontWeight: 500, fontSize: 16 }}>
          {task.id ? "Edit task" : "New task"}
        </h3>

        {/* Title */}
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Title *</label>
          <input
            value={form.title ?? ""}
            onChange={e => set("title", e.target.value)}
            placeholder="Task title"
            style={inputStyle}
          />
        </div>

        {/* Description */}
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Description</label>
          <textarea
            value={form.desc ?? ""}
            onChange={e => set("desc", e.target.value)}
            placeholder="Optional description"
            rows={2}
            style={{
              ...inputStyle,
              resize: "vertical",
              fontFamily: "inherit",
              lineHeight: 1.5,
            }}
          />
        </div>

        {/* Column + Priority */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
          <div>
            <label style={labelStyle}>Column</label>
            <select
              value={form.col}
              onChange={e => set("col", e.target.value as Column)}
              style={inputStyle}
            >
              {COLS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Priority</label>
            <select
              value={form.priority}
              onChange={e => set("priority", e.target.value as Priority)}
              style={inputStyle}
            >
              {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>

        {/* Labels */}
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Labels</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
            {LABELS.map(l => {
              const active = form.labels?.includes(l);
              const c = LABEL_COLORS[l];
              return (
                <button
                  key={l}
                  onClick={() => toggleLabel(l)}
                  style={{
                    background: active ? c.bg : "transparent",
                    color: active ? c.text : "#666",
                    border: `0.5px solid ${active ? c.text : "#ccc"}`,
                    borderRadius: 999,
                    fontSize: 12,
                    padding: "3px 10px",
                    cursor: "pointer",
                    fontWeight: active ? 500 : 400,
                    transition: "all 0.15s",
                  }}
                >
                  {l}
                </button>
              );
            })}
          </div>
        </div>

        {/* Due Date */}
        <div style={{ marginBottom: 24 }}>
          <label style={labelStyle}>Due date</label>
          <input
            type="date"
            value={form.due ?? ""}
            onChange={e => set("due", e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Actions */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button onClick={onClose} style={cancelBtnStyle}>Cancel</button>
          <button
            onClick={handleSave}
            disabled={!isValid}
            style={{
              padding: "8px 20px",
              background: isValid ? "#1a56db" : "#e5e5e5",
              color: isValid ? "#fff" : "#aaa",
              border: "none",
              borderRadius: 8,
              cursor: isValid ? "pointer" : "not-allowed",
              fontWeight: 500,
              fontSize: 14,
              transition: "background 0.15s",
            }}
          >
            Save task
          </button>
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  color: "#666",
  marginBottom: 4,
  fontWeight: 500,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "8px 10px",
  fontSize: 14,
  border: "0.5px solid #ddd",
  borderRadius: 8,
  background: "#fff",
  color: "#111",
  outline: "none",
};

const cancelBtnStyle: React.CSSProperties = {
  padding: "8px 20px",
  background: "transparent",
  color: "#555",
  border: "0.5px solid #ddd",
  borderRadius: 8,
  cursor: "pointer",
  fontSize: 14,
};