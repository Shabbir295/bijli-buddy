"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { Zap, Mail, Lock, Loader2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { signIn, signUp } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login button clicked!", { email, isSignUp });
    setLoading(true);
    setError(null);

    try {
      const result = isSignUp
        ? await signUp(email, password)
        : await signIn(email, password);

      console.log("Auth result:", result);

      if (result.error) throw new Error(result.error.message);

      if (isSignUp) {
        setError("Account ban gaya! Ab login karo.");
        setIsSignUp(false);
      } else {
        router.push("/");
      }
    } catch (e: any) {
      console.error("Auth error:", e);
      setError(e.message || "Kuch ghalat ho gaya");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <Zap className="w-8 h-8 text-yellow-400" />
          <h1 className="text-2xl font-bold text-yellow-400">Bijli Buddy</h1>
        </div>

        <h2 className="text-xl font-bold text-white text-center mb-2">
          {isSignUp ? "Account Banao" : "Login Karo"}
        </h2>
        <p className="text-slate-400 text-sm text-center mb-6">
          {isSignUp
            ? "Apna data cloud mein save karo"
            : "Apne saved data tak wapas jao"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-400"
                placeholder="aap@example.com"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-400"
                placeholder="6+ characters"
              />
            </div>
          </div>

          {error && (
            <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl font-bold text-slate-900 hover:scale-[1.02] transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Wait...
              </>
            ) : isSignUp ? (
              "Sign Up"
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          {isSignUp ? "Already account hai?" : "Account nahi hai?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
            }}
            className="text-yellow-400 font-semibold hover:underline"
          >
            {isSignUp ? "Login karo" : "Sign up karo"}
          </button>
        </p>

        <Link
          href="/"
          className="block text-center text-xs text-slate-500 mt-4 hover:text-slate-300"
        >
          Bina login ke continue karo →
        </Link>
      </motion.div>
    </div>
  );
}