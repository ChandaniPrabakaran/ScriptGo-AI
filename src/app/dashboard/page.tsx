import { createClient } from "@/lib/supabase/server";
import {
    Plus, Calendar, LogOut, Search, Sparkles, Zap,
    Clock, User, Layers, PencilLine, Terminal, Filter, MoreVertical,
    Archive, Activity, Rocket, ArrowUpRight, TrendingUp,
    BrainCircuit, Coins, BarChart3, ChevronRight, Wand2, Command, Shield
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
            {/* Background Texture */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-mint/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-grape/5 blur-[150px] rounded-full" />
                <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
            </div>

            {/* Structured Sidebar: High-Impact */}
            <aside className="w-68 border-r border-white/[0.03] bg-[#0a0607] flex flex-col fixed inset-y-0 hidden lg:flex z-20 shadow-2xl">
                <div className="p-8 border-b border-white/[0.03]">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-mint rounded-[14px] flex items-center justify-center shadow-lg shadow-mint/10">
                            <Rocket className="w-5 h-5 text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tight uppercase italic text-white leading-none">Script<span className="text-mint ml-1">Go</span></span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-2">
                    <p className="px-4 text-[9px] font-black text-white/10 uppercase tracking-[0.4em] mb-6 italic">Core Operations</p>
                    {[
                        { icon: <Layers className="w-4 h-4" />, label: "Repository", href: "#library" },
                        { icon: <Calendar className="w-4 h-4" />, label: "The Timeline", href: "/calendar" },
                        { icon: <BrainCircuit className="w-4 h-4" />, label: "Neural Flow", href: "#" },
                        { icon: <Coins className="w-4 h-4" />, label: "ROI Vectors", href: "#" },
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
                    <div className="glass-card p-6 border-mint/10 bg-mint/[0.01]">
                        <div className="flex items-center gap-3 text-mint mb-3">
                            <Zap className="w-4 h-4" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-mint/80">Engine Active</span>
                        </div>
                        <p className="text-[10px] text-white/20 font-medium italic leading-relaxed tracking-wider">Proprietary narrative synthesis online.</p>
                    </div>

                    <form action={signOut}>
                        <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border border-white/5 text-[9px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-red-400 hover:border-red-400/20 transition-all italic">
                            <LogOut className="w-3.5 h-3.5" /> Terminate
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Surface */}
            <main className="flex-1 lg:ml-68 flex flex-col min-h-screen bg-coffee/50 relative z-10 overflow-y-auto custom-scrollbar">
                <header className="h-20 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/80 backdrop-blur-3xl border-b border-white/[0.03]">
                    <div className="flex items-center gap-10">
                        <div className="space-y-1">
                            <h2 className="text-sm font-black text-white uppercase italic tracking-tighter">Command Center</h2>
                            <div className="flex items-center gap-3 text-white/10">
                                <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse shadow-[0_0_8px_#B4DBC0]" />
                                <span className="text-[8px] font-black uppercase tracking-[0.5em] italic leading-none text-white/20">Nexus V1.5 // Linked</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative group hidden md:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/10 group-focus-within:text-mint transition-colors" />
                            <input
                                type="text"
                                placeholder="Locate data source..."
                                className="bg-white/[0.02] border border-white/[0.08] rounded-2xl pl-12 pr-6 py-3 text-[10px] font-medium tracking-wide focus:ring-1 focus:ring-mint/30 focus:border-mint/30 outline-none w-72 transition-all text-white placeholder:text-white/5 italic"
                            />
                        </div>
                        <div className="flex items-center gap-4 px-5 py-2.5 rounded-2xl border border-white/[0.1] bg-[#0a0607]">
                            <div className="w-8 h-8 rounded-lg bg-mint flex items-center justify-center shadow-lg shadow-mint/10">
                                <User className="w-4 h-4 text-coffee" />
                            </div>
                            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">{user.email?.split('@')[0]}</span>
                        </div>
                    </div>
                </header>

                <div className="p-10 space-y-16 max-w-[1600px] w-full mx-auto pb-40">
                    {/* Hero Section */}
                    <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-12 lg:col-span-8 glass-card bg-[#0f090a]/40 group relative overflow-hidden flex flex-col justify-between p-12 min-h-[460px] border-white/[0.05]">
                            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mint/5 blur-[120px] -z-10 group-hover:bg-mint/10 transition-all duration-1000" />
                            <div className="space-y-10 group">
                                <div className="inline-flex items-center gap-4 px-5 py-2.5 rounded-full bg-mint/10 border border-mint/20 text-mint text-[10px] font-black uppercase tracking-[0.4em] italic leading-none group-hover:scale-105 transition-transform shadow-2xl">
                                    <Sparkles className="w-4 h-4 animate-pulse" /> High-Retention Protocol Active
                                </div>
                                <h1 className="text-6xl lg:text-[88px] font-black italic tracking-tighter text-white uppercase leading-[0.85]">
                                    Architect <br /> your <span className="text-gradient">Empire.</span>
                                </h1>
                                <p className="text-white/40 text-sm max-w-sm font-medium leading-relaxed italic border-l-2 border-mint/20 pl-8 ml-1">
                                    Deploy tactical narrative synthesis to dominate the core attention economy. Your strategy, engineered for retention.
                                </p>
                            </div>
                            <Link href="/editor" className="mt-12 group/btn relative inline-flex items-center gap-5 bg-white text-coffee h-20 px-12 rounded-[32px] hover:bg-mint transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl">
                                <Wand2 className="w-6 h-6 group-hover/btn:rotate-[25deg] transition-transform duration-500" />
                                <span className="text-base font-black uppercase tracking-tighter italic">Launch Synthesis Foundry</span>
                                <ChevronRight className="w-5 h-5 opacity-40 group-hover/btn:translate-x-2 transition-all" />
                            </Link>
                        </div>

                        <div className="col-span-12 lg:col-span-4 grid grid-rows-2 gap-8">
                            {[
                                { icon: <BarChart3 className="w-7 h-7" />, label: "Narratives Synthesis", val: scripts?.length || 0, color: "grape" },
                                { icon: <Calendar className="w-7 h-7" />, label: "Active Epoch Phase", val: scripts?.filter(s => s.platform === 'Calendar').length || 0, color: "mint" }
                            ].map((stat, i) => (
                                <div key={i} className="glass-card bg-[#0f090a]/60 p-12 flex flex-col justify-between group cursor-pointer border-white/[0.03] hover:border-mint/30 transition-all relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-mint/5 blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="flex justify-between items-start">
                                        <div className={`w-16 h-16 rounded-[24px] bg-white/5 flex items-center justify-center text-mint border border-white/5 group-hover:rotate-12 group-hover:bg-mint group-hover:text-coffee transition-all duration-500 shadow-xl`}>
                                            {stat.icon}
                                        </div>
                                        <ArrowUpRight className="w-6 h-6 text-white/5 group-hover:text-mint group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-6xl font-black text-white italic tracking-tighter leading-none">{stat.val}</h4>
                                        <p className="text-[11px] font-black text-white/20 uppercase tracking-[0.5em] italic">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Repository Section */}
                    <div id="library" className="space-y-12">
                        <div className="flex items-center justify-between border-b border-white/[0.03] pb-10">
                            <div className="flex items-center gap-8">
                                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-mint border border-white/10 group shadow-xl">
                                    <Archive className="w-7 h-7" />
                                </div>
                                <div>
                                    <h3 className="text-4xl font-black italic uppercase tracking-tighter text-white">Project Archives</h3>
                                    <div className="flex items-center gap-3 mt-1 text-white/10">
                                        <div className="w-1.5 h-1.5 rounded-full bg-mint" />
                                        <p className="text-[10px] font-black uppercase tracking-[0.5em] italic leading-none">Core Sync: Stable // Encrypted</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <button className="flex items-center gap-4 px-8 py-4 rounded-2xl border border-white/[0.05] bg-white/[0.01] text-[10px] font-black text-white/30 hover:text-white uppercase tracking-widest transition-all italic hover:bg-white/[0.03] shadow-lg">
                                    <Filter className="w-4 h-4" /> Filter Archvie
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {scripts?.map((script) => (
                                <Link
                                    key={script.id}
                                    href={script.platform === "Calendar" ? `/calendar` : `/editor?id=${script.id}`}
                                    className="group relative glass-card bg-[#0f090a]/40 p-12 flex flex-col justify-between min-h-[300px] hover:border-mint/30 hover:bg-[#120C0D] transition-all hover:-translate-y-2 border-white/[0.05] shadow-2xl"
                                >
                                    <div className="space-y-8">
                                        <div className="flex items-center justify-between">
                                            <div className="px-5 py-2 rounded-xl bg-mint/5 border border-mint/20 text-[10px] font-black text-mint uppercase tracking-[0.3em] italic leading-none shadow-xl">{script.platform}</div>
                                            <div className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/10 group-hover:text-white transition-colors">
                                                <MoreVertical className="w-4 h-4" />
                                            </div>
                                        </div>
                                        <h4 className="font-black text-2xl text-white uppercase italic leading-tight group-hover:text-mint transition-colors line-clamp-2 tracking-tighter">
                                            {script.title}
                                        </h4>
                                    </div>
                                    <div className="flex items-center justify-between pt-10 border-t border-white/[0.03]">
                                        <div className="flex items-center gap-4 text-[11px] font-black text-white/20 uppercase tracking-[0.4em] italic leading-none">
                                            <Clock className="w-4 h-4" />
                                            {new Date(script.created_at).toLocaleDateString()}
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-mint opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Metadata */}
                <footer className="h-16 border-t border-white/[0.03] flex items-center justify-between px-10 bg-[#0a0607]/80">
                    <div className="flex items-center gap-10">
                        <div className="flex items-center gap-3 text-[9px] font-black text-white/20 uppercase tracking-[0.4em] italic leading-none">
                            <Command className="w-3.5 h-3.5" /> Stable Node System
                        </div>
                        <div className="flex items-center gap-3 text-[9px] font-black text-white/20 uppercase tracking-[0.4em] italic leading-none">
                            <Shield className="w-3.5 h-3.5" /> Identity Protected
                        </div>
                    </div>
                    <div className="text-[9px] font-black text-white/5 uppercase tracking-[0.8em] italic">nexus_release_0.1.5</div>
                </footer>
            </main>
        </div>
    );
}
