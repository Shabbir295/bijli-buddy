import { SavingTip } from "@/types/savings";

export function getSavingsTips(
  totalUnits: number,
  hasAC: boolean,
  hasOldFan: boolean
): SavingTip[] {
  const tips: SavingTip[] = [];

  if (hasAC) {
    tips.push({
      id: "ac-26",
      title: "AC ko 26°C par set karein",
      description:
        "Har degree kam karne se 6-8% bijli bachti hai. 18°C ki jagah 26°C rakhein.",
      estimatedSaving: Math.round(totalUnits * 0.15 * 30),
      priority: "high",
    });
  }

  if (hasOldFan) {
    tips.push({
      id: "inverter-fan",
      title: "Inverter Fan lagayein",
      description:
        "Purana fan 80W leta hai, inverter fan sirf 35W. 3 fans par bara farq.",
      estimatedSaving: 600,
      priority: "medium",
    });
  }

  tips.push({
    id: "peak-hours",
    title: "Peak hours mein heavy load band karein",
    description:
      "Iron, washing machine, water motor ko peak hours (6pm-10pm) se bachayein.",
    estimatedSaving: 400,
    priority: "medium",
  });

  tips.push({
    id: "led-lights",
    title: "Sab lights LED karein",
    description: "LED bulbs 80% kam bijli use karte hain.",
    estimatedSaving: 300,
    priority: "low",
  });

  return tips.sort((a, b) => b.estimatedSaving - a.estimatedSaving);
}