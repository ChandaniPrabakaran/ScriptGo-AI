import { createClient } from "@/lib/supabase/server";
import { Plus, Layout, FileText, Calendar, LogOut, Search, Sparkles, Zap, Globe, Clock, ChevronRight, User } from "lucide-react";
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
        <div className="min-h-screen bg-prussian text-slate-100 flex">
            {/* Standard SaaS Sidebar */}
            <aside className="w-64 border-r border-dusk/20 bg-space/20 flex flex-col fixed inset-y-0 hidden lg:flex">
                <div className="p-8 pb-10">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-teal rounded-lg flex items-center justify-center">
                            <Layout className="w-5 h-5 text-prussian" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Script<span className="text-teal">Go</span></span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Workspace</p>
                    {[
                        { icon: <FileText className="w-4 h-4" />, label: "Library", href: "#library" },
                        { icon: <Calendar className="w-4 h-4" />, label: "Calendar", href: "/calendar" },
                        { icon: <Sparkles className="w-4 h-4" />, label: "Templates", href: "#templates" },
                        { icon: <Zap className="w-4 h-4" />, label: "Analytics", href: "#analytics" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-space/40 transition-all font-medium text-sm text-slate-400 hover:text-white group"
                        >
                            <span className="group-hover:text-teal transition-colors">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 mt-auto">
                    <div className="bg-space/40 border border-dusk/20 p-4 rounded-2xl space-y-3">
                        <div className="flex items-center gap-2 text-ice">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Pro Plan</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Unlimited generations & high-retention analysis engine.</p>
                        <button className="w-full py-2 bg-teal/20 text-teal text-[10px] font-bold uppercase tracking-widest rounded-lg border border-teal/30 hover:bg-teal hover:text-prussian transition-all">Upgrade</button>
                    </div>
                </div>
            </aside>

            {/* Main Area */}
            <main className="flex-1 lg:ml-64 flex flex-col">
                {/* Header */}
                <header className="h-20 border-b border-dusk/20 bg-prussian/50 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-10">
                    <div className="flex items-center gap-4">
                        <h2 className="text-sm font-bold text-slate-300">Creator Hub</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-space/40 border border-dusk/20">
                            <User className="w-3.5 h-3.5 text-teal" />
                            <span className="text-xs font-medium text-slate-300">{user.email?.split('@')[0]}</span>
                        </div>
                        <form action={signOut}>
                            <button className="p-2 rounded-xl bg-space/40 border border-dusk/20 text-slate-500 hover:text-red-400 transition-all">
                                <LogOut className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </header>

                <div className="p-10 space-y-12 max-w-7xl w-full mx-auto">
                    {/* Hero CTA */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-10 bg-gradient-to-br from-space/30 to-prussian rounded-[40px] border border-dusk/20 shadow-xl">
                        <div className="space-y-2">
                            <h1 className="text-4xl font-extrabold tracking-tight">Welcome Back.</h1>
                            <p className="text-slate-400 font-medium">You have {scripts?.length || 0} scripts archived in your creative reservoir.</p>
                        </div>
                        <Link
                            href="/editor"
                            className="px-8 py-4 bg-teal text-prussian font-bold rounded-2xl flex items-center gap-3 hover:bg-ice transition-all shadow-xl shadow-teal/5 group"
                        >
                            <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                            New Script Project
                        </Link>
                    </div>

                    {/* Library */}
                    <section id="library" className="space-y-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-6 bg-teal rounded-full" />
                                <h2 className="text-2xl font-bold tracking-tight">Content Library</h2>
                            </div>
                        </div>

                        {scripts && scripts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {scripts.map((script: any) => (
                                    <Link
                                        key={script.id}
                                        href={`/editor?id=${script.id}`}
                                        className="group p-8 bg-space/20 border border-dusk/10 rounded-[32px] hover:border-teal/30 hover:bg-space/30 transition-all flex flex-col justify-between min-h-[200px]"
                                    >
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <span className="px-3 py-1 bg-prussian border border-dusk/30 text-teal text-[10px] font-bold uppercase tracking-widest rounded-lg">
                                                    {script.platform}
                                                </span>
                                                <Clock className="w-3.5 h-3.5 text-slate-600" />
                                            </div>
                                            <h3 className="text-lg font-bold tracking-tight text-white line-clamp-2">
                                                {script.title}
                                            </h3>
                                        </div>
                                        <div className="pt-6 mt-6 border-t border-dusk/10 flex items-center justify-between">
                                            <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                                                {new Date(script.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                            </span>
                                            <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-teal group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="py-32 rounded-[40px] border-2 border-dashed border-dusk/20 bg-space/10 text-center">
                                <FileText className="w-12 h-12 text-slate-600 mx-auto mb-6 opacity-20" />
                                <h3 className="text-xl font-bold mb-2 text-white">Your reservoir is empty</h3>
                                <p className="text-slate-500 max-w-xs mx-auto text-sm">Initialize the AI engine with a new script project to start your collection.</p>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}
