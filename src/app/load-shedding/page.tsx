"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, MapPin, Bell, BellOff, Zap, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { KARACHI_AREAS } from "@/data/areas";
import { LOAD_SHEDDING_SCHEDULE } from "@/data/loadShedding";
import { formatTime } from "@/lib/utils";
import { requestNotificationPermission, showNotification } from "@/lib/notifications";

export default function LoadSheddingPage() {
  const [selectedArea, setSelectedArea] = useState(KARACHI_AREAS[0].id);
  const [reminders, setReminders] = useState<string[]>([]);
  const [permission, setPermission] = useState<string>("default");

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setPermission(Notification.permission);
    }
    const saved = localStorage.getItem("bb_reminders");
    if (saved) setReminders(JSON.parse(saved));
  }, []);

  const area = KARACHI_AREAS.find((a) => a.id === selectedArea)!;
  const schedule = LOAD_SHEDDING_SCHEDULE.find((s) => s.areaId === selectedArea);

  const toggleReminder = async (key: string, slotStart: string) => {
    if (!reminders.includes(key)) {
      const granted = await requestNotificationPermission();
      setPermission(granted ? "granted" : "denied");
      if (granted) {
        showNotification(
          "Reminder Set ✅",
          `${area.name} mein ${formatTime(slotStart)} par bijli jayegi.`
        );
      }
      const updated = [...reminders, key];
      setReminders(updated);
      localStorage.setItem("bb_reminders", JSON.stringify(updated));
    } else {
      const updated = reminders.filter((r) => r !== key);
      setReminders(updated);
      localStorage.setItem("bb_reminders", JSON.stringify(updated));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-yellow-400 mb-6 transition">
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </Link>

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <Clock className="w-9 h-9 text-blue-400" />
            Load-Shedding Schedule
          </h1>
          <p className="text-slate-400 mt-2">
            Apna area select karo, schedule dekho aur reminders set karo.
          </p>
        </motion.div>

        {/* Area Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50"
        >
          <label className="text-xs text-slate-400 flex items-center gap-1 mb-2">
            <MapPin className="w-3 h-3" /> Apna Area Chuno
          </label>
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white font-semibold focus:outline-none focus:border-blue-400"
          >
            {KARACHI_AREAS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} (Group {a.group})
              </option>
            ))}
          </select>

          {permission === "denied" && (
            <p className="mt-3 text-xs text-red-400">
              Browser notifications blocked hain. Browser settings se allow karein.
            </p>
          )}
        </motion.div>

        {/* Schedule Slots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 bg-slate-800/40 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50"
        >
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            {area.name} — Aaj ke Outages
          </h2>

          <div className="space-y-3">
            <AnimatePresence>
              {schedule?.slots.map((slot, i) => {
                const key = `${selectedArea}-${slot.start}`;
                const isSet = reminders.includes(key);
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                        <Zap className="w-6 h-6 text-red-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">
                          {formatTime(slot.start)} – {formatTime(slot.end)}
                        </p>
                        <p className="text-xs text-slate-400">Load-shedding slot</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleReminder(key, slot.start)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                        isSet
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-slate-800 text-slate-300 hover:bg-blue-500/20 hover:text-blue-400 border border-slate-700"
                      }`}
                    >
                      {isSet ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Reminder Set
                        </>
                      ) : (
                        <>
                          <Bell className="w-4 h-4" /> Remind Me
                        </>
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}