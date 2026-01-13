"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles,
    Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search, X, Layers,
    Target, Zap, PencilLine, Terminal, BookOpen, SparkleIcon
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
        <div className="min-h-screen bg-coffee text-honeydew flex overflow-hidden font-sans">
            {/* Control Sidebar: The Deck */}
            <aside className="w-[440px] border-r border-honeydew/5 bg-[#0f090a] flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-12 border-b border-honeydew/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-10 h-10 bg-grape/10 border border-grape/20 rounded-xl flex items-center justify-center transition-all group-hover:bg-grape">
                            <ChevronLeft className="w-5 h-5 text-grape group-hover:text-honeydew" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter uppercase italic text-white">Timeline<span className="text-grape italic">Go</span></span>
                    </Link>
                </div>

                <div className="p-12 space-y-12 flex-1">
                    <section className="space-y-8">
                        <div className="flex items-center gap-3 text-grape">
                            <Terminal className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Campaign Architect</span>
                        </div>
                        <form onSubmit={handleGenerate} className="space-y-10">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Strategy Theme</label>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. 30 Days of High-Retention SaaS Hooks..."
                                    className="w-full bg-[#1c1214] border border-honeydew/5 rounded-[32px] p-8 text-sm font-medium focus:ring-1 focus:ring-grape/50 outline-none min-h-[160px] resize-none transition-all placeholder:text-honeydew/10 leading-relaxed italic"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1 italic">Epoch (Days)</label>
                                    <div className="relative">
                                        <select
                                            value={days}
                                            onChange={(e) => setDays(Number(e.target.value))}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest italic focus:ring-1 focus:ring-grape/50 outline-none cursor-pointer appearance-none hover:bg-white/[0.02] transition-all"
                                        >
                                            <option value={7}>07 Days</option>
                                            <option value={14}>14 Days</option>
                                            <option value={30}>30 Days</option>
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><Plus className="w-4 h-4" /></div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1 italic">Vibe</label>
                                    <div className="relative">
                                        <select
                                            value={tone}
                                            onChange={(e) => setTone(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest italic focus:ring-1 focus:ring-grape/50 outline-none cursor-pointer appearance-none"
                                        >
                                            {["Professional", "Educational", "Funny", "Epic"].map(t => <option key={t} className="bg-coffee text-honeydew">{t}</option>)}
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><Zap className="w-4 h-4" /></div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1 italic">Retention Framework</label>
                                    <div className="relative">
                                        <select
                                            value={framework}
                                            onChange={(e) => setFramework(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest italic focus:ring-1 focus:ring-grape/50 outline-none cursor-pointer appearance-none"
                                        >
                                            {["None", "AIDA", "PAS", "Hero's Journey"].map(f => <option key={f} className="bg-coffee text-honeydew">{f}</option>)}
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><BookOpen className="w-4 h-4" /></div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1 italic">Output Cipher</label>
                                    <div className="relative">
                                        <select
                                            value={language}
                                            onChange={(e) => setLanguage(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest italic focus:ring-1 focus:ring-grape/50 outline-none cursor-pointer appearance-none"
                                        >
                                            {["English", "Spanish", "French", "German", "Japanese", "Hindi"].map(l => <option key={l} className="bg-coffee text-honeydew">{l}</option>)}
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20"><LanguagesIcon className="w-4 h-4 text-grape" /></div>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="primary-button w-full flex items-center justify-center gap-4 !py-6 !rounded-[24px] shadow-2xl shadow-grape/30 disabled:opacity-50 group mt-4"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Sparkles className="w-5 h-5 group-hover:scale-125 transition-transform" /> START MAPPING</>}
                            </button>
                        </form>
                    </section>

                    <section className="space-y-8 pt-6 border-t border-honeydew/5">
                        <div className="flex items-center gap-3 text-white">
                            <Layers className="w-5 h-5" />
                            <label className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.4em] ml-1 italic">Strategy Archives</label>
                        </div>
                        <div className="space-y-4">
                            {calendars.map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => { setSelectedCalendar(cal.content); setSelectedCalendarId(cal.id); setSelectedDay(null); }}
                                    className={`w-full text-left p-8 rounded-[32px] border transition-all ${selectedCalendarId === cal.id ? 'bg-grape/10 border-grape/40' : 'bg-midnight/20 border-honeydew/5 hover:border-honeydew/20'}`}
                                >
                                    <p className="font-black text-sm truncate text-white uppercase italic tracking-tight">{cal.title.split(':')[1] || cal.title}</p>
                                    <div className="flex items-center justify-between mt-4">
                                        <p className={`text-[9px] font-black uppercase tracking-[0.3em] ${selectedCalendarId === cal.id ? 'text-grape' : 'text-honeydew/20'}`}>{selectedCalendarId === cal.id ? 'ACTIVE SEQUENCE' : 'VIEW STRATEGY'}</p>
                                        <div className={`w-2 h-2 rounded-full ${selectedCalendarId === cal.id ? 'bg-grape animate-pulse shadow-[0_0_10px_#9B287B]' : 'bg-honeydew/5'}`} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </aside>

            {/* Strategy Surface: The Grid */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-midnight)_0%,_transparent_60%)] opacity-30 -z-10" />

                <header className="h-24 sticky top-0 z-40 flex items-center justify-between px-16 bg-coffee/80 backdrop-blur-3xl border-b border-honeydew/5 shrink-0">
                    <div className="flex items-center gap-6">
                        <div className="w-2.5 h-2.5 rounded-full bg-honeydew shadow-[0_0_15px_rgba(226,252,239,0.5)]" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-honeydew/40 italic">Global Strategy Module // Multi-Node Layout</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-16 custom-scrollbar">
                    {selectedCalendar ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="max-w-[1400px] mx-auto space-y-16 pb-80"
                        >
                            <div className="bento-card bg-midnight/30 flex justify-between items-center border-honeydew/5 p-16 rounded-[48px]">
                                <div className="space-y-4">
                                    <h3 className="text-6xl font-black tracking-tighter text-white uppercase italic leading-none">{selectedCalendar.length}-NODE CLUSTER</h3>
                                    <p className="text-honeydew/40 text-lg font-medium italic uppercase tracking-widest">Temporal blueprint for total market saturation.</p>
                                </div>
                                <div className="hidden md:flex flex-col items-end gap-3">
                                    <div className="px-6 py-2 rounded-full bg-grape/10 border border-grape/30 text-[10px] font-black text-grape uppercase tracking-widest italic">Synchronization: 100%</div>
                                    <div className="h-1.5 w-48 bg-honeydew/5 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }} className="h-full bg-grape" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
                                {selectedCalendar.map((day, idx) => (
                                    <motion.button
                                        key={idx}
                                        whileHover={{ y: -10, scale: 1.02 }}
                                        onClick={() => setSelectedDay(day)}
                                        className={`group p-10 aspect-[4/5] rounded-[40px] border transition-all flex flex-col items-center justify-center text-center gap-8 relative overflow-hidden ${selectedDay?.day === day.day ? 'bg-honeydew border-honeydew shadow-[0_40px_100px_rgba(226,252,239,0.15)] z-10' : 'bg-midnight/20 border-honeydew/5 hover:border-grape/50 hover:bg-midnight/40'}`}
                                    >
                                        <div className={`text-[10px] font-black uppercase tracking-[0.4em] ${selectedDay?.day === day.day ? 'text-coffee' : 'text-honeydew/20 group-hover:text-grape'}`}>Node {String(day.day).padStart(2, '0')}</div>
                                        <div className={`font-black italic text-xs leading-snug line-clamp-5 uppercase tracking-tighter ${selectedDay?.day === day.day ? 'text-coffee' : 'text-white group-hover:text-honeydew'}`}>
                                            {day.title}
                                        </div>
                                        <div className={`w-10 h-1.5 rounded-full ${selectedDay?.day === day.day ? 'bg-coffee/20' : 'bg-grape/20 group-hover:bg-grape transition-colors'}`} />

                                        {/* Status Marker */}
                                        <div className="absolute top-6 right-6">
                                            <div className={`w-1.5 h-1.5 rounded-full ${selectedDay?.day === day.day ? 'bg-coffee' : 'bg-honeydew/10'}`} />
                                        </div>
                                    </motion.button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {selectedDay && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 lg:p-20 bg-coffee/95 backdrop-blur-lg"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.9, y: 60 }}
                                            animate={{ scale: 1, y: 0 }}
                                            className="bento-card border-honeydew/10 w-full max-w-7xl max-h-[90vh] overflow-hidden rounded-[64px] shadow-[0_100px_150px_rgba(0,0,0,0.9)] flex flex-col bg-coffee p-0"
                                        >
                                            <div className="p-16 border-b border-honeydew/5 flex items-center justify-between bg-midnight/10">
                                                <div className="flex items-center gap-10">
                                                    <div className="w-24 h-24 bg-grape rounded-[32px] flex items-center justify-center text-honeydew shadow-2xl shadow-grape/30">
                                                        <span className="font-black italic text-4xl">{selectedDay.day}</span>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <h4 className="text-4xl font-black italic tracking-tighter uppercase text-white leading-none">{selectedDay.title}</h4>
                                                        <p className="text-[10px] font-black text-honeydew/40 uppercase tracking-[0.5em] italic">Segment Narrative Build Module</p>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSelectedDay(null)} className="w-16 h-16 bg-white/5 hover:bg-grape rounded-full transition-all flex items-center justify-center group">
                                                    <X className="w-8 h-8 text-honeydew transition-transform group-hover:rotate-90" />
                                                </button>
                                            </div>

                                            <div className="flex-1 overflow-y-auto p-16 space-y-12 custom-scrollbar bg-coffee/40">
                                                <div className="grid grid-cols-2 divide-x divide-honeydew/5 border border-honeydew/5 rounded-[48px] overflow-hidden shadow-2xl bg-[#110a0c]">
                                                    <div className="p-16 space-y-8">
                                                        <div className="flex items-center gap-4 text-[10px] font-black text-grape uppercase tracking-[0.4em] italic mb-4 border-b border-grape/20 pb-6">
                                                            <FilmStripIcon className="w-4 h-4" />
                                                            Visual Vectors
                                                        </div>
                                                        <div className="space-y-6">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-honeydew/40 leading-relaxed italic font-medium">{s.visual}</p>)}
                                                        </div>
                                                    </div>
                                                    <div className="p-16 space-y-8 bg-white/[0.01]">
                                                        <div className="flex items-center gap-4 text-[10px] font-black text-white uppercase tracking-[0.4em] italic mb-4 border-b border-white/5 pb-6">
                                                            <Terminal className="w-4 h-4" />
                                                            Audio Harmonics
                                                        </div>
                                                        <div className="space-y-6">
                                                            {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-white font-black leading-relaxed italic">{s.audio}</p>)}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-16 border-t border-honeydew/5 bg-coffee/80 flex justify-end gap-8">
                                                <button onClick={() => { navigator.clipboard.writeText(selectedDay.script.map(s => `V: ${s.visual}\nA: ${s.audio}`).join('\n\n')); alert("Module Exported to Terminal."); }} className="text-xs font-black text-honeydew/20 hover:text-white transition-colors px-10 uppercase tracking-widest italic uppercase">Export Module</button>
                                                <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="bg-honeydew text-coffee px-16 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-2xl shadow-honeydew/10 italic">Launch Build Workspace</button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="h-[70vh] flex flex-col items-center justify-center text-center space-y-12">
                            <div className="relative">
                                <div className="absolute inset-0 bg-grape/10 blur-[200px] rounded-full scale-150 animate-pulse" />
                                <div className="w-64 h-64 rounded-[80px] bg-white/[0.02] border border-honeydew/5 flex items-center justify-center shadow-3xl relative z-10 group overflow-hidden">
                                    <CalendarIcon className="w-24 h-24 text-grape opacity-20 group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-grape/5 to-transparent" />
                                </div>
                                <div className="absolute -top-4 -right-4 w-12 h-12 bg-grape rounded-2xl flex items-center justify-center border-4 border-coffee shadow-2xl shadow-grape/40 z-20">
                                    <Zap className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <div className="space-y-6 max-w-xl">
                                <h3 className="text-5xl font-black italic tracking-tighter text-white uppercase leading-none">Timeline <span className="text-grape italic">Inactive</span></h3>
                                <p className="text-honeydew/40 text-xl font-medium leading-relaxed italic uppercase tracking-[0.1em]">Target a production epoch on the left deck to initialize temporal strategy mapping.</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

const LanguagesIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="m5 8 6 6" />
        <path d="m4 14 6-6 2-3" />
        <path d="M2 5h12" />
        <path d="M7 2h1" />
        <path d="m22 22-5-10-5 10" />
        <path d="M14 18h6" />
    </svg>
);

const FilmStripIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M7 3v18" />
        <path d="M17 3v18" />
        <path d="M3 7h4" />
        <path d="M3 12h4" />
        <path d="M3 17h4" />
        <path d="M17 7h4" />
        <path d="M17 12h4" />
        <path d="M17 17h4" />
    </svg>
);
