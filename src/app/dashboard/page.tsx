import { createClient } from "@/lib/supabase/server";
import { Plus, Layout, FileText, Calendar, LogOut, Search, Sparkles, Zap, Globe, Clock, ChevronRight, User, Settings, CreditCard, Layers, PencilLine, Terminal } from "lucide-react";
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
        <div className="min-h-screen bg-coffee text-honeydew flex font-sans selection:bg-cyan/30">
            {/* Minimalist Sidebar (Slimmed) */}
            <aside className="w-64 border-r border-honeydew/5 bg-[#0a0607] flex flex-col fixed inset-y-0 hidden lg:flex">
                <div className="p-8">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-grape rounded-xl flex items-center justify-center shadow-lg shadow-grape/20">
                            <PencilLine className="w-6 h-6 text-honeydew" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic">Script<span className="text-cyan">Go</span></span>
                    </Link>
                </div>

                <nav className="flex-1 px-6 space-y-3 mt-6">
                    <p className="px-4 text-[9px] font-black text-honeydew/20 uppercase tracking-[0.4em] mb-6">Operations</p>
                    {[
                        { icon: <Layers className="w-4 h-4" />, label: "Repository", href: "#library" },
                        { icon: <Calendar className="w-4 h-4" />, label: "The Timeline", href: "/calendar" },
                        { icon: <Zap className="w-4 h-4" />, label: "Engine Ads", href: "#ads" },
                        { icon: <Settings className="w-4 h-4" />, label: "Foundry Prefs", href: "#settings" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-4 px-5 py-3.5 rounded-[18px] border border-transparent hover:border-cyan/10 hover:bg-cyan/[0.03] transition-all font-bold text-xs text-honeydew/40 hover:text-white group"
                        >
                            <span className="group-hover:text-cyan transition-colors">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-8">
                    <div className="bg-midnight/20 border border-honeydew/5 rounded-[32px] p-6 space-y-4">
                        <p className="text-[9px] font-black text-cyan uppercase tracking-[0.3em] italic">Neural Access Required</p>
                        <p className="text-[10px] text-honeydew/40 font-medium leading-relaxed italic uppercase tracking-wider">Multi-node synthesis engine.</p>
                        <button className="w-full py-3.5 bg-cyan text-coffee text-[9px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all shadow-xl shadow-cyan/5">Level Up</button>
                    </div>
                </div>
            </aside>

            {/* Main Surface */}
            <main className="flex-1 lg:ml-64 flex flex-col min-h-screen relative">
                <div className="absolute inset-x-0 top-0 h-[300px] bg-gradient-to-b from-midnight/20 to-transparent -z-10" />

                {/* Global Header (Slimmed) */}
                <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-12 bg-coffee/80 backdrop-blur-3xl border-b border-honeydew/5">
                    <div className="flex items-center gap-8">
                        <h2 className="text-[10px] font-black tracking-[0.4em] text-white uppercase italic">Archive_01</h2>
                        <div className="h-4 w-px bg-honeydew/10" />
                        <div className="flex items-center gap-3 text-honeydew/20">
                            <Clock className="w-3 h-3" />
                            <span className="text-[8px] font-black uppercase tracking-[0.3em]">Sync_Active</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-honeydew/20 group-focus-within:text-cyan transition-colors" />
                            <input
                                type="text"
                                placeholder="Locate Vector..."
                                className="bg-[#1c1214] border border-honeydew/5 rounded-full pl-12 pr-6 py-2.5 text-[10px] font-black uppercase tracking-widest focus:ring-1 focus:ring-cyan/30 outline-none w-48 transition-all"
                            />
                        </div>
                        <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-honeydew/5 bg-midnight/20">
                            <div className="w-6 h-6 rounded-full bg-cyan/10 flex items-center justify-center border border-cyan/20">
                                <User className="w-3 h-3 text-cyan" />
                            </div>
                            <span className="text-[10px] font-black text-honeydew/40 truncate max-w-[120px] uppercase italic">{user.email?.split('@')[0]}</span>
                        </div>
                        <form action={signOut}>
                            <button className="w-10 h-10 rounded-full border border-honeydew/5 bg-midnight/20 text-honeydew/20 hover:text-cyan hover:border-cyan/20 transition-all flex items-center justify-center">
                                <LogOut className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </header>

                <div className="p-12 space-y-16 max-w-7xl w-full mx-auto">
                    {/* Welcome Section */}
                    <div className="bg-midnight/10 border border-honeydew/5 rounded-[48px] p-12 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/5 blur-[120px] -z-10 group-hover:bg-cyan/10 transition-all duration-1000" />
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
                            <div className="space-y-6">
                                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-[8px] font-black uppercase tracking-[0.3em] italic">
                                    <Sparkles className="w-3 h-3" /> Synthesis Ready
                                </div>
                                <h1 className="text-4xl lg:text-5xl font-black italic tracking-tighter text-white uppercase leading-none">Welcome back, <br /><span className="text-cyan">{user.email?.split('@')[0]}</span></h1>
                                <p className="text-honeydew/30 text-xs font-black uppercase tracking-[0.2em] italic">Foundry operations are cleared for takeoff.</p>
                            </div>
                            <Link href="/editor" className="bg-grape text-honeydew px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-grape/20 hover:bg-cyan hover:text-coffee transition-all group flex items-center gap-4 italic active:scale-95">
                                <Plus className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                                Start New Project
                            </Link>
                        </div>
                    </div>

                    {/* Repository Grid */}
                    <div id="library" className="space-y-8">
                        <div className="flex items-center justify-between border-b border-honeydew/5 pb-6">
                            <div className="flex items-center gap-4">
                                <Terminal className="w-5 h-5 text-cyan" />
                                <h3 className="text-xl font-black italic uppercase tracking-tighter">Your Archives</h3>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {scripts?.map((script) => (
                                <Link
                                    key={script.id}
                                    href={script.platform === "Calendar" ? `/calendar` : `/editor?id=${script.id}`}
                                    className="bento-card bg-midnight/10 p-8 flex flex-col justify-between min-h-[220px] hover:-translate-y-2 hover:bg-midnight/20 transition-all group border-honeydew/5"
                                >
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-black uppercase tracking-widest text-honeydew/40">{script.platform}</div>
                                            <ChevronRight className="w-4 h-4 text-honeydew/10 group-hover:text-cyan group-hover:translate-x-1 transition-all" />
                                        </div>
                                        <p className="font-black text-sm text-white uppercase italic leading-tight group-hover:text-cyan transition-colors">{script.title}</p>
                                    </div>
                                    <div className="flex items-center justify-between pt-6 border-t border-honeydew/5">
                                        <div className="flex items-center gap-2 text-[8px] font-black text-honeydew/20 uppercase tracking-widest italic">
                                            <FileText className="w-3 h-3" />
                                            {new Date(script.created_at).toLocaleDateString()}
                                        </div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-grape/40 group-hover:bg-cyan animate-pulse" />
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
