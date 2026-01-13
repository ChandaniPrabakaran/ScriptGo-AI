"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import { Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles, Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search, X, Layers, Target, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

interface CalendarDay {
    day: number;
    title: string;
    script: { visual: string; audio: string }[];
}

export default function CalendarPage() {
    const [topic, setTopic] = useState("");
    const [tone, setTone] = useState("Professional");
    const [days, setDays] = useState(7);
    const [language, setLanguage] = useState("English");
    const [platform, setPlatform] = useState("Instagram Reels");

    const [loading, setLoading] = useState(false);
    const [calendars, setCalendars] = useState<any[]>([]);
    const [selectedCalendar, setSelectedCalendar] = useState<CalendarDay[] | null>(null);
    const [selectedCalendarId, setSelectedCalendarId] = useState<string | null>(null);
    const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);

    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        fetchCalendars();
    }, []);

    const fetchCalendars = async () => {
        const { data } = await supabase
            .from("scripts")
            .select("*")
            .eq("platform", "Calendar")
            .order("created_at", { ascending: false });

        if (data) setCalendars(data);
    };

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await generateCalendar({ topic, tone, platform, language, days });
            setSelectedCalendar(result.content);
            setSelectedCalendarId(result.id);
            fetchCalendars();
        } catch (error) {
            alert("Generation payload failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex overflow-hidden font-sans">
            {/* Control Sidebar */}
            <aside className="w-[400px] border-r border-white/5 bg-[#050505] flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-10 border-b border-white/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center transition-all group-hover:bg-primary">
                            <ChevronLeft className="w-5 h-5 text-primary group-hover:text-white" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase">One<span className="text-primary">Strategy</span></span>
                    </Link>
                </div>

                <div className="p-10 space-y-12 flex-1">
                    <section className="space-y-6">
                        <div className="flex items-center gap-3 text-primary">
                            <CalendarIcon className="w-5 h-5" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Campaign Pipeline</span>
                        </div>
                        <form onSubmit={handleGenerate} className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] ml-1">Strategy Theme</label>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. 30 Days of High-Retention SaaS Hooks..."
                                    className="w-full bg-white/[0.03] border border-white/10 rounded-3xl p-6 text-sm font-medium focus:ring-1 focus:ring-primary/50 outline-none min-h-[160px] resize-none transition-all placeholder:text-muted/40 leading-relaxed"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] ml-1">Duration</label>
                                    <select
                                        value={days}
                                        onChange={(e) => setDays(Number(e.target.value))}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-3.5 text-xs font-bold focus:ring-1 focus:ring-primary/50 outline-none cursor-pointer hover:bg-white/[0.05] transition-all"
                                    >
                                        <option value={7}>7 Days (Wave)</option>
                                        <option value={14}>14 Days (Flood)</option>
                                        <option value={30}>30 Days (Impact)</option>
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] ml-1">Vibe</label>
                                    <select
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-3.5 text-xs font-bold focus:ring-1 focus:ring-primary/50 outline-none"
                                    >
                                        {["Professional", "Educational", "Funny", "Epic"].map(t => <option key={t} className="bg-black">{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="primary-button w-full flex items-center justify-center gap-3 !py-5 shadow-2xl shadow-primary/20 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Sparkles className="w-5 h-5" /> Ingest Sequence</>}
                            </button>
                        </form>
                    </section>

                    <section className="space-y-6 pt-6 border-t border-white/5">
                        <label className="text-[10px] font-bold text-muted uppercase tracking-[0.3em] ml-1">Archive</label>
                        <div className="space-y-3">
                            {calendars.map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => { setSelectedCalendar(cal.content); setSelectedCalendarId(cal.id); setSelectedDay(null); }}
                                    className={`w-full text-left p-6 rounded-[28px] border transition-all ${selectedCalendarId === cal.id ? 'bg-primary/10 border-primary/40' : 'bg-white/[0.02] border-white/10 hover:border-white/20'}`}
                                >
                                    <p className="font-bold text-sm truncate text-white uppercase tracking-tight">{cal.title.split(':')[1] || cal.title}</p>
                                    <p className={`text-[9px] font-bold uppercase tracking-[0.2em] mt-2 ${selectedCalendarId === cal.id ? 'text-primary' : 'text-muted'}`}>{selectedCalendarId === cal.id ? 'Selected Pattern' : 'View Strategy'}</p>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </aside>

            {/* Strategy Surface */}
            <main className="flex-1 flex flex-col bg-[#020202] overflow-hidden">
                <header className="h-24 sticky top-0 z-40 flex items-center justify-between px-12 bg-black/50 backdrop-blur-2xl border-b border-white/5 shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_#2E72E7]" />
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted">Workspace Mode: Multi-Node Mapping</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    {selectedCalendar ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-7xl mx-auto space-y-12 pb-60"
                        >
                            <div className="bento-card bg-white/[0.03] p-12 flex justify-between items-center border-none">
                                <div className="space-y-3">
                                    <h3 className="text-5xl font-black tracking-tighter text-white uppercase">{selectedCalendar.length}-NODE FLOW</h3>
                                    <p className="text-muted text-lg font-medium italic">Architectural blueprint for consistent high-performance content.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
                                {selectedCalendar.map((day, idx) => (
                                    <motion.button
                                        key={idx}
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        onClick={() => setSelectedDay(day)}
                                        className={`p-8 aspect-[4/5] rounded-[36px] border transition-all flex flex-col items-center justify-center text-center gap-6 relative overflow-hidden ${selectedDay?.day === day.day ? 'bg-white border-white shadow-[0_40px_100px_rgba(255,255,255,0.15)] z-10' : 'bg-white/[0.03] border-white/10 hover:border-primary/50 hover:bg-white/[0.05]'}`}
                                    >
                                        <div className={`text-[10px] font-black uppercase tracking-[0.3em] ${selectedDay?.day === day.day ? 'text-black' : 'text-muted'}`}>Node {day.day}</div>
                                        <div className={`font-black italic text-xs leading-snug line-clamp-4 ${selectedDay?.day === day.day ? 'text-black' : 'text-slate-100'}`}>{day.title}</div>
                                        <div className={`w-8 h-1 rounded-full ${selectedDay?.day === day.day ? 'bg-black/20' : 'bg-primary/20'}`} />
                                    </motion.button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {selectedDay && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/95 backdrop-blur-sm"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.95, y: 40 }}
                                            animate={{ scale: 1, y: 0 }}
                                            className="bento-card border-white/10 w-full max-w-6xl max-h-[85vh] overflow-hidden rounded-[64px] shadow-[0_100px_150px_rgba(0,0,0,0.8)] flex flex-col bg-[#080808] p-0"
                                        >
                                            <div className="p-12 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                                                <div className="flex items-center gap-8">
                                                    <div className="w-20 h-20 bg-primary rounded-[32px] flex items-center justify-center text-white shadow-2xl shadow-primary/20">
                                                        <span className="font-black italic text-3xl">{selectedDay.day}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-3xl font-black italic tracking-tighter uppercase text-white">{selectedDay.title}</h4>
                                                        <p className="text-[10px] font-bold text-muted uppercase tracking-[0.4em] mt-2">Narrative Blueprint Module</p>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSelectedDay(null)} className="p-5 hover:bg-white/5 rounded-full transition-all text-muted hover:text-white">
                                                    <X className="w-10 h-10" />
                                                </button>
                                            </div>

                                            <div className="flex-1 overflow-y-auto p-12 space-y-10 custom-scrollbar bg-[#050505]">
                                                <div className="grid grid-cols-2 divide-x divide-white/5 border border-white/5 rounded-[48px] overflow-hidden shadow-2xl">
                                                    <div className="p-12 space-y-6">
                                                        <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6 border-b border-primary/10 pb-4">A: Visual Vectors</div>
                                                        {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-muted leading-relaxed italic font-medium">{s.visual}</p>)}
                                                    </div>
                                                    <div className="p-12 space-y-6 bg-white/[0.01]">
                                                        <div className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-6 border-b border-blue-400/10 pb-4">B: Audio Harmonics</div>
                                                        {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-white font-bold leading-relaxed">{s.audio}</p>)}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-12 border-t border-white/5 bg-black/40 flex justify-end gap-6">
                                                <button onClick={() => { navigator.clipboard.writeText(selectedDay.script.map(s => `V: ${s.visual}\nA: ${s.audio}`).join('\n\n')); alert("Module exported."); }} className="text-xs font-bold text-muted hover:text-white transition-colors px-6">Export Module</button>
                                                <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="bg-white text-black px-12 py-4 rounded-full font-bold text-xs hover:bg-slate-200 transition-all shadow-2xl shadow-white/5">Ingest to Workspace</button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="h-[70vh] flex flex-col items-center justify-center text-center space-y-12">
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full scale-150 animate-pulse" />
                                <div className="w-56 h-56 rounded-[80px] bg-white/[0.03] border border-white/10 flex items-center justify-center shadow-2xl relative z-10">
                                    <CalendarIcon className="w-24 h-24 text-primary opacity-20 animate-pulse" />
                                </div>
                            </div>
                            <div className="space-y-6 max-w-xl">
                                <h3 className="text-4xl font-black italic tracking-tighter text-white uppercase">Pipeline <span className="text-primary italic">Empty</span></h3>
                                <p className="text-muted text-xl font-medium leading-relaxed">Initialize the multi-node engine on the left to begin architectural strategy mapping.</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
