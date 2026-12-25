"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingDown, ArrowLeft, Sparkles, Flame, Shield } from "lucide-react";
import Link from "next/link";
import { getSavingsTips } from "@/data/savingsRules";
import { formatPKR } from "@/lib/utils";

export default function SavingsPage() {
  const [totalUnits, setTotalUnits] = useState(350);
  const [hasAC, setHasAC] = useState(true);
  const [hasOldFan, setHasOldFan] = useState(true);

  const tips = getSavingsTips(totalUnits, hasAC, hasOldFan);
  const totalSaving = tips.reduce((sum, t) => sum + t.estimatedSaving, 0);

  const priorityColor: Record<string, string> = {
    high: "bg-red-500/20 text-red-400 border-red-500/30",
    medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    low: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-yellow-400 mb-6 transition">
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </Link>

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <TrendingDown className="w-9 h-9 text-purple-400" />
            Money Savings
          </h1>
          <p className="text-slate-400 mt-2">
            Sab se zyada paisa bachane wale changes dekho.
          </p>
        </motion.div>

        {/* Inputs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50"
        >
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" /> Apna Ghar Ki Info
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">
                Monthly Units (approx)
              </label>
              <input
                type="number"
                value={totalUnits}
                onChange={(e) => setTotalUnits(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">AC Hai?</label>
              <select
                value={hasAC ? "yes" : "no"}
                onChange={(e) => setHasAC(e.target.value === "yes")}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400"
              >
                <option value="yes">Haan</option>
                <option value="no">Nahi</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Purane Fans?</label>
              <select
                value={hasOldFan ? "yes" : "no"}
                onChange={(e) => setHasOldFan(e.target.value === "yes")}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-purple-400"
              >
                <option value="yes">Haan</option>
                <option value="no">Nahi</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Total Saving */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-6 text-center"
        >
          <p className="text-sm text-slate-300">Total Estimated Saving / Month</p>
          <p className="text-4xl font-bold text-green-400 mt-1">
            {formatPKR(totalSaving)}
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Ye tips follow karne se aap itna paisa bacha sakte ho.
          </p>
        </motion.div>

        {/* Tips List */}
        <div className="mt-6 space-y-3">
          {tips.map((tip, i) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="bg-slate-800/40 backdrop-blur-xl rounded-2xl p-5 border border-slate-700/50 hover:border-purple-500/40 transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Flame className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{tip.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{tip.description}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-green-400">
                    +{formatPKR(tip.estimatedSaving)}
                  </p>
                  <span
                    className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full border uppercase font-bold ${priorityColor[tip.priority]}`}
                  >
                    {tip.priority}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}