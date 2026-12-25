import { Appliance, BillEstimate } from "@/types/appliance";
import { TARIFF_SLABS } from "@/data/tariff";

export function calculateBill(appliances: Appliance[]): BillEstimate {
  const breakdown = appliances.map((a) => {
    const units = (a.wattage * a.hoursPerDay * 30 * a.quantity) / 1000;
    return {
      applianceId: a.id,
      name: a.name,
      units,
      cost: 0,
    };
  });

  const totalUnits = breakdown.reduce((sum, b) => sum + b.units, 0);

  let remaining = totalUnits;
  let prev = 0;
  let bill = 0;

  for (const slab of TARIFF_SLABS) {
    if (remaining <= 0) break;
    const slabUnits = Math.min(remaining, slab.upto - prev);
    bill += slabUnits * slab.rate;
    remaining -= slabUnits;
    prev = slab.upto;
  }

  breakdown.forEach((b) => {
    b.cost = totalUnits > 0 ? (b.units / totalUnits) * bill : 0;
  });

  return { totalUnits, estimatedBill: bill, breakdown };
}