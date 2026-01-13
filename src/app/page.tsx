"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import {
  Rocket, Wand2, BarChart3, Clock, ArrowRight, Sparkles,
  ChevronRight, Play, Zap, Shield, Globe, Cpu, Layers,
  Terminal, Search, Palette, Activity, Code2, CpuIcon
} from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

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

// Interactive Word Component for the "Fun" factor
const HoverWord = ({ children, className }: { children: string, className?: string }) => {
  return (
    <motion.span
      className={`inline-block cursor-default ${className}`}
      whileHover={{
        y: -5,
        scale: 1.1,
        rotate: [0, -2, 2, 0],
        color: "#B4DBC0",
        transition: { duration: 0.2 }
      }}
    >
      {children}
    </motion.span>
  );
};

// Character-by-character "Scripting" Fade Effect
const ScriptFadeText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const characters = text.split("");
  return characters.map((char, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: delay + (i * 0.03),
        ease: "easeOut"
      }}
    >
      {char}
    </motion.span>
  ));
};

export default function LandingPage() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Enhanced Neural Grid Mouse Interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const [activeWordIdx, setActiveWordIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % typewriterWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={targetRef} className="min-h-screen bg-coffee text-honeydew font-sans selection:bg-mint/30 overflow-x-hidden">
      <MeshGradient />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/[0.03] bg-[#120C0D]/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-10 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.5 }}
              className="w-8 h-8 bg-mint rounded-lg flex items-center justify-center shadow-lg shadow-mint/20"
            >
              <Rocket className="w-4 h-4 text-coffee" />
            </motion.div>
            <span className="text-xl font-black tracking-tighter uppercase italic text-white leading-none">Script<span className="text-mint ml-1">Go</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-12">
            {["Technology", "Foundry", "Network"].map((item) => (
              <Link key={item} href="#" className="relative text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-mint transition-colors italic group overflow-hidden">
                <span className="inline-block group-hover:-translate-y-full transition-transform duration-300">{item}</span>
                <span className="absolute top-full left-0 inline-block group-hover:-translate-y-full transition-transform duration-300 text-mint">{item}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all italic">Access</Link>
            <Link href="/login" className="bg-white text-coffee px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-mint transition-all shadow-xl italic">Initialize</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-10 min-h-screen flex items-center justify-center">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-mint text-[10px] font-black uppercase tracking-[0.4em] mb-12 italic shadow-2xl"
          >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
              <CpuIcon className="w-3.5 h-3.5" />
            </motion.div>
            Neural Synthesis Engine Online
          </motion.div>

          <h1 className="text-7xl lg:text-[140px] font-black italic tracking-tighter text-white uppercase leading-[0.8] mb-12 relative">
            <div className="flex flex-wrap justify-center gap-x-16 gap-y-4">
              <div className="flex">
                {"Master".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
              </div>
              <div className="flex">
                {"the".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-x-16 gap-y-4">
              <div className="flex">
                {"Logic".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
              </div>
              <div className="flex">
                {"of".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
              </div>
            </div>
            <div className="h-[140px] flex items-center justify-center mt-4">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeWordIdx}
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-gradient block"
                >
                  {typewriterWords[activeWordIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </h1>

          <p className="max-w-xl text-white/40 text-[11px] font-black tracking-[0.3em] leading-relaxed mb-16 italic border-l-2 border-mint/20 pl-8">
            <ScriptFadeText text="Scenario_Engine_Initialized: Deploy advanced narrative synthesis to dominate the core attention economy. Success_Encrypted_in_Logic." />
          </p>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <Link href="/login" className="bg-white text-coffee h-20 px-12 rounded-[32px] font-black text-sm uppercase tracking-[0.2em] hover:bg-mint hover:scale-105 transition-all shadow-2xl shadow-mint/10 flex items-center gap-4 italic group">
              Start Synthesis <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <button className="flex items-center gap-4 text-white/40 hover:text-white transition-all group">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-mint transition-all">
                <Play className="w-6 h-6 fill-white/10 group-hover:fill-mint" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Stream Protocol</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Integrated Features with Interactive Hover */}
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card bg-[#120C0D]/40 p-12 space-y-8 group hover:border-mint/30 transition-all border-white/[0.03] cursor-default"
              >
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-mint group-hover:bg-mint group-hover:text-coffee transition-all shadow-xl group-hover:rotate-12">
                  {feature.icon}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-black italic tracking-tighter text-white uppercase flex items-center gap-3">
                    {feature.title.split(" ").map((word, idx) => (
                      <span key={idx} className="inline-block hover:text-mint transition-colors">{word}</span>
                    ))}
                  </h3>
                  <p className="text-[10px] font-black text-white/20 italic leading-relaxed tracking-widest">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Magical Matrix Section: Mouse Interactive */}
          <div
            className="glass-card bg-[#0a0607]/60 p-20 relative overflow-hidden group border-white/[0.05]"
            onMouseMove={handleMouseMove}
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mint/5 blur-[120px] -z-10 group-hover:bg-mint/10 transition-all" />

            {/* Dynamic Spotlight */}
            <motion.div
              className="absolute w-80 h-80 bg-mint/10 blur-[100px] rounded-full pointer-events-none -z-10"
              style={{
                left: smoothX,
                top: smoothY,
                x: "-50%",
                y: "-50%"
              }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10 relative z-10">
                <div className="inline-flex items-center gap-3 text-[10px] font-black text-mint uppercase tracking-[0.5em] italic">
                  <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                    <Layers className="w-4 h-4" />
                  </motion.span>
                  Neural Layer Active
                </div>
                <h2 className="text-5xl font-black italic tracking-tighter text-white uppercase leading-none">
                  <span className="block mb-2 overflow-hidden">
                    <motion.span
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 0.8, ease: "circOut" }}
                      className="inline-block"
                    >
                      YOUR CREATIVE
                    </motion.span>
                  </span>
                  <span className="block mb-2 overflow-hidden">
                    <motion.span
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.1, ease: "circOut" }}
                      className="inline-block"
                    >
                      WORKFORCE,
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2, ease: "circOut" }}
                      className="inline-block text-gradient"
                    >
                      AUTOMATED.
                    </motion.span>
                  </span>
                </h2>
                <p className="text-white/20 text-[10px] font-black leading-relaxed italic tracking-[0.4em]">
                  <ScriptFadeText text="ScriptGo is not just a tool; it is a production foundry. From epoch planning to final synthesis, dominated by algorithm-first logic." />
                </p>
                <Link href="/login" className="inline-flex items-center gap-4 text-white hover:text-mint transition-all text-[11px] font-black uppercase tracking-[0.4em] italic group">
                  Initialize Foundry <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>

              <div className="relative aspect-square bg-[#120C0D] rounded-[48px] border border-white/[0.05] shadow-2xl overflow-hidden group pointer-events-none">
                <div className="absolute inset-0 grid grid-cols-8 gap-px p-px">
                  {Array.from({ length: 64 }).map((_, i) => {
                    const row = Math.floor(i / 8);
                    const col = i % 8;
                    return (
                      <motion.div
                        key={i}
                        style={{
                          backgroundColor: "rgba(180, 219, 192, 0)",
                        }}
                        animate={{
                          backgroundColor: [
                            "rgba(180, 219, 192, 0)",
                            Math.random() > 0.9 ? "rgba(180, 219, 192, 0.05)" : "rgba(180, 219, 192, 0)",
                            "rgba(180, 219, 192, 0)"
                          ]
                        }}
                        transition={{ duration: 3, repeat: Infinity, delay: Math.random() * 2 }}
                        className="bg-coffee/50 border border-white/[0.01]"
                      />
                    );
                  })}
                </div>

                {/* Interactive Nodes inside Grid */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-48 h-48 bg-mint/5 blur-[80px] rounded-full"
                  />
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 90, 180, 270, 360]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="relative"
                  >
                    <Code2 className="w-20 h-20 text-mint opacity-20" />
                    <motion.div
                      animate={{ opacity: [0.1, 0.5, 0.1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Sparkles className="w-8 h-8 text-mint" />
                    </motion.div>
                  </motion.div>
                </div>

                <motion.div
                  className="absolute w-full h-[1px] bg-mint/10"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                />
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
