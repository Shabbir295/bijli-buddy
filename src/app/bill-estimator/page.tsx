"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Plus, Trash2, Zap, TrendingDown, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { APPLIANCE_PRESETS } from "@/data/appliances";
import { calculateBill } from "@/lib/calculator";
import { formatPKR } from "@/lib/utils";
import { Appliance } from "@/types/appliance";

export default function BillEstimatorPage() {
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [hours, setHours] = useState(8);
  const [quantity, setQuantity] = useState(1);
  const [showResult, setShowResult] = useState(false);

  const addAppliance = () => {
    const preset = APPLIANCE_PRESETS[selectedPreset];
    const newAppliance: Appliance = {
      id: `${preset.name}-${Date.now()}`,
      name: preset.name,
      wattage: preset.wattage,
      hoursPerDay: hours,
      quantity,
    };
    const updated = [...appliances, newAppliance];
    setAppliances(updated);
    localStorage.setItem("bb_appliances", JSON.stringify(updated));
    setShowResult(false);
  };

  const removeAppliance = (id: string) => {
    const updated = appliances.filter((a) => a.id !== id);
    setAppliances(updated);
    localStorage.setItem("bb_appliances", JSON.stringify(updated));
    setShowResult(false);
  };

  const estimate = calculateBill(appliances);

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-yellow-400 mb-6 transition">
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </Link>

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <Calculator className="w-9 h-9 text-green-400" />
            Bill Estimator
          </h1>
          <p className="text-slate-400 mt-2">
            Apne ghar ke appliances add karo aur monthly bill estimate karo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50"
        >
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-green-400" /> Appliance Add Karo
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs text-slate-400 mb-1 block">Appliance</label>
              <select
                value={selectedPreset}
                onChange={(e) => setSelectedPreset(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-400"
              >
                {APPLIANCE_PRESETS.map((p, i) => (
                  <option key={i} value={i}>
                    {p.name} ({p.wattage}W)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Ghante / Din</label>
              <input
                type="number"
                min={1}
                max={24}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-400"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Tadad</label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-400"
              />
            </div>
          </div>

          <button
            onClick={addAppliance}
            className="mt-4 w-full md:w-auto px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl font-semibold text-slate-900 hover:scale-105 transition flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Appliance
          </button>
        </motion.div>

        {appliances.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 space-y-2"
          >
            <h2 className="font-bold text-lg mb-3">Aap ke Appliances ({appliances.length})</h2>
            <AnimatePresence>
              {appliances.map((a) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between bg-slate-800/40 border border-slate-700/50 rounded-xl px-4 py-3"
                >
                  <div>
                    <p className="font-semibold">{a.name}</p>
                    <p className="text-xs text-slate-400">
                      {a.wattage}W × {a.hoursPerDay}h × {a.quantity} ={" "}
                      {((a.wattage * a.hoursPerDay * 30 * a.quantity) / 1000).toFixed(1)} units/month
                    </p>
                  </div>
                  <button
                    onClick={() => removeAppliance(a.id)}
                    className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            <button
              onClick={() => setShowResult(true)}
              className="mt-4 w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl font-bold text-slate-900 hover:scale-[1.02] transition flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" /> Bill Estimate Karo
            </button>
          </motion.div>
        )}

        <AnimatePresence>
          {showResult && appliances.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-6"
            >
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-green-400" /> Estimate Result
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900/50 rounded-xl p-4">
                  <p className="text-xs text-slate-400">Total Units / Month</p>
                  <p className="text-3xl font-bold text-green-400">
                    {estimate.totalUnits.toFixed(1)}
                  </p>
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4">
                  <p className="text-xs text-slate-400">Estimated Bill</p>
                  <p className="text-3xl font-bold text-yellow-400">
                    {formatPKR(estimate.estimatedBill)}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {estimate.breakdown
                  .sort((a, b) => b.cost - a.cost)
                  .map((b) => (
                    <div key={b.applianceId} className="flex items-center justify-between text-sm bg-slate-900/40 rounded-lg px-3 py-2">
                      <span>{b.name}</span>
                      <span className="text-slate-300">
                        {b.units.toFixed(1)} units • {formatPKR(b.cost)}
                      </span>
                    </div>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}