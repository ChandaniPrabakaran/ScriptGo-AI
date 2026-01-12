"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import { Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles, Globe, Layout, ChevronRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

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
            const result = await generateCalendar({
                topic,
                tone,
                platform,
                language,
                days
            });
            setSelectedCalendar(result.content);
            setSelectedCalendarId(result.id);
            fetchCalendars();
        } catch (error) {
            console.error(error);
            alert("Failed to generate calendar. Please check your OpenRouter quota.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
            {/* Header */}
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
                            <Link href="/dashboard" className="hover:text-slate-100 transition-colors italic">Dashboard</Link>
                            <span className="text-white italic font-bold">Content Calendar</span>
                        </div>
                    </div>
                    <Link href="/dashboard" className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white transition-all shadow-sm flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4" /> Back to Library
                    </Link>
                </div>
            </nav>

            <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 flex flex-col lg:flex-row gap-10">
                {/* Left Sidebar - Generator Form */}
                <div className="w-full lg:w-[400px] shrink-0 space-y-8">
                    <section className="glass border border-slate-800 rounded-[40px] p-8 space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-500/20">
                                <CalendarIcon className="w-5 h-5 text-indigo-400" />
                            </div>
                            <div>
                                <h2 className="text-xl font-black italic tracking-tight">Plan Your Month</h2>
                                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Batch Content Engine</p>
                            </div>
                        </div>

                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-slate-500 uppercase ml-1">Core Campaign Topic</label>
                                <input
                                    type="text"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. 30 Days of Coding Tips"
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase ml-1">Days</label>
                                    <select
                                        value={days}
                                        onChange={(e) => setDays(Number(e.target.value))}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none appearance-none cursor-pointer"
                                    >
                                        <option value={7}>7 Days (Weekly)</option>
                                        <option value={14}>14 Days (Bi-weekly)</option>
                                        <option value={30}>30 Days (Monthly)</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase ml-1">Tone</label>
                                    <select
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none appearance-none cursor-pointer"
                                    >
                                        <option>Professional</option>
                                        <option>Educational</option>
                                        <option>Funny</option>
                                        <option>Epic</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                                    <Globe className="w-3 h-3" /> Language
                                </label>
                                <select
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                                >
                                    {["English", "Tamil", "Hindi", "Spanish", "French", "German"].map(l => (
                                        <option key={l}>{l}</option>
                                    ))}
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-slate-950 font-black uppercase tracking-widest text-xs py-5 rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-slate-200 active:scale-[0.98] disabled:opacity-50 shadow-xl shadow-white/5 group"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" /> Generate Full Calendar</>}
                            </button>
                        </form>
                    </section>

                    {/* History */}
                    <section className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-4">Saved Calendars</h3>
                        <div className="space-y-2">
                            {calendars.map((cal) => (
                                <button
                                    key={cal.id}
                                    onClick={() => {
                                        setSelectedCalendar(cal.content);
                                        setSelectedCalendarId(cal.id);
                                        setSelectedDay(null);
                                    }}
                                    className={`w-full text-left p-4 rounded-[24px] border transition-all ${selectedCalendarId === cal.id ? 'bg-indigo-600 border-indigo-500' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'}`}
                                >
                                    <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${selectedCalendarId === cal.id ? 'text-indigo-200' : 'text-slate-500'}`}>{cal.title.split(':')[0]}</p>
                                    <p className="font-bold italic truncate tracking-tight">{cal.title.split(':')[1] || cal.title}</p>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Area - Calendar Grid */}
                <div className="flex-1">
                    {selectedCalendar ? (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
                            {/* Calendar Header info */}
                            <div className="flex items-center justify-between bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-[32px] backdrop-blur-md">
                                <div>
                                    <h3 className="text-2xl font-black italic tracking-tight text-white">Your {selectedCalendar.length}-Day Plan</h3>
                                    <p className="text-sm text-slate-400 italic">Click on any day to see the full workspace script.</p>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-5 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-white transition-all">Bulk Export</button>
                                </div>
                            </div>

                            {/* The Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                                {selectedCalendar.map((day, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedDay(day)}
                                        className={`group relative aspect-square p-4 rounded-[32px] border transition-all flex flex-col items-center justify-center text-center gap-2 overflow-hidden ${selectedDay?.day === day.day ? 'bg-white border-white scale-105 shadow-2xl z-10' : 'glass border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900/40'}`}
                                    >
                                        <div className={`text-[10px] font-black uppercase tracking-widest ${selectedDay?.day === day.day ? 'text-indigo-600' : 'text-slate-500 group-hover:text-indigo-400'}`}>Day {day.day}</div>
                                        <div className={`font-black italic text-[11px] leading-tight line-clamp-2 px-1 ${selectedDay?.day === day.day ? 'text-slate-950' : 'text-slate-200'}`}>{day.title}</div>

                                        {/* Status dot */}
                                        <div className={`absolute bottom-4 w-1.5 h-1.5 rounded-full ${selectedDay?.day === day.day ? 'bg-indigo-600' : 'bg-indigo-500/40'}`} />
                                    </button>
                                ))}
                            </div>

                            {/* View Day Modal/Overlay */}
                            {selectedDay && (
                                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
                                    <div className="glass border border-slate-800 w-full max-w-4xl max-h-[80vh] overflow-hidden rounded-[48px] shadow-2xl flex flex-col">
                                        <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-900/40">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
                                                    <span className="font-black italic text-lg">{selectedDay.day}</span>
                                                </div>
                                                <div>
                                                    <h4 className="text-xl font-black italic tracking-tight">{selectedDay.title}</h4>
                                                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">Daily Script Preview</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => setSelectedDay(null)}
                                                className="p-3 hover:bg-slate-800 rounded-full transition-colors text-slate-500 hover:text-white"
                                            >
                                                <Plus className="w-6 h-6 rotate-45" />
                                            </button>
                                        </div>

                                        <div className="flex-1 overflow-y-auto p-10 space-y-4 custom-scrollbar bg-slate-900/10">
                                            <div className="grid grid-cols-2 gap-px bg-slate-800 overflow-hidden rounded-3xl border border-slate-800">
                                                <div className="bg-slate-950 p-6 text-[10px] font-black uppercase text-indigo-400 tracking-widest italic">Visual Directions</div>
                                                <div className="bg-slate-950 p-6 text-[10px] font-black uppercase text-emerald-400 tracking-widest italic border-l border-slate-800">Audio / Dialogue</div>

                                                {selectedDay.script.map((segment, i) => (
                                                    <>
                                                        <div className="bg-slate-950/50 p-8 text-sm text-slate-400 font-medium leading-relaxed italic border-t border-slate-800">{segment.visual}</div>
                                                        <div className="bg-slate-950/50 p-8 text-sm text-slate-100 font-bold leading-relaxed border-t border-l border-slate-800">{segment.audio}</div>
                                                    </>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="p-8 border-t border-slate-800 bg-slate-950/40 flex justify-end gap-4">
                                            <button
                                                onClick={() => {
                                                    const text = selectedDay.script.map(s => `VISUAL: ${s.visual}\nAUDIO: ${s.audio}`).join('\n\n');
                                                    navigator.clipboard.writeText(text);
                                                    alert("Script copied!");
                                                }}
                                                className="px-6 py-3 rounded-2xl border border-slate-800 text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all"
                                            >
                                                Copy Script
                                            </button>
                                            <button
                                                onClick={() => router.push(`/editor?id=${selectedCalendarId}`)}
                                                className="px-8 py-3 rounded-2xl bg-indigo-600 text-[10px] font-black uppercase tracking-widest text-white hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20"
                                            >
                                                Send to Workspace
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-12">
                            <div className="relative">
                                <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] animate-pulse rounded-full" />
                                <div className="w-40 h-40 rounded-[56px] bg-slate-900/50 border border-slate-800 flex items-center justify-center group transform transition-all duration-700 hover:rotate-3 shadow-2xl">
                                    <CalendarIcon className="w-16 h-16 text-indigo-500 opacity-20 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                            <div className="space-y-4 max-w-lg">
                                <h3 className="text-4xl font-black italic tracking-tighter bg-gradient-to-r from-white via-indigo-200 to-slate-400 bg-clip-text text-transparent">
                                    Empty Content Reservoir
                                </h3>
                                <p className="text-slate-500 text-lg italic font-medium leading-relaxed">
                                    Generate a sequence of high-converting content on the left to activate your multi-day strategy.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
