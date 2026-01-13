"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Sparkles, Send, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon,
  CheckCircle2, Star, Target, Zap as ZapIcon, PencilLine, Terminal, Layers, Shield,
  Cpu, Activity
} from "lucide-react";

const typewriterWords = [
  "Algorithms", "Retention", "ROI", "Attention", "Conversion",
  "Narratives", "Engagement", "Efficiency", "Influence", "Precision"
];

// Floating magic particles
const Particle = ({ delay }: { delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{
      opacity: [0, 0.5, 0],
      scale: [0, 1.5, 0],
      y: [-20, -150],
      x: [0, Math.random() * 100 - 50]
    }}
    transition={{
      duration: 3 + Math.random() * 2,
      repeat: Infinity,
      delay,
      ease: "easeOut"
    }}
    className="absolute w-1 h-1 bg-cyan rounded-full"
  />
);

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % typewriterWords.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-coffee text-honeydew flex flex-col font-sans overflow-x-hidden selection:bg-cyan/30">
      {/* Magic Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => <Particle key={i} delay={i * 0.4} />)}
      </div>

      {/* Navigation */}
      <nav className="h-20 sticky top-0 z-50 flex items-center bg-coffee/80 backdrop-blur-xl border-b border-honeydew/5 px-6">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-grape rounded-xl flex items-center justify-center shadow-lg shadow-grape/20 group-hover:bg-cyan transition-colors duration-500">
              <PencilLine className="w-5 h-5 text-honeydew" />
            </div>
            <span className="text-xl font-black tracking-tighter">Script<span className="text-grape group-hover:text-cyan transition-colors">Go</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <Link href="#features" className="text-[10px] font-black uppercase tracking-[0.3em] text-honeydew/40 hover:text-cyan transition-colors">Features</Link>
            <Link href="#templates" className="text-[10px] font-black uppercase tracking-[0.3em] text-honeydew/40 hover:text-cyan transition-colors">Studio</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="text-[10px] font-black uppercase tracking-[0.3em] text-honeydew hover:text-cyan transition-colors">Workspace</Link>
            <Link href="/login" className="bg-honeydew text-coffee px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-cyan hover:scale-105 transition-all shadow-xl shadow-cyan/5">
              Access Engine
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 relative z-10">
        {/* Interactive Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-24 pb-40 text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,_var(--color-midnight)_0%,_transparent_70%)] opacity-30" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="space-y-10 max-w-5xl mx-auto"
          >
            <div className="space-y-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full bg-midnight/50 border border-cyan/20 text-cyan text-[9px] font-black uppercase tracking-[0.4em] cursor-pointer group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                <span>Neural Synthesis Protocol v4.0</span>
              </motion.div>

              <h1 className="text-6xl md:text-[110px] font-black tracking-tighter leading-[0.85] text-white">
                Master the <br />
                <div className="h-[120px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={typewriterWords[index]}
                      initial={{ y: 50, opacity: 0, filter: "blur(10px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: -50, opacity: 0, filter: "blur(10px)" }}
                      transition={{ duration: 0.4, ease: "backOut" }}
                      className="bg-clip-text text-transparent bg-gradient-to-r from-honeydew via-cyan to-grape italic pb-4"
                    >
                      {typewriterWords[index]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </h1>

              <p className="text-honeydew/40 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed italic uppercase tracking-[0.1em]">
                Elite narrative architecture for the digital epoch. <span className="text-cyan">Move through the matrix.</span> Build scripts that dominate the attention economy.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <Link href="/login" className="bg-grape text-honeydew px-12 py-5 rounded-full text-xs font-black uppercase tracking-widest shadow-2xl shadow-grape/30 hover:bg-cyan hover:text-coffee transition-all hover:scale-105 active:scale-95 group">
                Initialize Workspace <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
              <button className="border border-honeydew/10 text-honeydew/60 px-12 py-5 rounded-full text-xs font-black uppercase tracking-widest hover:border-cyan hover:text-cyan transition-all flex items-center gap-3 group">
                <Play className="w-4 h-4 fill-current group-hover:scale-125 transition-transform" />
                The Protocol
              </button>
            </div>
          </motion.div>

          {/* New Interactive "Matrix" Element */}
          <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto opacity-40">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, opacity: 1, color: "#00F5FF" }}
                className="p-6 rounded-3xl border border-honeydew/5 bg-[#0f090a] text-center space-y-3 cursor-pointer transition-colors"
              >
                <div className="text-[10px] font-black uppercase tracking-[0.4em]">Node {i + 1}</div>
                <div className="h-1 w-8 bg-grape mx-auto rounded-full" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bento Grid Features */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-40 border-t border-honeydew/5">
          <div className="grid grid-cols-12 gap-6">
            <motion.div whileHover={{ y: -5 }} className="col-span-12 md:col-span-7 bento-card p-12 flex flex-col justify-between group min-h-[450px] relative overflow-hidden bg-midnight/10 border-honeydew/5">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan/5 blur-[120px] group-hover:bg-cyan/10 transition-all" />
              <div className="space-y-6">
                <div className="w-12 h-12 bg-cyan/10 rounded-xl flex items-center justify-center text-cyan border border-cyan/20 group-hover:bg-cyan group-hover:text-coffee transition-all">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">Neural <br /> Logic Foundry</h3>
                <p className="text-honeydew/40 text-sm max-w-sm leading-relaxed font-medium uppercase tracking-wide">Proprietary synthesis engines engineered for maximum retention ROI.</p>
              </div>
              <div className="flex gap-4 items-center">
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan underline group-hover:no-underline transition-all">Engage Platform</div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="col-span-12 md:col-span-5 bento-card p-12 flex flex-col items-center justify-center text-center space-y-8 bg-gradient-to-b from-midnight/20 to-coffee border-honeydew/5">
              <div className="w-20 h-20 bg-grape/10 rounded-[32px] flex items-center justify-center border border-grape/20 relative group">
                <Activity className="w-8 h-8 text-grape group-hover:text-cyan transition-colors" />
                <div className="absolute inset-0 rounded-[32px] border border-cyan/40 animate-ping opacity-10" />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-black text-white uppercase italic tracking-widest">Precision Tracking</h3>
                <p className="text-honeydew/40 text-[10px] font-bold uppercase tracking-widest px-8">Real-time narrative optimization modules.</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Dynamic CTA */}
        <section className="max-w-7xl mx-auto px-6 py-40 relative">
          <div className="text-center space-y-12">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none">Join the <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan to-grape">Elite Architects.</span></h2>
            <div className="flex flex-wrap justify-center gap-8">
              {[
                { label: "Bio-Encryption", icon: <Shield className="w-5 h-5 text-cyan" /> },
                { label: "Neural Flow", icon: <Activity className="w-5 h-5 text-grape" /> },
                { label: "Matrix Sync", icon: <Layers className="w-5 h-5 text-honeydew" /> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-honeydew/40 font-black text-[10px] uppercase tracking-[0.3em] cursor-help hover:text-cyan transition-colors">
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
            <Link href="/login" className="bg-honeydew text-coffee text-2xl font-black px-20 py-8 rounded-full shadow-2xl shadow-honeydew/5 inline-block group hover:bg-cyan hover:scale-105 transition-all outline-none italic tracking-tighter">
              INITIALIZE ACCESS
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-honeydew/5 py-20 bg-[#0a0607]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-4">
              <div className="w-8 h-8 bg-grape rounded-lg flex items-center justify-center">
                <PencilLine className="w-4 h-4 text-honeydew" />
              </div>
              <span className="text-lg font-black tracking-tighter italic uppercase">Script<span className="text-grape">Go</span></span>
            </Link>
            <p className="text-honeydew/20 text-[9px] font-black uppercase tracking-[0.4em] max-w-xs leading-relaxed">System Status: Optimal // Core Operations Active</p>
          </div>
          <div className="flex gap-12 font-black text-[9px] uppercase tracking-[0.5em] text-honeydew/20">
            <Link href="#" className="hover:text-cyan transition-colors">Neural</Link>
            <Link href="#" className="hover:text-cyan transition-colors">Foundry</Link>
            <Link href="#" className="hover:text-cyan transition-colors">Protocol</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
