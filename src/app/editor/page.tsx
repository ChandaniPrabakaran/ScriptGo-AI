"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Send, Clipboard, ArrowLeft, Save, LogOut, Zap,
    Sparkles, Filter, Globe, Users, Maximize2, Layout, Layers, Command, ChevronLeft,
    Settings, Play, Target, Sparkles as SparkleIcon, PencilLine, Terminal, BookOpen, Languages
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
            <div className="min-h-screen bg-coffee flex items-center justify-center">
                <div className="flex flex-col items-center gap-8">
                    <div className="w-20 h-20 bg-grape rounded-3xl flex items-center justify-center animate-bounce shadow-2xl shadow-grape/40">
                        <PencilLine className="w-10 h-10 text-white" />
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
                    flattened.push({ visual: `[ NODE ${day.day} // ${day.title.toUpperCase()} ]`, audio: "SEQUENCE INITIALIZED" });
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
            alert("Foundry Sync Successful");
        } catch (error) {
            alert("Link error.");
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
        alert("Cipher copied to clipboard.");
    };

    return (
        <div className="h-screen bg-coffee text-honeydew flex overflow-hidden font-sans">
            {/* Control Panel: The Input Deck */}
            <aside className="w-[420px] border-r border-honeydew/5 bg-[#0f090a] flex flex-col shrink-0">
                <div className="p-12 border-b border-honeydew/5 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-4 group">
                        <div className="w-10 h-10 bg-grape/10 border border-grape/20 rounded-xl flex items-center justify-center transition-all group-hover:bg-grape">
                            <ChevronLeft className="w-5 h-5 text-grape group-hover:text-honeydew" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter uppercase italic">Editor<span className="text-grape">Go</span></span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar space-y-16">
                    <section className="space-y-6">
                        <div className="flex items-center gap-3 text-grape">
                            <Terminal className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Campaign Foundation</span>
                        </div>
                        <textarea
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="Input your core concept or hook cluster..."
                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-[32px] p-8 text-sm font-medium focus:ring-1 focus:ring-grape/50 outline-none min-h-[220px] resize-none transition-all placeholder:text-honeydew/10 leading-relaxed italic"
                        />
                    </section>

                    <section className="space-y-10 pt-6 border-t border-honeydew/5">
                        <div className="flex items-center gap-3 text-white">
                            <Settings className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Engine Parameters</span>
                        </div>
                        <div className="grid grid-cols-1 gap-8">
                            {[
                                { icon: <Globe className="w-4 h-4" />, label: "Target Platform", value: platform, setter: setPlatform, options: ["YouTube", "TikTok", "Reels", "Shorts"] },
                                { icon: <SparkleIcon className="w-4 h-4" />, label: "Creative Vibe", value: tone, setter: setTone, options: ["Professional", "Funny", "Epic", "Storytelling", "Educational"] },
                                { icon: <BookOpen className="w-4 h-4" />, label: "Retention Pattern", value: framework, setter: setFramework, options: ["None", "AIDA", "PAS", "Hero's Journey"] },
                                { icon: <Languages className="w-4 h-4" />, label: "Output Language", value: language, setter: setLanguage, options: ["English", "Spanish", "French", "German", "Japanese", "Hindi"] }
                            ].map(item => (
                                <div key={item.label} className="space-y-3">
                                    <div className="flex items-center gap-2 ml-1 text-honeydew/30">
                                        {item.icon}
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em]">{item.label}</label>
                                    </div>
                                    <div className="relative">
                                        <select
                                            value={item.value}
                                            onChange={(e) => item.setter(e.target.value)}
                                            className="w-full bg-[#1c1214] border border-honeydew/5 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest italic focus:ring-1 focus:ring-grape/50 outline-none cursor-pointer appearance-none hover:bg-white/[0.02] transition-all"
                                        >
                                            {item.options.map(opt => <option key={opt} className="bg-coffee text-honeydew">{opt}</option>)}
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-honeydew/20">
                                            <Plus className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="p-12 border-t border-honeydew/5 bg-[#0a0607]">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="primary-button w-full flex items-center justify-center gap-4 disabled:opacity-50 !py-6 !rounded-[24px] shadow-2xl shadow-grape/20 group"
                    >
                        {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> START SYNTHESIS</>}
                    </button>
                    <p className="text-[8px] text-center mt-6 font-black text-honeydew/10 uppercase tracking-[0.6em] italic animate-pulse">Neural Engine v4.2 Ready for Input</p>
                </div>
            </aside>

            {/* Main Production Floor */}
            <main className="flex-1 flex flex-col bg-coffee overflow-hidden relative">
                {/* Background Textures */}
                <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-midnight/20 to-transparent -z-10" />

                <header className="h-24 sticky top-0 z-40 flex items-center justify-between px-16 bg-coffee/80 backdrop-blur-3xl border-b border-honeydew/5">
                    <div className="flex items-center gap-6">
                        <div className="w-2.5 h-2.5 rounded-full bg-grape shadow-[0_0_20px_#9B287B] animate-pulse" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-honeydew/40 italic">Segment Production Build-Alpha</h2>
                    </div>
                    <div className="flex items-center gap-8">
                        <button onClick={copyToClipboard} className="text-xs font-black text-honeydew/20 hover:text-white transition-colors px-6 uppercase tracking-widest italic tracking-[0.2em]">Plaintext Export</button>
                        <button
                            onClick={handleSave}
                            disabled={saveLoading}
                            className="bg-honeydew text-coffee px-10 py-3.5 rounded-full font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:brightness-110 transition-all shadow-xl shadow-honeydew/5 italic active:scale-95"
                        >
                            {saveLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Sync to Foundry
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-16 custom-scrollbar">
                    <div className="max-w-6xl mx-auto pb-80">
                        <AnimatePresence mode="wait">
                            {script.length > 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bento-card bg-[#110a0c]/40 border-honeydew/5 p-0 overflow-hidden shadow-[0_100px_150px_rgba(0,0,0,0.8)] rounded-[48px]"
                                >
                                    <div className="grid grid-cols-2 bg-midnight/30 border-b border-honeydew/5 text-[10px] font-black text-honeydew/20 uppercase tracking-[0.4em] italic">
                                        <div className="p-10 border-r border-honeydew/5 flex items-center gap-4">
                                            <div className="w-8 h-8 bg-grape/10 rounded-xl flex items-center justify-center text-grape font-black">X</div>
                                            Visual Directives
                                        </div>
                                        <div className="p-10 flex items-center gap-4 bg-white/[0.01]">
                                            <div className="w-8 h-8 bg-white/5 rounded-xl flex items-center justify-center text-honeydew font-black">Y</div>
                                            Audio Narrative
                                        </div>
                                    </div>

                                    {script.map((row, i) => (
                                        <div key={i} className="grid grid-cols-2 border-b border-honeydew/5 last:border-0 group relative hover:bg-white/[0.01] transition-colors">
                                            <textarea
                                                value={row.visual}
                                                onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                                placeholder="[ INSERT VISUAL CUE ]"
                                                className="w-full bg-transparent p-12 text-sm text-honeydew/40 focus:text-white focus:bg-grape/5 outline-none resize-none min-h-[250px] border-r border-honeydew/5 transition-all italic leading-[2] font-medium"
                                            />
                                            <textarea
                                                value={row.audio}
                                                onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                                placeholder="[ INSERT DIALOGUE / NARRATIVE ]"
                                                className="w-full bg-transparent p-12 text-sm text-white focus:bg-grape/10 outline-none resize-none min-h-[250px] transition-all font-black leading-[2] italic"
                                            />
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-grape scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />
                                        </div>
                                    ))}

                                    <div className="p-12 bg-midnight/20">
                                        <button
                                            onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                            className="w-full py-8 rounded-[32px] border-2 border-dashed border-honeydew/5 text-honeydew/20 hover:text-grape hover:border-grape/40 hover:bg-grape/5 transition-all text-xs font-black uppercase tracking-[0.4em] italic"
                                        >
                                            + Expand Narrative Pipeline
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-[70vh] flex flex-col items-center justify-center text-center space-y-12"
                                >
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-grape/20 blur-[150px] rounded-full scale-150 animate-pulse" />
                                        <div className="w-64 h-64 rounded-[80px] bg-midnight/20 border border-honeydew/5 flex items-center justify-center shadow-3xl relative z-10 group overflow-hidden">
                                            <FilmStripIcon className="w-20 h-20 text-grape opacity-20 group-hover:scale-125 transition-transform duration-1000" />
                                            <div className="absolute inset-0 bg-gradient-to-tr from-grape/5 to-transparent" />
                                        </div>
                                    </div>
                                    <div className="space-y-6 max-w-lg">
                                        <h3 className="text-4xl font-black italic tracking-tighter text-honeydew uppercase tracking-widest leading-none">Engine <span className="text-grape italic animate-pulse">Primed</span></h3>
                                        <p className="text-honeydew/40 text-xl font-medium leading-relaxed italic uppercase tracking-[0.1em]">Input your campaign coordinates on the left deck to begin narrative synthesis.</p>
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
