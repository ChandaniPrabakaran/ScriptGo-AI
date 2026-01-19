"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
    Mail, Lock, Loader2, ArrowRight, Quote, PencilLine,
    Terminal, Activity, ShieldCheck, KeyRound, Sparkles, MoveRight,
    Fingerprint, Command, ShieldAlert
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { sendWelcomeEmail, requestPasswordReset } from "@/app/actions/email";

const quotes = [
    { text: "The first draft is just you telling yourself the story.", author: "Terry Pratchett" },
    { text: "Writing is visual, even if there are no images yet.", author: "Production Code" },
    { text: "Retention is the only metric that matters.", author: "Growth Engine" },
    { text: "Every script is a blueprint for a miracle.", author: "Creator Studio" }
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
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${window.location.origin}/auth/callback`,
                    },
                });
                if (error) throw error;

                // Send welcome email via Resend
                await sendWelcomeEmail(email);

                alert("Verification email sent accurately. Please check your inbox.");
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

    const handleResetPassword = async () => {
        if (!email) {
            setError("Please enter your email first to receive a reset link.");
            return;
        }
        setLoading(true);
        try {
            const result = await requestPasswordReset(email, window.location.origin);
            if (result.success) {
                alert("Password reset instructions sent via Resend.");
            } else {
                alert("Failed to send reset email. Check console.");
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-coffee flex flex-col md:flex-row font-sans selection:bg-mint/30 overflow-hidden">
            {/* Cinematic Left Panel: Narrative Space */}
            <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-[#070505] items-center justify-center p-20 border-r border-white/5">
                {/* Visual Textures */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-mint)_0%,_transparent_100%)] opacity-[0.05]" />
                    <motion.div
                        initial={{ scale: 1 }}
                        animate={{ scale: 1.1 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale contrast-[400%] opacity-[0.07] mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-coffee via-transparent to-coffee opacity-100" />
                </div>

                <div className="relative z-10 w-full max-w-xl space-y-20">
                    <div className="flex items-center gap-8 group">
                        <div className="w-20 h-0.5 bg-mint group-hover:w-32 transition-all duration-700 shadow-[0_0_15px_#B4DBC0]" />
                        <span className="text-[11px] font-black uppercase tracking-[0.8em] text-white italic">Secure Access</span>
                    </div>

                    <div className="h-[280px] flex items-center text-left">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={quoteIndex}
                                initial={{ x: -20, opacity: 0, filter: "blur(15px)" }}
                                animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
                                exit={{ x: 20, opacity: 0, filter: "blur(15px)" }}
                                transition={{ duration: 1, ease: "circOut" }}
                                className="space-y-10"
                            >
                                <Quote className="w-16 h-16 text-mint opacity-20" />
                                <h2 className="text-5xl lg:text-6xl font-black italic tracking-tighter leading-[0.9] text-white uppercase">
                                    &ldquo;{quotes[quoteIndex].text}&rdquo;
                                </h2>
                                <div className="flex items-center gap-4">
                                    <div className="w-6 h-px bg-white/10" />
                                    <p className="text-white/20 text-[10px] uppercase tracking-[0.6em] font-black italic">— {quotes[quoteIndex].author}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="grid grid-cols-2 gap-12 opacity-20 hover:opacity-100 transition-opacity duration-1000">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-mint">
                                <Terminal className="w-4 h-4" /> Account_Lock
                            </div>
                            <div className="h-px bg-mint/20 w-full" />
                            <p className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em]">System: Secure // AES-256</p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-white">
                                <Activity className="w-4 h-4" /> Editor_Link
                            </div>
                            <div className="h-px bg-white/10 w-full" />
                            <p className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em]">Status: Ready // Sync</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Functional Right Panel: Balanced & Industrial */}
            <div className="flex-1 flex items-center justify-center p-12 relative bg-coffee">
                {/* Background Details */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-mint/5 blur-[100px]" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-grape/5 blur-[100px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-[0.5px] border-white/[0.02]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full max-w-[500px] relative glass-card bg-[#0f090a]/40 p-12 border-white/[0.05]"
                >
                    <div className="flex flex-col items-center gap-10 text-center mb-12">
                        <Link href="/" className="group flex flex-col items-center gap-6">
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 180 }}
                                transition={{ duration: 0.8 }}
                                className="w-24 h-24 bg-mint/10 border border-mint/20 rounded-[40px] flex items-center justify-center shadow-2xl shadow-mint/10"
                            >
                                <Fingerprint className="w-10 h-10 text-mint" />
                            </motion.div>
                            <div className="space-y-3">
                                <h1 className="text-4xl font-black tracking-tighter uppercase italic text-white leading-none">Sign <span className="text-mint">In</span></h1>
                                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] italic">Welcome to scriptGo</p>
                            </div>
                        </Link>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-8">
                        <div className="space-y-5">
                            <div className="group relative text-left">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-4">
                                    <Mail className="w-4 h-4 text-white/20 group-focus-within:text-mint transition-colors" />
                                    <div className="h-5 w-px bg-white/10 group-focus-within:bg-mint/30 transition-colors" />
                                </div>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl pl-20 pr-8 py-6 text-sm font-medium focus:border-mint/50 focus:ring-1 focus:ring-mint/20 outline-none transition-all placeholder:text-white/10 text-white italic"
                                    required
                                />
                            </div>
                            <div className="group relative text-left">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-4">
                                    <KeyRound className="w-4 h-4 text-white/20 group-focus-within:text-mint transition-colors" />
                                    <div className="h-5 w-px bg-white/10 group-focus-within:bg-mint/30 transition-colors" />
                                </div>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl pl-20 pr-8 py-6 text-sm font-medium focus:border-mint/50 focus:ring-1 focus:ring-mint/20 outline-none transition-all placeholder:text-white/10 text-white italic"
                                    required
                                />
                            </div>
                        </div>

                        {!isSignUp && (
                            <div className="flex justify-end pr-2">
                                <button
                                    type="button"
                                    onClick={handleResetPassword}
                                    className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-mint transition-colors italic"
                                >
                                    Forgot Password?
                                </button>
                            </div>
                        )}

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black text-center uppercase tracking-[0.2em] italic flex items-center justify-center gap-3 shadow-xl shadow-red-500/5"
                            >
                                <ShieldAlert className="w-4 h-4" /> {error}
                            </motion.div>
                        )}

                        <div className="space-y-8 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-coffee h-20 rounded-[28px] font-black text-sm tracking-[0.3em] shadow-2xl shadow-white/5 hover:bg-mint transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-4 disabled:opacity-50 italic group"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : isSignUp ? "Sign Up Now" : "Sign In"}
                                {!loading && <MoveRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />}
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="w-full text-center text-white/10 hover:text-mint transition-all text-[10px] font-black uppercase tracking-[0.5em] italic flex items-center justify-center gap-4 group"
                            >
                                <div className="h-px bg-white/5 flex-1 group-hover:bg-mint/20 transition-all" />
                                {isSignUp ? "Already have an account? Login" : "New here? Register"}
                                <div className="h-px bg-white/5 flex-1 group-hover:bg-mint/20 transition-all" />
                            </button>
                        </div>
                    </form>

                    {/* Metadata Footer */}
                    <div className="flex items-center justify-between text-[8px] font-black text-white/10 uppercase tracking-[0.5em] italic pt-16 mt-4 border-t border-white/[0.03]">
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="w-4 h-4 text-mint/40" /> SSL SECURE AUTH
                        </div>
                        <div className="flex items-center gap-3">
                            <Command className="w-3 h-3" /> scriptGo v3.5
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
