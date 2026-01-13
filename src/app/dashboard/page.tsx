import { createClient } from "@/lib/supabase/server";
import { Plus, Video, Layout, FileText, Calendar, ArrowRight, User, LogOut, Search, Settings, Sparkles, Zap, Globe, Clock, ChevronRight } from "lucide-react";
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
        <div className="min-h-screen bg-prussian text-slate-100 font-sans selection:bg-teal/30">
            {/* SaaS Sidebar / Shell Hybrid */}
            <div className="flex min-h-screen">
                {/* Sidebar */}
                <aside className="w-64 border-r border-dusk/20 bg-space/10 backdrop-blur-xl hidden lg:flex flex-col sticky top-0 h-screen overflow-y-auto custom-scrollbar">
                    <div className="p-8 border-b border-dusk/10">
                        <Link href="/dashboard" className="flex items-center gap-3 group">
                            <div className="w-9 h-9 bg-teal rounded-lg flex items-center justify-center shadow-lg shadow-teal/20 transition-transform group-hover:rotate-12">
                                <Layout className="w-5 h-5 text-prussian" />
                            </div>
                            <span className="text-xl font-black tracking-tighter uppercase">Script<span className="text-teal">Go</span></span>
                        </Link>
                    </div>

                    <nav className="flex-1 p-6 space-y-1">
                        <h4 className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-4 px-2">Workspace</h4>
                        {[
                            { icon: <FileText className="w-4 h-4" />, label: "Personal Library", href: "#library", active: true },
                            { icon: <Calendar className="w-4 h-4" />, label: "Content Calendar", href: "/calendar" },
                            { icon: <Sparkles className="w-4 h-4" />, label: "Pro Templates", href: "#templates" },
                            { icon: <Zap className="w-4 h-4" />, label: "Analytics", href: "#analytics" },
                        ].map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm tracking-tight ${item.active ? 'bg-teal/10 text-teal border border-teal/20' : 'text-slate-400 hover:text-white hover:bg-space/40'}`}
                            >
                                {item.icon} {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="p-6 mt-auto">
                        <div className="glass-panel p-4 rounded-2xl border border-teal/10 space-y-3">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-ice" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white">Scale Plan</span>
                            </div>
                            <p className="text-[10px] text-slate-500 font-medium">Capture 10x more reach with algorithmic AI optimization.</p>
                            <button className="w-full py-2 bg-teal/20 text-teal text-[10px] font-black uppercase tracking-widest rounded-lg border border-teal/30 hover:bg-teal hover:text-prussian transition-all">Upgrade Now</button>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 flex flex-col min-w-0">
                    {/* Header */}
                    <header className="h-20 border-b border-dusk/10 bg-prussian/50 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-10">
                        <div className="flex items-center gap-4 lg:hidden">
                            <div className="w-8 h-8 bg-teal rounded flex items-center justify-center">
                                <Layout className="w-4 h-4 text-prussian" />
                            </div>
                            <span className="text-lg font-black tracking-tight uppercase">Script<span className="text-teal">Go</span></span>
                        </div>

                        <div className="flex-1 max-w-xl mx-auto hidden md:block">
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-teal transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search library, templates, or analytics..."
                                    className="w-full bg-space/20 border border-dusk/20 rounded-full pl-12 pr-4 py-2.5 text-sm font-medium focus:ring-1 focus:ring-teal/30 outline-none placeholder:text-slate-600 transition-all focus:border-teal/50"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-dusk/20 bg-space/20">
                                <div className="w-6 h-6 rounded-full bg-teal/10 flex items-center justify-center border border-teal/20">
                                    <User className="w-3 h-3 text-teal" />
                                </div>
                                <span className="text-xs font-bold text-slate-300 truncate max-w-[120px]">{user.email}</span>
                            </div>
                            <form action={signOut}>
                                <button className="p-2.5 rounded-xl border border-dusk/20 bg-space/20 text-slate-500 hover:text-teal transition-all">
                                    <LogOut className="w-4.5 h-4.5" />
                                </button>
                            </form>
                        </div>
                    </header>

                    {/* Content Body */}
                    <div className="p-10 space-y-12">
                        {/* Welcome Hook */}
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 bg-gradient-to-br from-space/20 to-transparent p-10 rounded-[48px] border border-dusk/10">
                            <div className="space-y-3">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/5 border border-teal/10 text-teal text-[9px] font-black uppercase tracking-[0.2em]">Verified Creator</div>
                                <h1 className="text-5xl font-black tracking-tight leading-none italic">
                                    WORKSPACE:<span className="text-teal">ENGINE</span>
                                </h1>
                                <p className="text-slate-400 font-medium italic">Architecting {scripts?.length || 0} production-ready narratives.</p>
                            </div>
                            <Link
                                href="/editor"
                                className="px-10 py-5 bg-teal text-prussian font-black uppercase tracking-widest text-xs rounded-2xl flex items-center gap-3 hover:bg-ice transition-all shadow-2xl shadow-teal/10 group"
                            >
                                <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                                New Script Project
                            </Link>
                        </div>

                        {/* Script Library Grid */}
                        <section id="library" className="space-y-8">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h2 className="text-2xl font-black tracking-tight italic">Content Reservoir</h2>
                                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-600">
                                        <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> Recent Activity</span>
                                        <span className="flex items-center gap-1.5"><Globe className="w-3 h-3" /> All Platforms</span>
                                    </div>
                                </div>
                                <button className="text-xs font-bold text-teal hover:underline decoration-teal/30 underline-offset-4">View All Archive</button>
                            </div>

                            {scripts && scripts.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {scripts.map((script: any) => (
                                        <Link
                                            key={script.id}
                                            href={`/editor?id=${script.id}`}
                                            className="group glass-panel rounded-[32px] p-8 border-dusk/10 hover:border-teal/30 hover:bg-space/30 transition-all flex flex-col justify-between min-h-[220px]"
                                        >
                                            <div className="space-y-6">
                                                <div className="flex items-center justify-between">
                                                    <span className="px-3 py-1 bg-space/60 border border-dusk/30 text-teal text-[9px] font-black uppercase tracking-widest rounded-lg">
                                                        {script.platform}
                                                    </span>
                                                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-teal group-hover:translate-x-1 transition-all" />
                                                </div>
                                                <h3 className="text-xl font-bold tracking-tight line-clamp-2 text-slate-200 group-hover:text-white">
                                                    {script.title}
                                                </h3>
                                            </div>
                                            <div className="pt-6 mt-6 border-t border-dusk/10 flex items-center justify-between">
                                                <span className="text-[10px] font-bold text-slate-500 italic">CREATION: {new Date(script.created_at).toLocaleDateString()}</span>
                                                <div className="flex -space-x-2">
                                                    {[1, 2].map(i => <div key={i} className="w-5 h-5 rounded-full border border-prussian bg-space" />)}
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-32 rounded-[48px] border-2 border-dashed border-dusk/10 bg-space/5">
                                    <div className="w-20 h-20 bg-space/20 rounded-[32px] flex items-center justify-center mx-auto mb-8 border border-dusk/10">
                                        <FileText className="w-10 h-10 text-slate-600" />
                                    </div>
                                    <h3 className="text-2xl font-black italic mb-2">Workspace Empty</h3>
                                    <p className="text-slate-500 max-w-xs mx-auto text-sm font-medium">Capture your first AI-engineered script to populate your creative reservoir.</p>
                                </div>
                            )}
                        </section>

                        {/* Templates Row */}
                        <section id="templates" className="pt-20 border-t border-dusk/5 grid grid-cols-1 lg:grid-cols-3 gap-10">
                            <div className="lg:col-span-1 space-y-4">
                                <div className="w-12 h-12 bg-ice/10 border border-ice/20 rounded-2xl flex items-center justify-center text-ice"><Sparkles className="w-6 h-6" /></div>
                                <h2 className="text-3xl font-black tracking-tight italic">PRO <br /> TEMPLATES.</h2>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed italic">Engineered frameworks derived from high-retention viral content.</p>
                                <button className="text-xs font-black uppercase tracking-[0.2em] text-ice hover:text-white transition-colors">Request Access →</button>
                            </div>
                            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 opacity-30 pointer-events-none grayscale">
                                {["Storytelling Architecture", "Retention Optimizer", "AIDA Blueprint"].map((item, i) => (
                                    <div key={i} className="glass-panel p-8 rounded-[32px] border-dusk/20 space-y-4">
                                        <div className="h-1 w-12 bg-teal rounded-full" />
                                        <h4 className="font-bold text-lg">{item}</h4>
                                        <div className="space-y-2">
                                            <div className="h-2 w-full bg-space/40 rounded" />
                                            <div className="h-2 w-2/3 bg-space/40 rounded" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </main>
            </div>
        </div>
    );
}
