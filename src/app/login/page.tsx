"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Layout, Mail, Lock, Loader2, Sparkles, ArrowRight, ShieldCheck, KeyRound, SparkleIcon, Quote, Play, Film, PencilLine } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const quotes = [
    { text: "The first draft is just you telling yourself the story.", author: "Terry Pratchett" },
    { text: "Writing is visual, even if there are no images yet.", author: "Production Code" },
    { text: "Retention is the only metric that matters.", author: "Neural Engine" }
];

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
        <div className="min-h-screen bg-coffee text-honeydew flex font-sans overflow-hidden">
            {/* Left Side: Cinematic Narrative (Split Screen) */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-midnight">
                {/* Background Simulation of "Video" */}
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.4 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492044715545-15ddca607d72?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-coffee z-10" />

                <div className="relative z-20 p-20 flex flex-col justify-between w-full">
                    <Link href="/" className="flex items-center gap-4 group">
                        <div className="w-12 h-12 bg-grape rounded-[20px] flex items-center justify-center shadow-2xl shadow-grape/40 transition-transform group-hover:rotate-12">
                            <PencilLine className="w-6 h-6 text-honeydew" />
                        </div>
                        <span className="text-3xl font-black tracking-tighter uppercase italic">Script<span className="text-grape">Go</span></span>
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="space-y-12 max-w-lg"
                    >
                        <Quote className="w-16 h-16 text-grape opacity-40" />
                        <div className="space-y-6">
                            <p className="text-5xl font-black leading-[1.1] tracking-tighter italic text-white">
                                &ldquo;{quotes[0].text}&rdquo;
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="h-0.5 w-12 bg-grape rounded-full" />
                                <span className="text-xs font-black uppercase tracking-[0.4em] text-honeydew/40">{quotes[0].author}</span>
                            </div>
                        </div>
                    </motion.div>

                    <div className="flex items-center gap-6">
                        <div className="w-10 h-10 rounded-full border border-honeydew/10 flex items-center justify-center animate-pulse">
                            <Film className="w-4 h-4 text-grape" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-honeydew/20">Scene 17 // Narrative Production Sequence</span>
                    </div>
                </div>
            </div>

            {/* Right Side: Authentication Vault */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
                <div className="absolute top-0 right-0 w-full h-full pointer-events-none -z-10 opacity-20">
                    <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-grape/20 blur-[150px] rounded-full" />
                </div>

                <div className="w-full max-w-[480px] space-y-10">
                    <div className="lg:hidden flex flex-col items-center gap-6 mb-12">
                        <div className="w-14 h-14 bg-grape rounded-2xl flex items-center justify-center shadow-xl shadow-grape/20">
                            <PencilLine className="w-8 h-8 text-honeydew" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter uppercase">Script<span className="text-grape italic">Go</span></h1>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bento-card border-honeydew/10 bg-midnight/20 p-12 backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.8)] rounded-[48px]"
                    >
                        <div className="mb-12">
                            <h2 className="text-3xl font-black tracking-tight mb-3 uppercase italic">
                                {isSignUp ? "INITIALIZE ENGINE" : "SECURE ENTRY"}
                            </h2>
                            <p className="text-honeydew/60 text-sm font-medium leading-relaxed">
                                {isSignUp ? "Create your workspace to start architecting high-retention content." : "Authenticate to access your creative reservoir."}
                            </p>
                        </div>

                        <form onSubmit={handleAuth} className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Account Entity</label>
                                <div className="relative group">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-honeydew/20 group-focus-within:text-grape transition-colors" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="architect@foundry.io"
                                        className="w-full bg-coffee/50 border border-honeydew/10 rounded-[24px] pl-14 pr-6 py-5 text-sm font-bold focus:ring-1 focus:ring-grape/50 outline-none transition-all placeholder:text-honeydew/10"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Shield Code</label>
                                <div className="relative group">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-honeydew/20 group-focus-within:text-grape transition-colors" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••••••"
                                        className="w-full bg-coffee/50 border border-honeydew/10 rounded-[24px] pl-14 pr-6 py-5 text-sm font-bold focus:ring-1 focus:ring-grape/50 outline-none transition-all placeholder:text-honeydew/10"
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
                                        className="p-5 bg-grape/10 border border-grape/20 rounded-[24px] text-grape text-[11px] font-black uppercase tracking-widest flex items-center gap-4"
                                    >
                                        <ShieldCheck className="w-5 h-5 shrink-0" />
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button
                                type="submit"
                                disabled={loading}
                                className="primary-button w-full flex items-center justify-center gap-3 !py-5 shadow-2xl shadow-grape/20 disabled:opacity-50 !rounded-[24px]"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                    <>{isSignUp ? "INITIALIZE" : "ACCESS PLATFORM"} <ArrowRight className="w-5 h-5" /></>
                                )}
                            </button>
                        </form>

                        <div className="mt-12 pt-10 border-t border-honeydew/5 text-center">
                            <button
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="text-xs font-black text-honeydew/40 hover:text-white transition-colors tracking-[0.2em] uppercase"
                            >
                                {isSignUp ? "Returning Architect? " : "New to the foundry? "}
                                <span className="text-grape italic">{isSignUp ? "SIGN IN" : "CREATE WORKSPACE"}</span>
                            </button>
                        </div>
                    </motion.div>

                    <p className="text-center text-[9px] font-bold text-honeydew/20 uppercase tracking-[0.6em] italic">
                        ScriptGo v4.2 // Deep Layer Operations
                    </p>
                </div>
            </div>
        </div>
    );
}
