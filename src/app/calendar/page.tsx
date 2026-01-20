"use client";

import { useState, useEffect } from "react";
import { generateCalendar } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Calendar as CalendarIcon, ArrowLeft, Send, Sparkles,
    Globe, Layout, ChevronRight, ChevronLeft, Command, Clock, Search, X, Layers,
    Target, Zap, PencilLine, Terminal, BookOpen, Activity, Rocket, Cpu, Map,
    Boxes, Shield, Film, Hash, Briefcase, Star, MessageSquare, Settings,
    Copy, CheckCircle2, Users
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
    const [platform, setPlatform] = useState("YouTube");
    const [targetAudience, setTargetAudience] = useState("General Social Media Users");

    const [loading, setLoading] = useState(false);
    const [calendars, setCalendars] = useState<any[]>([]);
    const [selectedCalendar, setSelectedCalendar] = useState<CalendarDay[] | null>(null);
    const [selectedCalendarId, setSelectedCalendarId] = useState<string | null>(null);
    const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);
    const [copied, setCopied] = useState(false);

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
            const result = await generateCalendar({ topic, tone, platform, language, days, targetAudience });
            setSelectedCalendar(result.content);
            setSelectedCalendarId(result.id);
            fetchCalendars();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCopyAll = async () => {
        if (!selectedCalendar) return;
        const textToCopy = selectedCalendar.map(day => {
            const dayScript = day.script.map(s => `${s.visual ? `[${s.visual}]\n` : ''}${s.audio}`).join('\n');
            return `--- DAY ${day.day}: ${day.title} ---\n${dayScript}`;
        }).join('\n\n\n');
        await navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleCopyDay = async () => {
        if (!selectedDay) return;
        const dayScript = selectedDay.script.map(s => `${s.visual ? `[${s.visual}]\n` : ''}${s.audio}`).join('\n');
        const textToCopy = `DAY ${selectedDay.day}: ${selectedDay.title}\n\n${dayScript}`;
        await navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex flex-col overflow-hidden font-sans selection:bg-mint/30">
            {/* Strategy Header */}
            <header className="h-20 shrink-0 flex items-center justify-between px-10 bg-[#0a0607]/80 backdrop-blur-3xl border-b border-white/[0.03] z-50">
                <div className="flex items-center gap-8">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-9 h-9 bg-white/[0.03] border border-white/[0.08] rounded-xl flex items-center justify-center group-hover:bg-mint transition-all shadow-xl">
                            <ArrowLeft className="w-5 h-5 text-mint group-hover:text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">script<span className="text-mint ml-1">Go</span></span>
                    </Link>
                    <div className="h-6 w-px bg-white/5" />
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-mint shadow-[0_0_15px_rgba(180,219,192,0.6)] animate-pulse" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-mint italic">Campaign Command</h2>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <button
                        onClick={() => setSelectedCalendar(null)}
                        className="text-[9px] font-black uppercase tracking-[0.4em] text-white/80 hover:text-white transition-colors italic px-4 py-2"
                    >
                        History Archive
                    </button>
                    <div className="h-6 w-px bg-white/5" />
                    <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5">
                        <Settings className="w-4 h-4 text-white/70" />
                    </button>
                </div>
            </header>

            {/* Strategy Floor */}
            <main className="flex-1 overflow-y-auto custom-scrollbar relative">
                {/* Visual Flair */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.1, 0.2, 0.1],
                        }}
                        transition={{ duration: 15, repeat: Infinity }}
                        className="absolute -top-1/4 -left-1/4 w-full h-full bg-mint/5 blur-[120px] rounded-full"
                    />
                    <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "radial-gradient(#ffffff 0.5px, transparent 0.5px)", backgroundSize: "40px 40px" }} />
                </div>

                <div className="max-w-[1600px] mx-auto p-12 space-y-12">

                    {/* Planner Command Module */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card bg-[#0a0607]/60 p-10 border-white/[0.05] relative overflow-hidden group mb-16"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-mint/[0.02] to-transparent pointer-events-none" />

                        <div className="relative z-10 flex flex-col lg:flex-row gap-12">
                            {/* Concept Core */}
                            <div className="flex-1 space-y-6">
                                <div className="flex items-center gap-4 text-mint">
                                    <div className="w-8 h-8 rounded-lg bg-mint/10 flex items-center justify-center">
                                        <Map className="w-4 h-4" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">Campaign Blueprint</span>
                                </div>
                                <textarea
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="Enter campaign concept or theme..."
                                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 text-sm font-medium focus:border-mint/30 outline-none min-h-[140px] resize-none transition-all placeholder:text-white/5 italic text-white leading-relaxed"
                                    required
                                />
                                <div className="space-y-4 pt-4 border-t border-white/[0.03]">
                                    <div className="flex items-center gap-4 text-white/70">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                                            <Users className="w-4 h-4" />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Target Audience</span>
                                    </div>
                                    <input
                                        type="text"
                                        value={targetAudience}
                                        onChange={(e) => setTargetAudience(e.target.value)}
                                        placeholder="e.g., Aspiring Entrepreneurs"
                                        className="w-full h-14 bg-white/[0.02] border border-white/[0.08] rounded-2xl px-6 text-sm font-medium focus:border-mint/30 outline-none transition-all text-white italic placeholder:text-white/30"
                                    />
                                </div>
                            </div>

                            {/* Options Matrix */}
                            <div className="lg:w-[600px] grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-[9px] font-black text-white/50 uppercase tracking-[0.6em] ml-1 italic">Duration</label>
                                    <div className="flex gap-2">
                                        {[7, 14, 30].map(d => (
                                            <button
                                                key={d}
                                                type="button"
                                                onClick={() => setDays(d)}
                                                className={`flex-1 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${days === d ? 'bg-mint text-coffee shadow-lg shadow-mint/20' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
                                            >
                                                {d}d
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[9px] font-black text-white/50 uppercase tracking-[0.6em] ml-1 italic">Content Vibe</label>
                                    <div className="flex flex-wrap gap-2">
                                        {["Professional", "Epic", "Funny", "Educational"].map(v => (
                                            <button
                                                key={v}
                                                type="button"
                                                onClick={() => setTone(v)}
                                                className={`px-3 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${tone === v ? 'bg-mint text-coffee' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
                                            >
                                                {v}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[9px] font-black text-white/50 uppercase tracking-[0.6em] ml-1 italic">Platform</label>
                                    <div className="flex flex-wrap gap-2">
                                        {["YouTube", "TikTok", "Reels", "LinkedIn"].map(p => (
                                            <button
                                                key={p}
                                                type="button"
                                                onClick={() => setPlatform(p)}
                                                className={`px-3 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${platform === p ? 'bg-mint text-coffee' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
                                            >
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[9px] font-black text-white/50 uppercase tracking-[0.6em] ml-1 italic">Language</label>
                                    <div className="flex flex-wrap gap-2">
                                        {["English", "Tamil", "Spanish", "Hindi"].map(l => (
                                            <button
                                                key={l}
                                                type="button"
                                                onClick={() => setLanguage(l)}
                                                className={`px-3 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${language === l ? 'bg-mint text-coffee' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
                                            >
                                                {l}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={loading}
                                    className="col-span-2 bg-white text-coffee h-16 rounded-[20px] shadow-2xl shadow-mint/10 hover:bg-mint hover:scale-[1.01] transition-all flex items-center justify-center gap-4 font-black text-[11px] uppercase tracking-[0.3em] italic group mt-2"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" /> Initialize Strategy</>}
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {selectedCalendar ? (
                        <div className="space-y-12 pb-40">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">{selectedCalendar.length} Day Sequence</h3>
                                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic">Timeline View</p>
                                </div>
                                <button
                                    onClick={() => router.push(`/editor?id=${selectedCalendarId}`)}
                                    className="px-8 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] text-white hover:bg-mint hover:text-coffee transition-all italic flex items-center gap-3"
                                >
                                    <PencilLine className="w-4 h-4" /> Open in Full Editor
                                </button>
                                <button
                                    onClick={handleCopyAll}
                                    className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] transition-all italic flex items-center gap-3 ${copied ? 'bg-mint text-coffee' : 'bg-white/5 border border-white/10 text-white/40 hover:text-white'}`}
                                >
                                    {copied ? <CheckCircle2 className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> : <Copy className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
                                    {copied ? 'Copied' : 'Copy Strategy'}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7 gap-8">
                                {selectedCalendar.map((day, idx) => (
                                    <motion.button
                                        key={idx}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: idx * 0.05 }}
                                        whileHover={{ y: -10, scale: 1.02 }}
                                        onClick={() => setSelectedDay(day)}
                                        className={`group relative p-10 min-h-[340px] rounded-[40px] border transition-all flex flex-col justify-between overflow-hidden ${selectedDay?.day === day.day ? 'bg-mint border-mint shadow-2xl shadow-mint/30' : 'bg-[#0f090a]/40 border-white/[0.05] hover:border-mint/30 hover:bg-[#140d0e]'}`}
                                    >
                                        <div className="absolute top-0 right-0 p-6">
                                            <div className={`w-1.5 h-1.5 rounded-full ${selectedDay?.day === day.day ? 'bg-coffee/40' : 'bg-mint animate-pulse shadow-[0_0_8px_#B4DBC0]'}`} />
                                        </div>

                                        <div className="space-y-6">
                                            <div className={`text-[10px] font-black uppercase tracking-[0.5em] ${selectedDay?.day === day.day ? 'text-coffee/40' : 'text-white/10 group-hover:text-mint transition-colors'}`}>Node {day.day}</div>
                                            <div className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-all shadow-xl ${selectedDay?.day === day.day ? 'bg-coffee/10 text-coffee' : 'bg-white/5 text-mint group-hover:bg-mint group-hover:text-coffee'}`}>
                                                {dayIcons[idx % dayIcons.length]}
                                            </div>
                                        </div>

                                        <div className="space-y-4 text-left">
                                            <div className={`font-black italic text-sm leading-tight uppercase tracking-tighter line-clamp-4 ${selectedDay?.day === day.day ? 'text-coffee' : 'text-white'}`}>
                                                {day.title}
                                            </div>
                                            <div className={`text-[8px] font-black uppercase tracking-[0.3em] ${selectedDay?.day === day.day ? 'text-coffee/40' : 'text-white/10'}`}>
                                                Directive Initialized
                                            </div>
                                        </div>

                                        <div className="absolute -bottom-8 -right-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                            <Layers className="w-24 h-24 text-white" />
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-16">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {calendars.map((cal) => (
                                    <motion.button
                                        key={cal.id}
                                        whileHover={{ scale: 1.02, y: -5 }}
                                        onClick={() => { setSelectedCalendar(cal.content); setSelectedCalendarId(cal.id); setSelectedDay(null); }}
                                        className="text-left p-10 rounded-[40px] bg-[#0a0607]/40 border border-white/5 hover:border-mint/20 transition-all flex flex-col justify-between min-h-[280px] group relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                                            <CalendarIcon className="w-20 h-20 text-white" />
                                        </div>
                                        <div className="space-y-4 relative z-10">
                                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-mint group-hover:bg-mint group-hover:text-coffee transition-all">
                                                <Target className="w-6 h-6" />
                                            </div>
                                            <h4 className="text-xl font-black italic uppercase tracking-tighter text-white line-clamp-3 leading-none">
                                                {cal.title.split(':')[1] || cal.title}
                                            </h4>
                                        </div>
                                        <div className="flex items-center justify-between relative z-10">
                                            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-white/40 italic">{new Date(cal.created_at).toLocaleDateString()}</span>
                                            <ChevronRight className="w-4 h-4 text-mint/0 group-hover:text-mint group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </motion.button>
                                ))}
                            </div>

                            {calendars.length === 0 && (
                                <div className="h-[40vh] flex flex-col items-center justify-center text-center space-y-10">
                                    <div className="w-32 h-32 rounded-[40px] bg-white/[0.02] border border-white/[0.05] flex items-center justify-center relative group">
                                        <div className="absolute inset-0 bg-mint/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <Map className="w-12 h-12 text-mint opacity-10 group-hover:opacity-100 transition-all group-hover:scale-125" />
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-3xl font-black italic text-white uppercase tracking-tighter">Plan your next move.</h3>
                                        <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.6em] italic">Enter a campaign concept above to initialize your strategy.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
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
                                            <p className="text-[10px] font-black uppercase tracking-[0.6em] text-white/20 italic">Day Details</p>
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
                                                <Zap className="w-4 h-4" /> Script Content
                                            </div>
                                            <div className="space-y-8">
                                                {selectedDay.script.map((s, i) => <p key={i} className="text-sm text-white font-semibold leading-relaxed italic">{s.audio}</p>)}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-10 border-t border-white/[0.05] flex justify-end gap-6 bg-white/[0.02]">
                                    <button
                                        onClick={handleCopyDay}
                                        className={`h-14 px-12 rounded-full font-black text-[10px] uppercase tracking-[0.4em] transition-all italic flex items-center gap-3 ${copied ? 'bg-mint text-coffee' : 'bg-white/5 border border-white/10 text-white/40 hover:text-white'}`}
                                    >
                                        {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        {copied ? 'Copied Day' : 'Copy Post'}
                                    </button>
                                    <button onClick={() => router.push(`/editor?id=${selectedCalendarId}`)} className="bg-white text-coffee h-14 px-12 rounded-full font-black text-[10px] uppercase tracking-[0.4em] hover:bg-mint hover:scale-105 transition-all shadow-2xl shadow-mint/10 italic">Open Editor</button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}
