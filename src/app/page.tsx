"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import {
  Rocket, Wand2, BarChart3, Clock, ArrowRight, Sparkles,
  ChevronRight, Play, Zap, Shield, Globe, Cpu, Layers,
  Terminal, Search, Palette, Activity, Code2, CpuIcon,
  MousePointer2, Database, Share2, Brain, Box, Binary
} from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

const typewriterWords = [
  "Narratives", "Engagement", "Retention", "ROI", "Attention", "Conversion",
  "Algorithms", "Engines", "Sovereignty", "Identity"
];

// 1. High-end interactive background
const MeshGradient = ({ mounted }: { mounted: boolean }) => (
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

    {/* Floating Bits - Gated by mounted state to avoid mismatch */}
    {mounted && Array.from({ length: 30 }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: [0, 0.4, 0],
          scale: [0.5, 1.2, 0.5],
          y: [0, -200, 0],
          x: [0, Math.random() * 100 - 50, 0],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: Math.random() * 10 + 5,
          repeat: Infinity,
          delay: Math.random() * 10
        }}
        className="absolute text-mint/30 text-[9px] font-mono pointer-events-none"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`
        }}
      >
        {Math.random() > 0.7 ? '01' : (Math.random() > 0.4 ? '<script>' : 'NEURAL')}
      </motion.div>
    ))}
  </div>
);

// 2. Magnetic Button Component
const MagneticButton = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Pull within 100px radius
    const radius = 100;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    if (distance < radius) {
      mouseX.set(distanceX * 0.4);
      mouseY.set(distanceY * 0.4);
    } else {
      mouseX.set(0);
      mouseY.set(0);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative p-10 -m-10" // invisible padding to catch mouse earlier
    >
      <motion.div
        ref={ref}
        style={{ x: smoothX, y: smoothY }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};

// 3. Status Ticker Component
const StatusTicker = () => {
  const statuses = [
    "NEURAL_SYNTHESIS_ACTIVE", "LOAD_BALANCER_STABLE", "NARRATIVE_FOUNDRY_V1.5",
    "ALGORITHM_PROTOCOL_OPTIMIZED", "CONVERSION_MATRICES_READY", "IDENTITY_VAULT_ENCRYPTED",
    "EPOCH_PLANNER_ONLINE", "RETENTION_ENGINE_CALIBRATED"
  ];

  return (
    <div className="w-full bg-white/[0.02] border-y border-white/[0.03] py-4 overflow-hidden flex whitespace-nowrap">
      <motion.div
        animate={{ x: "-50%" }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex gap-20 items-center px-10"
      >
        {[...statuses, ...statuses].map((status, i) => (
          <div key={i} className="flex items-center gap-4 text-[9px] font-black text-white/20 uppercase tracking-[0.6em] italic whitespace-nowrap">
            <div className="w-1.5 h-1.5 rounded-full bg-mint shadow-[0_0_8px_#B4DBC0]" />
            {status}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// 4. Interactive Word Component for the "Fun" factor
const HoverWord = ({ children, className }: { children: string, className?: string }) => {
  return (
    <motion.span
      className={`inline-block cursor-default ${className}`}
      whileHover={{
        y: -10,
        scale: 1.2,
        color: "#B4DBC0"
      }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % typewriterWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={targetRef} className="min-h-screen bg-coffee text-honeydew font-sans selection:bg-mint/30 overflow-x-hidden">
      <MeshGradient mounted={mounted} />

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
            <MagneticButton>
              <Link href="/login" className="bg-white text-coffee px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-mint transition-all shadow-xl italic flex items-center gap-2">
                Initialize <ArrowRight className="w-3 h-3" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-10 min-h-screen flex items-center justify-center">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-mint text-[10px] font-black uppercase tracking-[0.4em] mb-12 italic shadow-2xl overflow-hidden group"
          >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
              <CpuIcon className="w-3.5 h-3.5" />
            </motion.div>
            <span className="relative z-10">Neural Synthesis Engine Online</span>
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-mint/20 to-transparent -skew-x-12"
            />
          </motion.div>

          <h1 className="text-7xl lg:text-[140px] font-black italic tracking-tighter text-white uppercase leading-[0.8] mb-12 relative">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              <div className="flex">
                {"Master".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
              </div>
              <div className="flex">
                {"the".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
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
                  initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -30, filter: "blur(20px)" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-gradient block drop-shadow-[0_0_20px_rgba(180,219,192,0.3)]"
                >
                  {typewriterWords[activeWordIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </h1>

          <p className="max-w-xl text-white/40 text-[11px] font-black uppercase tracking-[0.3em] leading-relaxed mb-16 italic border-l-2 border-mint/20 pl-8">
            <ScriptFadeText text="SCENARIO_ENGINE_INITIALIZED: DEPLOY ADVANCED NARRATIVE SYNTHESIS TO DOMINATE THE CORE ATTENTION ECONOMY. SUCCESS_ENCRYPTED_IN_LOGIC." />
          </p>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <MagneticButton>
              <Link href="/login" className="bg-white text-coffee h-24 px-16 rounded-[40px] font-black text-base uppercase tracking-[0.2em] hover:bg-mint transition-all shadow-2xl shadow-mint/10 flex items-center gap-5 italic group relative overflow-hidden">
                <div className="absolute inset-0 bg-mint/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                <span className="relative flex items-center gap-4">
                  Start Synthesis <ChevronRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
                </span>
              </Link>
            </MagneticButton>

            <button className="flex items-center gap-4 text-white/40 hover:text-white transition-all group">
              <motion.div
                whileHover={{ scale: 1.1, borderColor: "rgba(180, 219, 192, 0.5)" }}
                className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:text-mint transition-all relative"
              >
                <div className="absolute inset-0 rounded-full bg-mint/5 animate-ping opacity-0 group-hover:opacity-100" />
                <Play className="w-6 h-6 fill-white/10 group-hover:fill-mint relative z-10" />
              </motion.div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Stream Protocol</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* NEW: Interactive Data Flow Section */}
      <StatusTicker />

      {/* Integrated Features with Interactive Hover */}
      <section className="py-40 px-10 relative">
        <div className="max-w-7xl mx-auto space-y-32">
          {/* New Interactive Stat Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Data Nodes", val: "4.8M+", icon: <Database /> },
              { label: "Efficiency", val: "99.9%", icon: <Zap /> },
              { label: "Syndication", val: "Global", icon: <Globe /> },
              { label: "Retention", val: "High", icon: <Activity /> }
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                className="glass-card bg-[#120C0D]/20 p-8 border-white/[0.03] text-center space-y-4 group cursor-default"
              >
                <div className="text-mint/40 group-hover:text-mint group-hover:scale-110 transition-all flex justify-center">{stat.icon}</div>
                <div className="text-2xl font-black italic tracking-tighter text-white">{stat.val}</div>
                <div className="text-[9px] font-black text-white/10 uppercase tracking-[0.4em] italic">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Zap />, title: "Hyper Retention", desc: "ENGINEERED HOOKS THAT DOMINATE INITIAL SCROLL BEHAVIOR." },
              { icon: <Shield />, title: "Brand Identity", desc: "COHERENT LOGIC SYSTEMS THAT PRESERVE YOUR DIGITAL AUTHORITY." },
              { icon: <BarChart3 />, title: "ROI Mastery", desc: "NARRATIVES OPTIMIZED FOR CONVERSION AND MARKET SYNTHESIS." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, borderColor: "rgba(180, 219, 192, 0.2)" }}
                className="glass-card bg-[#120C0D]/40 p-12 space-y-8 group hover:border-mint/30 transition-all border-white/[0.03] cursor-default relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-mint/5 blur-2xl group-hover:bg-mint/10 transition-all" />
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-mint group-hover:bg-mint group-hover:text-coffee transition-all shadow-xl group-hover:rotate-12">
                  {feature.icon}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-black italic tracking-tighter text-white uppercase flex items-center gap-3">
                    {feature.title.split(" ").map((word, idx) => (
                      <span key={idx} className="inline-block hover:text-mint transition-colors">{word}</span>
                    ))}
                  </h3>
                  <p className="text-[10px] font-black text-white/20 italic leading-relaxed uppercase tracking-widest">{feature.desc}</p>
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
                      <span className="flex">
                        {"YOUR".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
                        <span className="inline-block w-4" />
                        {"CREATIVE".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
                      </span>
                    </motion.span>
                  </span>
                  <span className="block mb-2 overflow-hidden">
                    <motion.span
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.1, ease: "circOut" }}
                      className="inline-block"
                    >
                      <span className="flex">
                        {"WORKFORCE,".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
                      </span>
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2, ease: "circOut" }}
                      className="inline-block text-gradient"
                    >
                      <span className="flex">
                        {"AUTOMATED.".split("").map((c, i) => <HoverWord key={i}>{c}</HoverWord>)}
                      </span>
                    </motion.span>
                  </span>
                </h2>
                <p className="text-white/20 text-[10px] font-black leading-relaxed italic uppercase tracking-[0.4em]">
                  <ScriptFadeText text="SCRIPT_GO IS NOT JUST A TOOL; IT IS A PRODUCTION FOUNDRY. FROM EPOCH PLANNING TO FINAL SYNTHESIS, DOMINATED BY ALGORITHM-FIRST LOGIC." />
                </p>

                <div className="flex flex-wrap gap-8">
                  {[
                    { icon: <Brain />, label: "Cognitive Load" },
                    { icon: <Share2 />, label: "Multi-Chain" },
                    { icon: <Binary />, label: "Binary Sync" }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05, color: "#B4DBC0" }}
                      className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.3em] text-white/30 cursor-default"
                    >
                      {item.icon} {item.label}
                    </motion.div>
                  ))}
                </div>

                <MagneticButton>
                  <Link href="/login" className="inline-flex items-center gap-4 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl text-white hover:text-mint transition-all text-[11px] font-black uppercase tracking-[0.4em] italic group">
                    Initialize Foundry <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </MagneticButton>
              </div>

              <div className="relative aspect-square bg-[#120C0D] rounded-[48px] border border-white/[0.05] shadow-2xl overflow-hidden group">
                <div className="absolute inset-0 grid grid-cols-8 gap-px p-px">
                  {mounted && Array.from({ length: 64 }).map((_, i) => (
                    <motion.div
                      key={i}
                      whileHover={{
                        backgroundColor: "rgba(180, 219, 192, 0.15)",
                        transition: { duration: 0.2 }
                      }}
                      animate={{
                        backgroundColor: [
                          "rgba(180, 219, 192, 0)",
                          Math.random() > 0.95 ? "rgba(180, 219, 192, 0.08)" : "rgba(180, 219, 192, 0)",
                          "rgba(180, 219, 192, 0)"
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: Math.random() * 2 }}
                      className="bg-coffee/50 border border-white/[0.01] cursor-crosshair"
                    />
                  ))}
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
                  className="absolute w-full h-[1px] bg-mint/10 z-20"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>
          </div>

          {/* New Interactive Call to Action */}
          <section className="text-center py-20 px-10 relative">
            <div className="max-w-4xl mx-auto glass-card p-20 bg-gradient-to-br from-white/[0.05] to-transparent border-mint/10">
              <h2 className="text-5xl font-black italic tracking-tighter text-white uppercase mb-8">Ready to initiate <br /> the foundry?</h2>
              <div className="flex flex-col md:flex-row justify-center items-center gap-10">
                <MagneticButton>
                  <Link href="/login" className="bg-mint text-coffee px-16 py-6 rounded-[32px] font-black text-sm uppercase tracking-widest hover:scale-110 transition-all shadow-2xl shadow-mint/20 italic">Authorize Access</Link>
                </MagneticButton>
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.6em] italic">Deploy status: Stable // Encrypted</p>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-10 border-t border-white/[0.03] bg-[#120C0D]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group-hover:bg-mint group-hover:border-mint transition-all">
                <Rocket className="w-5 h-5 text-white/40 group-hover:text-coffee" />
              </div>
              <span className="text-xl font-black text-white uppercase italic tracking-tighter">ScriptGo</span>
            </Link>
            <p className="text-[9px] font-black text-white/10 uppercase tracking-[0.5em] italic text-center md:text-left">Nexus Production Stable // 2026</p>
          </div>

          <div className="flex items-center gap-12">
            {["Security", "Access", "Protocols"].map(item => (
              <Link key={item} href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-white transition-colors italic relative group overflow-hidden">
                <span className="block group-hover:-translate-y-full transition-transform duration-300">{item}</span>
                <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300 text-mint">{item}</span>
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
