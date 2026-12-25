"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, Upload, ArrowLeft, Loader2, Sparkles, AlertCircle } from "lucide-react";
import Link from "next/link";

interface BillExplanation {
  units?: number;
  amount?: number;
  dueDate?: string;
  explanation?: string;
  tips?: string[];
}

export default function ScanBillPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BillExplanation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File | null) => {
    if (!f) return;
    setFile(f);
    setResult(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const handleScan = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/scan-bill", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Scan fail ho gaya");
      setResult(data);
    } catch (e: any) {
      setError(e.message || "Kuch ghalat ho gaya");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-yellow-400 mb-6 transition">
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </Link>

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <ScanLine className="w-9 h-9 text-orange-400" />
            Scan Bill (AI)
          </h1>
          <p className="text-slate-400 mt-2">
            Bijli ke bill ki photo upload karo, Gemini simple explain karega.
          </p>
        </motion.div>

        {/* Upload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50"
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] || null)}
          />

          {!preview ? (
            <button
              onClick={() => inputRef.current?.click()}
              className="w-full border-2 border-dashed border-slate-600 rounded-2xl p-10 flex flex-col items-center gap-3 hover:border-orange-400 hover:bg-orange-500/5 transition"
            >
              <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center">
                <Upload className="w-7 h-7 text-orange-400" />
              </div>
              <p className="font-semibold">Bill ki photo select karo</p>
              <p className="text-xs text-slate-400">JPG, PNG — max 10MB</p>
            </button>
          ) : (
            <div className="space-y-4">
              <img
                src={preview}
                alt="Bill preview"
                className="w-full max-h-96 object-contain rounded-xl border border-slate-700"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => inputRef.current?.click()}
                  className="flex-1 py-2.5 bg-slate-800 rounded-xl font-semibold hover:bg-slate-700 transition"
                >
                  Change Photo
                </button>
                <button
                  onClick={handleScan}
                  disabled={loading}
                  className="flex-1 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl font-bold text-slate-900 hover:scale-[1.02] transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Scanning...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Scan with Gemini
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-sm text-red-400">
              <AlertCircle className="w-4 h-4 mt-0.5" /> {error}
            </div>
          )}
        </motion.div>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-2xl p-6"
            >
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-400" /> Bill Explanation
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {result.units !== undefined && (
                  <div className="bg-slate-900/50 rounded-xl p-4">
                    <p className="text-xs text-slate-400">Units</p>
                    <p className="text-2xl font-bold text-orange-400">{result.units}</p>
                  </div>
                )}
                {result.amount !== undefined && (
                  <div className="bg-slate-900/50 rounded-xl p-4">
                    <p className="text-xs text-slate-400">Amount</p>
                    <p className="text-2xl font-bold text-yellow-400">Rs. {result.amount}</p>
                  </div>
                )}
                {result.dueDate && (
                  <div className="bg-slate-900/50 rounded-xl p-4">
                    <p className="text-xs text-slate-400">Due Date</p>
                    <p className="text-2xl font-bold text-green-400">{result.dueDate}</p>
                  </div>
                )}
              </div>

              {result.explanation && (
                <p className="text-slate-200 bg-slate-900/50 rounded-xl p-4">
                  {result.explanation}
                </p>
              )}

              {result.tips && result.tips.length > 0 && (
                <div className="mt-4">
                  <p className="font-semibold mb-2">Saving Tips:</p>
                  <ul className="space-y-2">
                    {result.tips.map((t, i) => (
                      <li key={i} className="text-sm text-slate-300 bg-slate-900/40 rounded-lg px-3 py-2">
                        • {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}