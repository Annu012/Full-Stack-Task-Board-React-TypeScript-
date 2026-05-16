import type { Label } from "../types";

const LABEL_COLORS: Record<string, { bg: string; text: string }> = {
  Bug:     { bg: "#FAECE7", text: "#993C1D" },
  Feature: { bg: "#E1F5EE", text: "#0F6E56" },
  Design:  { bg: "#EEEDFE", text: "#3C3489" },
  Docs:    { bg: "#E6F1FB", text: "#185FA5" },
  DevOps:  { bg: "#FBEAF0", text: "#993556" },
  Testing: { bg: "#EAF3DE", text: "#3B6D11" },
};

export function Badge({ label }: { label: Label }) {
  const c = LABEL_COLORS[label] || { bg: "#F1EFE8", text: "#444441" };
  return (
    <span style={{ background: c.bg, color: c.text, fontSize: 11, fontWeight: 500,
      padding: "2px 7px", borderRadius: 999, marginRight: 4, display: "inline-block" }}>
      {label}
    </span>
  );
}