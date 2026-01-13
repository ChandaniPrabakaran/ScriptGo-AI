"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Send, Clipboard, ArrowLeft, Save, LogOut, Zap,
    Sparkles, Filter, Globe, Users, Maximize2, Layout, Layers, Command, ChevronLeft,
    Settings, Play, Target, Sparkles as SparkleIcon, PencilLine, Terminal, BookOpen,
    Shield, Activity, Cpu
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { signOut } from "@/app/actions/auth";
import { motion, AnimatePresence } from "framer-motion";

interface ScriptRow {
    visual: string;
    audio: string;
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

export default function EditorPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-coffee flex items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 bg-grape rounded-2xl flex items-center justify-center animate-bounce shadow-2xl shadow-grape/40">
                        <PencilLine className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-honeydew/20 italic animate-pulse">Initializing Engine...</span>
                </div>
            </div>
        }>
            <EditorContent />
        </Suspense>
    );
}

function EditorContent() {
    const [topic, setTopic] = useState("");
    const [tone, setTone] = useState("Professional");
    const [platform, setPlatform] = useState("YouTube");
    const [language, setLanguage] = useState("English");
    const [framework, setFramework] = useState("None");

    const [loading, setLoading] = useState(false);
    const [saveLoading, setSaveLoading] = useState(false);
    const [script, setScript] = useState<ScriptRow[]>([]);
    const [scriptId, setScriptId] = useState<string | null>(null);

    const router = useRouter();
    const searchParams = useSearchParams();
    const supabase = createClient();

    useEffect(() => {
        const id = searchParams.get("id");
        if (id) {
            setScriptId(id);
            fetchScript(id);
        }
    }, [searchParams]);

    const fetchScript = async (id: string) => {
        const { data } = await supabase.from("scripts").select("*").eq("id", id).single();
        if (data) {
            setTopic(data.title);
            setPlatform(data.platform);
            if (data.platform === "Calendar" && Array.isArray(data.content)) {
                const flattened: ScriptRow[] = [];
                data.content.forEach((day: any) => {
                    flattened.push({ visual: `[ NODE ${day.day} // ${day.title.toUpperCase()} ]`, audio: "SEQUENCE INITIALIZED" });
                    if (Array.isArray(day.script)) flattened.push(...day.script);
                    flattened.push({ visual: "", audio: "" });
                });
                setScript(flattened);
            } else {
                setScript(data.content || []);
            }
        }
    };

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await generateScript({ topic, tone, platform, language, framework });
            setScript(result.content);
            setScriptId(result.id);
            router.push(`/editor?id=${result.id}`);
        } catch (error) {
            alert("Payload synchronization error.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!scriptId) return;
        setSaveLoading(true);
        try {
            await updateScript(scriptId, script);
            alert("Foundry records updated.");
        } catch (error) {
            alert("Save synchronization failed.");
        } finally {
            setSaveLoading(false);
        }
    };

    const handleEdit = (index: number, field: keyof ScriptRow, value: string) => {
        const newScript = [...script];
        newScript[index][field] = value;
        setScript(newScript);
    };

    const copyToClipboard = () => {
        const text = script.map(r => `Visual: ${r.visual}\nAudio: ${r.audio}`).join("\n\n");
        navigator.clipboard.writeText(text);
        alert("Cipher copied to clipboard.");
    };

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex overflow-hidden font-sans selection:bg-cyan/30">
            {/* Sidebar: The Deck (Slimmed) */}
            <aside className="w-[380px] border-r border-honeydew/5 bg-[#0a0607] flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-8 border-b border-honeydew/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-8 h-8 bg-grape/10 border border-grape/20 rounded-lg flex items-center justify-center transition-all group-hover:bg-cyan">
                            <ChevronLeft className="w-4 h-4 text-grape group-hover:text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">Foundry<span className="text-cyan italic">Go</span></span>
                    </Link>
                </div>

                <div className="p-8 space-y-10 flex-1">
                    <section className="space-y-6">
                        <div className="flex items-center gap-3 text-cyan">
                            <Terminal className="w-4 h-4" />
                            <span className="text-[9px] font-black uppercase tracking-[0.4em] italic">Narrative Input</span>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[9px] font-black text-honeydew/40 uppercase tracking-[0.3em] ml-1">Theme Coordinates</label>
                            <textarea
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="Enter campaign theme..."
                                className="w-full bg-[#1c1214] border border-honeydew/5 rounded-[24px] p-6 text-xs font-medium focus:ring-1 focus:ring-cyan/30 outline-none min-h-[120px] resize-none transition-all placeholder:text-honeydew/10 leading-relaxed italic"
                            />
                        </div>
                    </section>

                    <section className="space-y-8 pt-6 border-t border-honeydew/5">
                        <div className="flex items-center gap-3 text-white">
                            <Settings className="w-4 h-4" />
                            <span className="text-[9px] font-black uppercase tracking-[0.4em] italic">Engine Parameters</span>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { icon: <Globe className="w-3.5 h-3.5" />, label: "Target Platform", value: platform, setter: setPlatform, options: ["YouTube", "TikTok", "Reels", "Shorts"] },
                                { icon: <SparkleIcon className="w-3.5 h-3.5" />, label: "Creative Vibe", value: tone, setter: setTone, options: ["Professional", "Funny", "Epic", "Storytelling", "Educational"] },
                                { icon: <BookOpen className="w-3.5 h-3.5" />, label: "Retention Pattern", value: framework, setter: setFramework, options: ["None", "AIDA", "PAS", "Hero's Journey"] },
                                { icon: <LanguagesIcon className="w-3.5 h-3.5" />, label: "Output Language", value: language, setter: setLanguage, options: ["English", "Spanish", "French", "German", "Japanese", "Hindi"] }
                            ].map(item => (
                                <div key={item.label} className="space-y-2">
                                    <div className="flex items-center gap-2 ml-1 text-honeydew/30">
                                        {item.icon}
                                        <label className="text-[9px] font-black uppercase tracking-[0.3em]">{item.label}</label>
                                    </div>
                                    <div className="relative">
                                        <select
                                            value={item.value}
                                            onChange={(e) => item.setter(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-2xl px-5 py-3 text-[10px] font-black uppercase tracking-widest italic focus:ring-1 focus:ring-cyan/30 outline-none cursor-pointer appearance-none hover:bg-white/[0.02] transition-all"
                                        >
                                            {item.options.map(opt => <option key={opt} className="bg-coffee text-honeydew">{opt}</option>)}
                                        </select>
                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20">
                                            <Plus className="w-3 h-3" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="p-8 border-t border-honeydew/5 bg-[#0a0607]">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-grape text-honeydew flex items-center justify-center gap-3 disabled:opacity-50 !py-4 !rounded-2xl shadow-xl shadow-grape/10 hover:bg-cyan hover:text-coffee transition-all group font-black text-[10px] uppercase tracking-widest italic"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4" /> START SYNTHESIS</>}
                    </button>
                </div>
            </aside>

            {/* Main Production Floor (Slimmed Header/Footer) */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-midnight/20 to-transparent -z-10" />

                <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-12 bg-coffee/80 backdrop-blur-3xl border-b border-honeydew/5 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_15px_#00F5FF] animate-pulse" />
                        <h2 className="text-[9px] font-black uppercase tracking-[0.4em] text-cyan italic">Segment Production Build_Alpha</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <button onClick={copyToClipboard} className="text-[9px] font-black text-honeydew/20 hover:text-cyan transition-colors uppercase tracking-[0.3em] italic">Export_Cipher</button>
                        <button
                            onClick={handleSave}
                            disabled={saveLoading}
                            className="bg-honeydew text-coffee px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-cyan transition-all shadow-xl shadow-cyan/5 italic active:scale-95"
                        >
                            {saveLoading ? <Loader2 className="w-3 h-4 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                            Sync_Vault
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <div className="max-w-5xl mx-auto pb-40">
                        <AnimatePresence mode="wait">
                            {script.length > 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-[#110a0c]/40 border border-honeydew/5 overflow-hidden shadow-3xl rounded-[40px]"
                                >
                                    <div className="grid grid-cols-2 bg-midnight/30 border-b border-honeydew/5 text-[9px] font-black text-honeydew/20 uppercase tracking-[0.4em] italic">
                                        <div className="p-8 border-r border-honeydew/5 flex items-center gap-3">
                                            <div className="w-6 h-6 bg-grape/10 rounded-lg flex items-center justify-center text-grape text-[8px]">X</div>
                                            Visual Directives
                                        </div>
                                        <div className="p-8 flex items-center gap-3 bg-white/[0.01]">
                                            <div className="w-6 h-6 bg-white/5 rounded-lg flex items-center justify-center text-honeydew text-[8px]">Y</div>
                                            Audio Narrative
                                        </div>
                                    </div>

                                    {script.map((row, i) => (
                                        <div key={i} className="grid grid-cols-2 border-b border-honeydew/5 last:border-0 group relative hover:bg-white/[0.01] transition-colors min-h-[180px]">
                                            <textarea
                                                value={row.visual}
                                                onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                                placeholder="[ INSERT VISUAL CUE ]"
                                                className="w-full bg-transparent p-8 text-xs text-honeydew/40 focus:text-white focus:bg-cyan/5 outline-none resize-none h-full border-r border-honeydew/5 transition-all italic leading-relaxed font-medium"
                                            />
                                            <textarea
                                                value={row.audio}
                                                onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                                placeholder="[ INSERT DIALOGUE / NARRATIVE ]"
                                                className="w-full bg-transparent p-8 text-xs text-white focus:bg-grape/10 outline-none resize-none h-full transition-all font-black leading-relaxed italic"
                                            />
                                        </div>
                                    ))}

                                    <div className="p-8 bg-midnight/20">
                                        <button
                                            onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                            className="w-full py-6 rounded-[24px] border border-dashed border-honeydew/5 text-honeydew/10 hover:text-cyan hover:border-cyan/40 hover:bg-cyan/5 transition-all text-[9px] font-black uppercase tracking-[0.4em] italic"
                                        >
                                            + Expand Narrative Pipeline
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-[60vh] flex flex-col items-center justify-center text-center space-y-8"
                                >
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-cyan/10 blur-[100px] rounded-full scale-150 animate-pulse" />
                                        <div className="w-48 h-48 rounded-[64px] bg-midnight/20 border border-honeydew/5 flex items-center justify-center shadow-3xl relative z-10 group overflow-hidden">
                                            <FilmStripIcon className="w-16 h-16 text-cyan opacity-20 group-hover:scale-110 transition-transform duration-1000" />
                                            <div className="absolute inset-0 bg-gradient-to-tr from-cyan/5 to-transparent" />
                                        </div>
                                    </div>
                                    <div className="space-y-4 max-w-lg">
                                        <h3 className="text-2xl font-black italic tracking-tighter text-honeydew uppercase tracking-widest">Engine <span className="text-cyan italic">Primed</span></h3>
                                        <p className="text-honeydew/20 text-xs font-black uppercase tracking-[0.3em] leading-relaxed italic">Input coordinates on the left deck to begin narrative synthesis.</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
}
