"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Send, Clipboard, ArrowLeft, Save, LogOut, Zap,
    Sparkles, Filter, Globe, Users, Maximize2, Layout, Layers, Command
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
            <div className="min-h-screen bg-prussian flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 animate-spin text-teal" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Syncing Engine...</span>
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
        const { data } = await supabase
            .from("scripts")
            .select("*")
            .eq("id", id)
            .single();

        if (data) {
            setTopic(data.title);
            setPlatform(data.platform);
            if (data.platform === "Calendar" && Array.isArray(data.content)) {
                const flattenedScript: ScriptRow[] = [];
                data.content.forEach((day: any) => {
                    flattenedScript.push({
                        visual: `[ DAY ${day.day} ]`,
                        audio: day.title.toUpperCase()
                    });
                    if (Array.isArray(day.script)) {
                        flattenedScript.push(...day.script);
                    }
                    flattenedScript.push({ visual: "", audio: "" });
                });
                setScript(flattenedScript);
            } else {
                setScript(data.content);
            }
        }
    };

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await generateScript({
                topic,
                tone,
                platform,
                language,
                framework
            });
            setScript(result.content);
            setScriptId(result.id);
            router.push(`/editor?id=${result.id}`);
        } catch (error) {
            console.error(error);
            alert("Generation failed. Check API quota.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!scriptId) return;
        setSaveLoading(true);
        try {
            await updateScript(scriptId, script);
            // Optionally add toast notification here
        } catch (error) {
            alert("Failed to sync.");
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
    };

    return (
        <div className="h-screen bg-prussian text-slate-100 flex overflow-hidden font-sans selection:bg-teal/30">
            {/* Sidebar Controls - High Density SaaS UI */}
            <aside className="w-[400px] border-r border-dusk/20 bg-space/10 backdrop-blur-3xl flex flex-col z-40">
                <div className="p-8 border-b border-dusk/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="w-10 h-10 bg-space border border-dusk/30 rounded-xl flex items-center justify-center hover:border-teal/50 transition-all shadow-lg">
                            <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-teal" />
                        </Link>
                        <span className="text-xl font-black tracking-tighter uppercase italic">
                            Script<span className="text-teal">Go</span>
                        </span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-10">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-teal">
                            <Zap className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Campaign Core</span>
                        </div>
                        <textarea
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="Describe the viral hook or narrative arc..."
                            className="w-full bg-space/20 border border-dusk/20 rounded-[24px] p-6 text-sm font-medium focus:ring-2 focus:ring-teal/30 outline-none min-h-[160px] resize-none transition-all placeholder:text-slate-600 leading-relaxed shadow-inner focus:border-teal/50"
                        />
                    </section>

                    <section className="space-y-6">
                        <div className="flex items-center gap-2 text-ice">
                            <Layers className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Engine Parameters</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: "Format", value: platform, options: ["YouTube", "TikTok", "Shorts", "LinkedIn"], setter: setPlatform },
                                { label: "Archetype", value: tone, options: ["Professional", "Funny", "Epic", "Storytelling", "Educational"], setter: setTone },
                                { label: "Intensity", value: length, options: ["Bite-sized", "Standard", "In-depth"], setter: setLength },
                                { label: "Target", value: audience, options: ["General", "Experts", "Beginners"], setter: setAudience },
                                { label: "Locale", value: language, options: ["English", "Tamil", "Hindi", "Spanish", "French"], setter: setLanguage },
                                { label: "Structure", value: framework, options: ["None", "AIDA", "PAS", "Storytelling"], setter: setFramework },
                            ].map((item) => (
                                <div key={item.label} className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{item.label}</label>
                                    <select
                                        value={item.value}
                                        onChange={(e) => item.setter(e.target.value)}
                                        className="w-full bg-space/20 border border-dusk/20 rounded-xl px-4 py-2.5 text-[11px] font-bold focus:ring-1 focus:ring-teal/30 focus:border-teal/50 outline-none transition-all appearance-none cursor-pointer"
                                    >
                                        {item.options.map(opt => <option key={opt} className="bg-prussian">{opt}</option>)}
                                    </select>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="p-8 border-t border-dusk/10 bg-prussian/40 backdrop-blur-md">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-teal text-prussian font-black uppercase tracking-widest text-xs py-5 rounded-[24px] flex items-center justify-center gap-3 transition-all hover:bg-ice active:scale-95 disabled:opacity-50 shadow-2xl shadow-teal/10 group"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Command className="w-4 h-4" /> Initialize Generation</>}
                    </button>
                    <p className="text-[9px] text-center mt-4 font-bold text-slate-600 uppercase tracking-widest italic">Powered by Gemini 2.0 Ultra-Flash pipeline</p>
                </div>
            </aside>

            {/* Editor Surface - High Context Work Mode */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#070b19]">
                <header className="h-20 border-b border-dusk/10 px-10 flex justify-between items-center bg-prussian/30 backdrop-blur-2xl z-10 sticky top-0">
                    <div className="flex items-center gap-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-teal shadow-[0_0_12px_#5BC0BE]" />
                        <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Project Stage: Narrative Development</h2>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={copyToClipboard}
                            className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-dusk/30 text-slate-400 hover:text-white hover:border-teal/50 transition-all flex items-center gap-2 group"
                        >
                            <Clipboard className="w-4 h-4 group-hover:text-teal" /> Export Plaintext
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white text-prussian hover:bg-teal transition-all shadow-xl shadow-white/5 disabled:opacity-50 flex items-center gap-2"
                        >
                            {saveLoading ? <Loader2 className="w-4 h-4 animate-spin text-prussian" /> : <Save className="w-4 h-4" />}
                            Sync to Cloud
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <div className="max-w-6xl mx-auto">
                        <AnimatePresence mode="wait">
                            {script.length > 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="grid grid-cols-1 divide-y divide-dusk/10 border border-dusk/10 rounded-[48px] overflow-hidden bg-space/5 shadow-[0_24px_80px_rgba(0,0,0,0.4)] relative border-collapse"
                                >
                                    {/* Grid Header */}
                                    <div className="grid grid-cols-2 bg-space/30 font-black text-slate-500 text-[10px] uppercase tracking-[0.3em] backdrop-blur-xl sticky top-0 z-10 border-b border-dusk/10">
                                        <div className="p-8 flex items-center gap-3">
                                            <div className="w-6 h-6 bg-teal/10 rounded-lg flex items-center justify-center text-teal border border-teal/20 italic">A</div>
                                            Visual Framework
                                        </div>
                                        <div className="p-8 border-l border-dusk/10 flex items-center gap-3">
                                            <div className="w-6 h-6 bg-ice/10 rounded-lg flex items-center justify-center text-ice border border-ice/20 italic">B</div>
                                            Audio Blueprint
                                        </div>
                                    </div>

                                    {script.map((row, i) => (
                                        <div key={i} className="grid grid-cols-2 group hover:bg-teal/[0.02] transition-colors relative">
                                            <textarea
                                                value={row.visual}
                                                onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                                className="w-full bg-transparent p-10 text-[13px] text-slate-400 focus:text-slate-200 focus:bg-teal/[0.03] outline-none resize-none min-h-[220px] border-r border-dusk/10 transition-all font-medium leading-relaxed italic border-0 focus:ring-0"
                                                placeholder="Visual direction..."
                                            />
                                            <textarea
                                                value={row.audio}
                                                onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                                className="w-full bg-transparent p-10 text-[13px] text-white focus:bg-teal/[0.03] outline-none resize-none min-h-[220px] transition-all font-bold leading-relaxed border-0 focus:ring-0"
                                                placeholder="Audio narrative..."
                                            />
                                            {/* Focal Ring Indicator */}
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    ))}

                                    <div className="p-8 bg-prussian/20">
                                        <button
                                            onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                            className="w-full py-6 rounded-3xl border border-dashed border-dusk/30 text-slate-500 hover:text-teal hover:border-teal/50 hover:bg-teal/5 transition-all flex items-center justify-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] italic"
                                        >
                                            <Plus className="w-4 h-4" /> Expand Narrative Flow
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center space-y-12"
                                >
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-teal/10 blur-[120px] rounded-full scale-150 animate-pulse" />
                                        <div className="w-40 h-40 rounded-[64px] bg-space/20 border border-dusk/20 flex items-center justify-center shadow-2xl relative z-10">
                                            <Maximize2 className="w-16 h-16 text-teal/40 animate-pulse" />
                                        </div>
                                    </div>
                                    <div className="space-y-6 max-w-lg">
                                        <h3 className="text-4xl font-black italic tracking-tighter text-white">System: <span className="text-teal">IDLE</span></h3>
                                        <p className="text-slate-500 text-lg italic font-medium leading-relaxed">
                                            The editor workspace is waiting for primary input parameters. Initialize the engine from the sidebar to begin.
                                        </p>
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
