"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Send, Clipboard, ArrowLeft, Save, LogOut, Zap,
    Sparkles, Filter, Globe, Users, Maximize2, Layout, Layers, Command, ChevronLeft,
    Settings, Play, Target, Sparkles as SparkleIcon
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

export default function EditorPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <Sparkles className="w-12 h-12 text-primary animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-muted">Initializing Engine...</span>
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
    const [length, setLength] = useState("Standard");
    const [audience, setAudience] = useState("General");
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
                    flattened.push({ visual: `[ Node ${day.day} ]`, audio: day.title.toUpperCase() });
                    if (Array.isArray(day.script)) flattened.push(...day.script);
                    flattened.push({ visual: "", audio: "" });
                });
                setScript(flattened);
            } else {
                setScript(data.content);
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
            alert("Generation payload failed to sync.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!scriptId) return;
        setSaveLoading(true);
        try {
            await updateScript(scriptId, script);
        } catch (error) {
            alert("Sync error.");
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
        const text = script.map((row) => `VISUAL: ${row.visual}\nAUDIO: ${row.audio}`).join("\n\n");
        navigator.clipboard.writeText(text);
        alert("Script copied to clipboard.");
    };

    return (
        <div className="h-screen bg-background text-white flex overflow-hidden font-sans">
            {/* Control Panel - Fixed Shell */}
            <aside className="w-[380px] border-r border-white/5 bg-[#050505] flex flex-col shrink-0">
                <div className="p-10 border-b border-white/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center transition-all group-hover:bg-primary">
                            <ChevronLeft className="w-5 h-5 text-primary group-hover:text-white" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase">One<span className="text-primary">Editor</span></span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar space-y-12">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-primary">
                            <SparkleIcon className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Campaign Focus</span>
                        </div>
                        <textarea
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="Architect your core narrative idea here..."
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-sm font-medium focus:ring-1 focus:ring-primary/50 outline-none min-h-[180px] resize-none transition-all placeholder:text-muted/40 leading-relaxed"
                        />
                    </section>

                    <section className="space-y-8 pt-4 border-t border-white/5">
                        <div className="flex items-center gap-2 text-blue-400">
                            <Settings className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Parameters</span>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { label: "Target Platform", value: platform, setter: setPlatform, options: ["YouTube", "TikTok", "Reels", "Shorts"] },
                                { label: "Narrative Tone", value: tone, setter: setTone, options: ["Professional", "Funny", "Epic", "Storytelling", "Educational"] },
                                { label: "Core Framework", value: framework, setter: setFramework, options: ["None", "AIDA", "PAS", "Hero's Journey"] }
                            ].map(item => (
                                <div key={item.label} className="space-y-3">
                                    <label className="text-[10px] font-bold text-muted uppercase tracking-widest ml-1">{item.label}</label>
                                    <select
                                        value={item.value}
                                        onChange={(e) => item.setter(e.target.value)}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-3 text-xs font-bold focus:ring-1 focus:ring-primary/50 outline-none cursor-pointer appearance-none hover:bg-white/[0.05] transition-all"
                                    >
                                        {item.options.map(opt => <option key={opt} className="bg-black text-white">{opt}</option>)}
                                    </select>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="p-10 border-t border-white/5 bg-black/40">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="primary-button w-full flex items-center justify-center gap-3 disabled:opacity-50 !py-5"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4" /> Initialize Engine</>}
                    </button>
                    <p className="text-[9px] text-center mt-5 font-bold text-muted uppercase tracking-[0.3em]">High Precision Content Architecture</p>
                </div>
            </aside>

            {/* Main Workspace Surface */}
            <main className="flex-1 flex flex-col bg-[#020202] overflow-hidden">
                <header className="h-24 sticky top-0 z-40 flex items-center justify-between px-12 bg-black/50 backdrop-blur-2xl border-b border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_#2E72E7]" />
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted">Workspace Mode: Production Build</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <button onClick={copyToClipboard} className="text-sm font-bold text-muted hover:text-white transition-colors px-6">Export Plaintext</button>
                        <button
                            onClick={handleSave}
                            disabled={saveLoading}
                            className="bg-white text-black px-8 py-3 rounded-full font-bold text-xs flex items-center gap-2 hover:bg-slate-200 transition-all shadow-xl shadow-white/5"
                        >
                            {saveLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Sync to Reservoir
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <div className="max-w-6xl mx-auto pb-60">
                        <AnimatePresence mode="wait">
                            {script.length > 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bento-card bg-transparent border-white/10 p-0 overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
                                >
                                    <div className="grid grid-cols-2 bg-white/[0.03] border-b border-white/5 text-[10px] font-bold text-muted uppercase tracking-[0.3em]">
                                        <div className="p-8 border-r border-white/5 flex items-center gap-3 font-black">
                                            <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-black italic">A</div>
                                            Visual Framework
                                        </div>
                                        <div className="p-8 flex items-center gap-3 font-black bg-white/[0.01]">
                                            <div className="w-6 h-6 bg-blue-400/10 rounded-lg flex items-center justify-center text-blue-400 font-black italic">B</div>
                                            Audio Narrative
                                        </div>
                                    </div>

                                    {script.map((row, i) => (
                                        <div key={i} className="grid grid-cols-2 border-b border-white/5 last:border-0 group relative">
                                            <textarea
                                                value={row.visual}
                                                onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                                placeholder="Visual direction..."
                                                className="w-full bg-transparent p-10 text-sm text-muted focus:text-white focus:bg-white/[0.02] outline-none resize-none min-h-[220px] border-r border-white/5 transition-all italic leading-[1.8] font-medium"
                                            />
                                            <textarea
                                                value={row.audio}
                                                onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                                placeholder="Narrative dialogue..."
                                                className="w-full bg-transparent p-10 text-sm text-white focus:bg-white/[0.02] outline-none resize-none min-h-[220px] transition-all font-bold leading-[1.8]"
                                            />
                                            {/* Edge indicator */}
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    ))}

                                    <div className="p-10 bg-black/40">
                                        <button
                                            onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                            className="w-full py-6 rounded-[24px] border border-dashed border-white/10 text-muted hover:text-white hover:border-white/30 hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-[0.2em] italic"
                                        >
                                            + Expand Narrative Sequence
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-[65vh] flex flex-col items-center justify-center text-center space-y-10"
                                >
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full scale-150 animate-pulse" />
                                        <div className="w-48 h-48 rounded-[64px] bg-white/[0.03] border border-white/10 flex items-center justify-center shadow-2xl relative z-10">
                                            <Play className="w-16 h-16 text-primary opacity-30 animate-pulse" />
                                        </div>
                                    </div>
                                    <div className="space-y-4 max-w-sm">
                                        <h3 className="text-3xl font-black italic tracking-tighter text-white uppercase">Engine <span className="text-primary italic">Standby</span></h3>
                                        <p className="text-muted text-lg font-medium leading-relaxed">The production environment is primed. Define your campaign core on the left to begin synthesis.</p>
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
