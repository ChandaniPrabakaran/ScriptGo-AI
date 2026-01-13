"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import { Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles, Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search } from "lucide-react";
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
            console.error(error);
            alert("Generation failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-prussian text-slate-100 flex overflow-hidden font-sans selection:bg-teal/30">
            {/* Minimalist Pro Sidebar */}
            <aside className="w-[400px] border-r border-dusk/20 bg-space/10 backdrop-blur-3xl flex flex-col z-40 h-screen overflow-y-auto custom-scrollbar">
                <div className="p-8 border-b border-dusk/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="w-10 h-10 bg-space border border-dusk/30 rounded-xl flex items-center justify-center hover:border-teal/50 transition-all shadow-lg">
                            <ArrowLeft className="w-5 h-5 text-slate-400" />
                        </Link>
                        <span className="text-xl font-black tracking-tighter uppercase italic">
                            Script<span className="text-teal">Go</span>
                        </span>
                    </div>
                </div>

                <div className="flex-1 p-8 space-y-10">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-teal">
                            <CalendarIcon className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Strategy Timeline</span>
                        </div>
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1 italic">Core Campaign Topic</label>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. 30 Days of SaaS growth hacks..."
                                    className="w-full bg-space/20 border border-dusk/20 rounded-[24px] p-6 text-sm font-medium focus:ring-2 focus:ring-teal/30 outline-none min-h-[140px] resize-none transition-all placeholder:text-slate-700 leading-relaxed shadow-inner focus:border-teal/50"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Intensity</label>
                                    <select
                                        value={days}
                                        onChange={(e) => setDays(Number(e.target.value))}
                                        className="w-full bg-space/20 border border-dusk/20 rounded-xl px-4 py-2.5 text-[11px] font-bold focus:ring-1 focus:ring-teal/30 outline-none appearance-none cursor-pointer"
                                    >
                                        <option value={7}>7 Day Sprint</option>
                                        <option value={14}>14 Day Wave</option>
                                        <option value={30}>30 Day Domination</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Vibe</label>
                                    <select
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        className="w-full bg-space/20 border border-dusk/20 rounded-xl px-4 py-2.5 text-[11px] font-bold focus:ring-1 focus:ring-teal/30 outline-none appearance-none cursor-pointer"
                                    >
                                        {["Professional", "Educational", "Funny", "Epic"].map(t => <option key={t} className="bg-prussian">{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-teal text-prussian font-black uppercase tracking-widest text-xs py-5 rounded-[24px] flex items-center justify-center gap-3 transition-all hover:bg-ice shadow-2xl shadow-teal/10 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Command className="w-4 h-4" /> Batch Sequence</>}
                            </button>
                        </form>
                    </section>

                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Archive</span>
                        </div>
                        <div className="space-y-3">
                            {calendars.map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => {
                                        setSelectedCalendar(cal.content);
                                        setSelectedCalendarId(cal.id);
                                        setSelectedDay(null);
                                    }}
                                    className={`w-full text-left p-6 rounded-[28px] border transition-all ${selectedCalendarId === cal.id ? 'bg-teal/10 border-teal/40' : 'bg-space/20 border-dusk/10 hover:border-dusk/30'}`}
                                >
                                    <p className={`text-[9px] font-black uppercase tracking-widest mb-1 ${selectedCalendarId === cal.id ? 'text-teal' : 'text-slate-500'}`}>{cal.title.split(':')[0]}</p>
                                    <p className="font-bold text-sm truncate tracking-tight text-white">{cal.title.split(':')[1] || cal.title}</p>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </aside>

            {/* Main Surface - Calendar Visualizer */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#070b19]">
                <header className="h-20 border-b border-dusk/10 px-10 flex justify-between items-center bg-prussian/30 backdrop-blur-2xl z-10 sticky top-0">
                    <div className="flex items-center gap-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-teal shadow-[0_0_12px_#5BC0BE]" />
                        <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Project Stage: Strategy Mapping</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    {selectedCalendar ? (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-7xl mx-auto space-y-12"
                        >
                            <div className="flex items-center justify-between glass-panel p-10 rounded-[48px] border-dusk/10">
                                <div className="space-y-2">
                                    <h3 className="text-4xl font-black italic tracking-tight text-white">{selectedCalendar.length}-DAY WAVE</h3>
                                    <p className="text-slate-500 text-sm font-medium italic">Select a node to review the narrative blueprint.</p>
                                </div>
                                <div className="flex gap-4">
                                    <button className="px-8 py-3 bg-space border border-dusk/30 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-teal/50 transition-all">Bulk Export</button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 pb-20">
                                {selectedCalendar.map((day, idx) => (
                                    <motion.button
                                        key={idx}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        onClick={() => setSelectedDay(day)}
                                        className={`group relative aspect-[3/4] p-6 rounded-[32px] border transition-all flex flex-col items-center justify-center text-center gap-4 overflow-hidden ${selectedDay?.day === day.day ? 'bg-white border-white shadow-[0_32px_80px_rgba(255,255,255,0.1)] z-10' : 'bg-space/20 border-dusk/10 hover:border-teal/30'}`}
                                    >
                                        <div className={`text-[10px] font-black uppercase tracking-widest ${selectedDay?.day === day.day ? 'text-prussian' : 'text-slate-600 group-hover:text-teal'}`}>NODE {day.day}</div>
                                        <div className={`font-black italic text-xs leading-snug line-clamp-3 ${selectedDay?.day === day.day ? 'text-prussian' : 'text-slate-300'}`}>{day.title}</div>
                                        <div className={`w-8 h-1 rounded-full ${selectedDay?.day === day.day ? 'bg-prussian/20' : 'bg-teal/20'}`} />
                                    </motion.button>
                                ))}
                            </div>

                            {/* Node Preview Modal */}
                            <AnimatePresence>
                                {selectedDay && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-prussian/90 backdrop-blur-sm"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.9, y: 20 }}
                                            animate={{ scale: 1, y: 0 }}
                                            className="glass-panel border-dusk/20 w-full max-w-5xl max-h-[85vh] overflow-hidden rounded-[56px] shadow-[0_60px_120px_rgba(0,0,0,0.6)] flex flex-col"
                                        >
                                            <div className="p-10 border-b border-dusk/10 flex items-center justify-between bg-space/20">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-16 h-16 bg-teal rounded-3xl flex items-center justify-center text-prussian shadow-2xl shadow-teal/20">
                                                        <span className="font-black italic text-2xl">{selectedDay.day}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-2xl font-black italic tracking-tight uppercase">{selectedDay.title}</h4>
                                                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em] italic mt-1">Narrative Node Blueprint</p>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSelectedDay(null)} className="p-4 hover:bg-space/40 rounded-full transition-all text-slate-500 hover:text-white">
                                                    <Plus className="w-8 h-8 rotate-45" />
                                                </button>
                                            </div>

                                            <div className="flex-1 overflow-y-auto p-12 space-y-8 custom-scrollbar bg-[#090e1d]">
                                                <div className="grid grid-cols-2 divide-x divide-dusk/10 border border-dusk/10 rounded-[40px] overflow-hidden">
                                                    <div className="bg-prussian/30 p-10 space-y-6">
                                                        <div className="text-[10px] font-black text-teal uppercase tracking-widest italic border-b border-teal/10 pb-4">A: Visual Vectors</div>
                                                        {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-slate-400 font-medium leading-relaxed italic">{s.visual}</p>)}
                                                    </div>
                                                    <div className="bg-prussian/50 p-10 space-y-6">
                                                        <div className="text-[10px] font-black text-ice uppercase tracking-widest italic border-b border-ice/10 pb-4">B: Audio Harmonics</div>
                                                        {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-white font-bold leading-relaxed">{s.audio}</p>)}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-10 border-t border-dusk/10 bg-prussian/40 flex justify-end gap-6">
                                                <button onClick={() => { navigator.clipboard.writeText(selectedDay.script.map(s => `V: ${s.visual}\nA: ${s.audio}`).join('\n\n')); alert("Blueprint copied."); }} className="px-8 py-3 rounded-2xl border border-dusk/30 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">Export Node</button>
                                                <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="px-10 py-3 rounded-2xl bg-white text-prussian text-[10px] font-black uppercase tracking-widest hover:bg-teal transition-all shadow-xl shadow-white/5">Ingest to Workspace</button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-12">
                            <div className="relative">
                                <div className="absolute inset-0 bg-teal/10 blur-[140px] rounded-full scale-150 animate-pulse" />
                                <div className="w-48 h-48 rounded-[72px] bg-space/20 border border-dusk/20 flex items-center justify-center shadow-2xl relative z-10">
                                    <CalendarIcon className="w-20 h-20 text-teal/30 animate-pulse" />
                                </div>
                            </div>
                            <div className="space-y-6 max-w-xl">
                                <h3 className="text-4xl font-black italic tracking-tighter text-white uppercase">Strategy <span className="text-teal">Dormant</span></h3>
                                <p className="text-slate-500 text-lg font-medium italic leading-relaxed">
                                    Initialize the batch engine on the left to synthesize a multi-node narrative sequence.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
