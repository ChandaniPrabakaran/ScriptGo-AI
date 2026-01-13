"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Rocket, Wand2, BarChart3, Clock, ArrowRight, Sparkles,
  ChevronRight, Play, Zap, Shield, Globe, Cpu, Layers,
  Terminal, Search, Palette, Activity
} from "lucide-react";
import Link from "next/link";
import { useState, useRef } from "react";

const typewriterWords = [
  "Narratives", "Engagement", "Retention", "ROI", "Attention", "Conversion",
  "Algorithms", "Engines", "Sovereignty", "Identity"
];

// High-end interactive background
const MeshGradient = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        x: [0, 50, 0],
        y: [0, -30, 0]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-mint/10 blur-[120px] rounded-full opacity-60"
    />
    <motion.div
      animate={{
        scale: [1, 1.3, 1],
        x: [0, -80, 0],
        y: [0, 60, 0]
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute -bottom-[10%] -right-[10%] w-[70%] h-[70%] bg-grape/10 blur-[150px] rounded-full opacity-40"
    />
    <div className="absolute inset-0 bg-[#120C0D]/20 backdrop-blur-[100px]" />
    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
  </div>
);

export default function LandingPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={targetRef} className="min-h-screen bg-coffee text-honeydew font-sans selection:bg-mint/30 overflow-x-hidden">
      <MeshGradient />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/[0.03] bg-[#120C0D]/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-10 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-mint rounded-lg flex items-center justify-center shadow-lg shadow-mint/20 group-hover:rotate-12 transition-transform">
              <Rocket className="w-4 h-4 text-coffee" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">Script<span className="text-mint ml-1">Go</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-12">
            {["Technology", "Foundry", "Network"].map((item) => (
              <Link key={item} href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-mint transition-colors italic">{item}</Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all italic">Access</Link>
            <Link href="/login" className="bg-white text-coffee px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-mint transition-all shadow-xl italic">Initialize</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-10">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-mint text-[10px] font-black uppercase tracking-[0.4em] mb-12 italic shadow-2xl"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Neural Synthesis V4.0 Online
          </motion.div>

          <h1 className="text-7xl lg:text-[140px] font-black italic tracking-tighter text-white uppercase leading-[0.8] mb-12 relative">
            Master the <br />
            <span className="text-gradient">Logic of Viral</span>
          </h1>

          <p className="max-w-xl text-white/40 text-sm font-medium uppercase tracking-[0.1em] leading-relaxed mb-16 italic border-l-2 border-mint/20 pl-8">
            Deploy advanced narrative synthesis to dominate the core attention economy. Your strategy, engineered by script logic.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <Link href="/login" className="bg-white text-coffee h-20 px-12 rounded-[32px] font-black text-sm uppercase tracking-[0.2em] hover:bg-mint hover:scale-105 transition-all shadow-2xl shadow-mint/10 flex items-center gap-4 italic group">
              Start Synthesis <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <button className="flex items-center gap-4 text-white/40 hover:text-white transition-all group">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-mint transition-all">
                <Play className="w-6 h-6 fill-white/10 group-hover:fill-mint" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Watch Protocol</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Integrated "Magic" Features */}
      <section className="py-40 px-10 relative">
        <div className="max-w-7xl mx-auto space-y-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Zap />, title: "Hyper Retention", desc: "Engineered hooks that dominate initial scroll behavior." },
              { icon: <Shield />, title: "Brand Identity", desc: "Coherent logic systems that preserve your digital authority." },
              { icon: <BarChart3 />, title: "ROI Mastery", desc: "Narratives optimized for conversion and market synthesis." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                className="glass-card bg-[#120C0D]/40 p-12 space-y-8 group hover:border-mint/30 transition-all border-white/[0.03]"
              >
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-mint group-hover:bg-mint group-hover:text-coffee transition-all shadow-xl">
                  {feature.icon}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-black italic tracking-tighter text-white uppercase">{feature.title}</h3>
                  <p className="text-sm font-medium text-white/20 italic leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Magical Matrix Section */}
          <div className="glass-card bg-[#0a0607]/60 p-20 relative overflow-hidden group border-white/[0.05]">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mint/5 blur-[120px] -z-10 group-hover:bg-mint/10 transition-all" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <div className="inline-flex items-center gap-3 text-[10px] font-black text-mint uppercase tracking-[0.5em] italic">
                  <Layers className="w-4 h-4" /> Neural Layer Active
                </div>
                <h2 className="text-5xl font-black italic tracking-tighter text-white uppercase leading-none">
                  Your creative <br /> workforce, <span className="text-gradient">automated.</span>
                </h2>
                <p className="text-white/20 text-sm font-medium leading-relaxed italic uppercase tracking-wider">
                  ScriptGo isn't just a tool; it's a production foundry. From epoch planning to final synthesis, dominated by algorithm-first logic.
                </p>
                <Link href="/login" className="inline-flex items-center gap-4 text-white hover:text-mint transition-all text-[11px] font-black uppercase tracking-[0.4em] italic group">
                  Initialize Foundry <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>

              <div className="relative aspect-square bg-[#120C0D] rounded-[48px] border border-white/[0.05] shadow-2xl overflow-hidden group">
                <div className="absolute inset-0 grid grid-cols-6 gap-px p-px">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ backgroundColor: "rgba(180, 219, 192, 0.1)" }}
                      className="bg-coffee/50 border border-white/[0.02]"
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-mint/20 blur-[60px] animate-pulse rounded-full" />
                  <Rocket className="w-16 h-16 text-mint opacity-40 animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-10 border-t border-white/[0.03] bg-[#120C0D]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
                <Rocket className="w-4 h-4 text-white/40" />
              </div>
              <span className="text-xl font-black text-white uppercase italic tracking-tighter">ScriptGo</span>
            </Link>
            <p className="text-[9px] font-black text-white/10 uppercase tracking-[0.5em] italic text-center md:text-left">Nexus Production Stable // 2026</p>
          </div>

          <div className="flex items-center gap-12">
            {["Security", "Access", "Protocols"].map(item => (
              <Link key={item} href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-white transition-colors italic">{item}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
