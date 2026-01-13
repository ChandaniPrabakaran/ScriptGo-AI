"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles,
    Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search, X, Layers,
    Target, Zap, PencilLine, Terminal, BookOpen, Activity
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

const LanguagesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" />
    </svg>
);

const FilmStripIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 3v18" /><path d="M17 3v18" /><path d="M3 7h4" /><path d="M3 12h4" /><path d="M3 17h4" /><path d="M17 7h4" /><path d="M17 12h4" /><path d="M17 17h4" />
    </svg>
);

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
            alert("Error.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex overflow-hidden font-sans selection:bg-mint/30">
            {/* Sidebar (Slimmed) */}
            <aside className="w-[340px] border-r border-white/5 bg-[#0a0607] flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <div className="w-7 h-7 bg-grape/10 border border-grape/20 rounded-lg flex items-center justify-center group-hover:bg-mint transition-colors">
                            <ChevronLeft className="w-4 h-4 text-grape group-hover:text-coffee" />
                        </div>
                        <span className="text-base font-bold tracking-tight uppercase italic text-white leading-none">Timeline<span className="text-mint ml-1">Go</span></span>
                    </Link>
                </div>

                <div className="p-6 space-y-8 flex-1">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-mint">
                            <Terminal className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Strategy</span>
                        </div>
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[9px] font-bold text-white/20 uppercase tracking-widest ml-1">Theme</label>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="Enter campaign..."
                                    className="w-full bg-[#1c1214] border border-white/5 rounded-xl p-5 text-sm font-medium focus:ring-1 focus:ring-mint/30 outline-none min-h-[100px] resize-none transition-all placeholder:text-white/5 italic"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-bold text-white/20 uppercase tracking-widest ml-1">Days</label>
                                    <select
                                        value={days}
                                        onChange={(e) => setDays(Number(e.target.value))}
                                        className="w-full bg-[#1c1214] border border-white/5 rounded-xl px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest italic outline-none appearance-none cursor-pointer"
                                    >
                                        <option value={7}>07</option>
                                        <option value={14}>14</option>
                                        <option value={30}>30</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-bold text-white/20 uppercase tracking-widest ml-1">Vibe</label>
                                    <select
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        className="w-full bg-[#1c1214] border border-white/5 rounded-xl px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest italic outline-none appearance-none cursor-pointer"
                                    >
                                        {["Professional", "Epic", "Funny"].map(t => <option key={t} className="bg-coffee text-white">{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-grape text-white flex items-center justify-center gap-3 py-3.5 rounded-xl hover:bg-mint hover:text-coffee transition-all font-bold text-[10px] uppercase tracking-widest italic"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4" /> Start</>}
                            </button>
                        </form>
                    </section>

                    <section className="space-y-4 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-2 text-white/40">
                            <Layers className="w-4 h-4" />
                            <label className="text-[10px] font-bold uppercase tracking-widest">Archives</label>
                        </div>
                        <div className="space-y-2">
                            {calendars.slice(0, 5).map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => { setSelectedCalendar(cal.content); setSelectedCalendarId(cal.id); setSelectedDay(null); }}
                                    className={`w-full text-left p-4 rounded-xl border transition-all ${selectedCalendarId === cal.id ? 'bg-mint/5 border-mint/20' : 'bg-white/[0.02] border-white/5 hover:border-white/10'}`}
                                >
                                    <p className="font-bold text-[11px] truncate text-white uppercase italic tracking-tight">{cal.title.split(':')[1] || cal.title}</p>
                                    <p className="text-[8px] font-bold uppercase tracking-widest text-white/20 mt-2">{new Date(cal.created_at).toLocaleDateString()}</p>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </aside>

            {/* Strategy Surface */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                <div className="absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-midnight/20 to-transparent -z-10" />

                <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/80 backdrop-blur-3xl border-b border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-mint shadow-[0_0_10px_rgba(180,219,192,0.4)]" />
                        <h2 className="text-[9px] font-bold uppercase tracking-widest text-mint italic text-nowrap">Tactical Roadmap _ V1.0</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    {selectedCalendar ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="max-w-6xl mx-auto space-y-10 pb-40"
                        >
                            <div className="bg-white/5 border border-white/5 p-8 rounded-[32px] flex justify-between items-center">
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-bold tracking-tight text-white uppercase italic">{selectedCalendar.length} NODE SEQUENCE</h3>
                                    <p className="text-white/20 text-[10px] font-bold italic uppercase tracking-widest">Campaign initialized</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                                {selectedCalendar.map((day, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedDay(day)}
                                        className={`p-5 aspect-[3/4] rounded-2xl border transition-all flex flex-col items-center justify-center text-center gap-4 ${selectedDay?.day === day.day ? 'bg-white border-white' : 'bg-white/5 border-white/5 hover:border-mint/40 hover:bg-white/[0.08]'}`}
                                    >
                                        <div className={`text-[8px] font-bold uppercase tracking-widest ${selectedDay?.day === day.day ? 'text-coffee' : 'text-white/20'}`}>Node {String(day.day).padStart(2, '0')}</div>
                                        <div className={`font-bold italic text-[9px] leading-snug line-clamp-3 uppercase tracking-tight ${selectedDay?.day === day.day ? 'text-coffee' : 'text-white'}`}>
                                            {day.title}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {selectedDay && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-coffee/90 backdrop-blur-md"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.98, y: 10 }}
                                            animate={{ scale: 1, y: 0 }}
                                            className="border border-white/10 w-full max-w-4xl h-[70vh] overflow-hidden rounded-[32px] shadow-2xl flex flex-col bg-[#0a0607]"
                                        >
                                            <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-12 h-12 bg-grape rounded-xl flex items-center justify-center text-white font-bold italic text-xl">
                                                        {selectedDay.day}
                                                    </div>
                                                    <div className="space-y-1">
                                                        <h4 className="text-xl font-bold italic uppercase text-white leading-none">{selectedDay.title}</h4>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSelectedDay(null)} className="w-10 h-10 bg-white/5 hover:bg-mint rounded-full transition-all flex items-center justify-center group">
                                                    <X className="w-4 h-4 text-white group-hover:text-coffee transition-transform group-hover:rotate-90" />
                                                </button>
                                            </div>

                                            <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                                                <div className="grid grid-cols-2 gap-4 border border-white/5 rounded-2xl overflow-hidden bg-coffee/40">
                                                    <div className="p-8 space-y-4">
                                                        <div className="flex items-center gap-2 text-[9px] font-bold text-mint uppercase tracking-widest italic border-b border-mint/10 pb-3">
                                                            Visual Directives
                                                        </div>
                                                        <div className="space-y-4">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-[11px] text-white/40 leading-relaxed italic font-medium">{s.visual}</p>)}
                                                        </div>
                                                    </div>
                                                    <div className="p-8 space-y-4 bg-white/[0.01] border-l border-white/5">
                                                        <div className="flex items-center gap-2 text-[9px] font-bold text-white uppercase tracking-widest italic border-b border-white/10 pb-3">
                                                            Narrative
                                                        </div>
                                                        <div className="space-y-4">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-[11px] text-white font-bold leading-relaxed italic">{s.audio}</p>)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-8 border-t border-white/5 flex justify-end gap-4">
                                                <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="bg-white text-coffee px-8 py-3 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-mint transition-all">Workspace</button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-24 h-24 rounded-3xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                                <CalendarIcon className="w-12 h-12 text-mint opacity-10" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold italic text-white uppercase tracking-widest">No Selection</h3>
                                <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest italic">Choose a project on the left.</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
