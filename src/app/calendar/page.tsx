"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles,
    Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search, X, Layers,
    Target, Zap, PencilLine, Terminal, BookOpen, Activity, Rocket, Cpu, Map,
    Boxes, Shield, Film, Hash, Briefcase, Star, MessageSquare
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

interface CalendarDay {
    day: number;
    title: string;
    script: { visual: string; audio: string }[];
}

const dayIcons = [
    <Film key="1" className="w-5 h-5" />,
    <Star key="2" className="w-5 h-5" />,
    <Zap key="3" className="w-5 h-5" />,
    <MessageSquare key="4" className="w-5 h-5" />,
    <Activity key="5" className="w-5 h-5" />,
    <Target key="6" className="w-5 h-5" />,
    <Cpu key="7" className="w-5 h-5" />
];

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
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex overflow-hidden font-sans selection:bg-mint/30">
            {/* Sidebar: Epoch Planner */}
            <aside className="w-[380px] border-r border-white/[0.03] bg-[#0a0607] flex flex-col shrink-0 relative">
                <div className="p-8 border-b border-white/[0.03] flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-9 h-9 bg-white/[0.03] border border-white/[0.08] rounded-xl flex items-center justify-center group-hover:bg-mint transition-all shadow-xl">
                            <ChevronLeft className="w-5 h-5 text-mint group-hover:text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">Epoch<span className="text-mint ml-1">Go</span></span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-12 pb-40">
                    <section className="space-y-6">
                        <div className="flex items-center gap-4 text-mint">
                            <div className="w-8 h-8 rounded-lg bg-mint/10 flex items-center justify-center">
                                <Map className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Strategy Core</span>
                        </div>
                        <form onSubmit={handleGenerate} className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Campaign Theme</label>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="Enter campaign concept..."
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 text-sm font-medium focus:border-mint/30 outline-none min-h-[140px] resize-none transition-all placeholder:text-white/5 italic text-white"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Duration</label>
                                    <select
                                        value={days}
                                        onChange={(e) => setDays(Number(e.target.value))}
                                        className="w-full bg-white/[0.02] border border-white/[0.08] rounded-xl px-4 py-4 text-[10px] font-black uppercase tracking-[0.3em] italic outline-none appearance-none cursor-pointer text-white"
                                    >
                                        <option value={7}>07 Days</option>
                                        <option value={14}>14 Days</option>
                                        <option value={30}>30 Days</option>
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Vibe</label>
                                    <select
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        className="w-full bg-white/[0.02] border border-white/[0.08] rounded-xl px-4 py-4 text-[10px] font-black uppercase tracking-[0.3em] italic outline-none appearance-none cursor-pointer text-white"
                                    >
                                        {["Professional", "Epic", "Funny"].map(t => <option key={t} className="bg-coffee text-white">{t.toUpperCase()}</option>)}
                                    </select>
                                </div>
                            </div>
                        </form>
                    </section>

                    <section className="space-y-8 pt-10 border-t border-white/[0.03]">
                        <div className="flex items-center gap-4 text-white/20">
                            <Layers className="w-4 h-4" />
                            <label className="text-[10px] font-black uppercase tracking-[0.4em]">Tactical Archives</label>
                        </div>
                        <div className="space-y-4">
                            {calendars.slice(0, 5).map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => { setSelectedCalendar(cal.content); setSelectedCalendarId(cal.id); setSelectedDay(null); }}
                                    className={`w-full text-left p-6 rounded-2xl border transition-all ${selectedCalendarId === cal.id ? 'bg-mint/5 border-mint/20' : 'bg-white/[0.02] border-white/5 hover:border-white/20'}`}
                                >
                                    <p className="font-black text-[11px] truncate text-white uppercase italic tracking-tighter">{cal.title.split(':')[1] || cal.title}</p>
                                    <div className="flex items-center justify-between mt-4">
                                        <span className="text-[8px] font-black uppercase tracking-[0.5em] text-white/10 italic">{new Date(cal.created_at).toLocaleDateString()}</span>
                                        <div className="w-1 h-1 rounded-full bg-mint/40" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 pt-4 bg-gradient-to-t from-[#0a0607] via-[#0a0607] to-transparent z-10">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-mint text-coffee h-16 rounded-[24px] shadow-2xl shadow-mint/20 hover:shadow-mint/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 font-black text-[11px] uppercase tracking-[0.3em] italic group"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" /> Initialize Epoch</>}
                    </button>
                </div>
            </aside>

            {/* Strategy Surface: Calendar Grid */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                <header className="h-20 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/80 backdrop-blur-3xl border-b border-white/[0.03]">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-mint shadow-[0_0_15px_rgba(180,219,192,0.6)]" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-mint italic">Roadmap_Nexus // Strategy_Online</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    {selectedCalendar ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="max-w-7xl mx-auto space-y-16 pb-40"
                        >
                            <div className="glass-card bg-[#0f090a]/40 p-12 flex justify-between items-center group overflow-hidden relative border-white/[0.05]">
                                <div className="absolute top-0 right-0 w-96 h-96 bg-mint/5 blur-[100px] -z-10 group-hover:bg-mint/10 transition-all" />
                                <div className="space-y-3">
                                    <h3 className="text-4xl font-black tracking-tighter text-white uppercase italic leading-none">{selectedCalendar.length} Phase Blueprint</h3>
                                    <p className="text-white/20 text-[10px] font-black italic uppercase tracking-[0.6em] border-l-2 border-mint/20 pl-4 ml-1">Calibration: 100% // Production High</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 rounded-[20px] bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-mint shadow-xl">
                                        <CalendarIcon className="w-8 h-8" />
                                    </div>
                                </div>
                            </div>

                            {/* True Calendar Representation */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-6">
                                {selectedCalendar.map((day, idx) => (
                                    <motion.button
                                        key={idx}
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        onClick={() => setSelectedDay(day)}
                                        className={`p-8 aspect-[4/5] rounded-[32px] border transition-all flex flex-col items-center justify-between text-center gap-4 relative overflow-hidden group ${selectedDay?.day === day.day ? 'bg-mint border-mint shadow-2xl shadow-mint/20' : 'bg-white/[0.03] border-white/[0.05] hover:border-mint/40'}`}
                                    >
                                        <div className={`text-[10px] font-black uppercase tracking-[0.4em] ${selectedDay?.day === day.day ? 'text-coffee opacity-40' : 'text-white/10 group-hover:text-mint'}`}>Phase_0{day.day}</div>

                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${selectedDay?.day === day.day ? 'bg-coffee/10 text-coffee' : 'bg-white/5 text-mint group-hover:scale-110 shadow-lg'}`}>
                                            {dayIcons[idx % dayIcons.length]}
                                        </div>

                                        <div className={`font-black italic text-[12px] leading-snug line-clamp-3 uppercase tracking-tighter ${selectedDay?.day === day.day ? 'text-coffee' : 'text-white'}`}>
                                            {day.title}
                                        </div>
                                        <div className={`w-2 h-2 rounded-full ${selectedDay?.day === day.day ? 'bg-coffee/20' : 'bg-mint/20 group-hover:bg-mint'}`} />
                                    </motion.button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {selectedDay && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-coffee/80 backdrop-blur-xl"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.95, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="glass-card w-full max-w-5xl h-[80vh] overflow-hidden flex flex-col bg-[#0a0607] border-white/[0.1] shadow-[0_0_100px_rgba(0,0,0,0.8)]"
                                        >
                                            <div className="p-10 border-b border-white/[0.05] flex items-center justify-between bg-white/[0.01]">
                                                <div className="flex items-center gap-8">
                                                    <div className="w-16 h-16 bg-mint rounded-[24px] shadow-2xl shadow-mint/20 flex items-center justify-center text-coffee font-black italic text-2xl">
                                                        {selectedDay.day}
                                                    </div>
                                                    <div className="space-y-2">
                                                        <h4 className="text-3xl font-black italic uppercase text-white tracking-tighter leading-none">{selectedDay.title}</h4>
                                                        <p className="text-[10px] font-black uppercase tracking-[0.6em] text-white/20 italic">Tactical Phase Data</p>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSelectedDay(null)} className="w-12 h-12 bg-white/5 hover:bg-mint rounded-full transition-all flex items-center justify-center group shadow-xl">
                                                    <X className="w-5 h-5 text-white group-hover:text-coffee transition-all group-hover:rotate-90" />
                                                </button>
                                            </div>

                                            <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
                                                <div className="grid grid-cols-2 gap-8 border border-white/[0.05] rounded-[48px] overflow-hidden bg-white/[0.01]">
                                                    <div className="p-12 space-y-10">
                                                        <div className="flex items-center gap-4 text-[10px] font-black text-mint uppercase tracking-[0.5em] italic border-b border-mint/10 pb-6">
                                                            <Boxes className="w-4 h-4" /> Visual Direction
                                                        </div>
                                                        <div className="space-y-8">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-white/40 leading-relaxed italic font-medium">{s.visual}</p>)}
                                                        </div>
                                                    </div>
                                                    <div className="p-12 space-y-10 bg-white/[0.01] border-l border-white/[0.05]">
                                                        <div className="flex items-center gap-4 text-[10px] font-black text-white uppercase tracking-[0.5em] italic border-b border-white/10 pb-6">
                                                            <Zap className="w-4 h-4" /> Narrative Synthesis
                                                        </div>
                                                        <div className="space-y-8">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-white font-semibold leading-relaxed italic">{s.audio}</p>)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-10 border-t border-white/[0.05] flex justify-end gap-6 bg-white/[0.02]">
                                                <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="bg-white text-coffee h-14 px-12 rounded-full font-black text-[10px] uppercase tracking-[0.4em] hover:bg-mint hover:scale-105 transition-all shadow-2xl shadow-mint/10 italic">Launch Foundry</button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="h-[70vh] flex flex-col items-center justify-center text-center space-y-10">
                            <div className="w-32 h-32 rounded-[40px] bg-white/[0.02] border border-white/[0.05] flex items-center justify-center relative group">
                                <div className="absolute inset-0 bg-mint/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CalendarIcon className="w-12 h-12 text-mint opacity-10 group-hover:opacity-100 transition-all group-hover:scale-125 shadow-2xl" />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-3xl font-black italic text-white uppercase tracking-tighter">Epoch Awaiting.</h3>
                                <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.6em] italic">Select a strategy from the tactical archives to map your reign.</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
