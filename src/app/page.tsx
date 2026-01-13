"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Layout, Sparkles, Send, Shield, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon, MousePointer2 } from "lucide-react";
import { useState } from "react";

const FeatureCard = ({ f, i }: { f: any, i: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.1 }}
    whileHover={{ y: -5, scale: 1.02 }}
    className="p-8 glass-panel rounded-[32px] text-left space-y-4 hover:border-teal/50 transition-all relative overflow-hidden group border border-dusk/30"
  >
    <div className="w-12 h-12 rounded-2xl bg-space border border-dusk/50 flex items-center justify-center mb-4 group-hover:bg-teal group-hover:text-prussian transition-colors duration-500 shadow-xl shadow-teal/5">
      {f.icon}
    </div>
    <h3 className="text-xl font-bold tracking-tight text-slate-100">{f.title}</h3>
    <p className="text-slate-400 text-sm font-medium leading-relaxed">{f.desc}</p>
  </motion.div>
);

const InteractiveWord = ({ children }: { children: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.span
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      animate={{
        y: isHovered ? -5 : 0,
        color: isHovered ? "#6FFFE9" : "#F8FAFC",
      }}
      className="inline-block cursor-default transition-colors duration-300"
    >
      {children}
    </motion.span>
  );
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="min-h-screen bg-prussian text-slate-100 selection:bg-teal/30">
      {/* Premium Navigation */}
      <nav className="border-b border-dusk/20 bg-prussian/80 backdrop-blur-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              className="w-10 h-10 bg-teal rounded-xl flex items-center justify-center shadow-lg shadow-teal/20"
            >
              <Layout className="w-5 h-5 text-prussian" />
            </motion.div>
            <span className="text-2xl font-black tracking-tighter uppercase">Script<span className="text-teal">Go</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {["Features", "Showcase", "Pricing"].map((item) => (
              <Link key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold text-slate-400 hover:text-white transition-colors tracking-wide">
                {item}
              </Link>
            ))}
            <Link href="/login" className="px-6 py-2.5 bg-space border border-dusk/50 hover:border-teal rounded-full transition-all text-sm font-bold tracking-tight shadow-lg shadow-black/20">
              Access Engine
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] pointer-events-none -z-10">
          <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-teal/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-space blur-[120px] rounded-full animate-pulse delay-700" />
        </div>

        <section className="max-w-7xl mx-auto px-8 pt-32 pb-40 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-teal/20 bg-teal/5 text-teal text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(91,192,190,0.1)]">
              <Sparkles className="w-4 h-4" /> The future of content is script-first
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] max-w-5xl mx-auto">
              {"CRAFT YOUR NEXT VIRAL STRATEGY.".split(" ").map((word, i) => (
                <InteractiveWord key={i}>{word + " "}</InteractiveWord>
              ))}
            </h1>

            <p className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
              Ditch the writer&apos;s block. ScriptGo engineers studio-grade narratives for the digital age in milliseconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/login"
                  className="px-12 py-5 bg-teal text-prussian font-black uppercase tracking-widest text-sm rounded-full shadow-2xl shadow-teal/30 flex items-center gap-3 transition-colors hover:bg-ice"
                >
                  Start Creating <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <Link
                href="/demo"
                className="px-12 py-5 border border-dusk/50 hover:bg-space rounded-full text-slate-200 font-bold uppercase tracking-widest text-xs flex items-center gap-3 transition-all"
              >
                <MousePointer2 className="w-4 h-4" /> Live Playground
              </Link>
            </div>
          </motion.div>

          {/* Interface Teaser */}
          <motion.div
            style={{ opacity, scale }}
            className="mt-32 relative max-w-6xl mx-auto"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-teal/20 via-transparent to-ice/20 blur-2xl rounded-[48px]" />
            <div className="relative glass-panel rounded-[40px] p-4 border border-dusk/50 overflow-hidden shadow-2xl">
              <div className="bg-prussian rounded-[32px] h-[600px] overflow-hidden flex flex-col border border-dusk/30">
                {/* Mock UI Header */}
                <div className="h-16 border-b border-dusk/20 px-8 flex items-center justify-between bg-space/20">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-dusk/30" />
                    <div className="w-3 h-3 rounded-full bg-dusk/30" />
                    <div className="w-3 h-3 rounded-full bg-dusk/30" />
                  </div>
                  <div className="h-8 w-48 bg-space/40 rounded-full border border-dusk/20" />
                  <div className="w-20 h-8 bg-teal/20 rounded-lg border border-teal/30" />
                </div>
                {/* Mock UI Content */}
                <div className="flex-1 flex">
                  <div className="w-64 border-r border-dusk/20 p-6 space-y-6">
                    <div className="h-4 w-full bg-space/40 rounded shadow-inner" />
                    <div className="space-y-3">
                      <div className="h-3 w-3/4 bg-space/20 rounded" />
                      <div className="h-3 w-1/2 bg-space/20 rounded" />
                    </div>
                    <div className="pt-10 space-y-4">
                      <div className="h-10 w-full bg-teal/5 rounded-xl border border-teal/10" />
                      <div className="h-10 w-full bg-space/10 rounded-xl border border-dusk/10" />
                    </div>
                  </div>
                  <div className="flex-1 p-10">
                    <div className="grid grid-cols-2 gap-8 h-full">
                      <div className="space-y-4">
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                          className="h-4 w-1/4 bg-teal/20 rounded" />
                        <div className="h-full bg-space/10 rounded-3xl border border-dusk/10 p-8 space-y-4">
                          <div className="h-3 w-full bg-slate-700/20 rounded" />
                          <div className="h-3 w-5/6 bg-slate-700/20 rounded" />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="h-4 w-1/4 bg-ice/20 rounded ml-auto" />
                        <div className="h-full bg-space/30 rounded-3xl border border-dusk/20 p-8">
                          <div className="flex flex-col gap-4">
                            <div className="h-3 w-full bg-slate-600/20 rounded" />
                            <div className="h-3 w-full bg-slate-600/20 rounded" />
                            <div className="h-3 w-2/3 bg-slate-600/20 rounded" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section id="features" className="max-w-7xl mx-auto px-8 py-40 border-t border-dusk/10">
          <div className="mb-20 space-y-4">
            <h2 className="text-gradient font-black uppercase tracking-tighter italic">Engineered Excellence</h2>
            <p className="text-slate-500 max-w-xl text-lg font-medium italic">Every pixel purpose-built for high-retention content creation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Zap className="w-5 h-5" />, title: "Quantum Speed", desc: "Script batches in 1.4s with our low-latency Gemini pipeline." },
              { icon: <Sparkles className="w-5 h-5" />, title: "Dual Engine", desc: "Simultaneous visual cues and audio scripts tailored for engagement." },
              { icon: <CalendarIcon className="w-5 h-5" />, title: "Content Maps", desc: "Predictive 30-day strategy generation for long-term growth." },
              { icon: <Shield className="text-ice w-5 h-5" />, title: "Encrypted Library", desc: "Enterprise-grade security for your proprietary content ideas." }
            ].map((f, i) => (
              <FeatureCard key={i} f={f} i={i} />
            ))}
          </div>
        </section>

        {/* Dynamic Script Animation Section */}
        <section className="bg-space/20 py-40 relative">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black tracking-tighter leading-none">
                THE ART OF <br /> <span className="text-teal underline decoration-ice/30 decoration-8 underline-offset-8 italic">AUTOMATION.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed italic">
                ScriptGo doesn&apos;t just generate text; it analyzes viral patterns, audience sentiment, and platform algorithms to output scripts that demand attention.
              </p>
              <ul className="space-y-4">
                {["Neuro-Semantic Hooks", "Platform-Specific Pacing", "Call-to-Action Optimization"].map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.2 }}
                    className="flex items-center gap-4 text-slate-100 font-bold tracking-tight"
                  >
                    <div className="w-2 h-2 rounded-full bg-ice shadow-[0_0_10px_#6FFFE9]" /> {item}
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="relative group">
              <div className="absolute -inset-10 bg-teal/5 blur-3xl rounded-full" />
              <div className="relative glass-panel rounded-[48px] p-10 border-dusk/30 transform hover:rotate-2 transition-transform duration-500">
                <motion.div
                  className="space-y-6 font-mono text-sm leading-relaxed"
                >
                  <div className="flex gap-4">
                    <span className="text-teal opacity-50">01</span>
                    <span className="text-ice">INIT script_engine --platform youtube</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-teal opacity-50">02</span>
                    <span className="text-slate-400">ANALYZING audience_data...</span>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex gap-4 bg-teal/5 p-4 rounded-xl border border-teal/20"
                  >
                    <span className="text-teal opacity-50">03</span>
                    <span className="text-slate-200 italic">HOOK: Did you know that 80% of creators fail because...</span>
                  </motion.div>
                  <div className="flex gap-4">
                    <span className="text-teal opacity-50">04</span>
                    <span className="text-slate-400 font-bold">READY for production.</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modern Footer */}
      <footer className="border-t border-dusk/20 py-24 bg-prussian">
        <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row justify-between items-start gap-20">
          <div className="space-y-6 max-w-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-teal rounded-lg" />
              <span className="text-2xl font-black tracking-tighter italic">Script<span className="text-teal">Go</span></span>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed italic">The infrastructure for digital storytellers. Venture-backed by algorithmic excellence.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-20">
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-600">Product</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-400 tracking-tight italic">
                <li><Link href="#" className="hover:text-teal transition-colors">Workspace</Link></li>
                <li><Link href="#" className="hover:text-teal transition-colors">Templates</Link></li>
                <li><Link href="#" className="hover:text-teal transition-colors">API</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-600">Company</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-400 tracking-tight italic">
                <li><Link href="#" className="hover:text-teal transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-teal transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-teal transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-600">Social</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-space border border-dusk/20 flex items-center justify-center hover:border-teal transition-all cursor-pointer"><Globe className="w-4 h-4" /></div>
                <div className="w-10 h-10 rounded-xl bg-space border border-dusk/20 flex items-center justify-center hover:border-teal transition-all cursor-pointer"><Shield className="w-4 h-4" /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 pt-24 mt-24 border-t border-dusk/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-600 italic">
          <p>© 2026 ScriptGo Systems Inc. All rights reserved.</p>
          <div className="flex gap-10 mt-6 md:mt-0">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Cookie Settings</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
