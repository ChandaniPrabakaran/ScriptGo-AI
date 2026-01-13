"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  Sparkles, Send, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon,
  CheckCircle2, Star, Target, Zap as ZapIcon, PencilLine, Terminal, Layers, Shield,
  Cpu, Activity, ChevronRight, MousePointer2, Briefcase, Rocket, PenTool
} from "lucide-react";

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
        rotate: [0, 90, 0],
        x: [0, 100, 0],
        y: [0, 50, 0]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-mint/10 blur-[120px] rounded-full"
    />
    <motion.div
      animate={{
        scale: [1, 1.1, 1],
        rotate: [0, -90, 0],
        x: [0, -50, 0],
        y: [0, 100, 0]
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] bg-grape/10 blur-[100px] rounded-full"
    />
  </div>
);

export default function Home() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % typewriterWords.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-coffee text-honeydew font-sans overflow-x-hidden selection:bg-mint/30">
      <MeshGradient />

      {/* Navigation */}
      <nav className="h-20 sticky top-0 z-50 flex items-center bg-coffee/50 backdrop-blur-xl border-b border-white/[0.05] px-8">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 90 }}
              className="w-10 h-10 bg-mint rounded-2xl flex items-center justify-center shadow-lg shadow-mint/20"
            >
              <PenTool className="w-5 h-5 text-coffee" />
            </motion.div>
            <span className="text-xl font-black tracking-tighter uppercase italic">Script<span className="text-mint">Go</span></span>
          </Link>

          <div className="flex items-center gap-10">
            <Link href="/login" className="hidden md:block text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors">Workspace</Link>
            <Link href="/login" className="bg-white text-coffee px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-mint hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/5">
              Launch Foundry
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 w-full">
        {/* Cinematic Hero */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="space-y-12 max-w-6xl mx-auto relative mt-[-10vh]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md text-mint text-[9px] font-black uppercase tracking-[0.4em]"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
              Neural Synthesis Active _ v5.0
            </motion.div>

            <h1 className="text-6xl md:text-[120px] kinetic-text leading-[0.85] text-white">
              Master the art <br />
              of <span className="text-gradient">Viral Logic</span>
            </h1>

            <div className="flex flex-col items-center gap-8">
              <p className="text-white/40 text-lg md:text-xl max-w-2xl font-medium tracking-wide uppercase italic leading-relaxed">
                We don't just write scripts. We engineer <br />
                <span className="text-white">Attention Architectures</span> using proprietary <br />
                narrative synthesis.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6">
                <Link href="/login" className="btn-primary group h-16 flex items-center px-12">
                  Initialize Access <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
                <button className="h-16 px-12 rounded-2xl border border-white/10 hover:bg-white/5 transition-all font-black text-[10px] uppercase tracking-widest">
                  View Protocol
                </button>
              </div>
            </div>
          </motion.div>

          {/* Floating Indicators */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-10 opacity-20">
            {[Briefcase, Globe, Target, Rocket].map((Icon, i) => (
              <Icon key={i} className="w-5 h-5 text-mint" />
            ))}
          </div>
        </section>

        {/* Feature Interaction Grid */}
        <section className="max-w-7xl mx-auto px-10 py-40 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Terminal />,
              title: "Logic Foundry",
              desc: "Automated synthesis of high-retention narrative structures.",
              color: "mint"
            },
            {
              icon: <Layers />,
              title: "Multi-Node Sync",
              desc: "Coordinate complex timelines across 30+ production days.",
              color: "grape"
            },
            {
              icon: <Zap />,
              title: "Engagement Flow",
              desc: "Real-time optimization vectors for maximum viewer retention.",
              color: "mint"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card glass-card-hover p-10 space-y-8 group"
            >
              <div className={`w-14 h-14 bg-${item.color}/10 rounded-2xl flex items-center justify-center text-${item.color} border border-${item.color}/20 group-hover:bg-${item.color} group-hover:text-coffee transition-all`}>
                {item.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase italic tracking-tighter text-white">{item.title}</h3>
                <p className="text-white/30 text-xs font-medium uppercase tracking-wider leading-relaxed italic">{item.desc}</p>
              </div>
              <div className="pt-4 flex items-center gap-2 text-[9px] font-black text-mint uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity">
                Deploy Module <ChevronRight className="w-3 h-3" />
              </div>
            </motion.div>
          ))}
        </section>

        {/* Interactive Matrix Block */}
        <section className="py-40 bg-white/[0.01] border-y border-white/[0.03]">
          <div className="max-w-7xl mx-auto px-10 text-center space-y-20">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl kinetic-text text-white">Dominate the <span className="text-mint">Epoch.</span></h2>
              <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em] italic">Current Cycle: 2026 // Production Status: Online</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, borderColor: "rgba(180, 219, 192, 0.4)" }}
                  className="aspect-square glass-card flex flex-col items-center justify-center gap-4 cursor-crosshair group"
                >
                  <div className="text-[10px] font-black text-white/10 group-hover:text-mint transition-colors">NODE_0{i + 1}</div>
                  <Activity className="w-6 h-6 text-white/5 group-hover:text-mint group-hover:animate-pulse" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-60 relative overflow-hidden">
          <div className="absolute inset-0 bg-mint/5 blur-[150px] rounded-full scale-50" />
          <div className="relative text-center space-y-12">
            <h2 className="text-[100px] md:text-[200px] kinetic-text text-white/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap -z-10 pointer-events-none">JOIN THE ELITE</h2>
            <div className="space-y-6">
              <h3 className="text-5xl md:text-7xl kinetic-text text-white">Join the Foundry.</h3>
              <p className="text-white/30 text-xs font-black uppercase tracking-[0.3em] italic">Secure your production Pipeline today.</p>
            </div>
            <Link href="/login" className="btn-primary h-20 px-16 text-xl inline-flex items-center !rounded-[32px] tracking-tighter">
              INITIALIZE SYNC
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-white/5 bg-coffee/50 relative z-10">
        <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                <PenTool className="w-4 h-4 text-mint" />
              </div>
              <span className="text-lg font-black tracking-tighter uppercase italic">Script<span className="text-mint">Go</span></span>
            </Link>
            <p className="text-white/10 text-[8px] font-black uppercase tracking-[0.5em] italic">Proprietary Narrative Synthesis Protocol</p>
          </div>
          <div className="flex gap-12 text-[10px] font-black uppercase tracking-widest text-white/20">
            <Link href="#" className="hover:text-mint">Github</Link>
            <Link href="#" className="hover:text-mint">Dribbble</Link>
            <Link href="#" className="hover:text-mint">X.com</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
