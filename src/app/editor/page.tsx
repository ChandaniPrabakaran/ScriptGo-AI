"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Send, ArrowLeft, Save, LogOut, Zap,
    Sparkles, Filter, Globe, Users, Layers, ChevronLeft,
    Settings, PencilLine, Terminal, BookOpen, Activity, Cpu
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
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
                    <div className="w-12 h-12 bg-grape rounded-xl flex items-center justify-center animate-bounce shadow-xl">
                        <PencilLine className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/20 italic animate-pulse">Initializing...</span>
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
            alert("Payload error.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!scriptId) return;
        setSaveLoading(true);
        try {
            await updateScript(scriptId, script);
            alert("Saved.");
        } catch (error) {
            alert("Save failed.");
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
        alert("Copied.");
    };

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex overflow-hidden font-sans selection:bg-mint/30">
            {/* Sidebar (Slimmed & Organized) */}
            <aside className="w-[340px] border-r border-white/5 bg-[#0a0607] flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <div className="w-7 h-7 bg-grape/10 border border-grape/20 rounded-lg flex items-center justify-center group-hover:bg-mint transition-colors">
                            <ChevronLeft className="w-4 h-4 text-grape group-hover:text-coffee" />
                        </div>
                        <span className="text-base font-bold tracking-tight uppercase italic text-white leading-none">Editor<span className="text-mint ml-1">Go</span></span>
                    </Link>
                </div>

                <div className="p-6 space-y-8 flex-1">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-mint">
                            <Terminal className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Narrative</span>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[9px] font-bold text-white/20 uppercase tracking-widest ml-1">Theme</label>
                            <textarea
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="Enter theme..."
                                className="w-full bg-[#1c1214] border border-white/5 rounded-2xl p-5 text-xs font-medium focus:ring-1 focus:ring-mint/30 outline-none min-h-[100px] resize-none transition-all placeholder:text-white/5 leading-relaxed italic"
                            />
                        </div>
                    </section>

                    <section className="space-y-6 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-2 text-white/60">
                            <Settings className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Parameters</span>
                        </div>
                        <div className="grid grid-cols-1 gap-5">
                            {[
                                { icon: <Globe className="w-3.5 h-3.5" />, label: "Platform", value: platform, setter: setPlatform, options: ["YouTube", "TikTok", "Reels", "Shorts"] },
                                { icon: <Zap className="w-3.5 h-3.5" />, label: "Vibe", value: tone, setter: setTone, options: ["Professional", "Funny", "Epic", "Storytelling", "Educational"] },
                                { icon: <BookOpen className="w-3.5 h-3.5" />, label: "Pattern", value: framework, setter: setFramework, options: ["None", "AIDA", "PAS", "Hero's Journey"] },
                                { icon: <LanguagesIcon className="w-3.5 h-3.5" />, label: "Language", value: language, setter: setLanguage, options: ["English", "Spanish", "French", "German", "Japanese", "Hindi"] }
                            ].map(item => (
                                <div key={item.label} className="space-y-2">
                                    <div className="flex items-center gap-2 ml-1 text-white/20">
                                        {item.icon}
                                        <label className="text-[9px] font-bold uppercase tracking-widest">{item.label}</label>
                                    </div>
                                    <div className="relative">
                                        <select
                                            value={item.value}
                                            onChange={(e) => item.setter(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-white/5 rounded-xl px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest italic outline-none cursor-pointer appearance-none hover:bg-white/[0.02] transition-all"
                                        >
                                            {item.options.map(opt => <option key={opt} className="bg-coffee text-white">{opt}</option>)}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/10">
                                            <Plus className="w-3 h-3" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="p-6 border-t border-white/5">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-grape text-white flex items-center justify-center gap-3 py-3.5 rounded-xl shadow-lg shadow-grape/10 hover:bg-mint hover:text-coffee transition-all group font-bold text-[10px] uppercase tracking-widest italic"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4" /> Initialize</>}
                    </button>
                </div>
            </aside>

            {/* Main Production Floor */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                <div className="absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-midnight/20 to-transparent -z-10" />

                <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/80 backdrop-blur-3xl border-b border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-mint animate-pulse" />
                        <h2 className="text-[9px] font-bold uppercase tracking-widest text-mint italic">Foundry Module _ Alpha</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <button onClick={copyToClipboard} className="text-[9px] font-bold text-white/20 hover:text-mint transition-colors uppercase tracking-widest italic">Export</button>
                        <button
                            onClick={handleSave}
                            disabled={saveLoading}
                            className="bg-white text-coffee px-6 py-2 rounded-full font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-mint transition-all shadow-xl shadow-mint/5"
                        >
                            {saveLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                            Sync
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    <div className="max-w-4xl mx-auto pb-40">
                        {script.length > 0 ? (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#110a0c]/40 border border-white/5 overflow-hidden rounded-[32px] shadow-2xl"
                            >
                                <div className="grid grid-cols-2 bg-midnight/30 border-b border-white/5 text-[9px] font-bold text-white/20 uppercase tracking-widest italic">
                                    <div className="p-6 border-r border-white/5">Visual Architecture</div>
                                    <div className="p-6 bg-white/[0.01]">Audio Narrative</div>
                                </div>

                                {script.map((row, i) => (
                                    <div key={i} className="grid grid-cols-2 border-b border-white/5 last:border-0 min-h-[140px]">
                                        <textarea
                                            value={row.visual}
                                            onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                            className="w-full bg-transparent p-6 text-xs text-white/40 focus:text-white focus:bg-mint/5 outline-none resize-none h-full border-r border-white/5 transition-all italic leading-relaxed font-medium"
                                        />
                                        <textarea
                                            value={row.audio}
                                            onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                            className="w-full bg-transparent p-6 text-xs text-white focus:bg-grape/10 outline-none resize-none h-full transition-all font-bold leading-relaxed italic"
                                        />
                                    </div>
                                ))}

                                <div className="p-6 bg-midnight/20">
                                    <button
                                        onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                        className="w-full py-4 rounded-xl border border-dashed border-white/10 text-white/10 hover:text-mint hover:border-mint/40 hover:bg-mint/5 transition-all text-[9px] font-bold uppercase tracking-widest italic"
                                    >
                                        + Expand Sequence
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                                <div className="w-24 h-24 rounded-3xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                                    <FilmStripIcon className="w-10 h-10 text-mint opacity-20" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold italic text-white uppercase tracking-widest">Engine Ready</h3>
                                    <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest italic">Input coordinates on the left to begin.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
