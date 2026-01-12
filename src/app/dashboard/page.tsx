import { createClient } from "@/lib/supabase/server";
import { Plus, Video, Layout, FileText, Calendar, ArrowRight, User, LogOut, Search, Settings, Sparkles, Zap } from "lucide-react";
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
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
            {/* Sidebar-like Header or Top Nav */}
            <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Link href="/dashboard" className="text-xl font-bold tracking-tighter flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-500/20">
                                <Layout className="w-4 h-4 text-white" />
                            </div>
                            <span>Script<span className="text-indigo-400 font-black">GO</span></span>
                        </Link>
                        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
                            <Link href="#library" className="text-slate-100 italic font-bold text-xs uppercase tracking-widest">Library</Link>
                            <Link href="/calendar" className="hover:text-slate-100 transition-colors italic text-xs uppercase tracking-widest">Calendar</Link>
                            <Link href="#templates" className="hover:text-slate-100 transition-colors italic text-xs uppercase tracking-widest">Templates</Link>
                            <Link href="#analytics" className="hover:text-slate-100 transition-colors italic text-xs uppercase tracking-widest">Analytics</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-slate-900/50 rounded-full border border-slate-800">
                            <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                                <User className="w-3 h-3 text-indigo-400" />
                            </div>
                            <span className="text-xs font-semibold text-slate-300 truncate max-w-[120px]">{user.email}</span>
                        </div>
                        <form action={signOut}>
                            <button className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-red-400 hover:bg-red-400/10 hover:border-red-400/30 transition-all shadow-sm">
                                <LogOut className="w-4.5 h-4.5" />
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-12 space-y-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent italic">
                            Welcome back,
                        </h1>
                        <p className="text-slate-400 text-lg italic">You have {scripts?.length || 0} scripts in your collection.</p>
                    </div>
                    <Link
                        href="/editor"
                        className="w-full md:w-auto bg-indigo-600 text-white font-bold py-3.5 px-8 rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-500 transition-all active:scale-[0.98] shadow-2xl shadow-indigo-600/20 group"
                    >
                        <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                        Create New Script
                    </Link>
                </div>

                {/* Library Section */}
                <div id="library" className="pt-8 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h2 className="text-xl font-black italic tracking-tight flex items-center gap-2">
                            <div className="w-1.5 h-6 bg-indigo-500 rounded-full" /> Personal Library
                        </h2>
                        <div className="flex gap-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Search scripts..."
                                    className="bg-slate-900/50 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-indigo-500 outline-none w-full md:w-64"
                                />
                            </div>
                        </div>
                    </div>

                    {scripts && scripts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {scripts.map((script: any) => (
                                <Link
                                    key={script.id}
                                    href={`/editor?id=${script.id}`}
                                    className="group relative overflow-hidden glass border border-slate-800 rounded-[32px] p-6 hover:border-indigo-500/50 transition-all hover:bg-slate-900/40"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest rounded-full italic">
                                            {script.platform}
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                                            {new Date(script.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-black italic tracking-tight line-clamp-2 mb-4 group-hover:text-indigo-400 transition-colors">
                                        {script.title}
                                    </h3>
                                    <div className="flex items-center gap-4 py-4 border-t border-slate-800/50">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Script</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 glass border border-dashed border-slate-800 rounded-[40px] bg-slate-900/10">
                            <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-slate-800">
                                <Layout className="w-10 h-10 text-slate-700" />
                            </div>
                            <h3 className="text-xl font-black italic tracking-tight text-white mb-2">No scripts found</h3>
                            <p className="text-slate-500 italic max-w-sm mx-auto">Your creative archive is empty. Start crafting your next masterpiece above.</p>
                        </div>
                    )}
                </div>

                {/* Templates Section Placeholder */}
                <div id="templates" className="mt-32 pt-10 border-t border-slate-800 space-y-8">
                    <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                        <div className="w-2 h-8 bg-emerald-500 rounded-full" /> Pro Templates
                        <span className="text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 tracking-[0.2em] ml-2">Premium Only</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-not-allowed">
                        {["Storyteller", "Expert Explainer", "Viral Hook", "Sale closer"].map((t, i) => (
                            <div key={i} className="glass border border-slate-800 rounded-[32px] p-6 space-y-4">
                                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800 text-emerald-500">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <h4 className="font-extrabold italic">{t} v2.0</h4>
                                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-1/2" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Analytics Section Placeholder */}
                <div id="analytics" className="mt-32 pt-10 border-t border-slate-800 space-y-8 mb-40">
                    <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                        <div className="w-2 h-8 bg-amber-500 rounded-full" /> Content Analytics
                        <span className="text-[10px] font-black uppercase bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full border border-amber-500/20 tracking-[0.2em] ml-2">Early Access</span>
                    </h2>
                    <div className="glass border border-slate-800 rounded-[40px] p-12 text-center bg-slate-900/20">
                        <div className="flex items-center justify-center gap-4 mb-4 text-amber-500">
                            <Zap className="w-8 h-8" />
                            <span className="text-4xl font-black italic tracking-tighter">-- %</span>
                        </div>
                        <p className="text-slate-500 italic font-medium">Connect your channels to start tracking script performance and viral probability.</p>
                        <button className="mt-8 px-8 py-3 bg-amber-600/10 border border-amber-500/20 text-amber-500 font-black uppercase text-[10px] tracking-widest rounded-2xl hover:bg-amber-500 hover:text-white transition-all italic">Connect Channels</button>
                    </div>
                </div>
            </main>
        </div >
    );
}
