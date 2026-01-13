"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
    Layout, Mail, Lock, Loader2, Sparkles, ArrowRight, ShieldCheck,
    KeyRound, Quote, Play, PencilLine, Terminal, Activity, Cpu
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const quotes = [
    { text: "The first draft is just you telling yourself the story.", author: "Terry Pratchett" },
    { text: "Writing is visual, even if there are no images yet.", author: "Production Code" },
    { text: "Retention is the only metric that matters in the attention economy.", author: "Neural Engine" },
    { text: "The camera is an instrument that teaches people how to see without a camera.", author: "Dorothea Lange" },
    { text: "Content is king, but engagement is the queen, and she rules the house.", author: "Mari Smith" },
    { text: "Every script is a blueprint for a miracle.", author: "Foundry Architect" }
];

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [quoteIndex, setQuoteIndex] = useState(0);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const timer = setInterval(() => {
            setQuoteIndex((prev) => (prev + 1) % quotes.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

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
        <div className="min-h-screen bg-coffee flex flex-col md:flex-row font-sans selection:bg-cyan/30">
            {/* Cinematic Left Panel */}
            <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-[#0a0607] items-center justify-center p-20 border-r border-honeydew/5">
                {/* Background Simulation */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-midnight)_0%,_transparent_100%)] opacity-30" />
                    <motion.div
                        animate={{ opacity: [0.1, 0.2, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale contrast-150 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-coffee via-transparent to-coffee opacity-90" />
                </div>

                <div className="relative z-10 w-full max-w-xl space-y-16">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-1 bg-cyan rounded-full" />
                        <span className="text-[10px] font-black uppercase tracking-[1em] text-cyan/60 italic">Production Vault</span>
                    </div>

                    <div className="h-[200px] flex items-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={quoteIndex}
                                initial={{ x: -20, opacity: 0, filter: "blur(10px)" }}
                                animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
                                exit={{ x: 20, opacity: 0, filter: "blur(10px)" }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                                className="space-y-8"
                            >
                                <Quote className="w-12 h-12 text-cyan opacity-20" />
                                <h2 className="text-4xl lg:text-5xl font-black italic tracking-tighter leading-tight text-white uppercase">
                                    &ldquo;{quotes[quoteIndex].text}&rdquo;
                                </h2>
                                <p className="text-honeydew/30 text-[10px] uppercase tracking-[0.6em] font-black italic">— {quotes[quoteIndex].author}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="grid grid-cols-2 gap-10 opacity-20 hover:opacity-100 transition-opacity duration-700">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-cyan">
                                <Terminal className="w-3 h-3" /> System_Access
                            </div>
                            <div className="h-px bg-cyan/20 w-full" />
                            <p className="text-[9px] font-bold text-honeydew/40 uppercase tracking-[0.2em]">Layer: encrypted // secure</p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-white">
                                <Activity className="w-3 h-3" /> Live_Telemetry
                            </div>
                            <div className="h-px bg-white/10 w-full" />
                            <p className="text-[9px] font-bold text-honeydew/40 uppercase tracking-[0.2em]">Foundry: active // online</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Auth Right Panel */}
            <div className="flex-1 flex items-center justify-center p-8 relative">
                <div className="absolute top-0 right-0 w-full h-[500px] bg-[radial-gradient(circle_at_top_right,_var(--color-grape)_0%,_transparent_60%)] opacity-10 pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-[540px] space-y-12"
                >
                    <div className="flex flex-col items-center gap-8">
                        <Link href="/" className="flex flex-col items-center gap-4 group">
                            <div className="w-20 h-20 bg-midnight/40 rounded-[32px] border border-honeydew/5 p-4 flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-2xl">
                                <PencilLine className="w-10 h-10 text-cyan" />
                            </div>
                            <div className="text-center">
                                <h1 className="text-3xl font-black tracking-tighter uppercase italic text-white leading-none">Access <span className="text-cyan">Foundry</span></h1>
                                <p className="text-[9px] font-black text-honeydew/30 uppercase tracking-[0.5em] mt-2 italic">Credentials Required</p>
                            </div>
                        </Link>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-8 bg-midnight/10 border border-honeydew/5 rounded-[48px] p-12 backdrop-blur-3xl shadow-3xl">
                        <div className="space-y-4">
                            <div className="relative group">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-honeydew/20 group-focus-within:text-cyan transition-colors" />
                                <input
                                    type="email"
                                    placeholder="SYNTAX@INPUT.COM"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-coffee/50 border border-honeydew/5 rounded-[24px] px-16 py-5 text-xs font-black tracking-widest uppercase focus:border-cyan/50 focus:ring-1 focus:ring-cyan/20 outline-none transition-all placeholder:text-honeydew/10 text-white italic"
                                    required
                                />
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-honeydew/20 group-focus-within:text-cyan transition-colors" />
                                <input
                                    type="password"
                                    placeholder="SECURE_CIPHER"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-coffee/50 border border-honeydew/5 rounded-[24px] px-16 py-5 text-xs font-black tracking-widest uppercase focus:border-cyan/50 focus:ring-1 focus:ring-cyan/20 outline-none transition-all placeholder:text-honeydew/10 text-white italic"
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black text-center uppercase tracking-widest italic"
                            >
                                {error}
                            </motion.div>
                        )}

                        <div className="space-y-6">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-honeydew text-coffee py-6 rounded-[24px] font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-cyan transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 italic"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : isSignUp ? "Initialize Protocol" : "Authorize Access"}
                                {!loading && <ArrowRight className="w-4 h-4" />}
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="w-full text-center text-honeydew/30 hover:text-cyan transition-colors text-[9px] font-black uppercase tracking-[0.4em] italic"
                            >
                                {isSignUp ? "Existing User? Enter Vault" : "New Architect? Register Protocol"}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
