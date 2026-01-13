"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Layout, Mail, Lock, Loader2, Sparkles, ArrowRight, ShieldCheck, KeyRound, SparkleIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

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
                alert("Gatekeeper check initiated. Please verify your email.");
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
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 relative overflow-hidden font-sans">
            {/* Ambient Depth */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full" />
            </div>

            <div className="w-full max-w-[480px] space-y-12">
                <div className="flex flex-col items-center gap-6">
                    <Link href="/" className="flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 bg-primary rounded-[24px] flex items-center justify-center shadow-2xl shadow-primary/20 transition-transform group-hover:rotate-12">
                            <SparkleIcon className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-center">
                            <h1 className="text-4xl font-black tracking-tighter uppercase">One<span className="text-primary italic">Auth</span></h1>
                            <p className="text-[10px] font-bold uppercase text-muted tracking-[0.4em] mt-2">Next-Gen Interface Protocol</p>
                        </div>
                    </Link>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bento-card border-white/10 bg-white/[0.03] p-12 backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.8)] rounded-[48px]"
                >
                    <div className="mb-12">
                        <h2 className="text-3xl font-black tracking-tight mb-3 uppercase italic">
                            {isSignUp ? "Initialize Access" : "Secure Entry"}
                        </h2>
                        <p className="text-muted text-sm font-medium leading-relaxed">
                            {isSignUp ? "Join the elite layer of content architects. Create your workspace." : "Authenticate to access your creative reservoir and active engines."}
                        </p>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-muted uppercase tracking-[0.3em] ml-1">Account Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-primary transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="yourname@workspace.com"
                                    className="w-full bg-black/40 border border-white/10 rounded-[20px] pl-14 pr-6 py-5 text-sm font-bold focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-muted/30"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-muted uppercase tracking-[0.3em] ml-1">Secure Shield</label>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-primary transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••••••"
                                    className="w-full bg-black/40 border border-white/10 rounded-[20px] pl-14 pr-6 py-5 text-sm font-bold focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-muted/30"
                                    required
                                />
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="p-5 bg-red-500/10 border border-red-500/20 rounded-[20px] text-red-500 text-[11px] font-black uppercase tracking-widest flex items-center gap-4"
                                >
                                    <ShieldCheck className="w-5 h-5 shrink-0" />
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={loading}
                            className="primary-button w-full flex items-center justify-center gap-3 !py-5 shadow-2xl shadow-primary/20 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                <>{isSignUp ? "INITIALIZE WORKSPACE" : "ACCESS PLATFORM"} <ArrowRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 pt-10 border-t border-white/5 text-center">
                        <button
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-xs font-bold text-muted hover:text-white transition-colors tracking-widest"
                        >
                            {isSignUp ? "RETURNING ARCHITECT? " : "NEW TO THE ENGINE? "}
                            <span className="text-primary">{isSignUp ? "SIGN IN" : "INITIALIZE ACCOUNT"}</span>
                        </button>
                    </div>
                </motion.div>

                <p className="text-center text-[9px] font-bold text-muted uppercase tracking-[0.5em]">
                    OneScript Architecture // Protected Segment
                </p>
            </div>
        </div>
    );
}
