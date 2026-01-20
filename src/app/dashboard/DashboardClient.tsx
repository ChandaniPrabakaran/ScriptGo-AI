"use client";

import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import {
    Plus, Calendar, LogOut, Search, Sparkles, Zap,
    Clock, User, Layers, PencilLine, Terminal, Filter, MoreVertical,
    Archive, Activity, Rocket, ArrowUpRight, TrendingUp,
    BrainCircuit, Coins, BarChart3, ChevronRight, Wand2, Command, Shield,
    Youtube, Video, Instagram, Linkedin, MessageSquare, Twitter, Play,
    Cpu, Layout, Map, Compass, HardDrive, Share2
} from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { signOut } from "@/app/actions/auth";

// 1. Magnetic Card Wrapper
const MagneticCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseX = useSpring(x, { damping: 20, stiffness: 200 });
    const mouseY = useSpring(y, { damping: 20, stiffness: 200 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.1);
        y.set((e.clientY - centerY) * 0.1);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseX, y: mouseY }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// 2. Platform Icon Switcher
const getPlatformIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes('youtube')) return <Youtube className="w-5 h-5 text-[#FF0000]" />;
    if (p.includes('tiktok')) return <Video className="w-5 h-5 text-[#00F2EA]" />;
    if (p.includes('instagram') || p.includes('reels')) return <Instagram className="w-5 h-5 text-[#E4405F]" />;
    if (p.includes('linkedin')) return <Linkedin className="w-5 h-5 text-[#0A66C2]" />;
    if (p.includes('twitter') || p.includes('x')) return <Twitter className="w-5 h-5 text-white" />;
    return <MessageSquare className="w-5 h-5 text-mint" />;
};

const getPlatformColor = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes('youtube')) return 'border-[#FF0000]/20 bg-[#FF0000]/5';
    if (p.includes('tiktok')) return 'border-[#00F2EA]/20 bg-[#00F2EA]/5';
    if (p.includes('instagram')) return 'border-[#E4405F]/20 bg-[#E4405F]/5';
    return 'border-mint/20 bg-mint/5';
};

export default function DashboardClient({ scripts, userEmail }: { scripts: any[], userEmail: string }) {
    const [mounted, setMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => setMounted(true), []);

    const filteredScripts = scripts?.filter(s =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.platform.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex font-sans selection:bg-mint/30 overflow-hidden">
            {/* Animated Background Magic */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-mint/5 blur-[120px] rounded-full opacity-40"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, 100, 0]
                    }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-grape/5 blur-[150px] rounded-full opacity-30"
                />
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
            </div>

            {/* Unique Side Navigation "Neural Spine" */}
            <aside className="w-24 lg:w-72 border-r border-white/5 bg-[#0a0607]/80 backdrop-blur-2xl flex flex-col fixed inset-y-0 z-50">
                <div className="p-8 border-b border-white/5 flex items-center justify-center lg:justify-start">
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <motion.div
                            whileHover={{ rotate: 180, scale: 1.1 }}
                            className="w-10 h-10 bg-mint rounded-xl flex items-center justify-center shadow-lg shadow-mint/20"
                        >
                            <Cpu className="w-5 h-5 text-coffee" />
                        </motion.div>
                        <span className="hidden lg:block text-xl font-black tracking-tighter uppercase italic text-white leading-none">
                            script<span className="text-mint">Go</span>
                        </span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-4">
                    <p className="hidden lg:block px-4 text-[9px] font-black text-white/70 uppercase tracking-[0.4em] mb-4 italic">Services</p>
                    {[
                        { icon: <Layout />, label: "Dashboard", href: "/dashboard" },
                        { icon: <Map />, label: "Plan Month", href: "/calendar" },
                        { icon: <Compass />, label: "Trends", href: "#" },
                        { icon: <HardDrive />, label: "Saved Scripts", href: "#scripts-repo" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center justify-center lg:justify-start gap-4 p-4 lg:px-5 lg:py-4 rounded-2xl hover:bg-white/5 transition-all text-[11px] font-black uppercase tracking-widest text-white/90 hover:text-white group relative"
                        >
                            <span className="group-hover:text-mint group-hover:scale-110 transition-all duration-300">{item.icon}</span>
                            <span className="hidden lg:block">{item.label}</span>
                            {item.label === "Dashboard" && (
                                <motion.div layoutId="nav-active" className="absolute left-0 w-1 h-6 bg-mint rounded-r-full" />
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 space-y-4">
                    <form action={signOut}>
                        <button className="w-full flex items-center justify-center gap-3 p-4 rounded-xl hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-all group">
                            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="hidden lg:block text-[10px] font-black uppercase tracking-[0.2em]">Eject</span>
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Dashboard Surface */}
            <main className="flex-1 ml-24 lg:ml-72 relative z-10 flex flex-col h-screen overflow-hidden">
                {/* Contextual Header */}
                <header className="h-20 flex items-center justify-between px-10 border-b border-white/5 bg-coffee/40 backdrop-blur-xl">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-white/40">
                            <Terminal className="w-4 h-4 text-mint" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">scriptGo // Dashboard</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-mint transition-colors" />
                            <input
                                type="text"
                                placeholder="Search strategy archive..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-3 text-[11px] font-bold tracking-tight focus:ring-1 focus:ring-mint/30 outline-none w-64 lg:w-96 transition-all text-white placeholder:text-white/30 italic"
                            />
                        </div>
                        <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                            <User className="w-4 h-4 text-mint" />
                            <span className="text-[10px] font-black text-white/60 uppercase tracking-widest italic">{userEmail.split('@')[0]}</span>
                        </div>
                    </div>
                </header>

                {/* Workspace area - This scrolls */}
                <div className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar">
                    <div className="max-w-[1600px] mx-auto p-10 space-y-16">

                        {/* Visual Mission Briefing */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <MagneticCard className="md:col-span-2 glass-card bg-[#0a0607]/60 p-12 relative overflow-hidden flex flex-col justify-between group min-h-[420px] border-white/5">
                                {/* Interactive Neural Map Background */}
                                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 transition-opacity">
                                    <svg className="w-full h-full" viewBox="0 0 800 400">
                                        {[...Array(20)].map((_, i) => (
                                            <motion.circle
                                                key={i}
                                                cx={Math.random() * 800}
                                                cy={Math.random() * 400}
                                                r="2"
                                                fill="#B4DBC0"
                                                animate={{
                                                    opacity: [0.2, 0.8, 0.2],
                                                    scale: [1, 1.5, 1]
                                                }}
                                                transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
                                            />
                                        ))}
                                        {[...Array(15)].map((_, i) => (
                                            <motion.line
                                                key={i}
                                                x1={Math.random() * 800}
                                                y1={Math.random() * 400}
                                                x2={Math.random() * 800}
                                                y2={Math.random() * 400}
                                                stroke="#B4DBC0"
                                                strokeWidth="0.5"
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: [0, 1, 0] }}
                                                transition={{ duration: Math.random() * 5 + 5, repeat: Infinity }}
                                            />
                                        ))}
                                    </svg>
                                </div>

                                <div className="space-y-6 relative z-10">
                                    <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-mint/10 border border-mint/20 text-mint rounded-full text-[9px] font-black uppercase tracking-[0.4em] italic leading-none">
                                        <Activity className="w-3.5 h-3.5" /> Ready to create
                                    </div>
                                    <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter text-white uppercase leading-none">
                                        Create your next <br /><span className="text-gradient">Viral Script.</span>
                                    </h1>
                                    <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] max-w-sm italic">Easy script writing for social media. Your ideas, perfectly written.</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-6 relative z-10 mt-8">
                                    <Link href="/editor" className="flex items-center gap-4 bg-white text-coffee px-10 h-16 rounded-[24px] text-sm font-black uppercase tracking-tighter italic hover:bg-mint transition-all shadow-xl group/btn">
                                        Open Editor <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                                    </Link>
                                    <Link href="/calendar" className="flex items-center gap-4 bg-white/5 border border-white/10 text-white px-10 h-16 rounded-[24px] text-sm font-black uppercase tracking-tighter italic hover:bg-white/10 transition-all group/btn2">
                                        Plan Month <Map className="w-4 h-4 group-hover/btn2:rotate-12 transition-transform text-mint" />
                                    </Link>
                                </div>
                            </MagneticCard>

                            <div className="space-y-8">
                                <div className="glass-card bg-[#0f090a]/60 p-10 flex flex-col justify-between group hover:border-mint/20 transition-all border-white/5">
                                    <div className="flex justify-between items-center mb-10">
                                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-mint group-hover:bg-mint group-hover:text-coffee transition-all"><TrendingUp className="w-6 h-6" /></div>
                                        <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.4em] italic">Performance</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-4xl font-black text-white italic tracking-tighter">94.2%</div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: "94.2%" }} className="h-full bg-mint" />
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    href="#scripts-repo"
                                    className="glass-card bg-[#0f090a]/60 p-10 flex items-center gap-8 group hover:border-mint/20 transition-all border-white/5"
                                >
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-mint group-hover:rotate-6 transition-transform shadow-xl"><Archive className="w-7 h-7" /></div>
                                    <div className="space-y-1">
                                        <div className="text-3xl font-black text-white italic tracking-tighter">{scripts?.length || 0}</div>
                                        <div className="text-[9px] font-black text-white/60 uppercase tracking-[0.4em] italic">Saved Scripts</div>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* The "Foundry Map" (Repository Grid) */}
                        <div id="scripts-repo" className="space-y-10">
                            <div className="flex items-center justify-between border-b border-white/5 pb-8">
                                <div className="flex items-center gap-6">
                                    <div className="text-white font-black text-2xl italic uppercase tracking-tighter">Your Scripts</div>
                                    <div className="h-4 w-px bg-white/10" />
                                    <div className="text-[10px] font-black text-white/70 uppercase tracking-[0.5em] italic">System Status: Ready</div>
                                </div>
                                <div className="flex gap-4">
                                    <button className="px-6 py-3 rounded-xl border border-white/5 text-[10px] font-black text-white/50 uppercase tracking-widest hover:text-white transition-all bg-[#0a0607]">Filter Scripts</button>
                                </div>
                            </div>

                            <AnimatePresence mode="popLayout">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                    {filteredScripts.map((script, i) => (
                                        <motion.div
                                            key={script.id}
                                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            whileHover={{ y: -8 }}
                                            className="relative"
                                        >
                                            <Link
                                                href={script.platform === "Calendar" ? `/calendar` : `/editor?id=${script.id}`}
                                                className={`block glass-card ${getPlatformColor(script.platform)} group p-8 min-h-[220px] transition-all relative overflow-hidden border-white/5 flex flex-col justify-between`}
                                            >
                                                <div className="absolute top-0 right-0 p-6 opacity-40 group-hover:scale-125 transition-transform duration-500">
                                                    {getPlatformIcon(script.platform)}
                                                </div>

                                                <div className="space-y-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
                                                        <span className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] italic">Script_{script.id.slice(0, 4)}</span>
                                                    </div>
                                                    <h4 className="font-black text-xl text-white uppercase italic leading-tight group-hover:text-mint transition-colors line-clamp-2 tracking-tighter">
                                                        {script.title}
                                                    </h4>
                                                </div>

                                                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                                                    <div className="flex items-center gap-3 text-[9px] font-black text-white/60 uppercase tracking-[0.3em] italic">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {new Date(script.created_at).toLocaleDateString()}
                                                    </div>
                                                    <motion.div whileHover={{ x: 3 }}>
                                                        <ChevronRight className="w-4 h-4 text-mint" />
                                                    </motion.div>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))}

                                    <Link
                                        href="/editor"
                                        className="glass-card bg-white/[0.02] border-dashed border-white/10 p-8 flex flex-col items-center justify-center gap-4 hover:border-mint/50 hover:bg-mint/[0.02] transition-all group min-h-[220px]"
                                    >
                                        <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:text-mint group-hover:border-mint transition-all">
                                            <Plus className="w-6 h-6" />
                                        </div>
                                        <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] italic group-hover:text-white">New Script</span>
                                    </Link>
                                </div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Global Metadata Footer - Now behaves as a persistent status bar */}
                <footer className="h-14 px-10 border-t border-white/5 bg-[#0a0607] flex items-center justify-between shrink-0 z-20">
                    <div className="flex gap-10">
                        <div className="flex items-center gap-3 text-[9px] font-black text-white/20 uppercase tracking-[0.4em] italic">
                            <Cpu className="w-3.5 h-3.5" /> Status: Online
                        </div>
                        <div className="flex items-center gap-3 text-[9px] font-black text-white/20 uppercase tracking-[0.4em] italic">
                            <Zap className="w-3.5 h-3.5" /> Fast Sync
                        </div>
                        <div className="flex items-center gap-3 text-[9px] font-black text-white/20 uppercase tracking-[0.4em] italic">
                            <Shield className="w-3.5 h-3.5" /> Secure
                        </div>
                    </div>
                    <div className="text-[9px] font-black text-mint/20 uppercase tracking-[1em] italic">scriptGo_v1.5</div>
                </footer>
            </main>
        </div>
    );
}
