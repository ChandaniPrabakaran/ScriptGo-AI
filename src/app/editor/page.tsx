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
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic animate-pulse">Loading Editor...</span>
                </div>
            </div>
        }>
            <EditorContent />
        </Suspense>
    );
}

function EditorContent() {
    const [projectTitle, setProjectTitle] = useState("");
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
            setProjectTitle(data.title);
            setTopic(data.description || "");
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
            const result = await generateScript({
                topic: projectTitle || topic,
                tone,
                platform,
                language,
                framework
            });
            setScript(result.content);
            setScriptId(result.id);
            if (!projectTitle) setProjectTitle(result.title);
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
            alert("Script Saved.");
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
            {/* Sidebar: Editor Settings */}
            <aside className="w-[380px] border-r border-white/[0.03] bg-[#0a0607] flex flex-col shrink-0 relative">
                <div className="p-8 border-b border-white/[0.03] flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-9 h-9 bg-white/[0.03] border border-white/[0.08] rounded-xl flex items-center justify-center group-hover:bg-mint transition-all shadow-xl">
                            <ChevronLeft className="w-5 h-5 text-mint group-hover:text-coffee" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">script<span className="text-mint ml-1">Go</span></span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-12 pb-12">
                    <section className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-mint">
                                <div className="w-8 h-8 rounded-lg bg-mint/10 flex items-center justify-center">
                                    <Terminal className="w-4 h-4" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Concept</span>
                            </div>
                            <textarea
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="Describe your vision..."
                                className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 text-sm font-medium focus:border-mint/30 outline-none min-h-[140px] resize-none transition-all placeholder:text-white/5 leading-relaxed text-white italic"
                            />
                        </div>
                    </section>

                    <section className="space-y-10 pt-10 border-t border-white/[0.03]">
                        <div className="flex items-center gap-4 text-white/40">
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                <Settings className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Settings</span>
                        </div>
                        <div className="space-y-10">
                            {/* Platform Quick Toggle */}
                            <div className="space-y-4">
                                <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Target Platform</label>
                                <div className="flex flex-wrap gap-2">
                                    {["YouTube", "TikTok", "Reels", "Shorts", "LinkedIn"].map(p => (
                                        <button
                                            key={p}
                                            onClick={() => setPlatform(p)}
                                            className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${platform === p ? 'bg-mint text-coffee scale-105' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Vibe Quick Toggle */}
                            <div className="space-y-4">
                                <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Script Vibe / Tone</label>
                                <div className="flex flex-wrap gap-2">
                                    {["Professional", "Epic", "Funny", "Storytelling", "Educational"].map(t => (
                                        <button
                                            key={t}
                                            onClick={() => setTone(t)}
                                            className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${tone === t ? 'bg-mint text-coffee scale-105 shadow-xl shadow-mint/20' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Framework Quick Toggle */}
                            <div className="space-y-4">
                                <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Framework / Structure</label>
                                <div className="flex flex-wrap gap-2">
                                    {["None", "AIDA", "PAS", "Story"].map(f => (
                                        <button
                                            key={f}
                                            onClick={() => setFramework(f)}
                                            className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${framework === f ? 'bg-mint text-coffee scale-105 shadow-xl shadow-mint/20' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Language Quick Toggle */}
                            <div className="space-y-4">
                                <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.6em] ml-1 italic">Output Language</label>
                                <div className="flex flex-wrap gap-2">
                                    {["English", "Tamil", "Spanish", "French", "German", "Japanese", "Hindi"].map(l => (
                                        <button
                                            key={l}
                                            onClick={() => setLanguage(l)}
                                            className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${language === l ? 'bg-mint text-coffee scale-105 shadow-xl shadow-mint/20' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
                                        >
                                            {l}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Live Analytics Widget */}
                    <div className="glass-card bg-[#0f090a]/80 p-6 border-white/5 space-y-4">
                        <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-[0.4em] text-white/20 italic">
                            <span>Script Analytics</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <div className="text-xl font-black text-white italic tracking-tighter">{script.reduce((acc, row) => acc + row.audio.split(' ').length, 0)}</div>
                                <div className="text-[7px] font-black text-white/10 uppercase tracking-widest">Words</div>
                            </div>
                            <div className="space-y-1 text-right">
                                <div className="text-xl font-black text-mint italic tracking-tighter">{platform}</div>
                                <div className="text-[7px] font-black text-white/10 uppercase tracking-widest">Format</div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="w-full bg-mint text-coffee h-16 rounded-[24px] shadow-2xl shadow-mint/20 hover:shadow-mint/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 font-black text-[11px] uppercase tracking-[0.3em] italic group"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" /> Generate Script</>}
                        </button>
                    </div>
                </div>
            </aside>

            {/* Production Floor */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                {/* Visual Flair: Shifting Background Aura */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.5, 0.3],
                            rotate: [0, 5, 0]
                        }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute -top-1/4 -right-1/4 w-full h-full bg-mint/5 blur-[120px] rounded-full"
                    />
                    <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(#ffffff 0.5px, transparent 0.5px)", backgroundSize: "40px 40px" }} />
                </div>

                <header className="h-20 sticky top-0 z-40 flex items-center justify-between px-10 bg-coffee/60 backdrop-blur-3xl border-b border-white/[0.03]">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-mint animate-pulse shadow-[0_0_10px_#B4DBC0]" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-mint italic">
                            {projectTitle ? `scriptGo // ${projectTitle}` : "scriptGo // Ready to write"}
                        </h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="h-8 w-px bg-white/5" />
                        <button
                            onClick={handleSave}
                            disabled={saveLoading}
                            className="bg-white text-coffee px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-mint transition-all shadow-xl italic"
                        >
                            {saveLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Save Script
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
                                        <Activity className="w-4 h-4" /> Audio / Voiceover
                                    </div>
                                </div>

                                {script.map((row, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="grid grid-cols-2 border-b border-white/[0.03] last:border-0 min-h-[160px] group relative focus-within:z-10"
                                    >
                                        <div className="absolute inset-0 bg-mint/[0.01] opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
                                        <textarea
                                            value={row.visual}
                                            onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                            className="w-full bg-transparent p-10 text-sm text-white/30 focus:text-white focus:bg-white/[0.01] outline-none resize-none h-full border-r border-white/[0.03] transition-all leading-relaxed font-medium italic relative z-10"
                                            placeholder="Describe visual sequence..."
                                        />
                                        <textarea
                                            value={row.audio}
                                            onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                            className="w-full bg-transparent p-10 text-sm text-white focus:bg-mint/[0.03] outline-none resize-none h-full transition-all font-semibold leading-relaxed italic relative z-10"
                                            placeholder="Write script dialog..."
                                        />
                                    </motion.div>
                                ))}

                                <div className="p-10 bg-white/[0.01]">
                                    <button
                                        onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                        className="w-full py-6 rounded-2xl border border-dashed border-white/10 text-white/10 hover:text-mint hover:border-mint/30 hover:bg-mint/5 transition-all text-[10px] font-black uppercase tracking-[0.4em] italic flex items-center justify-center gap-4"
                                    >
                                        <Plus className="w-4 h-4" /> Add Row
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
                                    <h3 className="text-3xl font-black italic text-white uppercase tracking-tighter">Editor Ready.</h3>
                                    <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.6em] italic">Enter topic on the left to start writing.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Metadata */}
                <div className="h-12 border-t border-white/[0.03] flex items-center justify-between px-10 bg-[#0a0607]/50">
                    <div className="flex items-center gap-6 text-[8px] font-black text-white/10 uppercase tracking-[0.4em] italic">
                        <span className="flex items-center gap-2"><Command className="w-2.5 h-2.5" /> System Stable</span>
                        <span className="flex items-center gap-2"><Shield className="w-2.5 h-2.5" /> Secure Session</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
