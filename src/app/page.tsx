"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Layout, Sparkles, Send, Shield, Zap, ArrowRight, Play, Globe, Calendar as CalendarIcon, MousePointer2, CheckCircle2, Star, Target, Zap as ZapIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col font-sans">
      {/* Navigation */}
      <nav className="h-24 sticky top-0 z-50 flex items-center bg-black/50 backdrop-blur-xl border-b border-white/5 px-6">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">One<span className="text-primary">Script</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <Link href="#features" className="text-sm font-semibold text-muted hover:text-white transition-colors">Features</Link>
            <Link href="#templates" className="text-sm font-semibold text-muted hover:text-white transition-colors">Templates</Link>
            <Link href="#pricing" className="text-sm font-semibold text-muted hover:text-white transition-colors">Pricing</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-bold text-white hover:text-primary transition-colors">Sign in</Link>
            <Link href="/login" className="primary-button text-sm !px-6 !py-3">
              Get started
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-32 pb-48 text-center relative">
          {/* Subtle Glow Blobs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none -z-10">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="space-y-10 max-w-4xl mx-auto"
          >
            <header className="space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-white text-xs font-bold"
              >
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                Next generation AI scripting is here
              </motion.div>

              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-[1] text-white">
                Content that <span className="text-gradient">converts</span> automatically.
              </h1>

              <p className="text-muted text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
                OneScript uses high-retention frameworks to architect scripts that dominate every algorithm. YouTube, TikTok, Reels—solved.
              </p>
            </header>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/login" className="primary-button text-lg !px-12 !py-5">
                Get started for free
              </Link>
              <button className="outline-button text-lg !px-12 !py-5 flex items-center gap-2 group border-white/20">
                <Play className="w-5 h-5 fill-white" />
                See how it works
              </button>
            </div>
          </motion.div>

          {/* Floating Mockup Preview */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-32 relative mx-auto max-w-6xl aspect-[16/9] bg-surface rounded-[32px] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
            <div className="p-8 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                </div>
                <div className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-bold text-primary uppercase">Active Engine</div>
              </div>
              <div className="flex-1 grid grid-cols-12 gap-6 opacity-40 group-hover:opacity-100 transition-opacity duration-1000">
                <div className="col-span-4 bg-white/5 rounded-2xl h-full border border-white/5 p-6 space-y-4">
                  <div className="h-4 w-2/3 bg-white/10 rounded" />
                  <div className="h-32 w-full bg-white/5 rounded-xl border border-white/5" />
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-white/5 rounded" />
                    <div className="h-2 w-full bg-white/5 rounded" />
                  </div>
                </div>
                <div className="col-span-8 bg-white/5 rounded-2xl h-full border border-white/5 p-8 flex flex-col gap-6">
                  <div className="h-8 w-1/2 bg-white/10 rounded-lg" />
                  <div className="flex-1 border-t border-white/5 pt-6 grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="h-4 w-1/3 bg-primary/20 rounded-full" />
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-white/5 rounded" />
                        <div className="h-2 w-full bg-white/5 rounded" />
                        <div className="h-2 w-4/5 bg-white/5 rounded" />
                      </div>
                    </div>
                    <div className="space-y-4 border-l border-white/10 pl-6">
                      <div className="h-4 w-1/3 bg-blue-400/20 rounded-full" />
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-white/5 rounded" />
                        <div className="h-2 w-full bg-white/5 rounded" />
                        <div className="h-2 w-4/5 bg-white/5 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Bento Feature Grid */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-60">
          <div className="text-center mb-24 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">One tool, complete <span className="text-primary">mastery.</span></h2>
            <p className="text-muted text-xl max-w-2xl mx-auto font-medium leading-relaxed">Everything you need to scale your personal brand from zero to viral.</p>
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8 bento-card flex flex-col justify-between group min-h-[400px]">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                  <ZapIcon className="w-7 h-7" />
                </div>
                <h3 className="text-3xl font-bold text-white">Hyper-Growth Scaling</h3>
                <p className="text-muted text-lg max-w-md">Our AI doesn&apos;t just write; it analyzes the latest trends to generate scripts that are statistically more likely to go viral.</p>
              </div>
              <div className="mt-8 flex gap-3">
                <div className="h-1 w-20 bg-primary rounded-full" />
                <div className="h-1 w-8 bg-white/10 rounded-full" />
                <div className="h-1 w-8 bg-white/10 rounded-full" />
              </div>
            </div>

            <div className="col-span-12 md:col-span-4 bento-card flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]">
              <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/20">
                <Target className="w-8 h-8 text-blue-400" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white">Retention Focused</h3>
                <p className="text-muted text-sm leading-relaxed px-4">Engineered modules that keep eyes on screen for every precious second.</p>
              </div>
            </div>

            <div className="col-span-12 md:col-span-4 bento-card flex flex-col justify-between min-h-[400px]">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <CalendarIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Planned Success</h3>
                <p className="text-muted text-sm italic">Automate your content calendar in one click.</p>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-8">
                {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="aspect-square bg-white/5 rounded-lg border border-white/5" />)}
              </div>
            </div>

            <div className="col-span-12 md:col-span-8 bento-card flex items-center gap-10 group overflow-hidden min-h-[400px]">
              <div className="flex-1 space-y-4 z-10">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center"><Globe className="w-6 h-6" /></div>
                <h3 className="text-3xl font-bold">Global Reach</h3>
                <p className="text-muted text-lg leading-relaxed">Expand into new markets with high-fidelity translations in 30+ languages.</p>
              </div>
              <div className="w-1/2 relative h-full flex items-center justify-center opacity-20 pointer-events-none group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute w-[400px] h-[400px] bg-primary/20 blur-[100px] rounded-full" />
                <Globe className="w-48 h-48 text-primary relative" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-6 py-60 border-t border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 -z-10" />
          <div className="text-center space-y-12">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">Join the top 1% of creators.</h2>
            <div className="flex flex-wrap justify-center gap-10">
              {[
                { label: "Elite Support", icon: <Star className="w-5 h-5" /> },
                { label: "Real-time Sync", icon: <CheckCircle2 className="w-5 h-5" /> },
                { label: "Enterprise Security", icon: <Shield className="w-5 h-5" /> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white font-bold text-lg">
                  <div className="text-primary">{item.icon}</div>
                  {item.label}
                </div>
              ))}
            </div>
            <Link href="/login" className="primary-button text-2xl !px-16 !py-6 shadow-[0_30px_60px_-10px_rgba(46,114,231,0.5)] inline-block">
              Start your script today
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="space-y-4">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">OneScript</span>
            </Link>
            <p className="text-muted text-sm font-medium max-w-xs">The ultimate workbench for modern content production. Built for speed and retention.</p>
          </div>
          <div className="flex gap-12 font-bold text-sm">
            <Link href="#" className="text-muted hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="text-muted hover:text-white transition-colors">GitHub</Link>
            <Link href="#" className="text-muted hover:text-white transition-colors">Discord</Link>
          </div>
          <p className="text-muted text-xs font-bold uppercase tracking-widest">© 2026 OneScript Architecture</p>
        </div>
      </footer>
    </div>
  );
}
