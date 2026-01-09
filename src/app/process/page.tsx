"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TextReveal from "@/components/TextReveal";
import { motion } from "framer-motion";
import { Search, Zap, CheckCircle2, RefreshCw } from "lucide-react";

const STEPS = [
  {
    title: "Discovery & Audit",
    desc: "We dive deep into your existing codebase, infrastructure, and business logic to identify optimization opportunities and technical debt.",
    icon: <Search className="w-12 h-12 text-brand-accent" />,
    duration: "Week 1"
  },
  {
    title: "Strategic Blueprint",
    desc: "We design a comprehensive technical roadmap, choosing the right stack and architecture to ensure long-term scalability and performance.",
    icon: <Zap className="w-12 h-12 text-brand-accent" />,
    duration: "Week 2"
  },
  {
    title: "Rapid Execution",
    desc: "Our senior engineers integrate into your team or work independently to deliver production-ready code in weekly high-velocity sprints.",
    icon: <RefreshCw className="w-12 h-12 text-brand-accent" />,
    duration: "Weeks 3-10"
  },
  {
    title: "Handover & Support",
    desc: "We don't just ship code; we ensure your team is trained and the systems are fully documented for seamless future maintenance.",
    icon: <CheckCircle2 className="w-12 h-12 text-brand-accent" />,
    duration: "Week 12+"
  }
];

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-24 border-b border-border">
        <div className="container mx-auto px-6">
          <TextReveal className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-12 leading-[0.8]">
            Our <span className="text-stroke">Protocol.</span>
          </TextReveal>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              We operate with high-velocity precision, turning complex requirements into resilient technical infrastructure.
            </p>
            <div className="flex gap-4">
              <div className="flex-1 p-6 border border-border bg-brand-muted/50">
                <p className="text-3xl font-black text-brand-accent mb-2">90 Days</p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Average Transformation</p>
              </div>
              <div className="flex-1 p-6 border border-border bg-brand-muted/50">
                <p className="text-3xl font-black text-brand-accent mb-2">Weekly</p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Production Releases</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />
            
            <div className="space-y-24">
              {STEPS.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`relative flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="md:w-1/2 flex flex-col gap-6">
                    <div className={`p-8 border border-border bg-brand-muted/30 relative overflow-hidden group hover:border-brand-accent transition-colors ${index % 2 !== 0 ? "md:text-right" : ""}`}>
                      <div className={`mb-6 flex ${index % 2 !== 0 ? "md:justify-end" : ""}`}>
                        {step.icon}
                      </div>
                      <span className="text-xs font-black uppercase tracking-[0.4em] text-brand-accent mb-4 block">
                        {step.duration}
                      </span>
                      <h3 className="text-3xl font-black uppercase mb-4">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                      
                      {/* Decoration */}
                      <div className="absolute top-0 right-0 p-4 opacity-5 text-8xl font-black group-hover:opacity-10 transition-opacity">
                        0{index + 1}
                      </div>
                    </div>
                  </div>
                  
                  {/* Circle on line */}
                  <div className="absolute left-0 md:left-1/2 top-1/2 w-4 h-4 bg-brand-accent rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_rgba(57,255,20,0.5)] hidden md:block" />
                  
                  <div className="md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-12 text-center">
              The Dialogic <span className="text-brand-accent">Method</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-px bg-background/10">
              {[
                { t: "Radical Transparency", d: "Real-time access to our task boards and internal documentation." },
                { t: "Deep Integration", d: "We don't work for you; we work with you, inside your Slack and repos." },
                { t: "Zero Fluff", d: "No account managers. You speak directly with the engineers building your product." },
                { t: "Future Proof", d: "We write code that lives beyond our contract. Maintainability is non-negotiable." }
              ].map((m, i) => (
                <div key={i} className="p-12 bg-foreground hover:bg-white/5 transition-colors">
                  <h4 className="text-xl font-black uppercase mb-4 text-brand-accent">{m.t}</h4>
                  <p className="text-background/60 leading-relaxed">{m.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
