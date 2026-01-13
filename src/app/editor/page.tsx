"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Send, ArrowLeft, Save, LogOut, Zap,
    Sparkles, Filter, Globe, Users, Layers, ChevronLeft,
    Settings, PencilLine, Terminal, BookOpen, Activity, Cpu,
    Rocket, Wand2, Boxes, Palette, Layout, Command, Shield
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

export default function EditorPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-coffee flex items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 bg-mint rounded-[20px] flex items-center justify-center animate-bounce shadow-2xl shadow-mint/20">
                        <PencilLine className="w-8 h-8 text-coffee" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic animate-pulse">Syncing Foundry...</span>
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
                    flattened.push({ visual: `[ Node ${day.day} // ${day.title} ]`, audio: "Sequence Initialized" });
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
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!scriptId) return;
        setSaveLoading(true);
        try {
            await updateScript(scriptId, script);
            alert("Archive Synced.");
        } catch (error) {
            console.error(error);
        } finally {
            setSaveLoading(false);
        }
    };

    const handleEdit = (index: number, field: keyof ScriptRow, value: string) => {
        const newScript = [...script];
        newScript[index][field] = value;
        setScript(newScript);
    };

    return (
        <div className="min-h-screen bg-coffee text-honeydew flex overflow-hidden font-sans selection:bg-mint/30">
            {/* Sidebar: Industrial Workspace */}
            <aside className="w-[380px] border-r border-white/[0.03] bg-[#0a0607] flex flex-col shrink-0 relative">
                <div className="p-8 border-b border-white/[0.03] flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-9 h-9 bg-white/[0.03] border border-white/[0.08] rounded-xl flex items-center justify-center group-hover:bg-mint transition-all shadow-xl">
                            <ChevronLeft className="w-5 h-5 text-mint group-hover:text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">Editor<span className="text-mint ml-1">Go</span></span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-12 pb-40">
                    <section className="space-y-6">
                        <div className="flex items-center gap-4 text-mint">
                            <div className="w-8 h-8 rounded-lg bg-mint/10 flex items-center justify-center">
                                <Terminal className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">The Blueprint</span>
                        </div>
                        <div className="space-y-4">
                            <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Project Theme</label>
                            <textarea
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="Enter your script concept here..."
                                className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 text-sm font-medium focus:border-mint/30 outline-none min-h-[140px] resize-none transition-all placeholder:text-white/5 leading-relaxed text-white italic"
                            />
                        </div>
                    </section>

                    <section className="space-y-10 pt-10 border-t border-white/[0.03]">
                        <div className="flex items-center gap-4 text-white/40">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                <Settings className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Parameters</span>
                        </div>
                        <div className="grid grid-cols-1 gap-8">
                            {[
                                { icon: <Globe className="w-4 h-4" />, label: "Platform", value: platform, setter: setPlatform, options: ["YouTube", "TikTok", "Reels", "Shorts"] },
                                { icon: <Zap className="w-4 h-4" />, label: "Vibe", value: tone, setter: setTone, options: ["Professional", "Epic", "Funny", "Storytelling", "Educational"] },
                                { icon: <Boxes className="w-4 h-4" />, label: "Structure", value: framework, setter: setFramework, options: ["None", "AIDA", "PAS", "Hero's Journey"] },
                                { icon: <LanguagesIcon className="w-4 h-4" />, label: "Language", value: language, setter: setLanguage, options: ["English", "Spanish", "French", "German", "Japanese", "Hindi"] }
                            ].map(item => (
                                <div key={item.label} className="space-y-3">
                                    <div className="flex items-center gap-3 ml-1 text-white/20">
                                        {item.icon}
                                        <label className="text-[9px] font-black uppercase tracking-[0.4em] italic leading-none">{item.label}</label>
                                    </div>
                                    <div className="relative group">
                                        <select
                                            value={item.value}
                                            onChange={(e) => item.setter(e.target.value)}
                                            className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl px-6 py-4 text-[10px] font-black uppercase tracking-[0.3em] italic outline-none cursor-pointer appearance-none group-hover:bg-white/[0.04] transition-all text-white"
                                        >
                                            {item.options.map(opt => <option key={opt} className="bg-coffee text-white">{opt}</option>)}
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/10 group-hover:text-mint transition-colors">
                                            <Plus className="w-3 h-3" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Fitted Generate Button: Sticky at bottom of sidebar */}
                <div className="absolute bottom-0 left-0 right-0 p-8 pt-4 bg-gradient-to-t from-[#0a0607] via-[#0a0607] to-transparent z-10">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-mint text-coffee h-16 rounded-[24px] shadow-2xl shadow-mint/20 hover:shadow-mint/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 font-black text-[11px] uppercase tracking-[0.3em] italic group"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" /> Start Synthesis</>}
                    </button>
                </div>
            </aside>

            {/* Production Floor */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                <header className="h-20 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/80 backdrop-blur-3xl border-b border-white/[0.03]">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-mint animate-pulse shadow-[0_0_10px_#B4DBC0]" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-mint italic">Foundry_Core // Production_Ready</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="h-8 w-px bg-white/5" />
                        <button
                            onClick={handleSave}
                            disabled={saveLoading}
                            className="bg-white text-coffee px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-mint transition-all shadow-xl italic"
                        >
                            {saveLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Commit Archive
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <div className="max-w-5xl mx-auto pb-40">
                        {script.length > 0 ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card overflow-hidden bg-[#0f090a]/40 border-white/[0.05]"
                            >
                                <div className="grid grid-cols-2 bg-white/[0.02] border-b border-white/[0.05] text-[10px] font-black text-white/20 uppercase tracking-[0.5em] italic">
                                    <div className="p-8 border-r border-white/5 flex items-center gap-3">
                                        <Palette className="w-4 h-4" /> Visual Direction
                                    </div>
                                    <div className="p-8 flex items-center gap-3">
                                        <Activity className="w-4 h-4" /> Narrative Flow
                                    </div>
                                </div>

                                {script.map((row, i) => (
                                    <div key={i} className="grid grid-cols-2 border-b border-white/[0.03] last:border-0 min-h-[160px] group">
                                        <textarea
                                            value={row.visual}
                                            onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                            className="w-full bg-transparent p-10 text-sm text-white/40 focus:text-white focus:bg-white/[0.02] outline-none resize-none h-full border-r border-white/[0.03] transition-all leading-relaxed font-medium italic"
                                            placeholder="..."
                                        />
                                        <textarea
                                            value={row.audio}
                                            onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                            className="w-full bg-transparent p-10 text-sm text-white focus:bg-mint/[0.03] outline-none resize-none h-full transition-all font-semibold leading-relaxed italic"
                                            placeholder="..."
                                        />
                                    </div>
                                ))}

                                <div className="p-10 bg-white/[0.01]">
                                    <button
                                        onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                        className="w-full py-6 rounded-2xl border border-dashed border-white/10 text-white/10 hover:text-mint hover:border-mint/30 hover:bg-mint/5 transition-all text-[10px] font-black uppercase tracking-[0.4em] italic flex items-center justify-center gap-4"
                                    >
                                        <Plus className="w-4 h-4" /> Expand Workspace Sequence
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="h-[70vh] flex flex-col items-center justify-center text-center space-y-10">
                                <div className="w-32 h-32 rounded-[40px] bg-white/[0.02] border border-white/[0.05] flex items-center justify-center relative group">
                                    <div className="absolute inset-0 bg-mint/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <Rocket className="w-12 h-12 text-mint opacity-20 group-hover:opacity-100 transition-all group-hover:scale-125" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-3xl font-black italic text-white uppercase tracking-tighter">Foundry Ready.</h3>
                                    <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.6em] italic">Define parameters on the left to start synthesis.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Metadata */}
                <div className="h-12 border-t border-white/[0.03] flex items-center justify-between px-10 bg-[#0a0607]/50">
                    <div className="flex items-center gap-6 text-[8px] font-black text-white/10 uppercase tracking-[0.4em] italic">
                        <span className="flex items-center gap-2"><Command className="w-2.5 h-2.5" /> Core Stable</span>
                        <span className="flex items-center gap-2"><Shield className="w-2.5 h-2.5" /> Output Encrypted</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
