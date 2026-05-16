export type Priority = "High" | "Medium" | "Low";

export type Column = "Todo" | "In Progress" | "Review" | "Done";

export type Label = "Bug" | "Feature" | "Design" | "Docs" | "DevOps" | "Testing";

export interface Task {
  id: string;
  title: string;
  desc: string;
  col: Column;
  priority: Priority;
  labels: Label[];
  due: string;
}