"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import {
    Loader2, Plus, Send, Clipboard, ArrowLeft, Save, LogOut, Zap,
    Sparkles, Filter, Globe, Users, Maximize2, Layout, Layers, Command, ChevronLeft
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
                <Loader2 className="w-10 h-10 animate-spin text-teal" />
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
                    flattened.push({ visual: `[ Day ${day.day} ]`, audio: day.title.toUpperCase() });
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
            alert("Generation failed.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!scriptId) return;
        setSaveLoading(true);
        try {
            await updateScript(scriptId, script);
            alert("Script synced successfully.");
        } catch (error) {
            alert("Sync failed.");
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
        alert("Copied to clipboard!");
    };

    return (
        <div className="h-screen bg-prussian text-slate-100 flex overflow-hidden">
            {/* Control Sidebar */}
            <aside className="w-80 border-r border-dusk/20 bg-space/20 flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
                <div className="p-6 border-b border-dusk/10">
                    <Link href="/dashboard" className="flex items-center gap-3 text-sm font-bold text-slate-400 hover:text-white transition-colors">
                        <ChevronLeft className="w-4 h-4" /> Back to Library
                    </Link>
                </div>

                <div className="p-6 space-y-8 flex-1">
                    <section className="space-y-3">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Campaign Topic</label>
                        <textarea
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="Describe your hook..."
                            className="w-full bg-prussian/50 border border-dusk/30 rounded-2xl p-4 text-sm font-medium focus:ring-1 focus:ring-teal/50 outline-none min-h-[120px] resize-none transition-all"
                        />
                    </section>

                    <section className="space-y-4 pt-4 border-t border-dusk/10">
                        {[
                            { label: "Platform", value: platform, setter: setPlatform, options: ["YouTube", "TikTok", "Reels", "Shorts"] },
                            { label: "Creative Tone", value: tone, setter: setTone, options: ["Professional", "Funny", "Epic", "Storytelling", "Educational"] },
                            { label: "Framework", value: framework, setter: setFramework, options: ["None", "AIDA", "PAS", "Storytelling"] }
                        ].map(control => (
                            <div key={control.label} className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">{control.label}</label>
                                <select
                                    value={control.value}
                                    onChange={(e) => control.setter(e.target.value)}
                                    className="w-full bg-prussian/50 border border-dusk/30 rounded-xl px-4 py-2.5 text-xs font-bold focus:ring-1 focus:ring-teal/50 outline-none cursor-pointer"
                                >
                                    {control.options.map(opt => <option key={opt} className="bg-prussian">{opt}</option>)}
                                </select>
                            </div>
                        ))}
                    </section>
                </div>

                <div className="p-6 border-t border-dusk/10 bg-prussian/50">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-teal text-prussian font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-ice transition-all disabled:opacity-50 shadow-xl shadow-teal/5"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4" /> Generate Script</>}
                    </button>
                </div>
            </aside>

            {/* Editor Workspace */}
            <main className="flex-1 flex flex-col bg-[#070b19] overflow-hidden">
                <header className="h-16 border-b border-dusk/10 px-8 flex justify-between items-center bg-prussian/40 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-teal shadow-[0_0_8px_#5BC0BE]" />
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Collaborative Workspace</h2>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={copyToClipboard} className="px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest border border-dusk/30 text-slate-400 hover:text-white transition-all">Copy Plaintext</button>
                        <button onClick={handleSave} disabled={saveLoading} className="px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest bg-white text-prussian hover:bg-teal transition-all flex items-center gap-2">
                            {saveLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                            Sync Progress
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <div className="max-w-5xl mx-auto pb-40">
                        {script.length > 0 ? (
                            <div className="bg-space/10 border border-dusk/10 rounded-[40px] overflow-hidden shadow-2xl">
                                <div className="grid grid-cols-2 bg-space/40 border-b border-dusk/10 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                    <div className="p-5 border-r border-dusk/10">Visual Composition</div>
                                    <div className="p-5">Audio & Narrative</div>
                                </div>

                                {script.map((row, i) => (
                                    <div key={i} className="grid grid-cols-2 border-b border-dusk/10 last:border-0 group">
                                        <textarea
                                            value={row.visual}
                                            onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                            placeholder="Visual direction..."
                                            className="w-full bg-transparent p-6 text-sm text-slate-400 focus:text-slate-200 focus:bg-teal/5 outline-none resize-none min-h-[160px] border-r border-dusk/10 transition-all italic leading-relaxed"
                                        />
                                        <textarea
                                            value={row.audio}
                                            onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                            placeholder="Audio script..."
                                            className="w-full bg-transparent p-6 text-sm text-slate-100 focus:bg-teal/5 outline-none resize-none min-h-[160px] transition-all font-medium leading-relaxed"
                                        />
                                    </div>
                                ))}

                                <div className="p-6 bg-prussian/30">
                                    <button
                                        onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                        className="w-full py-4 rounded-2xl border-2 border-dashed border-dusk/20 text-slate-500 hover:text-teal hover:border-teal/40 transition-all text-xs font-bold uppercase tracking-widest"
                                    >
                                        + Add New Scene Segment
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                                <div className="w-24 h-24 rounded-[32px] bg-space/40 flex items-center justify-center border border-dusk/20">
                                    <Layers className="w-10 h-10 text-teal/40" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold text-white">Surface Ready</h3>
                                    <p className="text-slate-500 max-w-xs mx-auto text-sm leading-relaxed">Define your campaign core on the left to start weaving your narrative.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
