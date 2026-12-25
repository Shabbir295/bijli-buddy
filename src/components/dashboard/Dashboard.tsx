"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Clock,
  Calculator,
  TrendingDown,
  ScanLine,
  MapPin,
  Bell,
  ArrowRight,
  Home,
  Sparkles,
  Shield,
  Flame,
  ChevronRight,
  BarChart3,
  PieChart as PieChartIcon,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import { KARACHI_AREAS } from "@/data/areas";
import { LOAD_SHEDDING_SCHEDULE } from "@/data/loadShedding";
import { APPLIANCE_PRESETS } from "@/data/appliances";
import { calculateBill } from "@/lib/calculator";
import { formatTime, formatPKR } from "@/lib/utils";
import { Appliance } from "@/types/appliance";
import KarachiMap from "./KarachiMap";

const CHART_COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4"];

export default function Dashboard() {
  const [selectedArea, setSelectedArea] = useState(KARACHI_AREAS[0].id);
  const [time, setTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState<
    "overview" | "analytics" | "map" | "schedule" | "tips"
  >("overview");
  const [mounted, setMounted] = useState(false);
  const [appliances, setAppliances] = useState<Appliance[]>([]);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTime(new Date()), 1000);

    try {
      const saved = localStorage.getItem("bb_appliances");
      if (saved) {
        setAppliances(JSON.parse(saved));
      } else {
        const defaults = APPLIANCE_PRESETS.slice(0, 5).map((p, i) => ({
          id: `default-${i}`,
          name: p.name,
          wattage: p.wattage,
          hoursPerDay: p.hoursPerDay,
          quantity: p.quantity,
        }));
        setAppliances(defaults);
      }
    } catch {
      // ignore
    }

    return () => clearInterval(timer);
  }, []);

  const area = KARACHI_AREAS.find((a) => a.id === selectedArea)!;
  const schedule = LOAD_SHEDDING_SCHEDULE.find((s) => s.areaId === selectedArea);

  const getNextOutage = () => {
    if (!schedule) return null;
    const now = time.getHours() * 60 + time.getMinutes();
    for (const slot of schedule.slots) {
      const [h, m] = slot.start.split(":").map(Number);
      const startMin = h * 60 + m;
      if (startMin > now) return { slot, minutesLeft: startMin - now };
    }
    const [h, m] = schedule.slots[0].start.split(":").map(Number);
    return {
      slot: schedule.slots[0],
      minutesLeft: 24 * 60 - now + h * 60 + m,
    };
  };

  const nextOutage = getNextOutage();

  const estimate = useMemo(() => calculateBill(appliances), [appliances]);
  const totalUnits = estimate.totalUnits;
  const totalCost = estimate.estimatedBill;

  const usageData = useMemo(() => {
    return estimate.breakdown
      .filter((b) => b.units > 0)
      .map((b, i) => ({
        name: b.name,
        units: Math.round(b.units),
        cost: Math.round(b.cost),
        color: CHART_COLORS[i % CHART_COLORS.length],
      }));
  }, [estimate]);

  const weeklyData = useMemo(() => {
    const dailyAvg = totalUnits / 30;
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map((day, i) => ({
      day,
      units: Math.round(dailyAvg * (0.8 + (i % 3) * 0.2) * 10) / 10,
    }));
  }, [totalUnits]);

  const savingData = useMemo(() => {
    const potentialSaving = Math.round(totalCost * 0.25);
    return [
      { name: "Current Bill", value: Math.round(totalCost) },
      { name: "After Tips", value: Math.round(totalCost - potentialSaving) },
    ];
  }, [totalCost]);

  const totalSaving = Math.round(totalCost * 0.25);

  const features = [
    {
      title: "Load-Shedding",
      desc: "Area-wise schedule aur reminders",
      href: "/load-shedding",
      icon: Clock,
      gradient: "from-blue-500 to-cyan-500",
      glow: "shadow-blue-500/50",
    },
    {
      title: "Bill Estimator",
      desc: "Appliances se monthly bill",
      href: "/bill-estimator",
      icon: Calculator,
      gradient: "from-green-500 to-emerald-500",
      glow: "shadow-green-500/50",
    },
    {
      title: "Savings Tips",
      desc: "Paisa bachane wale changes",
      href: "/savings",
      icon: TrendingDown,
      gradient: "from-purple-500 to-fuchsia-500",
      glow: "shadow-purple-500/50",
    },
    {
      title: "Scan Bill (AI)",
      desc: "Gemini bill explain karega",
      href: "/scan-bill",
      icon: ScanLine,
      gradient: "from-orange-500 to-red-500",
      glow: "shadow-orange-500/50",
    },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen animated-gradient grid-bg relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl float" />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8"
        >
          <div>
            <div className="flex items-center gap-2 text-yellow-400 mb-2">
              <Sparkles className="w-4 h-4 flicker" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Live Dashboard
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Assalam-o-Alaikum,{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Energy Saver!
              </span>
            </h1>
            <p className="text-slate-400 text-sm mt-2 flex items-center gap-2">
              <Clock className="w-3 h-3" />
              {time.toLocaleDateString("en-PK", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}{" "}
              •{" "}
              {time.toLocaleTimeString("en-PK", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </p>
          </div>
          <div className="bg-slate-800/60 backdrop-blur-xl rounded-2xl px-5 py-4 border border-slate-700/50">
            <label className="text-xs text-slate-400 flex items-center gap-1 mb-1">
              <MapPin className="w-3 h-3" /> Aapka Area
            </label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="bg-transparent text-white font-semibold text-sm focus:outline-none cursor-pointer"
            >
              {KARACHI_AREAS.map((a) => (
                <option key={a.id} value={a.id} className="text-slate-900">
                  {a.name} (Group {a.group})
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
          {[
            {
              icon: Clock,
              label: "Next Outage",
              value: nextOutage
                ? `${formatTime(nextOutage.slot.start)} – ${formatTime(
                    nextOutage.slot.end
                  )}`
                : "...",
              sub: nextOutage
                ? nextOutage.minutesLeft < 60
                  ? `${nextOutage.minutesLeft} min`
                  : `${Math.round(nextOutage.minutesLeft / 60)}h`
                : "",
              color: "blue",
            },
            {
              icon: Zap,
              label: "Monthly Units",
              value: `${Math.round(totalUnits)}`,
              sub: "units / month",
              color: "yellow",
            },
            {
              icon: Calculator,
              label: "Est. Bill",
              value: formatPKR(totalCost),
              sub: "per month",
              color: "green",
            },
            {
              icon: TrendingDown,
              label: "Saving Potential",
              value: formatPKR(totalSaving),
              sub: "har mahine",
              color: "purple",
            },
          ].map((stat, i) => {
            const Icon = stat.icon;
            const colorMap: Record<string, string> = {
              blue: "from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400",
              yellow:
                "from-yellow-500/20 to-orange-500/20 border-yellow-500/30 text-yellow-400",
              green:
                "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400",
              purple:
                "from-purple-500/20 to-fuchsia-500/20 border-purple-500/30 text-purple-400",
            };
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className={`bg-gradient-to-br ${colorMap[stat.color]} backdrop-blur-xl rounded-2xl p-5 border hover:shadow-2xl transition-all`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                    {stat.label}
                  </span>
                </div>
                <p className="text-xl font-bold text-white">{stat.value}</p>
                {stat.sub && (
                  <p className="text-xs text-slate-300 mt-1">{stat.sub}</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-2 bg-slate-800/50 backdrop-blur-xl p-1.5 rounded-2xl w-fit mb-6 border border-slate-700/50 overflow-x-auto"
        >
          {(
            [
              { id: "overview", label: "Overview", icon: Home },
              { id: "analytics", label: "Analytics", icon: BarChart3 },
              { id: "map", label: "Map", icon: MapPin },
              { id: "schedule", label: "Schedule", icon: Clock },
              { id: "tips", label: "Tips", icon: Flame },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? "text-slate-900"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02, y: -6 }}
                  >
                    <Link
                      href={f.href}
                      className="group block bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 hover:border-slate-500/50 transition-all relative overflow-hidden"
                    >
                      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10">
                        <div
                          className={`w-14 h-14 bg-gradient-to-br ${f.gradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg ${f.glow}`}
                        >
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition flex items-center gap-2">
                          {f.title}
                          <ChevronRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                        </h3>
                        <p className="text-slate-400 mt-2 text-sm">{f.desc}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-5"
            >
              {usageData.length === 0 ? (
                <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-10 border border-slate-700/50 text-center">
                  <Calculator className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                  <p className="text-slate-400">
                    Pehle Bill Estimator mein appliances add karo, phir yahan
                    charts dikhenge.
                  </p>
                  <Link
                    href="/bill-estimator"
                    className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-yellow-400 hover:gap-2 transition-all"
                  >
                    Bill Estimator Kholo <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
                      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <PieChartIcon className="w-5 h-5 text-yellow-400" /> Bill
                        Breakdown
                      </h3>
                      <ResponsiveContainer width="100%" height={260}>
                        <PieChart>
                          <Pie
                            data={usageData}
                            dataKey="units"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={4}
                          >
                            {usageData.map((entry, index) => (
                              <Cell key={index} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#0f172a",
                              border: "1px solid #334155",
                              borderRadius: "12px",
                              color: "#fff",
                            }}
                            formatter={(value: any) => [`${value} units`, "Usage"]}
                          />
                          <Legend
                            wrapperStyle={{ fontSize: "12px", color: "#cbd5e1" }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
                      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-blue-400" /> Weekly
                        Usage (Approx)
                      </h3>
                      <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={weeklyData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                          <YAxis stroke="#94a3b8" fontSize={12} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#0f172a",
                              border: "1px solid #334155",
                              borderRadius: "12px",
                              color: "#fff",
                            }}
                          />
                          <Bar
                            dataKey="units"
                            fill="#3b82f6"
                            radius={[8, 8, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <TrendingDown className="w-5 h-5 text-green-400" /> Savings
                      Comparison
                    </h3>
                    <ResponsiveContainer width="100%" height={220}>
                      <AreaChart data={savingData}>
                        <defs>
                          <linearGradient
                            id="colorSave"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#10b981"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="#10b981"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#0f172a",
                            border: "1px solid #334155",
                            borderRadius: "12px",
                            color: "#fff",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke="#10b981"
                          fillOpacity={1}
                          fill="url(#colorSave)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {activeTab === "map" && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <KarachiMap />
            </motion.div>
          )}

          {activeTab === "schedule" && (
            <motion.div
              key="schedule"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-yellow-400" /> Aaj ka Schedule —{" "}
                {area.name}
              </h3>
              <div className="space-y-3">
                {schedule?.slots.map((slot, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-700/50 hover:border-red-500/50 transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                        <Zap className="w-6 h-6 text-red-400 flicker" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">
                          {formatTime(slot.start)} – {formatTime(slot.end)}
                        </p>
                        <p className="text-xs text-slate-400">Load-shedding</p>
                      </div>
                    </div>
                    <Link
                      href="/load-shedding"
                      className="text-sm font-semibold text-yellow-400 hover:text-yellow-300 flex items-center gap-1"
                    >
                      Remind Me <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "tips" && (
            <motion.div
              key="tips"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-400" /> Quick Money-Saving
                Tips
              </h3>
              <ul className="space-y-3">
                {[
                  "AC ko 26°C par rakhein — har degree se 6-8% bachat",
                  "Peak hours (6pm–10pm) mein heavy appliances avoid karein",
                  "Purane fans ko inverter fans se replace karein",
                  "Sab lights LED karein — 80% kam bijli",
                ].map((tip, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-3 p-4 bg-green-500/10 rounded-2xl border border-green-500/30"
                  >
                    <TrendingDown className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-200">{tip}</span>
                  </motion.li>
                ))}
              </ul>
              <Link
                href="/savings"
                className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-green-400 hover:text-green-300 hover:gap-2 transition-all"
              >
                Full Savings List <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}