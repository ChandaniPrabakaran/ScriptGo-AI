import { createClient } from "@/lib/supabase/server";
import { Plus, Layout, FileText, Calendar, LogOut, Search, Sparkles, Zap, Globe, Clock, ChevronRight, User, Settings, CreditCard, Layers, PencilLine } from "lucide-react";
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
        <div className="min-h-screen bg-coffee text-honeydew flex font-sans">
            {/* Minimalist Sidebar */}
            <aside className="w-72 border-r border-honeydew/5 bg-coffee flex flex-col fixed inset-y-0 hidden lg:flex">
                <div className="p-10">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-grape rounded-xl flex items-center justify-center">
                            <PencilLine className="w-6 h-6 text-honeydew" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter uppercase italic">Script<span className="text-grape">Go</span></span>
                    </Link>
                </div>

                <nav className="flex-1 px-8 space-y-4 mt-8">
                    <p className="px-4 text-[10px] font-black text-honeydew/20 uppercase tracking-[0.4em] mb-8">Creative Operations</p>
                    {[
                        { icon: <Layers className="w-5 h-5" />, label: "Repository", href: "#library" },
                        { icon: <Calendar className="w-5 h-5" />, label: "The Timeline", href: "/calendar" },
                        { icon: <Zap className="w-5 h-5" />, label: "Engine Ads", href: "#ads" },
                        { icon: <Settings className="w-5 h-5" />, label: "Foundry Prefs", href: "#settings" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-4 px-6 py-4 rounded-[20px] border border-transparent hover:border-honeydew/10 hover:bg-honeydew/[0.03] transition-all font-bold text-sm text-honeydew/40 hover:text-white group"
                        >
                            <span className="group-hover:text-grape transition-colors">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-10">
                    <div className="bg-midnight/40 border border-honeydew/10 rounded-[32px] p-8 space-y-6">
                        <div className="space-y-3">
                            <p className="text-xs font-black text-white uppercase italic">Neural Access</p>
                            <p className="text-[10px] text-honeydew/40 font-medium leading-relaxed italic">Unlock proprietary multi-node synthesis engine.</p>
                        </div>
                        <button className="w-full py-4 bg-grape text-honeydew text-[10px] font-black uppercase tracking-widest rounded-full hover:brightness-110 transition-all shadow-xl shadow-grape/20">Upgrade Operations</button>
                    </div>
                </div>
            </aside>

            {/* Main Surface */}
            <main className="flex-1 lg:ml-72 flex flex-col min-h-screen">
                {/* Global Header */}
                <header className="h-24 sticky top-0 z-40 flex items-center justify-between px-16 bg-coffee/80 backdrop-blur-xl border-b border-honeydew/5">
                    <div className="flex items-center gap-8">
                        <h2 className="text-sm font-black tracking-widest text-white uppercase italic">Project Archive</h2>
                        <div className="h-4 w-px bg-honeydew/10" />
                        <div className="flex items-center gap-3 text-honeydew/20 truncate">
                            <Clock className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Core Synchronization Active</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="hidden md:flex relative group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-honeydew/20 group-focus-within:text-grape transition-colors" />
                            <input
                                type="text"
                                placeholder="Locate Project..."
                                className="bg-midnight/40 border border-honeydew/10 rounded-full pl-14 pr-6 py-3 text-xs font-bold focus:ring-1 focus:ring-grape/50 outline-none w-64 transition-all"
                            />
                        </div>
                        <div className="flex items-center gap-4 px-6 py-2.5 rounded-full border border-honeydew/10 bg-midnight/30">
                            <div className="w-8 h-8 rounded-full bg-grape/20 flex items-center justify-center border border-grape/30">
                                <User className="w-4 h-4 text-grape" />
                            </div>
                            <span className="text-xs font-black text-honeydew/60 truncate max-w-[150px] italic">{user.email?.split('@')[0]}</span>
                        </div>
                        <form action={signOut}>
                            <button className="p-3 rounded-full border border-honeydew/10 bg-midnight/30 text-honeydew/20 hover:text-grape hover:border-grape/30 transition-all">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </header>

                <div className="p-16 space-y-24 max-w-7xl w-full mx-auto">
                    {/* Welcome Bento Card */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-12 py-20 px-16 bento-card border-none bg-gradient-to-br from-grape/10 to-transparent relative overflow-hidden group">
                        {/* Glow effect */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-grape/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-grape/20 transition-all" />

                        <div className="space-y-6 text-center md:text-left relative z-10">
                            <h1 className="text-6xl font-black tracking-tighter italic uppercase text-white">Your Foundry.</h1>
                            <p className="text-honeydew/60 text-xl font-medium max-w-lg leading-relaxed">Expand your narrative reservoir. The current epoch requires 10x output.</p>
                        </div>
                        <Link
                            href="/editor"
                            className="primary-button text-xl !px-12 !py-6 shadow-2xl shadow-grape/30 flex items-center gap-4 hover:scale-105 transition-transform group"
                        >
                            <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
                            New Script
                        </Link>
                    </div>

                    {/* Repository Grid */}
                    <section id="library" className="space-y-12">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <div className="w-2 h-10 bg-grape rounded-full shadow-[0_0_20px_rgba(155,40,123,0.6)]" />
                                <h2 className="text-4xl font-black tracking-tighter uppercase italic">The Reservoir</h2>
                            </div>
                            <button className="text-[10px] font-black text-honeydew/20 hover:text-grape transition-all underline decoration-grape/20 hover:decoration-grape underline-offset-8 tracking-[0.4em] uppercase">Browse Archives</button>
                        </div>

                        {scripts && scripts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {scripts.map((script: any) => (
                                    <Link
                                        key={script.id}
                                        href={`/editor?id=${script.id}`}
                                        className="group bento-card bg-midnight/20 flex flex-col justify-between min-h-[280px] hover:-translate-y-3 hover:shadow-2xl hover:shadow-black/50"
                                    >
                                        <div className="space-y-8">
                                            <div className="flex items-center justify-between">
                                                <span className="px-5 py-2 bg-coffee border border-honeydew/10 text-grape text-[10px] font-black uppercase tracking-[0.3em] rounded-full italic">
                                                    {script.platform}
                                                </span>
                                                <div className="w-2.5 h-2.5 rounded-full bg-grape/20 group-hover:bg-grape transition-colors shadow-[0_0_10px_rgba(155,40,123,0)] group-hover:shadow-[0_0_15px_rgba(155,40,123,0.8)]" />
                                            </div>
                                            <h3 className="text-2xl font-black tracking-tighter text-white group-hover:text-grape transition-colors line-clamp-2 leading-tight uppercase italic duration-300">
                                                {script.title}
                                            </h3>
                                        </div>
                                        <div className="pt-10 mt-10 border-t border-honeydew/5 flex items-center justify-between">
                                            <div className="flex items-center gap-3 text-honeydew/20 text-[10px] font-black uppercase tracking-[0.3em] italic">
                                                <Clock className="w-3.5 h-3.5" />
                                                {new Date(script.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </div>
                                            <ChevronRight className="w-6 h-6 text-honeydew/20 group-hover:text-white transition-all transform group-hover:translate-x-2" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="py-56 bento-card bg-transparent border-dashed border-2 border-honeydew/10 text-center flex flex-col items-center justify-center space-y-8">
                                <div className="w-32 h-32 bg-midnight rounded-[48px] flex items-center justify-center border border-honeydew/10 relative overflow-hidden group">
                                    <FileText className="w-14 h-14 text-honeydew/10 group-hover:text-grape transition-colors" />
                                    <div className="absolute inset-0 bg-grape/5 animate-pulse" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-3xl font-black uppercase italic tracking-tighter">Reservoir Offline</h3>
                                    <p className="text-honeydew/40 max-w-sm font-medium italic leading-relaxed">No data detected in the current sector. Initialize a new production sequence to populate the foundry.</p>
                                </div>
                                <Link href="/editor" className="outline-button !px-10 !py-4 text-xs font-black uppercase tracking-widest italic border-grape/40 text-grape hover:bg-grape hover:text-honeydew">
                                    Start First Sequence
                                </Link>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}
