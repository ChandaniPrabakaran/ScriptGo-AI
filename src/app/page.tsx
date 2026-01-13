"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Layout, Sparkles, Send, Shield, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon, MousePointer2, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-prussian text-slate-100 flex flex-col">
      {/* Navigation */}
      <nav className="h-20 border-b border-dusk/20 bg-prussian/80 backdrop-blur-md sticky top-0 z-50 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-teal rounded-lg flex items-center justify-center shadow-lg shadow-teal/20 transition-transform group-hover:rotate-12">
              <Layout className="w-5 h-5 text-prussian" />
            </div>
            <span className="text-xl font-bold tracking-tight">Script<span className="text-teal">Go</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</Link>
            <Link href="/login" className="px-5 py-2 bg-space border border-dusk/30 hover:border-teal rounded-full text-sm font-semibold transition-all">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-32 pb-40 text-center relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none -z-10">
            <div className="absolute top-10 left-1/4 w-[400px] h-[400px] bg-teal/5 blur-[120px] rounded-full" />
            <div className="absolute top-20 right-1/4 w-[300px] h-[300px] bg-space/20 blur-[100px] rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal/20 bg-teal/5 text-teal text-[11px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen AI Multi-Scene Engine
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-white">
              Transform Ideas into <span className="text-gradient">Viral Masterpieces.</span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
              Ditch the writer&apos;s block. Generate studio-quality, high-retention scripts for YouTube, TikTok, and Reels in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link
                href="/login"
                className="w-full sm:w-auto px-10 py-4 bg-teal text-prussian font-bold rounded-full shadow-xl shadow-teal/10 hover:bg-ice transition-all flex items-center justify-center gap-2 group"
              >
                Start Generating Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={() => alert("Watch our 60-second walkthrough!")}
                className="w-full sm:w-auto px-10 py-4 bg-space/40 border border-dusk/30 text-slate-200 font-semibold rounded-full hover:bg-space/60 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-slate-200" /> Watch Demo
              </button>
            </div>
          </motion.div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-40 border-t border-dusk/10">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Engineered for Creators</h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-medium">Built by creators, for creators. Every feature is optimized for maximum engagement.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Zap className="w-5 h-5 text-teal" />, title: "Quantum Speed", desc: "Batch generate script variations in under 2 seconds." },
              { icon: <Layout className="w-5 h-5 text-teal" />, title: "Split-Editor", desc: "Sync visual cues and audio dialogue in a seamless workspace." },
              { icon: <CalendarIcon className="w-5 h-5 text-teal" />, title: "30-Day Strategy", desc: "Automate your entire month of content in one click." },
              { icon: <Shield className="w-5 h-5 text-teal" />, title: "Cloud Backup", desc: "Your creative reservoir is safe with encrypted sync." }
            ].map((f, i) => (
              <div key={i} className="glass-card p-8 rounded-[32px] hover:border-teal/30 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-space border border-dusk/30 flex items-center justify-center mb-6 group-hover:bg-teal group-hover:text-prussian transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-space/20 py-32 border-y border-dusk/10">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Ready to dominate the algorithm?</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {["No credit card required", "Unlimited drafts", "Multi-platform support"].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-300 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-teal" /> {item}
                </div>
              ))}
            </div>
            <Link href="/login" className="inline-flex px-12 py-5 bg-teal text-prussian font-extrabold rounded-full shadow-2xl shadow-teal/20 hover:scale-105 transition-transform active:scale-95">
              ACCESS THE ENGINE
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-dusk/20 py-20 bg-prussian">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal rounded-lg flex items-center justify-center">
              <Layout className="w-4 h-4 text-prussian" />
            </div>
            <span className="text-xl font-bold tracking-tight uppercase">Script<span className="text-teal">Go</span></span>
          </div>
          <p className="text-slate-500 text-sm font-medium">© 2026 ScriptGo. Built for the next generation of storytelling.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-slate-400 hover:text-white transition-colors"><Globe className="w-5 h-5" /></Link>
            <Link href="#" className="text-slate-400 hover:text-white transition-colors"><Shield className="w-5 h-5" /></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
