export interface OutageSlot {
  start: string; // "14:00"
  end: string;   // "16:00"
}

export interface AreaSchedule {
  areaId: string;
  areaName: string;
  group: string;
  slots: OutageSlot[];
}