import { createClient } from "@/lib/supabase/server";
import {
    Plus, Calendar, LogOut, Search, Sparkles, Zap,
    Clock, User, Layers, PencilLine, Terminal, Filter, MoreVertical,
    Archive, Activity, Rocket, ArrowUpRight, TrendingUp
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/app/actions/auth";

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { data: scripts } = await supabase
        .from("scripts")
        .select("*")
        .order("created_at", { ascending: false });

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex font-sans selection:bg-mint/30 overflow-hidden">
            {/* Structured Sidebar: High-Impact */}
            <aside className="w-64 border-r border-white/[0.03] bg-[#0a0607] flex flex-col fixed inset-y-0 hidden lg:flex">
                <div className="p-8 border-b border-white/[0.03]">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-mint rounded-xl flex items-center justify-center shadow-lg shadow-mint/10">
                            <Rocket className="w-5 h-5 text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tight uppercase italic text-white leading-none">Script<span className="text-mint ml-1">Go</span></span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-2">
                    <p className="px-4 text-[9px] font-black text-white/10 uppercase tracking-[0.4em] mb-6 italic">Creative Engine</p>
                    {[
                        { icon: <Layers className="w-4 h-4" />, label: "Repository", href: "#library" },
                        { icon: <Calendar className="w-4 h-4" />, label: "The Timeline", href: "/calendar" },
                        { icon: <Activity className="w-4 h-4" />, label: "Flow Analysis", href: "#" },
                        { icon: <TrendingUp className="w-4 h-4" />, label: "ROI Vectors", href: "#" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-4 px-5 py-3.5 rounded-2xl hover:bg-white/[0.03] transition-all text-[11px] font-black uppercase tracking-widest text-white/30 hover:text-white group"
                        >
                            <span className="group-hover:text-mint group-hover:scale-110 transition-all">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-8 space-y-4">
                    <div className="glass-card p-6 border-mint/10 bg-mint/[0.02]">
                        <div className="flex items-center gap-3 text-mint mb-3">
                            <Zap className="w-4 h-4" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Premium Active</span>
                        </div>
                        <p className="text-[10px] text-white/20 font-bold italic leading-relaxed uppercase tracking-tighter">Proprietary multi-node synthesis active for global reach.</p>
                    </div>

                    <form action={signOut}>
                        <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border border-white/5 text-[9px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-red-400 hover:border-red-400/20 transition-all italic">
                            <LogOut className="w-3.5 h-3.5" /> Terminate Session
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Surface: Ultra-Encouraging & Organized */}
            <main className="flex-1 lg:ml-64 flex flex-col min-h-screen bg-coffee overflow-y-auto custom-scrollbar">
                <header className="h-20 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/80 backdrop-blur-3xl border-b border-white/[0.03]">
                    <div className="flex items-center gap-10">
                        <div className="space-y-1">
                            <h2 className="text-sm font-black text-white uppercase italic tracking-tighter">Command Center</h2>
                            <div className="flex items-center gap-3 text-white/10">
                                <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
                                <span className="text-[8px] font-black uppercase tracking-[0.5em] italic leading-none">Status: Production Link Active</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative group hidden md:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/10 group-focus-within:text-mint" />
                            <input
                                type="text"
                                placeholder="LOCATE PROJECT SOURCE..."
                                className="bg-white/[0.02] border border-white/[0.08] rounded-2xl pl-12 pr-6 py-3 text-[9px] font-black tracking-widest uppercase focus:ring-1 focus:ring-mint/30 focus:border-mint/30 outline-none w-64 transition-all text-white placeholder:text-white/5 italic"
                            />
                        </div>
                        <div className="flex items-center gap-4 px-5 py-2 rounded-2xl border border-white/[0.05] bg-white/[0.02]">
                            <div className="w-7 h-7 rounded-lg bg-mint flex items-center justify-center shadow-lg shadow-mint/10">
                                <User className="w-4 h-4 text-coffee" />
                            </div>
                            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">{user.email?.split('@')[0]}</span>
                        </div>
                    </div>
                </header>

                <div className="p-10 space-y-16 max-w-[1400px] w-full mx-auto">
                    {/* Hero Section: The "Magical" Entry */}
                    <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-12 lg:col-span-8 glass-card bg-[#0f090a] group relative overflow-hidden flex flex-col justify-between p-12 min-h-[400px]">
                            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mint/5 blur-[120px] -z-10 group-hover:bg-mint/10 transition-all duration-1000" />
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-mint/10 border border-mint/20 text-mint text-[9px] font-black uppercase tracking-[0.4em] italic leading-none animate-shimmer bg-gradient-to-r from-mint via-white to-mint bg-[length:200%_auto]">
                                    <Sparkles className="w-3.5 h-3.5" /> High-Retention Synthesis Active
                                </div>
                                <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter text-white uppercase leading-[0.85]">
                                    Your next <br /> <span className="text-mint">Masterpiece</span> <br /> starts here.
                                </h1>
                                <p className="text-white/30 text-sm max-w-sm font-medium uppercase tracking-widest leading-relaxed italic border-l-2 border-mint/20 pl-6">
                                    Deploy our neural engine to architect scripts that dominate the attention economy.
                                </p>
                            </div>
                            <Link href="/editor" className="mt-12 btn-primary group flex items-center gap-4 w-fit h-16 px-12 !rounded-3xl hover:translate-x-2 transition-transform">
                                <Plus className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                                <span className="text-sm font-black">Initialize New Project</span>
                            </Link>
                        </div>

                        <div className="col-span-12 lg:col-span-4 grid grid-rows-2 gap-8">
                            {[
                                { icon: <FileText className="w-6 h-6" />, label: "Total Narratives", val: scripts?.length || 0, color: "grape" },
                                { icon: <Calendar className="w-6 h-6" />, label: "Active Cycles", val: scripts?.filter(s => s.platform === 'Calendar').length || 0, color: "mint" }
                            ].map((stat, i) => (
                                <div key={i} className="glass-card bg-[#0f090a] p-10 flex flex-col justify-between group cursor-pointer hover:border-mint/20 transition-all">
                                    <div className="flex justify-between items-start">
                                        <div className={`w-14 h-14 rounded-2xl bg-${stat.color}/10 flex items-center justify-center text-${stat.color} border border-${stat.color}/20 group-hover:scale-110 transition-transform`}>
                                            {stat.icon}
                                        </div>
                                        <ArrowUpRight className="w-5 h-5 text-white/5 group-hover:text-mint transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-4xl font-black text-white italic tracking-tighter leading-none">{stat.val}</h4>
                                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] italic">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Repository Section: Highly Organized List */}
                    <div id="library" className="space-y-10">
                        <div className="flex items-center justify-between border-b border-white/[0.03] pb-8">
                            <div className="flex items-center gap-6">
                                <div className="w-10 h-10 bg-mint/10 rounded-xl flex items-center justify-center text-mint border border-mint/20">
                                    <Archive className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Project Archives</h3>
                                    <p className="text-[8px] font-black uppercase tracking-[0.6em] text-white/10 italic">Core Synchronization: Online // Encrypted</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <button className="flex items-center gap-3 px-6 py-3 rounded-xl border border-white/5 text-[9px] font-black text-white/20 hover:text-white uppercase tracking-widest transition-all italic">
                                    <Filter className="w-3.5 h-3.5" /> Filter Modules
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {scripts?.map((script) => (
                                <Link
                                    key={script.id}
                                    href={script.platform === "Calendar" ? `/calendar` : `/editor?id=${script.id}`}
                                    className="group relative glass-card p-10 flex flex-col justify-between min-h-[220px] hover:border-mint/30 hover:bg-white/[0.05] transition-all"
                                >
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div className="px-3 py-1 rounded-lg bg-mint/10 border border-mint/20 text-[9px] font-black text-mint uppercase tracking-[0.2em] italic leading-none">{script.platform}</div>
                                            <MoreVertical className="w-4 h-4 text-white/10 group-hover:text-white transition-colors" />
                                        </div>
                                        <h4 className="font-black text-lg text-white uppercase italic leading-tight group-hover:text-mint transition-colors line-clamp-2 tracking-tighter">
                                            {script.title}
                                        </h4>
                                    </div>
                                    <div className="flex items-center gap-3 pt-8 border-t border-white/[0.05] text-[10px] font-black text-white/20 uppercase tracking-[0.3em] italic">
                                        <Clock className="w-3.5 h-3.5" />
                                        {new Date(script.created_at).toLocaleDateString()}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

const FileText = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M9 15h6" /><path d="M9 11h6" />
    </svg>
);
