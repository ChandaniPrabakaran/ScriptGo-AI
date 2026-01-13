"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Layout, Mail, Lock, Loader2, Sparkles, ArrowRight, ShieldCheck, KeyRound } from "lucide-react";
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
                alert("Confirmation email sent! Please check your inbox.");
            } else {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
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
        <div className="min-h-screen bg-prussian text-slate-100 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Ambient background */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-teal/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-space/10 blur-[100px] rounded-full" />
            </div>

            <div className="w-full max-w-[450px] space-y-10">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-teal rounded-2xl flex items-center justify-center shadow-xl shadow-teal/10 rotate-3">
                        <Layout className="w-8 h-8 text-prussian" />
                    </div>
                    <div className="text-center">
                        <h1 className="text-3xl font-bold tracking-tight">Script<span className="text-teal">Go</span></h1>
                        <p className="text-[10px] font-bold uppercase text-slate-500 tracking-[0.2em] mt-2">Next-Gen Content Foundry</p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-10 bg-space/20 border border-dusk/20 rounded-[40px] backdrop-blur-3xl shadow-2xl relative"
                >
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold tracking-tight mb-2">
                            {isSignUp ? "Create your workspace" : "Welcome back"}
                        </h2>
                        <p className="text-slate-400 text-sm font-medium">
                            {isSignUp ? "Join the next generation of narrative production." : "Authenticate to access your creative reservoir."}
                        </p>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Account Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full bg-prussian/50 border border-dusk/30 rounded-2xl pl-12 pr-4 py-4 text-sm font-medium focus:ring-2 focus:ring-teal/30 outline-none transition-all placeholder:text-slate-700"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-prussian/50 border border-dusk/30 rounded-2xl pl-12 pr-4 py-4 text-sm font-medium focus:ring-2 focus:ring-teal/30 outline-none transition-all placeholder:text-slate-700"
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
                                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold flex items-center gap-3 overflow-hidden"
                                >
                                    <ShieldCheck className="w-4 h-4 shrink-0" />
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-teal text-prussian font-bold py-4.5 rounded-2xl flex items-center justify-center gap-2 transition-all hover:bg-ice shadow-xl shadow-teal/5 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                                <>{isSignUp ? "Initialize Account" : "Access Engine"} <ArrowRight className="w-4 h-4" /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-dusk/10 text-center">
                        <button
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-sm font-semibold text-slate-500 hover:text-white transition-colors"
                        >
                            {isSignUp ? "Already a member? " : "New to the engine? "}
                            <span className="text-teal font-bold">{isSignUp ? "Sign In" : "Get Started"}</span>
                        </button>
                    </div>
                </motion.div>

                <p className="text-center text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em]">
                    ScriptGo v4.2 // Encrypted Auth Protocol
                </p>
            </div>
        </div>
    );
}
