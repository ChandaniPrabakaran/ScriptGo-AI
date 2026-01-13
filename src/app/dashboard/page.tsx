import { createClient } from "@/lib/supabase/server";
import {
    Plus, Layout, FileText, Calendar, LogOut, Search, Sparkles, Zap,
    Globe, Clock, ChevronRight, User, Settings, CreditCard, Layers,
    PencilLine, Terminal, Filter, MoreVertical, Archive, Activity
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
        <div className="min-h-screen bg-coffee text-honeydew flex font-sans selection:bg-mint/30">
            {/* Structured Sidebar */}
            <aside className="w-64 border-r border-honeydew/5 bg-[#0a0607] flex flex-col fixed inset-y-0 hidden lg:flex">
                <div className="p-8 border-b border-honeydew/5">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-grape rounded-lg flex items-center justify-center">
                            <PencilLine className="w-4 h-4 text-honeydew" />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-white uppercase italic">Script<span className="text-mint italic">Go</span></span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-2">
                    <p className="px-4 text-[10px] font-bold text-honeydew/20 uppercase tracking-widest mb-4">Operations</p>
                    {[
                        { icon: <Layers className="w-4 h-4" />, label: "Repository", href: "#library" },
                        { icon: <Calendar className="w-4 h-4" />, label: "Timeline", href: "/calendar" },
                        { icon: <Activity className="w-4 h-4" />, label: "Performance", href: "#" },
                        { icon: <Settings className="w-4 h-4" />, label: "Settings", href: "#" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/[0.03] transition-all text-sm text-honeydew/40 hover:text-white group"
                        >
                            <span className="group-hover:text-mint transition-colors">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-honeydew/5">
                    <div className="bg-midnight/20 border border-white/5 rounded-2xl p-6 space-y-4">
                        <p className="text-[10px] font-bold text-mint uppercase tracking-widest">Premium Active</p>
                        <p className="text-[11px] text-honeydew/40 leading-relaxed font-medium">Multi-node synthesis engine active.</p>
                    </div>
                </div>
            </aside>

            {/* Structured Main Surface */}
            <main className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/80 backdrop-blur-xl border-b border-honeydew/5">
                    <div className="flex items-center gap-6">
                        <h2 className="text-xs font-bold text-white uppercase tracking-widest italic">Dashboard</h2>
                        <div className="h-4 w-px bg-white/10" />
                        <div className="flex items-center gap-2 text-honeydew/20">
                            <Clock className="w-3.5 h-3.5" />
                            <span className="text-[10px] uppercase font-bold tracking-tighter">Last Sync: Just now</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative group hidden md:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-honeydew/20 group-focus-within:text-mint" />
                            <input
                                type="text"
                                placeholder="Search repository..."
                                className="bg-[#1c1214] border border-white/5 rounded-full pl-11 pr-6 py-2 text-xs focus:ring-1 focus:ring-mint/30 outline-none w-60 transition-all text-white font-medium"
                            />
                        </div>
                        <div className="flex items-center gap-3 pl-6 border-l border-white/5">
                            <div className="w-8 h-8 rounded-full bg-mint/10 flex items-center justify-center border border-mint/20">
                                <User className="w-4 h-4 text-mint" />
                            </div>
                            <form action={signOut}>
                                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-honeydew/40">
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </header>

                <div className="p-10 space-y-12 max-w-7xl w-full mx-auto">
                    {/* Hero Section: Organized View */}
                    <div className="grid grid-cols-12 gap-6">
                        <div className="col-span-12 lg:col-span-8 bg-midnight/10 border border-white/5 rounded-[32px] p-10 relative overflow-hidden flex flex-col justify-between">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-mint/5 blur-[100px] -z-10" />
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint/10 border border-mint/20 text-mint text-[9px] font-bold uppercase tracking-widest">
                                    <Sparkles className="w-3 h-3" /> Ready for Creation
                                </div>
                                <h1 className="text-3xl font-bold text-white uppercase italic tracking-tight">Streamline your <br /> <span className="text-mint">Production.</span></h1>
                                <p className="text-honeydew/40 text-sm max-w-sm leading-relaxed font-medium capitalize">Manage your scripts, timelines, and campaigns in one organized space.</p>
                            </div>
                            <Link href="/editor" className="mt-8 bg-grape text-honeydew px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-xl shadow-grape/10 hover:bg-mint hover:text-coffee transition-all inline-flex items-center gap-3 w-fit">
                                <Plus className="w-4 h-4" /> New Project
                            </Link>
                        </div>

                        <div className="col-span-12 lg:col-span-4 grid grid-rows-2 gap-6">
                            <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="w-10 h-10 rounded-xl bg-grape/10 flex items-center justify-center text-grape">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <span className="text-xl font-bold text-white italic">{scripts?.length || 0}</span>
                                </div>
                                <p className="text-[10px] font-bold text-honeydew/20 uppercase tracking-widest">Total Drafts</p>
                            </div>
                            <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="w-10 h-10 rounded-xl bg-mint/10 flex items-center justify-center text-mint">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <span className="text-xl font-bold text-white italic">{scripts?.filter(s => s.platform === 'Calendar').length || 0}</span>
                                </div>
                                <p className="text-[10px] font-bold text-honeydew/20 uppercase tracking-widest">Saved Timelines</p>
                            </div>
                        </div>
                    </div>

                    {/* Repository Section: Organized List */}
                    <div id="library" className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Archive className="w-4 h-4 text-mint" />
                                <h3 className="text-lg font-bold text-white uppercase italic tracking-tight">Recent Archives</h3>
                            </div>
                            <button className="flex items-center gap-2 text-[10px] font-bold text-honeydew/20 hover:text-mint uppercase tracking-widest transition-colors">
                                <Filter className="w-3.5 h-3.5" /> Filter
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {scripts?.map((script) => (
                                <Link
                                    key={script.id}
                                    href={script.platform === "Calendar" ? `/calendar` : `/editor?id=${script.id}`}
                                    className="group relative bg-[#110a0c] border border-white/5 rounded-3xl p-6 hover:border-mint/30 transition-all hover:bg-white/[0.02] flex flex-col justify-between h-[180px]"
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="px-2.5 py-1 rounded-lg bg-mint/5 border border-mint/10 text-[8px] font-bold text-mint uppercase tracking-widest italic">{script.platform}</div>
                                            <div className="p-1 hover:bg-white/5 rounded-md text-honeydew/10 group-hover:text-honeydew/30 transition-colors">
                                                <MoreVertical className="w-3.5 h-3.5" />
                                            </div>
                                        </div>
                                        <h4 className="font-bold text-sm text-white uppercase italic group-hover:text-mint transition-colors leading-snug line-clamp-2">{script.title}</h4>
                                    </div>
                                    <div className="flex items-center gap-3 pt-4 border-t border-white/5 text-[9px] font-bold text-honeydew/10 uppercase tracking-widest italic">
                                        <Clock className="w-3 h-3" />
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
