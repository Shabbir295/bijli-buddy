export interface Appliance {
  id: string;
  name: string;
  wattage: number;
  hoursPerDay: number;
  quantity: number;
}

export interface BillEstimate {
  totalUnits: number;
  estimatedBill: number;
  breakdown: {
    applianceId: string;
    name: string;
    units: number;
    cost: number;
  }[];
}