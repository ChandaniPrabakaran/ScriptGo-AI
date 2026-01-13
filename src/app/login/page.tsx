"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
    Mail, Lock, Loader2, ArrowRight, Quote, PencilLine,
    Terminal, Activity, ShieldCheck, KeyRound, Sparkles, MoveRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const quotes = [
    { text: "The first draft is just you telling yourself the story.", author: "Terry Pratchett" },
    { text: "Writing is visual, even if there are no images yet.", author: "Production Code" },
    { text: "Retention is the only metric that matters.", author: "Neural Engine" },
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
        <div className="min-h-screen bg-coffee flex flex-col md:flex-row font-sans selection:bg-mint/30">
            {/* Cinematic Left Panel: Narrative Space */}
            <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-[#0a0607] items-center justify-center p-20 border-r border-white/[0.03]">
                {/* Visual Textures */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-mint)_0%,_transparent_100%)] opacity-[0.03]" />
                    <motion.div
                        animate={{ opacity: [0.05, 0.1, 0.05] }}
                        transition={{ duration: 6, repeat: Infinity }}
                        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale contrast-200 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-coffee via-transparent to-coffee opacity-90" />
                </div>

                <div className="relative z-10 w-full max-w-xl space-y-16">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-1 bg-mint rounded-full shadow-[0_0_10px_#B4DBC0]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.8em] text-white/40 italic">Gatekeeper Protocol</span>
                    </div>

                    <div className="h-[240px] flex items-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={quoteIndex}
                                initial={{ x: -20, opacity: 0, filter: "blur(10px)" }}
                                animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
                                exit={{ x: 20, opacity: 0, filter: "blur(10px)" }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                                className="space-y-8"
                            >
                                <Quote className="w-12 h-12 text-mint opacity-20" />
                                <h2 className="text-4xl lg:text-5xl font-black italic tracking-tighter leading-tight text-white uppercase">
                                    &ldquo;{quotes[quoteIndex].text}&rdquo;
                                </h2>
                                <p className="text-white/20 text-[10px] uppercase tracking-[0.6em] font-black italic">— {quotes[quoteIndex].author}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="grid grid-cols-2 gap-10 opacity-20 hover:opacity-100 transition-opacity duration-700">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-mint">
                                <Terminal className="w-3 h-3" /> System_Access
                            </div>
                            <div className="h-px bg-mint/20 w-full" />
                            <p className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em]">Layer: encrypted // secure</p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-white">
                                <Activity className="w-3 h-3" /> Foundry_Link
                            </div>
                            <div className="h-px bg-white/10 w-full" />
                            <p className="text-[9px] font-bold text-white/40 uppercase tracking-[0.2em]">Status: active // online</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Functional Right Panel: Re-centered & Refined */}
            <div className="flex-1 flex items-center justify-center p-8 relative bg-coffee">
                <div className="absolute top-0 right-0 w-full h-[500px] bg-[radial-gradient(circle_at_top_right,_var(--color-mint)_0%,_transparent_60%)] opacity-[0.03] pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-[480px] space-y-12 relative"
                >
                    <div className="flex flex-col items-center gap-8 text-center">
                        <Link href="/" className="group flex flex-col items-center gap-4">
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 15 }}
                                className="w-20 h-20 bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl rounded-[32px] p-6 flex items-center justify-center shadow-2xl shadow-mint/5"
                            >
                                <Lock className="w-8 h-8 text-mint" />
                            </motion.div>
                            <div className="space-y-2">
                                <h1 className="text-3xl font-black tracking-tighter uppercase italic text-white leading-none">Initialize <span className="text-mint">Session</span></h1>
                                <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em] italic">Credentials Required for Nexus</p>
                            </div>
                        </Link>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-6">
                        <div className="space-y-4 relative">
                            <div className="group relative">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-3">
                                    <Mail className="w-4 h-4 text-white/20 group-focus-within:text-mint transition-colors" />
                                    <div className="h-4 w-px bg-white/10 group-focus-within:bg-mint/30" />
                                </div>
                                <input
                                    type="email"
                                    placeholder="SYNTAX_USER@INPUT.COM"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl pl-20 pr-8 py-5 text-[10px] font-black tracking-widest uppercase focus:border-mint/50 focus:ring-1 focus:ring-mint/20 outline-none transition-all placeholder:text-white/5 text-white italic"
                                    required
                                />
                            </div>
                            <div className="group relative">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-3">
                                    <KeyRound className="w-4 h-4 text-white/20 group-focus-within:text-mint transition-colors" />
                                    <div className="h-4 w-px bg-white/10 group-focus-within:bg-mint/30" />
                                </div>
                                <input
                                    type="password"
                                    placeholder="SECURE_CIPHER_CORE"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl pl-20 pr-8 py-5 text-[10px] font-black tracking-widest uppercase focus:border-mint/50 focus:ring-1 focus:ring-mint/20 outline-none transition-all placeholder:text-white/5 text-white italic"
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black text-center uppercase tracking-widest italic"
                            >
                                {error}
                            </motion.div>
                        )}

                        <div className="space-y-6 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-coffee h-16 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-xl hover:bg-mint transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 italic"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : isSignUp ? "Initialize Identity" : "Authorize Session"}
                                {!loading && <MoveRight className="w-4 h-4" />}
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="w-full text-center text-white/20 hover:text-white transition-colors text-[9px] font-black uppercase tracking-[0.4em] italic flex items-center justify-center gap-3 group"
                            >
                                <span className="w-8 h-px bg-white/5 group-hover:bg-mint/20 transition-all" />
                                {isSignUp ? "Exist_User // Login" : "New_Foundry // Register"}
                                <span className="w-8 h-px bg-white/5 group-hover:bg-mint/20 transition-all" />
                            </button>
                        </div>
                    </form>

                    {/* Metadata Footer */}
                    <div className="flex items-center justify-between text-[8px] font-black text-white/10 uppercase tracking-[0.4em] italic pt-12 border-t border-white/[0.03]">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-3 h-3" /> AES-256 Bit Encryption
                        </div>
                        <div>Nexus_Build_3.0</div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
