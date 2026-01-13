"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Sparkles, Send, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon,
  CheckCircle2, Star, Target, Zap as ZapIcon, PencilLine, Terminal, Layers, Shield,
  Cpu, Activity, ChevronRight
} from "lucide-react";

const typewriterWords = [
  "Algorithms", "Retention", "ROI", "Attention", "Conversion",
  "Narratives", "Engagement"
];

const MagicParticle = ({ delay }: { delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{
      opacity: [0, 0.3, 0],
      scale: [0, 1, 0],
      y: [-20, -100],
      x: [0, Math.random() * 60 - 30]
    }}
    transition={{ duration: 4, repeat: Infinity, delay, ease: "easeOut" }}
    className="absolute w-1 h-1 bg-mint rounded-full"
  />
);

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % typewriterWords.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-coffee text-honeydew flex flex-col font-sans overflow-x-hidden selection:bg-mint/20">
      {/* Subtle Background Magic */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => <MagicParticle key={i} delay={i * 0.5} />)}
      </div>

      <nav className="h-16 sticky top-0 z-50 flex items-center bg-coffee/80 backdrop-blur-xl border-b border-white/5 px-8">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-grape rounded-lg flex items-center justify-center transition-all group-hover:bg-mint group-hover:text-coffee">
              <PencilLine className="w-4 h-4 text-honeydew group-hover:text-coffee" />
            </div>
            <span className="text-lg font-bold tracking-tight uppercase italic">Script<span className="text-mint">Go</span></span>
          </Link>

          <div className="flex items-center gap-8">
            <Link href="/login" className="text-[10px] font-bold uppercase tracking-widest text-honeydew/40 hover:text-white transition-colors">Sign In</Link>
            <Link href="/login" className="bg-honeydew text-coffee px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-mint transition-all shadow-xl shadow-mint/5">
              Access Engine
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 relative z-10">
        <section className="max-w-7xl mx-auto px-10 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight/50 border border-mint/20 text-mint text-[9px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3 h-3" /> Synthesis Protocol Active
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white uppercase italic leading-[1.1]">
              Engineered for <br />
              <div className="h-[80px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={typewriterWords[index]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-mint px-4"
                  >
                    {typewriterWords[index]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </h1>

            <p className="text-honeydew/40 text-base md:text-lg max-w-xl mx-auto font-medium leading-relaxed italic uppercase tracking-wider">
              The professional foundry for high-impact narratives. <span className="text-white">Built for creators,</span> optimized for retention.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link href="/login" className="bg-grape text-honeydew px-10 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-2xl shadow-grape/10 hover:bg-mint hover:text-coffee transition-all group active:scale-95">
                Initialize Workspace <ArrowRight className="inline-block ml-2 group-hover:translate-x-1" />
              </Link>
              <button className="border border-white/10 text-honeydew/40 px-10 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                The Protocol
              </button>
            </div>
          </motion.div>
        </section>

        <section className="max-w-7xl mx-auto px-10 py-32 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Cpu className="w-5 h-5" />, title: "Neural Synthesis", desc: "Proprietary engines engineered for retention ROI." },
            { icon: <Activity className="w-5 h-5" />, title: "Precision Mapping", desc: "Real-time narrative optimization modules." },
            { icon: <Layers className="w-5 h-5" />, title: "Multi-Node Layout", desc: "Complex campaign structures simplified." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-midnight/20 border border-white/5 p-8 rounded-[32px] space-y-4 group hover:border-mint/30 transition-all"
            >
              <div className="w-10 h-10 bg-mint/10 rounded-xl flex items-center justify-center text-mint group-hover:bg-mint group-hover:text-coffee transition-all">
                {feature.icon}
              </div>
              <h3 className="text-sm font-bold text-white uppercase italic tracking-widest">{feature.title}</h3>
              <p className="text-[11px] text-honeydew/40 leading-relaxed font-medium uppercase tracking-tight">{feature.desc}</p>
            </motion.div>
          ))}
        </section>
      </main>

      <footer className="border-t border-white/5 py-20 bg-coffee/50">
        <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-sm font-bold tracking-tight uppercase italic text-white">Script<span className="text-mint">Go</span></span>
            <p className="text-honeydew/20 text-[8px] font-bold uppercase tracking-[0.3em]">System Version 4.5 // Online</p>
          </div>
          <div className="flex gap-10 text-[9px] font-bold uppercase tracking-widest text-honeydew/20">
            <Link href="#" className="hover:text-mint">Protocol</Link>
            <Link href="#" className="hover:text-mint">Foundry</Link>
            <Link href="#" className="hover:text-mint">Archive</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
