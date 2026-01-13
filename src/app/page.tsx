"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Sparkles, Send, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon, CheckCircle2, Star, Target, Zap as ZapIcon, PencilLine, Terminal, Layers, Shield } from "lucide-react";

const typewriterWords = ["Algorithms", "Viewers", "Retention", "ROI", "Attention"];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % typewriterWords.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-coffee text-honeydew flex flex-col font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="h-24 sticky top-0 z-50 flex items-center bg-coffee/80 backdrop-blur-xl border-b border-honeydew/5 px-6">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-grape rounded-xl flex items-center justify-center shadow-lg shadow-grape/20">
              <PencilLine className="w-6 h-6 text-honeydew" />
            </div>
            <span className="text-2xl font-black tracking-tighter">Script<span className="text-grape">Go</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <Link href="#features" className="text-sm font-semibold text-honeydew/60 hover:text-white transition-colors underline-offset-8 hover:underline decoration-grape">Features</Link>
            <Link href="#templates" className="text-sm font-semibold text-honeydew/60 hover:text-white transition-colors underline-offset-8 hover:underline decoration-grape">Studio</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-bold text-honeydew hover:text-grape transition-colors">Workspace</Link>
            <Link href="/login" className="primary-button text-sm !px-6 !py-3">
              Access Engine
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Interactive Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-32 pb-48 text-center relative">
          {/* Fluid Background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[700px] pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,_var(--color-midnight)_0%,_transparent_70%)] opacity-40" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="space-y-12 max-w-5xl mx-auto"
          >
            <header className="space-y-8">
              <motion.div
                whileHover={{ scale: 1.05, rotate: [0, 1, -1, 0] }}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-midnight border border-honeydew/10 text-honeydew text-xs font-bold uppercase tracking-widest cursor-pointer group"
              >
                <Terminal className="w-4 h-4 text-grape group-hover:scale-125 transition-transform" />
                <span>Production Protocol v4.0 Active</span>
              </motion.div>

              <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.9] text-white overflow-hidden">
                Master the <br />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={typewriterWords[index]}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -80, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "backOut" }}
                    className="text-gradient inline-block italic"
                  >
                    {typewriterWords[index]}
                  </motion.span>
                </AnimatePresence>
              </h1>

              <p className="text-honeydew/60 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
                The world&apos;s most advanced narrative infrastructure. <span className="text-white">Hover to see the logic.</span> Type to see the magic.
                Build scripts that don&apos;t just trend—they endure.
              </p>
            </header>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/login" className="primary-button text-xl !px-16 !py-6 shadow-2xl shadow-grape/30 hover:scale-105 transition-transform active:scale-95 group">
                Initialize Workspace <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
              <button className="outline-button text-xl !px-16 !py-6 flex items-center gap-3 border-honeydew/20 hover:border-grape transition-all group">
                <div className="w-8 h-8 rounded-full bg-honeydew/10 flex items-center justify-center group-hover:bg-grape transition-colors">
                  <Play className="w-4 h-4 fill-honeydew" />
                </div>
                The Protocol
              </button>
            </div>
          </motion.div>

          {/* Interactive Workspace Preview */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-32 relative mx-auto max-w-6xl aspect-[16/10] bg-midnight/30 rounded-[48px] border border-honeydew/5 shadow-[0_60px_100px_-20px_rgba(0,0,0,0.9)] overflow-hidden group cursor-crosshair"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-coffee via-transparent to-transparent z-10" />

            {/* Simulation of Typewriting across the screen */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full p-20 space-y-8 z-20">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
                className="h-1 bg-grape/20 rounded-full"
              />
              <motion.p
                className="text-3xl md:text-5xl font-bold italic text-honeydew/20 select-none text-left"
                animate={{ x: [-20, 20, -20] }}
                transition={{ duration: 10, repeat: Infinity }}
              >
                [ SCENE 01: THE HOOK ] // [ AUDIO: WE START WITH A GLITCH... ]
              </motion.p>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60%" }}
                transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatDelay: 1.5 }}
                className="h-1 bg-grape/20 rounded-full"
              />
            </div>

            <div className="p-12 h-full flex flex-col relative">
              <div className="flex items-center justify-between mb-12">
                <div className="flex gap-4">
                  <div className="w-4 h-4 rounded-full bg-grape/20" />
                  <div className="w-4 h-4 rounded-full bg-white/5" />
                  <div className="w-4 h-4 rounded-full bg-white/5" />
                </div>
                <div className="px-5 py-2 rounded-full glass-morphism text-[10px] font-black text-grape uppercase tracking-[0.3em]">Neural Engine Pipeline</div>
              </div>

              {/* Mock Interface */}
              <div className="flex-1 grid grid-cols-12 gap-8">
                <div className="col-span-3 space-y-6">
                  <div className="h-40 bg-midnight rounded-3xl border border-honeydew/5 p-6 flex flex-col justify-end gap-3">
                    <span className="text-[10px] font-bold text-grape uppercase tracking-widest">Context</span>
                    <div className="h-2 w-full bg-honeydew/10 rounded" />
                    <div className="h-2 w-2/3 bg-honeydew/10 rounded" />
                  </div>
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => <div key={i} className="h-10 bg-midnight/50 border border-honeydew/5 rounded-2xl" />)}
                  </div>
                </div>
                <div className="col-span-9 bg-midnight/20 rounded-[40px] border border-white/5 p-12 space-y-10">
                  <div className="flex justify-between items-center">
                    <div className="h-4 w-48 bg-honeydew/10 rounded-full" />
                    <div className="w-10 h-10 rounded-full bg-grape/20 border border-grape/30" />
                  </div>
                  <div className="grid grid-cols-2 gap-12 pt-10 border-t border-honeydew/5">
                    <div className="space-y-6">
                      <div className="text-[10px] font-black text-grape uppercase tracking-[0.4em]">Visual Vectors</div>
                      <div className="space-y-3">
                        <motion.div initial={{ opacity: 0.2 }} whileHover={{ opacity: 1 }} className="h-3 w-full bg-honeydew/10 rounded" />
                        <motion.div initial={{ opacity: 0.2 }} whileHover={{ opacity: 1 }} className="h-3 w-full bg-honeydew/10 rounded" />
                        <motion.div initial={{ opacity: 0.2 }} whileHover={{ opacity: 1 }} className="h-3 w-4/5 bg-honeydew/10 rounded" />
                      </div>
                    </div>
                    <div className="space-y-6 border-l border-honeydew/5 pl-12">
                      <div className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Audio Narrative</div>
                      <div className="space-y-3">
                        <motion.div initial={{ opacity: 0.2 }} whileHover={{ opacity: 1 }} className="h-3 w-full bg-honeydew/30 rounded" />
                        <motion.div initial={{ opacity: 0.2 }} whileHover={{ opacity: 1 }} className="h-3 w-full bg-honeydew/30 rounded" />
                        <motion.div initial={{ opacity: 0.2 }} whileHover={{ opacity: 1 }} className="h-3 w-5/6 bg-honeydew/30 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Bento Grid Features */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-60 border-t border-honeydew/5">
          <div className="text-center mb-32 space-y-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">Advanced <span className="text-grape italic">Foundry.</span></h2>
            <p className="text-honeydew/60 text-xl max-w-2xl mx-auto font-medium leading-relaxed italic uppercase tracking-widest text-xs">Proprietary mechanisms for elite storytellers.</p>
          </div>

          <div className="grid grid-cols-12 gap-8">
            <motion.div whileHover={{ y: -10 }} className="col-span-12 md:col-span-8 bento-card flex flex-col justify-between group min-h-[500px] overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-grape/10 blur-[100px] -z-10 group-hover:bg-grape/20 transition-all" />
              <div className="space-y-6">
                <div className="w-16 h-16 bg-grape/10 rounded-2xl flex items-center justify-center text-grape border border-grape/20 group-hover:bg-grape group-hover:text-honeydew transition-all">
                  <ZapIcon className="w-8 h-8" />
                </div>
                <h3 className="text-4xl font-black text-white italic translate-x-0 group-hover:translate-x-2 transition-transform uppercase tracking-tighter">Hyper-Logic <br /> Synthesis</h3>
                <p className="text-honeydew/60 text-lg max-w-md leading-relaxed">Our synthesis engine doesn&apos;t just predict words; it engineers retention based on 10,000+ top-performing data points.</p>
              </div>
              <div className="flex gap-4 items-center">
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-grape underline group-hover:no-underline transition-all">Launch Engine</div>
                <ArrowRight className="w-4 h-4 text-grape group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} className="col-span-12 md:col-span-4 bento-card flex flex-col items-center justify-center text-center space-y-8 min-h-[500px] bg-gradient-to-b from-midnight/40 to-coffee">
              <div className="w-24 h-24 bg-honeydew/5 rounded-[40px] flex items-center justify-center border border-honeydew/10 shadow-2xl relative">
                <Target className="w-10 h-10 text-grape" />
                <div className="absolute inset-0 rounded-[40px] border border-grape/40 animate-ping opacity-20" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-black text-white uppercase italic tracking-widest">Precision <br /> Hooks</h3>
                <p className="text-honeydew/40 text-sm leading-relaxed px-8">Modules optimized for the first 3 seconds to peak dopamine response.</p>
              </div>
            </motion.div>

            <div className="col-span-12 md:col-span-4 bento-card flex flex-col justify-between min-h-[450px]">
              <div className="space-y-6">
                <div className="w-14 h-14 bg-honeydew/5 rounded-2xl flex items-center justify-center border border-white/5">
                  <CalendarIcon className="w-7 h-7 text-honeydew" />
                </div>
                <h3 className="text-3xl font-black italic uppercase">The Timeline</h3>
                <p className="text-honeydew/40 text-sm font-medium">Map out 30 days of dominance in a single computational pass.</p>
              </div>
              <div className="grid grid-cols-4 gap-3 pt-12">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <motion.div
                    key={i}
                    className={`aspect-square rounded-xl border border-honeydew/5 transition-all ${i % 3 === 0 ? 'bg-grape/40 border-grape/60' : 'bg-midnight/40'}`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  />
                ))}
              </div>
            </div>

            <div className="col-span-12 md:col-span-8 bento-card flex items-center gap-12 group overflow-hidden min-h-[450px]">
              <div className="flex-1 space-y-6 z-10">
                <div className="w-14 h-14 bg-honeydew/5 rounded-2xl flex items-center justify-center"><Globe className="w-7 h-7 text-grape" /></div>
                <h3 className="text-4xl font-black italic uppercase tracking-tighter">Global <br /> Saturation</h3>
                <p className="text-honeydew/60 text-lg leading-relaxed">Localized narrative logic for 30+ territories. Your voice, universally understood.</p>
              </div>
              <div className="w-1/2 relative h-full flex items-center justify-center opacity-10 group-hover:opacity-100 transition-opacity duration-1000">
                <div className="absolute w-[500px] h-[500px] bg-grape/10 blur-[120px] rounded-full" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                >
                  <Globe className="w-56 h-56 text-grape relative" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic CTA */}
        <section className="max-w-7xl mx-auto px-6 py-60 relative overflow-hidden">
          <div className="absolute inset-0 bg-grape/5 -z-10" />
          <div className="text-center space-y-16">
            <h2 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase italic leading-[0.85]">Join the <br /> <span className="text-gradient">Architects.</span></h2>
            <div className="flex flex-wrap justify-center gap-12">
              {[
                { label: "Neural Support", icon: <Star className="w-6 h-6" /> },
                { label: "Cloud Foundry", icon: <CheckCircle2 className="w-6 h-6" /> },
                { label: "Bio-Encryption", icon: <Shield className="w-6 h-6" /> }
              ].map((item, i) => (
                <motion.div key={i} whileHover={{ scale: 1.1 }} className="flex items-center gap-4 text-honeydew font-black text-xl uppercase tracking-tighter cursor-help">
                  <div className="text-grape">{item.icon}</div>
                  {item.label}
                </motion.div>
              ))}
            </div>
            <Link href="/login" className="primary-button text-3xl !px-24 !py-10 shadow-[0_40px_80px_-10px_rgba(155,40,123,0.5)] inline-block group relative">
              <span className="relative z-10">INITIALIZE ACCESS</span>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full mx-10 mb-8" />
            </Link>
          </div>
        </section>
      </main>

      {/* Industrial Footer */}
      <footer className="border-t border-honeydew/5 py-24 bg-coffee">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="space-y-6">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-4">
              <div className="w-10 h-10 bg-grape rounded-xl flex items-center justify-center">
                <PencilLine className="w-6 h-6 text-honeydew" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">Script<span className="text-grape">Go</span></span>
            </Link>
            <p className="text-honeydew/40 text-sm font-medium max-w-xs leading-relaxed">The computational foundation for high-retention storytelling. Architected for the 1%.</p>
          </div>
          <div className="flex gap-16 font-black text-[10px] uppercase tracking-[0.4em] text-honeydew/40">
            <Link href="#" className="hover:text-grape transition-colors">Neural</Link>
            <Link href="#" className="hover:text-grape transition-colors">Foundry</Link>
            <Link href="#" className="hover:text-grape transition-colors">Protocol</Link>
          </div>
          <p className="text-honeydew/20 text-[9px] font-bold uppercase tracking-[0.5em]">© 2026 ScriptGo // Deep Layer Operations</p>
        </div>
      </footer>
    </div>
  );
}
