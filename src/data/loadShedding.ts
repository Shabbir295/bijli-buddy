import { AreaSchedule } from "@/types/loadShedding";

export const LOAD_SHEDDING_SCHEDULE: AreaSchedule[] = [
  {
    areaId: "gulshan",
    areaName: "Gulshan-e-Iqbal",
    group: "A",
    slots: [
      { start: "09:00", end: "10:00" },
      { start: "15:00", end: "16:00" },
      { start: "21:00", end: "21:30" },
    ],
  },
  {
    areaId: "johar",
    areaName: "Gulistan-e-Johar",
    group: "A",
    slots: [
      { start: "09:30", end: "10:30" },
      { start: "15:30", end: "16:30" },
      { start: "21:30", end: "22:00" },
    ],
  },
  {
    areaId: "north-nazimabad",
    areaName: "North Nazimabad",
    group: "B",
    slots: [
      { start: "08:00", end: "09:00" },
      { start: "14:00", end: "15:00" },
      { start: "20:00", end: "21:00" },
    ],
  },
  {
    areaId: "nazimabad",
    areaName: "Nazimabad",
    group: "C",
    slots: [
      { start: "10:00", end: "11:00" },
      { start: "16:00", end: "17:00" },
      { start: "22:00", end: "22:45" },
    ],
  },
  {
    areaId: "dha",
    areaName: "DHA",
    group: "B",
    slots: [
      { start: "07:00", end: "07:30" },
      { start: "13:00", end: "13:45" },
      { start: "19:00", end: "19:30" },
    ],
  },
  {
    areaId: "clifton",
    areaName: "Clifton",
    group: "B",
    slots: [
      { start: "07:30", end: "08:00" },
      { start: "13:30", end: "14:15" },
      { start: "19:30", end: "20:00" },
    ],
  },
  {
    areaId: "korangi",
    areaName: "Korangi",
    group: "C",
    slots: [
      { start: "10:00", end: "11:00" },
      { start: "16:00", end: "17:30" },
      { start: "22:00", end: "23:00" },
    ],
  },
  {
    areaId: "landhi",
    areaName: "Landhi",
    group: "C",
    slots: [
      { start: "10:30", end: "11:30" },
      { start: "16:30", end: "18:00" },
      { start: "22:30", end: "23:30" },
    ],
  },
  {
    areaId: "malir",
    areaName: "Malir",
    group: "D",
    slots: [
      { start: "11:00", end: "12:00" },
      { start: "17:00", end: "19:00" },
      { start: "23:00", end: "00:00" },
    ],
  },
  {
    areaId: "orangi",
    areaName: "Orangi Town",
    group: "D",
    slots: [
      { start: "11:00", end: "12:00" },
      { start: "17:00", end: "19:00" },
      { start: "23:00", end: "00:00" },
    ],
  },
  {
    areaId: "surjani",
    areaName: "Surjani Town",
    group: "D",
    slots: [
      { start: "11:30", end: "12:30" },
      { start: "17:30", end: "19:30" },
      { start: "23:30", end: "00:30" },
    ],
  },
  {
    areaId: "north-karachi",
    areaName: "North Karachi",
    group: "A",
    slots: [
      { start: "09:00", end: "10:00" },
      { start: "15:00", end: "16:30" },
      { start: "21:00", end: "22:00" },
    ],
  },
  {
    areaId: "gadap",
    areaName: "Gadap Town",
    group: "D",
    slots: [
      { start: "12:00", end: "13:30" },
      { start: "18:00", end: "20:00" },
      { start: "00:00", end: "01:00" },
    ],
  },
  {
    areaId: "baldia",
    areaName: "Baldia Town",
    group: "C",
    slots: [
      { start: "10:00", end: "11:00" },
      { start: "16:00", end: "17:00" },
      { start: "22:00", end: "23:00" },
    ],
  },
  {
    areaId: "saddar",
    areaName: "Saddar",
    group: "B",
    slots: [
      { start: "08:00", end: "08:45" },
      { start: "14:00", end: "15:00" },
      { start: "20:00", end: "20:45" },
    ],
  },
];