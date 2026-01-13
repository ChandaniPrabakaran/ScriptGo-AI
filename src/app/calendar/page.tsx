"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import { Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles, Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search, X } from "lucide-react";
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
            alert("Generation failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-prussian text-slate-100 flex overflow-hidden">
            {/* Control Sidebar */}
            <aside className="w-80 border-r border-dusk/20 bg-space/20 flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-6 border-b border-dusk/10">
                    <Link href="/dashboard" className="flex items-center gap-3 text-sm font-bold text-slate-400 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Library
                    </Link>
                </div>

                <div className="p-6 space-y-10 flex-1">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-teal">
                            <CalendarIcon className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Strategy Engine</span>
                        </div>
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Main Theme</label>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. 30 Days of SaaS growth..."
                                    className="w-full bg-prussian/50 border border-dusk/30 rounded-2xl p-4 text-sm font-medium focus:ring-1 focus:ring-teal/50 outline-none min-h-[120px] resize-none transition-all"
                                    required
                                />
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Plan Duration</label>
                                    <select
                                        value={days}
                                        onChange={(e) => setDays(Number(e.target.value))}
                                        className="w-full bg-prussian/50 border border-dusk/30 rounded-xl px-4 py-2.5 text-xs font-bold focus:ring-1 focus:ring-teal/50 outline-none cursor-pointer"
                                    >
                                        <option value={7}>7 Days (Wave)</option>
                                        <option value={14}>14 Days (Flood)</option>
                                        <option value={30}>30 Days (Tsunami)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Marketing Tone</label>
                                    <select
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        className="w-full bg-prussian/50 border border-dusk/30 rounded-xl px-4 py-2.5 text-xs font-bold focus:ring-1 focus:ring-teal/50 outline-none"
                                    >
                                        {["Professional", "Educational", "Funny", "Epic"].map(t => <option key={t} className="bg-prussian">{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-teal text-prussian font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-ice transition-all shadow-xl shadow-teal/5 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4" /> Generate Sequence</>}
                            </button>
                        </form>
                    </section>

                    <section className="space-y-4 pt-4 border-t border-dusk/10">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Archive</label>
                        <div className="space-y-2">
                            {calendars.map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => { setSelectedCalendar(cal.content); setSelectedCalendarId(cal.id); setSelectedDay(null); }}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all ${selectedCalendarId === cal.id ? 'bg-teal/10 border-teal/40' : 'bg-prussian/50 border-dusk/20 hover:border-teal/30'}`}
                                >
                                    <p className="font-bold text-xs truncate text-white">{cal.title.split(':')[1] || cal.title}</p>
                                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">{selectedCalendarId === cal.id ? 'Selected' : 'View Plan'}</p>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </aside>

            {/* Strategy Workspace */}
            <main className="flex-1 flex flex-col bg-[#070b19] overflow-hidden">
                <header className="h-16 border-b border-dusk/10 px-8 flex justify-between items-center bg-prussian/40 backdrop-blur-md shrink-0">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-teal shadow-[0_0_8px_#5BC0BE]" />
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Sequence Planner</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    {selectedCalendar ? (
                        <div className="max-w-6xl mx-auto space-y-10 pb-40">
                            <div className="p-10 bg-space/20 border border-dusk/10 rounded-[40px] flex justify-between items-center">
                                <div className="space-y-2">
                                    <h3 className="text-3xl font-bold tracking-tight text-white">{selectedCalendar.length}-Node Strategy</h3>
                                    <p className="text-slate-500 font-medium text-sm">Select any day to inspect the narrative blueprint.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                                {selectedCalendar.map((day, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedDay(day)}
                                        className={`p-6 aspect-square rounded-3xl border transition-all flex flex-col items-center justify-center text-center gap-3 relative ${selectedDay?.day === day.day ? 'bg-white border-white scale-105 shadow-2xl z-10' : 'bg-space/20 border-dusk/10 hover:border-teal/30 hover:bg-space/40'}`}
                                    >
                                        <div className={`text-[10px] font-bold uppercase tracking-widest ${selectedDay?.day === day.day ? 'text-prussian' : 'text-slate-500'}`}>Node {day.day}</div>
                                        <div className={`font-bold text-[11px] leading-tight line-clamp-2 ${selectedDay?.day === day.day ? 'text-prussian' : 'text-white'}`}>{day.title}</div>
                                    </button>
                                ))}
                            </div>

                            <AnimatePresence>
                                {selectedDay && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-prussian/95 backdrop-blur-sm"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.95, y: 20 }}
                                            animate={{ scale: 1, y: 0 }}
                                            className="bg-space/60 border border-dusk/20 w-full max-w-4xl max-h-[80vh] overflow-hidden rounded-[48px] shadow-2xl flex flex-col backdrop-blur-3xl"
                                        >
                                            <div className="p-10 border-b border-dusk/10 flex items-center justify-between">
                                                <div className="flex items-center gap-5">
                                                    <div className="w-14 h-14 bg-teal rounded-2xl flex items-center justify-center text-prussian shadow-xl shadow-teal/10">
                                                        <span className="font-bold text-2xl">{selectedDay.day}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xl font-bold tracking-tight text-white uppercase">{selectedDay.title}</h4>
                                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Narrative Node</p>
                                                    </div>
                                                </div>
                                                <button onClick={() => setSelectedDay(null)} className="p-3 hover:bg-white/10 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                                            </div>

                                            <div className="flex-1 overflow-y-auto p-10 space-y-6 custom-scrollbar bg-[#090e1d]">
                                                <div className="grid grid-cols-2 divide-x divide-dusk/10 border border-dusk/10 rounded-[32px] overflow-hidden">
                                                    <div className="p-8 space-y-4">
                                                        <p className="text-[10px] font-bold text-teal uppercase tracking-widest mb-4">Visual Blueprint</p>
                                                        {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-slate-400 leading-relaxed italic">{s.visual}</p>)}
                                                    </div>
                                                    <div className="p-8 space-y-4 bg-prussian/40">
                                                        <p className="text-[10px] font-bold text-ice uppercase tracking-widest mb-4">Audio & Narrative</p>
                                                        {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-white font-medium leading-relaxed">{s.audio}</p>)}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-8 border-t border-dusk/10 bg-prussian/50 flex justify-end gap-4">
                                                <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="px-8 py-3 rounded-2xl bg-white text-prussian text-[10px] font-bold uppercase tracking-widest hover:bg-teal transition-all shadow-xl shadow-white/5">Open in Workspace</button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-24 h-24 rounded-[32px] bg-space/40 flex items-center justify-center border border-dusk/20">
                                <CalendarIcon className="w-10 h-10 text-teal/40" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold text-white">Strategy Dormant</h3>
                                <p className="text-slate-500 max-w-xs mx-auto text-sm leading-relaxed">Initialize a campaign wave on the left to start mapping your content strategy.</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
