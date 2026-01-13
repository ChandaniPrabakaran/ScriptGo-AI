"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Layout, Mail, Lock, Loader2, Sparkles, ArrowRight, ShieldCheck, KeyRound } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${window.location.origin}/auth/callback`,
                    },
                });
                if (error) throw error;
                alert("Authorization payload sent. Verify your uplink (email).");
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                router.push("/dashboard");
                router.refresh();
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-prussian text-slate-100 flex items-center justify-center p-8 relative overflow-hidden font-sans selection:bg-teal/30 text-center">
            {/* Design System Grid */}
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

            {/* Ambient Depth */}
            <div className="absolute top-0 right-0 w-1/2 h-screen bg-teal/5 blur-[160px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-1/3 h-screen bg-space/10 blur-[120px] rounded-full" />

            <div className="w-full max-w-[480px] relative z-10 flex flex-col items-center">
                {/* Brand Identity */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12 flex flex-col items-center gap-6"
                >
                    <div className="w-20 h-20 bg-teal rounded-[28px] flex items-center justify-center shadow-2xl shadow-teal/20 rotate-3 transform group hover:rotate-0 transition-transform duration-500">
                        <Layout className="w-10 h-10 text-prussian" />
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black tracking-tighter uppercase italic">
                            Script<span className="text-teal">Go</span>
                        </h1>
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em] italic">Proprietary AI Narrative Engine</p>
                    </div>
                </motion.div>

                {/* Secure Entry Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-panel w-full rounded-[48px] p-12 border-dusk/20 relative overflow-hidden group shadow-[0_32px_120px_rgba(0,0,0,0.5)]"
                >
                    <div className="absolute top-0 right-0 p-8">
                        <ShieldCheck className="w-6 h-6 text-teal opacity-20 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <div className="mb-10 text-left">
                        <h2 className="text-2xl font-black italic tracking-tight mb-2">
                            {isSignUp ? "INITIALIZE ACCOUNT" : "SECURE ENTRY"}
                        </h2>
                        <p className="text-slate-500 text-sm font-medium italic">
                            {isSignUp ? "Join the high-retention content revolution." : "Authenticate your workspace credentials."}
                        </p>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-6">
                        <div className="space-y-2 text-left">
                            <label className="text-[11px] font-black uppercase text-slate-600 ml-2 tracking-widest italic">Identity Uplink (Email)</label>
                            <div className="relative group/field">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within/field:text-teal transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter verified email..."
                                    className="w-full bg-space/20 border border-dusk/20 rounded-3xl pl-14 pr-6 py-5 text-sm font-bold focus:ring-1 focus:ring-teal/30 outline-none transition-all placeholder:text-slate-700 italic border-collapse focus:border-teal/50"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2 text-left">
                            <label className="text-[11px] font-black uppercase text-slate-600 ml-2 tracking-widest italic">Encrypted Key (Password)</label>
                            <div className="relative group/field">
                                <KeyRound className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within/field:text-teal transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter secure key..."
                                    className="w-full bg-space/20 border border-dusk/20 rounded-3xl pl-14 pr-6 py-5 text-sm font-bold focus:ring-1 focus:ring-teal/30 outline-none transition-all placeholder:text-slate-700 italic border-collapse focus:border-teal/50"
                                    required
                                />
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-[11px] font-black uppercase tracking-widest flex items-center gap-3 italic"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={loading}
                            className="w-full bg-teal text-prussian font-black uppercase tracking-widest text-xs py-5 rounded-3xl flex items-center justify-center gap-3 transition-all disabled:opacity-50 shadow-2xl shadow-teal/20 group mt-4 italic"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                                <>{isSignUp ? "Create Workspace" : "Access Engine"} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-10 pt-10 border-t border-dusk/10 flex items-center justify-center">
                        <button
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-[11px] font-black uppercase tracking-widest text-slate-600 hover:text-teal transition-colors italic group"
                        >
                            {isSignUp ? "Verified Member? " : "New Candidate? "}
                            <span className="text-slate-400 group-hover:text-white transition-colors ml-2 border-b border-transparent group-hover:border-white">
                                {isSignUp ? "Sign In" : "Request Access"}
                            </span>
                        </button>
                    </div>
                </motion.div>

                {/* Legal/Footer */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 italic"
                >
                    ScriptGo Protocol v4.2 // Automated Content Synthesis
                </motion.p>
            </div>
        </div>
    );
}
