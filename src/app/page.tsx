"use client";

import Link from "next/link";
import { Layout, Sparkles, Send, Shield, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      {/* Decorative Blur Backgrounds */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/10 blur-[120px] rounded-full" />
      </div>

      {/* Nav */}
      <nav className="border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-600/20">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic">Script<span className="text-indigo-400">GO</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-400 uppercase tracking-widest italic">
            <Link href="#features" className="hover:text-indigo-400 transition-colors">Features</Link>
            <Link href="/login" className="px-6 py-2.5 bg-slate-900 border border-slate-800 hover:border-indigo-500 rounded-full transition-all text-slate-200">Access Engine</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-32 text-center space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] animate-fade-in shadow-[0_0_20px_rgba(99,102,241,0.1)]">
            <Zap className="w-3 h-3 fill-indigo-400" /> Powered by Gemini 2.0 Flash
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter italic leading-[0.9] bg-gradient-to-b from-white via-white to-slate-500 bg-clip-text text-transparent">
            CRAFT YOUR NEXT <br /> <span className="text-indigo-500 italic drop-shadow-[0_0_30px_rgba(99,102,241,0.3)]">VIRAL MASTERPIECE.</span>
          </h1>
          <p className="text-slate-500 text-xl md:text-2xl max-w-3xl mx-auto italic font-medium leading-relaxed">
            Stop staring at a blank screen. Generate studio-quality scripts for YouTube, TikTok, and LinkedIn in seconds.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
          <Link
            href="/login"
            className="w-full sm:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest text-sm rounded-[24px] shadow-2xl shadow-indigo-600/40 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 group italic"
          >
            Start Creating Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button
            onClick={() => alert("Demo coming soon! Sign in to try the live editor.")}
            className="w-full sm:w-auto px-10 py-5 bg-slate-900/50 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold uppercase tracking-widest text-xs rounded-[24px] transition-all flex items-center justify-center gap-3 italic"
          >
            <Play className="w-4 h-4 fill-slate-300 text-slate-300" /> Watch Demo
          </button>
        </div>

        {/* Dashboard Preview */}
        <div className="pt-20 relative group px-4">
          <div className="absolute inset-0 bg-indigo-600/20 blur-[120px] rounded-full scale-75 group-hover:scale-100 transition-transform duration-1000" />

          <div className="relative glass border border-slate-800/80 rounded-[40px] p-2 shadow-2xl overflow-hidden max-w-5xl mx-auto transform hover:-rotate-1 transition-transform duration-500">
            <div className="bg-slate-950/90 w-full rounded-[32px] border border-slate-800/50 overflow-hidden flex flex-col h-[500px]">
              {/* Mock Editor Header */}
              <div className="h-14 border-b border-slate-800 px-6 flex items-center justify-between bg-slate-900/40">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                </div>
                <div className="px-4 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  Editor / viral_hook_v2.mp4
                </div>
                <div className="w-12 h-6 bg-indigo-600/20 rounded-lg" />
              </div>

              {/* Mock Editor Body */}
              <div className="flex-1 flex overflow-hidden">
                {/* Left Panel */}
                <div className="w-1/3 border-r border-slate-800 p-6 space-y-6 bg-slate-900/20">
                  <div className="space-y-2">
                    <div className="h-2 w-12 bg-slate-800 rounded" />
                    <div className="h-20 w-full bg-slate-800/40 rounded-xl" />
                  </div>
                  <div className="space-y-2 pt-4">
                    <div className="h-2 w-16 bg-slate-800 rounded" />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-8 bg-indigo-600 rounded-lg" />
                      <div className="h-8 bg-slate-800 rounded-lg" />
                    </div>
                  </div>
                </div>
                {/* Right Editor */}
                <div className="flex-1 p-0 overflow-y-auto">
                  <div className="grid grid-cols-2 bg-slate-900/60 p-4 border-b border-slate-800">
                    <div className="h-2 w-20 bg-indigo-400/50 rounded" />
                    <div className="h-2 w-20 bg-emerald-400/50 rounded ml-4" />
                  </div>
                  {[
                    { v: "Cinematic close-up of neon city lights", a: "Deep atmospheric synth music starts playing" },
                    { v: "Fast glitch transition to high-speed drone shot", a: "Voiceover: In a world where AI defines the future..." },
                    { v: "Text overlay 'THE REVOLUTION' with fire glow", a: "Bass drop hits with mechanical sound effects" }
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-2 group border-b border-slate-800/50">
                      <div className="p-6 text-[11px] text-slate-500 italic font-medium leading-relaxed border-r border-slate-800/30">
                        {row.v}
                      </div>
                      <div className="p-6 text-[11px] text-slate-300 font-bold leading-relaxed">
                        {row.a}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Float Tag */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4 pointer-events-none group-hover:opacity-0 transition-opacity">
              <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-600 animate-bounce">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">Live Interactive Demo</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-40">
          {[
            { icon: <Zap className="text-indigo-400" />, title: "Hyper-Speed", desc: "Generate multi-scene scripts in under 3 seconds with Gemini 2.0." },
            { icon: <Sparkles className="text-emerald-400" />, title: "Dual-Stream", desc: "Sync your visuals and audio perfectly with our split-screen editor." },
            { icon: <CalendarIcon className="text-amber-400" />, title: "Auto-Calendar", desc: "Plan 7 or 30 days of consecutive content in one single click." },
            { icon: <Shield className="text-blue-400" />, title: "Cloud Sync", desc: "Save your creations to Supabase and access them anywhere, anytime." }
          ].map((f, i) => (
            <div key={i} className="p-8 glass border border-slate-800 rounded-[40px] text-left space-y-4 hover:border-indigo-500/50 transition-all hover:bg-slate-900/40 relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-indigo-500/5">
                {f.icon}
              </div>
              <h3 className="text-xl font-black italic tracking-tighter text-slate-100">{f.title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed italic">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-800/50 py-20 bg-slate-950/30">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Layout className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter italic">Script<span className="text-indigo-400 font-black">GO</span></span>
          </div>
          <p className="text-slate-600 text-sm font-medium italic">© 2026 ScriptGO AI. Built for the next generation of creators.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-slate-500 hover:text-white transition-colors"><Globe className="w-5 h-5" /></Link>
            <Link href="#" className="text-slate-500 hover:text-white transition-colors"><Shield className="w-5 h-5" /></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
