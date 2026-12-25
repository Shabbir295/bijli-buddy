export interface SavingTip {
  id: string;
  title: string;
  description: string;
  estimatedSaving: number; // Rs per month
  priority: "high" | "medium" | "low";
}