"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles,
    Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search, X, Layers,
    Target, Zap, PencilLine, Terminal, BookOpen, SparkleIcon, Film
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
    const [framework, setFramework] = useState("None");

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
            alert("Generation protocol failure.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex overflow-hidden font-sans selection:bg-cyan/30">
            {/* Control Sidebar (Slimmed) */}
            <aside className="w-[380px] border-r border-honeydew/5 bg-[#0a0607] flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-8 border-b border-honeydew/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-8 h-8 bg-grape/10 border border-grape/20 rounded-lg flex items-center justify-center transition-all group-hover:bg-cyan">
                            <ChevronLeft className="w-4 h-4 text-grape group-hover:text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">Timeline<span className="text-cyan italic">Go</span></span>
                    </Link>
                </div>

                <div className="p-8 space-y-10 flex-1">
                    <section className="space-y-6">
                        <div className="flex items-center gap-3 text-cyan">
                            <Terminal className="w-4 h-4" />
                            <span className="text-[9px] font-black uppercase tracking-[0.4em] italic">Strategy Architect</span>
                        </div>
                        <form onSubmit={handleGenerate} className="space-y-8">
                            <div className="space-y-2">
                                <label className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Strategy Theme</label>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. 30 Days of SaaS Hooks..."
                                    className="w-full bg-[#1c1214] border border-honeydew/5 rounded-[24px] p-6 text-xs font-medium focus:ring-1 focus:ring-cyan/30 outline-none min-h-[120px] resize-none transition-all placeholder:text-honeydew/10 leading-relaxed italic"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Epoch (Days)</label>
                                    <div className="relative">
                                        <select
                                            value={days}
                                            onChange={(e) => setDays(Number(e.target.value))}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-widest italic focus:ring-1 focus:ring-cyan/30 outline-none appearance-none"
                                        >
                                            <option value={7}>07 Days</option>
                                            <option value={14}>14 Days</option>
                                            <option value={30}>30 Days</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><Plus className="w-3 h-3" /></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1 italic">Vibe</label>
                                    <div className="relative">
                                        <select
                                            value={tone}
                                            onChange={(e) => setTone(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-widest italic focus:ring-1 focus:ring-cyan/30 outline-none appearance-none"
                                        >
                                            {["Professional", "Educational", "Funny", "Epic"].map(t => <option key={t} className="bg-coffee text-honeydew">{t}</option>)}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><Zap className="w-3 h-3" /></div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Pattern</label>
                                    <div className="relative">
                                        <select
                                            value={framework}
                                            onChange={(e) => setFramework(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-widest italic focus:ring-1 focus:ring-cyan/30 outline-none appearance-none"
                                        >
                                            {["None", "AIDA", "PAS", "Hero's Journey"].map(f => <option key={f} className="bg-coffee text-honeydew">{f}</option>)}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><BookOpen className="w-3 h-3" /></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Language</label>
                                    <div className="relative">
                                        <select
                                            value={language}
                                            onChange={(e) => setLanguage(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-widest italic focus:ring-1 focus:ring-cyan/30 outline-none appearance-none"
                                        >
                                            {["English", "Spanish", "French", "German", "Japanese", "Hindi"].map(l => <option key={l} className="bg-coffee text-honeydew">{l}</option>)}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><LanguagesIcon className="w-3.5 h-3.5 text-cyan" /></div>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-grape text-honeydew flex items-center justify-center gap-3 !py-4 !rounded-2xl shadow-xl shadow-grape/10 hover:bg-cyan hover:text-coffee transition-all group font-black text-[10px] uppercase tracking-widest italic"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4" /> START MAPPING</>}
                            </button>
                        </form>
                    </section>

                    <section className="space-y-6 pt-6 border-t border-honeydew/5">
                        <div className="flex items-center gap-3 text-white">
                            <Layers className="w-4 h-4" />
                            <label className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.4em] ml-1">Archives</label>
                        </div>
                        <div className="space-y-3">
                            {calendars.map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => { setSelectedCalendar(cal.content); setSelectedCalendarId(cal.id); setSelectedDay(null); }}
                                    className={`w-full text-left p-6 rounded-[24px] border transition-all ${selectedCalendarId === cal.id ? 'bg-grape/10 border-grape/40' : 'bg-midnight/20 border-honeydew/5 hover:border-honeydew/10'}`}
                                >
                                    <p className="font-black text-xs truncate text-white uppercase italic tracking-tight">{cal.title.split(':')[1] || cal.title}</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <p className={`text-[8px] font-black uppercase tracking-[0.3em] ${selectedCalendarId === cal.id ? 'text-grape' : 'text-honeydew/20'}`}>{selectedCalendarId === cal.id ? 'ACTIVE' : 'READY'}</p>
                                        <div className={`w-1.5 h-1.5 rounded-full ${selectedCalendarId === cal.id ? 'bg-cyan animate-pulse shadow-[0_0_10px_#00F5FF]' : 'bg-honeydew/5'}`} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </aside>

            {/* Strategy Surface (Slimmed Header) */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-midnight/20 to-transparent -z-10" />

                <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-12 bg-coffee/80 backdrop-blur-3xl border-b border-honeydew/5">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_15px_#00F5FF] animate-pulse" />
                        <h2 className="text-[9px] font-black uppercase tracking-[0.4em] text-cyan italic">Global Strategy Module // Multi-Node</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    {selectedCalendar ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="max-w-[1240px] mx-auto space-y-12 pb-40"
                        >
                            <div className="bg-midnight/30 flex justify-between items-center border border-honeydew/5 p-12 rounded-[40px]">
                                <div className="space-y-2">
                                    <h3 className="text-4xl font-black tracking-tighter text-white uppercase italic leading-none">{selectedCalendar.length}-NODE CLUSTER</h3>
                                    <p className="text-honeydew/30 text-xs font-black italic uppercase tracking-widest">Architectural blueprint for total saturation.</p>
                                </div>
                                <div className="hidden md:flex flex-col items-end gap-2">
                                    <div className="px-4 py-1.5 rounded-full bg-cyan/10 border border-cyan/30 text-[8px] font-black text-cyan uppercase tracking-widest italic">Sync: 100%</div>
                                    <div className="h-1 w-32 bg-honeydew/5 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }} className="h-full bg-cyan" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                                {selectedCalendar.map((day, idx) => (
                                    <motion.button
                                        key={idx}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        onClick={() => setSelectedDay(day)}
                                        className={`group p-6 aspect-[4/5] rounded-[32px] border transition-all flex flex-col items-center justify-center text-center gap-6 relative overflow-hidden ${selectedDay?.day === day.day ? 'bg-honeydew border-honeydew shadow-2xl z-10' : 'bg-midnight/20 border-honeydew/5 hover:border-cyan/40 hover:bg-midnight/40'}`}
                                    >
                                        <div className={`text-[8px] font-black uppercase tracking-[0.4em] ${selectedDay?.day === day.day ? 'text-coffee' : 'text-honeydew/20 group-hover:text-cyan'}`}>Node {String(day.day).padStart(2, '0')}</div>
                                        <div className={`font-black italic text-[10px] leading-snug line-clamp-4 uppercase tracking-tighter ${selectedDay?.day === day.day ? 'text-coffee' : 'text-white group-hover:text-honeydew'}`}>
                                            {day.title}
                                        </div>
                                        <div className={`w-8 h-1 rounded-full ${selectedDay?.day === day.day ? 'bg-coffee/20' : 'bg-cyan/10 group-hover:bg-cyan transition-colors'}`} />
                                    </motion.button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {selectedDay && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-coffee/95 backdrop-blur-xl"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.95, y: 30 }}
                                            animate={{ scale: 1, y: 0 }}
                                            className="border border-honeydew/10 w-full max-w-6xl h-[85vh] overflow-hidden rounded-[48px] shadow-3xl flex flex-col bg-coffee p-0"
                                        >
                                            <div className="p-10 border-b border-honeydew/5 flex items-center justify-between bg-midnight/10">
                                                <div className="flex items-center gap-8">
                                                    <div className="w-16 h-16 bg-grape rounded-[24px] flex items-center justify-center text-honeydew shadow-2xl shadow-grape/20">
                                                        <span className="font-black italic text-2xl">{selectedDay.day}</span>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <h4 className="text-2xl font-black italic tracking-tighter uppercase text-white leading-none">{selectedDay.title}</h4>
                                                        <p className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.4em] italic">Segment Production Build Module</p>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSelectedDay(null)} className="w-12 h-12 bg-white/5 hover:bg-cyan rounded-full transition-all flex items-center justify-center group">
                                                    <X className="w-5 h-5 text-honeydew group-hover:text-coffee transition-transform group-hover:rotate-90" />
                                                </button>
                                            </div>

                                            {/* Increased Script Scroll Area */}
                                            <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar bg-coffee/40">
                                                <div className="grid grid-cols-2 divide-x divide-honeydew/5 border border-honeydew/5 rounded-[32px] overflow-hidden bg-[#110a0c]">
                                                    <div className="p-10 space-y-6">
                                                        <div className="flex items-center gap-3 text-[9px] font-black text-cyan uppercase tracking-[0.4em] italic mb-2 border-b border-cyan/20 pb-4">
                                                            <FilmStripIcon className="w-3.5 h-3.5" />
                                                            Visual Vectors
                                                        </div>
                                                        <div className="space-y-5">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-xs text-honeydew/40 leading-relaxed italic font-medium">{s.visual}</p>)}
                                                        </div>
                                                    </div>
                                                    <div className="p-10 space-y-6 bg-white/[0.01]">
                                                        <div className="flex items-center gap-3 text-[9px] font-black text-white uppercase tracking-[0.4em] italic mb-2 border-b border-white/5 pb-4">
                                                            <Terminal className="w-3.5 h-3.5" />
                                                            Audio Harmonics
                                                        </div>
                                                        <div className="space-y-5">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-xs text-white font-black leading-relaxed italic">{s.audio}</p>)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-10 border-t border-honeydew/5 bg-coffee/80 flex justify-end gap-6">
                                                <button onClick={() => { navigator.clipboard.writeText(selectedDay.script.map(s => `V: ${s.visual}\nA: ${s.audio}`).join('\n\n')); alert("Module Exported."); }} className="text-[9px] font-black text-honeydew/20 hover:text-cyan transition-colors px-6 uppercase tracking-widest italic uppercase">Export_Module</button>
                                                <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="bg-honeydew text-coffee px-10 py-3.5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-cyan transition-all shadow-xl shadow-cyan/5 italic">Launch Workspace</button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-8">
                            <div className="relative">
                                <div className="absolute inset-0 bg-cyan/10 blur-[150px] rounded-full scale-150 animate-pulse" />
                                <div className="w-48 h-48 rounded-[64px] bg-white/[0.02] border border-honeydew/5 flex items-center justify-center shadow-3xl relative z-10 group overflow-hidden">
                                    <CalendarIcon className="w-20 h-20 text-cyan opacity-20 group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent" />
                                </div>
                                <div className="absolute -top-3 -right-3 w-10 h-10 bg-cyan rounded-xl flex items-center justify-center border-4 border-coffee shadow-2xl z-20">
                                    <Zap className="w-4 h-4 text-coffee" />
                                </div>
                            </div>
                            <div className="space-y-4 max-w-xl">
                                <h3 className="text-3xl font-black italic tracking-tighter text-white uppercase leading-none">Timeline <span className="text-cyan italic">Inactive</span></h3>
                                <p className="text-honeydew/20 text-[10px] font-black leading-relaxed italic uppercase tracking-[0.3em]">Select a production epoch on the left deck to initialize temporal strategy mapping.</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
