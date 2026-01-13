import { createClient } from "@/lib/supabase/server";
import { Plus, Layout, FileText, Calendar, LogOut, Search, Sparkles, Zap, Globe, Clock, ChevronRight, User, Settings, CreditCard, Layers } from "lucide-react";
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
        <div className="min-h-screen bg-black text-white flex font-sans">
            {/* Minimalist Sidebar */}
            <aside className="w-72 border-r border-white/5 bg-[#050505] flex flex-col fixed inset-y-0 hidden lg:flex">
                <div className="p-10">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-black tracking-tighter">One<span className="text-primary">Script</span></span>
                    </Link>
                </div>

                <nav className="flex-1 px-6 space-y-2 mt-4">
                    <p className="px-4 text-[10px] font-bold text-muted uppercase tracking-[0.2em] mb-6">Control Center</p>
                    {[
                        { icon: <Layers className="w-5 h-5" />, label: "Library", href: "#library" },
                        { icon: <Calendar className="w-5 h-5" />, label: "Strategy", href: "/calendar" },
                        { icon: <Zap className="w-5 h-5" />, label: "Engine Ads", href: "#ads" },
                        { icon: <Settings className="w-5 h-5" />, label: "Preferences", href: "#settings" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-4 px-4 py-3 rounded-2xl border border-transparent hover:border-white/5 hover:bg-white/[0.03] transition-all font-semibold text-sm text-muted hover:text-white group"
                        >
                            <span className="group-hover:text-primary transition-colors">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-8">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
                        <div className="space-y-2 text-center">
                            <p className="text-xs font-bold text-white">Full-Scale Access</p>
                            <p className="text-[10px] text-muted font-medium leading-relaxed">Unlock the multi-scene proprietary engine.</p>
                        </div>
                        <button className="w-full py-3 bg-white text-black text-xs font-bold rounded-full hover:bg-slate-200 transition-all shadow-xl shadow-white/5">Upgrade Now</button>
                    </div>
                </div>
            </aside>

            {/* Main Surface */}
            <main className="flex-1 lg:ml-72 flex flex-col">
                {/* Global Header */}
                <header className="h-24 sticky top-0 z-40 flex items-center justify-between px-12 bg-black/50 backdrop-blur-xl border-b border-white/5">
                    <div className="flex items-center gap-6">
                        <h2 className="text-sm font-bold tracking-tight text-white">Project Archive</h2>
                        <div className="h-4 w-px bg-white/10" />
                        <div className="flex items-center gap-2 text-muted">
                            <Clock className="w-3.5 h-3.5" />
                            <span className="text-xs font-bold uppercase tracking-widest">Last Synced 2m ago</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Find project..."
                                className="bg-white/5 border border-white/10 rounded-full pl-11 pr-5 py-2 text-xs font-bold focus:ring-1 focus:ring-primary/50 outline-none w-48 transition-all"
                            />
                        </div>
                        <div className="flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5">
                            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                                <User className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-xs font-bold text-slate-300 truncate max-w-[120px]">{user.email?.split('@')[0]}</span>
                        </div>
                        <form action={signOut}>
                            <button className="p-2.5 rounded-full border border-white/10 bg-white/5 text-muted hover:text-red-500 transition-all">
                                <LogOut className="w-4.5 h-4.5" />
                            </button>
                        </form>
                    </div>
                </header>

                <div className="p-12 space-y-16 max-w-7xl w-full mx-auto">
                    {/* Welcome Section */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 py-16 px-12 bento-card border-none bg-gradient-to-br from-white/10 to-transparent relative overflow-hidden">
                        {/* Glow effect */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />

                        <div className="space-y-4 text-center md:text-left">
                            <h1 className="text-5xl font-extrabold tracking-tighter">Your Workspace.</h1>
                            <p className="text-muted text-xl font-medium">Continue architecting your next high-retention campaign.</p>
                        </div>
                        <Link
                            href="/editor"
                            className="primary-button text-lg !px-10 !py-5 shadow-2xl shadow-primary/20 flex items-center gap-3"
                        >
                            <Plus className="w-5 h-5" />
                            Initialize Project
                        </Link>
                    </div>

                    {/* Content Archive */}
                    <section id="library" className="space-y-10">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-8 bg-primary rounded-full shadow-[0_0_15px_rgba(46,114,231,0.5)]" />
                                <h2 className="text-4xl font-extrabold tracking-tight">Reservoir</h2>
                            </div>
                            <button className="text-xs font-bold text-muted hover:text-primary transition-colors underline decoration-primary/20 hover:decoration-primary underline-offset-8">Browse All Archives</button>
                        </div>

                        {scripts && scripts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {scripts.map((script: any) => (
                                    <Link
                                        key={script.id}
                                        href={`/editor?id=${script.id}`}
                                        className="group bento-card flex flex-col justify-between min-h-[220px] hover:-translate-y-2"
                                    >
                                        <div className="space-y-6">
                                            <div className="flex items-center justify-between">
                                                <span className="px-4 py-1.5 bg-black border border-white/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">
                                                    {script.platform}
                                                </span>
                                                <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                                            </div>
                                            <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                                                {script.title}
                                            </h3>
                                        </div>
                                        <div className="pt-8 mt-8 border-t border-white/5 flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-muted text-[10px] font-bold uppercase tracking-widest">
                                                <Clock className="w-3 h-3" />
                                                {new Date(script.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </div>
                                            <ChevronRight className="w-5 h-5 text-muted group-hover:text-white transition-all transform group-hover:translate-x-1" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="py-40 bento-card bg-transparent border-dashed border-2 border-white/10 text-center flex flex-col items-center justify-center">
                                <div className="w-20 h-20 bg-white/5 rounded-[24px] flex items-center justify-center mb-8 border border-white/5">
                                    <FileText className="w-10 h-10 text-muted opacity-20" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">Reservoir Empty</h3>
                                <p className="text-muted max-w-sm font-medium">Your creative repository is ready for its first high-retention narrative. Start by initializing a new project.</p>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}
