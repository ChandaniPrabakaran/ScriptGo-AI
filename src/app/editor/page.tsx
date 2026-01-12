"use client";

import { useState, useEffect, Suspense } from "react";
import { generateScript, updateScript } from "@/app/actions/generateScript";
import { Loader2, Plus, Send, Clipboard, ArrowLeft, Save, LogOut, Zap, Sparkles, Filter, Globe, Users } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { signOut } from "@/app/actions/auth";

interface ScriptRow {
    visual: string;
    audio: string;
}

export default function EditorPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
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

            // If it's a calendar, flatten the multiple days into one script list
            if (data.platform === "Calendar" && Array.isArray(data.content)) {
                const flattenedScript: ScriptRow[] = [];
                data.content.forEach((day: any) => {
                    // Add a separator for the day
                    flattenedScript.push({
                        visual: `[ DAY ${day.day} ]`,
                        audio: day.title.toUpperCase()
                    });
                    // Add the day's script segments
                    if (Array.isArray(day.script)) {
                        flattenedScript.push(...day.script);
                    }
                    // Add empty spacer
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
            // Pass length and audience in the prompt for more detailed results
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
            alert("Failed to generate script. Please check your OpenRouter quota.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!scriptId) return;
        setSaveLoading(true);
        try {
            await updateScript(scriptId, script);
            alert("Saved successfully!");
        } catch (error) {
            alert("Failed to save changes.");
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
        const text = script
            .map((row) => `VISUAL: ${row.visual}\nAUDIO: ${row.audio}`)
            .join("\n\n");
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans">
            {/* Sidebar - Advanced Settings */}
            <div className="w-full md:w-[380px] border-b md:border-b-0 md:border-r border-slate-800 flex flex-col h-screen bg-slate-900/20 backdrop-blur-xl z-20">
                <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard" className="p-2 hover:bg-slate-800 rounded-xl transition-all border border-transparent hover:border-slate-700">
                            <ArrowLeft className="w-5 h-5 text-slate-400" />
                        </Link>
                        <span className="font-black tracking-tighter text-lg italic">
                            Script<span className="text-indigo-400">Gen</span>
                        </span>
                    </div>
                    <form action={signOut}>
                        <button className="p-2 text-slate-500 hover:text-red-400 transition-colors">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </form>
                </div>

                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-8 pb-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-indigo-400 mb-2">
                            <Zap className="w-4 h-4" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Primary Input</span>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-slate-500 uppercase ml-1">Topic / Core Idea</label>
                            <textarea
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="What's the video about?"
                                className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none min-h-[140px] resize-none transition-all placeholder:text-slate-700 font-medium leading-relaxed shadow-inner"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-2 text-emerald-400 mb-2">
                            <Filter className="w-4 h-4" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Contextual Controls</span>
                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-slate-500 uppercase ml-1">Platform</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {["YouTube", "TikTok", "Shorts", "LinkedIn"].map((p) => (
                                        <button
                                            key={p}
                                            type="button"
                                            onClick={() => setPlatform(p)}
                                            className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all ${platform === p
                                                ? "bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/20"
                                                : "bg-slate-900/50 border-slate-800 text-slate-500 hover:border-slate-600"
                                                }`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" /> Creative Tone
                                </label>
                                <select
                                    value={tone}
                                    onChange={(e) => setTone(e.target.value)}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all font-medium appearance-none cursor-pointer"
                                >
                                    {["Professional", "Funny", "Epic", "Storytelling", "Educational", "Angry"].map(t => (
                                        <option key={t} className="bg-slate-900">{t}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                                        Length
                                    </label>
                                    <select
                                        value={length}
                                        onChange={(e) => setLength(e.target.value)}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2.5 text-[10px] font-bold focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    >
                                        <option>Bite-sized</option>
                                        <option>Standard</option>
                                        <option>In-depth</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                                        Audience
                                    </label>
                                    <select
                                        value={audience}
                                        onChange={(e) => setAudience(e.target.value)}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2.5 text-[10px] font-bold focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    >
                                        <option>General</option>
                                        <option>Experts</option>
                                        <option>Beginners</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                                        <Globe className="w-3 h-3" /> Language
                                    </label>
                                    <select
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2.5 text-[10px] font-bold focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    >
                                        {["English", "Tamil", "Hindi", "Spanish", "French", "German"].map(l => (
                                            <option key={l}>{l}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                                        <Filter className="w-3 h-3" /> Framework
                                    </label>
                                    <select
                                        value={framework}
                                        onChange={(e) => setFramework(e.target.value)}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2.5 text-[10px] font-bold focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    >
                                        <option>None</option>
                                        <option>AIDA (Attention, Interest, Desire, Action)</option>
                                        <option>PAS (Problem, Agitation, Solution)</option>
                                        <option>Storytelling</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-800 bg-slate-950/20 backdrop-blur-md">
                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-[0.1em] text-xs py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50 shadow-xl shadow-indigo-600/20 group"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4 group-hover:rotate-12 transition-transform" /> Craft High-Quality Script</>}
                    </button>
                </div>
            </div>

            {/* Main Content - Editor */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-950">
                <div className="border-b border-slate-800 p-5 px-10 flex justify-between items-center bg-slate-950/40 backdrop-blur-2xl z-10 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Editor Workspace</h2>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={copyToClipboard}
                            className="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2 transition-all active:scale-95"
                            disabled={script.length === 0}
                        >
                            <Clipboard className="w-3.5 h-3.5" /> Copy Text
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-slate-200 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 shadow-xl shadow-white/5"
                            disabled={script.length === 0 || saveLoading}
                        >
                            {saveLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                            {saveLoading ? "Syncing..." : "Commit Changes"}
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    <div className="max-w-5xl mx-auto h-full">
                        {script.length > 0 ? (
                            <div className="grid grid-cols-1 divide-y divide-slate-800 border border-slate-800 rounded-[40px] overflow-hidden bg-slate-900/20 backdrop-blur-md shadow-2xl relative">
                                {/* Decorative glow */}
                                <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/5 blur-[100px] pointer-events-none rounded-full" />
                                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-600/5 blur-[100px] pointer-events-none rounded-full" />

                                <div className="grid grid-cols-2 bg-slate-900/40 font-black text-slate-500 text-[10px] uppercase tracking-[0.2em] p-6 border-b border-slate-800 backdrop-blur-md sticky top-0 z-10">
                                    <div className="flex items-center gap-2">
                                        <span className="w-5 h-5 bg-slate-800 rounded flex items-center justify-center text-indigo-400">1</span>
                                        Visual Composition
                                    </div>
                                    <div className="pl-6 border-l border-slate-800 flex items-center gap-2">
                                        <span className="w-5 h-5 bg-slate-800 rounded flex items-center justify-center text-emerald-400">2</span>
                                        Audio & Dialogue
                                    </div>
                                </div>
                                {script.map((row, i) => (
                                    <div key={i} className="grid grid-cols-2 group hover:bg-indigo-500/[0.02] transition-colors relative">
                                        <div className="absolute left-0 top-0 bottom-0 w-0 group-hover:w-1 bg-indigo-500 transition-all" />
                                        <textarea
                                            value={row.visual}
                                            onChange={(e) => handleEdit(i, "visual", e.target.value)}
                                            className="w-full bg-transparent p-8 text-sm text-slate-400 focus:text-slate-200 focus:bg-indigo-900/10 outline-none resize-none min-h-[160px] border-r border-slate-800 transition-all font-medium leading-relaxed italic"
                                            placeholder="What do we see?"
                                        />
                                        <textarea
                                            value={row.audio}
                                            onChange={(e) => handleEdit(i, "audio", e.target.value)}
                                            className="w-full bg-transparent p-8 text-sm text-slate-100 focus:bg-emerald-900/10 outline-none resize-none min-h-[160px] transition-all font-semibold leading-relaxed"
                                            placeholder="What do we hear?"
                                        />
                                    </div>
                                ))}
                                <div className="p-4 bg-slate-900/20">
                                    <button
                                        onClick={() => setScript([...script, { visual: "", audio: "" }])}
                                        className="w-full py-4 rounded-2xl border border-dashed border-slate-700 text-slate-500 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-slate-800/20 transition-all flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest italic"
                                    >
                                        <Plus className="w-4 h-4" /> Insert New Scene Segment
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-10 group">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] animate-pulse" />
                                    <div className="w-32 h-32 rounded-[48px] bg-slate-900/50 border border-slate-800 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700 shadow-2xl">
                                        <Sparkles className="w-12 h-12 text-indigo-500 animate-pulse" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-3xl font-black italic tracking-tighter bg-gradient-to-r from-white via-indigo-200 to-slate-400 bg-clip-text text-transparent">
                                        Awaiting Inspiration
                                    </h3>
                                    <p className="text-slate-500 text-lg max-w-[420px] mx-auto italic font-medium leading-relaxed">
                                        Define your viral potential on the left sidebar and watch our engine craft your masterpiece.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
