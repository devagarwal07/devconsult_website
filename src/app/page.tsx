"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TextReveal from "@/components/TextReveal";
import Scene3D from "@/components/Scene3D";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background selection:bg-brand-accent selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative pt-48 pb-32 overflow-hidden border-b border-border">
        <Scene3D />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            className="hero-content"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 border border-brand-accent text-brand-accent text-[10px] font-black uppercase tracking-[0.3em] mb-12">
              <div className="w-2 h-2 bg-brand-accent animate-pulse" />
              Availability: Q3/Q4 2024
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading leading-[0.9] mb-12 uppercase tracking-tighter hero-title">
              <TextReveal stagger={0.03}>We Build</TextReveal>
              <div className="text-stroke">
                <TextReveal stagger={0.03} delay={0.2}>The Future</TextReveal>
              </div>
              <TextReveal stagger={0.03} delay={0.4}>Of Code.</TextReveal>
            </h1>
          </motion.div>

          <div className="grid md:grid-cols-12 gap-12 items-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="md:col-span-6"
            >
                <p className="text-xl md:text-3xl text-muted-foreground leading-tight max-w-xl">
                  Dialogic Tech Solutions is an elite engineering consultancy specialized in architecting resilient digital infrastructure for industry leaders.
                </p>
            </motion.div>
            <div className="md:col-span-6 flex flex-wrap gap-6 md:justify-end">
              <Link href="/contact">
                <Button size="lg" className="h-20 px-12 text-xl font-black uppercase rounded-none bg-brand-accent text-black hover:bg-white transition-all group">
                  Start Project
                  <ArrowUpRight className="ml-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/work">
                <Button size="lg" variant="outline" className="h-20 px-12 text-xl font-black uppercase rounded-none border-foreground hover:bg-foreground hover:text-background transition-all">
                  View Work
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Grid */}
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </section>

      {/* Marquee */}
      <div className="border-b border-border py-12 overflow-hidden bg-brand-muted/30">
        <div className="flex animate-marquee whitespace-nowrap gap-24">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-24 items-center">
              <span className="text-2xl font-heading font-black uppercase flex items-center gap-4">
                <CheckCircle2 className="text-brand-accent" /> 50+ Global Deployments
              </span>
              <span className="text-2xl font-heading font-black uppercase flex items-center gap-4">
                <CheckCircle2 className="text-brand-accent" /> $1B+ Capital Optimized
              </span>
              <span className="text-2xl font-heading font-black uppercase flex items-center gap-4">
                <CheckCircle2 className="text-brand-accent" /> 99.99% Architecture Uptime
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Services Preview */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-8xl font-black uppercase mb-8 leading-none">
                Specialized <br /><span className="text-brand-accent">Intelligence.</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Our expertise spans the entire technical spectrum, from low-level systems to high-level product engineering.
              </p>
            </div>
            <Link href="/services" className="group flex items-center gap-4 text-sm font-black uppercase tracking-[0.2em] hover:text-brand-accent transition-colors">
              Explore Services <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
            {[
              { t: "Engineering", d: "Scalable backends and performant frontends built with precision.", h: "01" },
              { t: "Architecture", d: "Cloud-native infrastructure designed for extreme reliability.", h: "02" },
              { t: "Intelligence", d: "Deep AI integration and complex data processing pipelines.", h: "03" }
            ].map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-12 md:p-16 hover:bg-brand-accent group transition-all duration-500 cursor-default"
              >
                <span className="text-xs font-black text-brand-accent mb-10 block group-hover:text-black tracking-widest">{s.h}</span>
                <h3 className="text-4xl font-black uppercase mb-8 group-hover:text-black leading-none">{s.t}</h3>
                <p className="text-muted-foreground group-hover:text-black/80 transition-colors text-lg md:text-xl leading-snug">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-32 bg-foreground text-background overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl">
            <TextReveal className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-16 leading-[0.9]">
              We don&apos;t just ship code. We architect <span className="text-brand-accent">Legacies.</span>
            </TextReveal>
            <div className="grid md:grid-cols-2 gap-20">
              <div className="space-y-8">
                <p className="text-2xl leading-relaxed text-background/80">
                  Most consultancies optimize for hours. We optimize for impact. Our philosophy is rooted in technical excellence and long-term maintainability.
                </p>
                <Link href="/process">
                  <Button variant="outline" className="h-16 px-10 text-lg font-black uppercase rounded-none border-white/20 hover:bg-white hover:text-black transition-all">
                    Our Methodology
                  </Button>
                </Link>
              </div>
              <div className="flex flex-col justify-end">
                  <div className="p-12 border border-white/10 bg-white/5 backdrop-blur-sm">
                    <blockquote className="text-xl italic mb-8">
                      &quot;Dialogic operates at a level of technical depth that is rare in the industry. They are our go-to partner for mission-critical systems.&quot;
                    </blockquote>
                    <p className="font-black uppercase tracking-widest text-brand-accent">Marcus Vane // CTO @ NeuraPath</p>
                  </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Large Background Text */}
        <div className="absolute -bottom-20 -right-20 text-[20rem] font-black uppercase text-white opacity-[0.02] select-none pointer-events-none whitespace-nowrap">
          SYSTEMS
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-12">
              <h2 className="text-4xl font-black uppercase tracking-tighter">Case Study: <br />Lumina Health</h2>
              <div className="aspect-square bg-brand-muted relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                  alt="Work" 
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                   <Link href="/work">
                    <Button className="h-16 px-8 rounded-none font-black uppercase">Read Case Study</Button>
                   </Link>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-12 md:pl-20 pt-20">
              <p className="text-4xl md:text-6xl font-black uppercase leading-tight">
                Engineering <br /> $100M+ Scale <br /> Infrastructure.
              </p>
              <Link href="/work" className="group flex items-center gap-4 text-sm font-black uppercase tracking-[0.2em] hover:text-brand-accent transition-colors">
                View All Case Studies <ArrowUpRight size={18} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-48 border-t border-border bg-brand-accent text-black">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-6xl md:text-[10rem] font-black uppercase tracking-tighter mb-16 leading-[0.8]">
            Let&apos;s Build <br /> The Future.
          </h2>
          <Link href="/contact">
            <Button size="lg" className="h-24 px-16 text-3xl font-black uppercase rounded-none bg-black text-brand-accent hover:bg-white hover:text-black transition-all">
              Initiate Discovery
            </Button>
          </Link>
        </div>
      </section>

      <Footer />

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </main>
  );
}
