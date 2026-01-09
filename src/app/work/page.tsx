"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TextReveal from "@/components/TextReveal";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    title: "Lumina Health",
    category: "AI & Healthcare",
    year: "2024",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    description: "Architected a custom AI diagnostic platform that increased patient engagement by 40% and reduced administrative overhead."
  },
  {
    title: "Vector Fintech",
    category: "Cloud Migration",
    year: "2023",
    image: "https://images.unsplash.com/photo-1611974717484-7bc00fae5407?q=80&w=2070&auto=format&fit=crop",
    description: "Migrated a legacy monolith to a serverless architecture, reducing operational costs by 65% and improving deployment frequency."
  },
  {
    title: "Nova Retail",
    category: "E-Commerce",
    year: "2024",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    description: "Built a high-performance headless e-commerce engine handling 10k+ concurrent users with sub-100ms response times."
  },
  {
    title: "Apex Logistics",
    category: "System Design",
    year: "2023",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    description: "Developed a real-time tracking and routing system for global logistics, optimizing delivery routes by 22%."
  }
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <TextReveal className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-8 leading-[0.8]">
            Selected <span className="text-stroke">Impact.</span>
          </TextReveal>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            A showcase of complex engineering challenges solved for industry-leading organizations.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="space-y-32">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="group grid lg:grid-cols-12 gap-12 items-center"
              >
                <div className={`lg:col-span-7 ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-muted">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
                  </div>
                </div>
                
                <div className={`lg:col-span-5 ${index % 2 !== 0 ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-accent">{project.category}</span>
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">{project.year}</span>
                  </div>
                  <h3 className="text-4xl md:text-6xl font-black uppercase mb-6 group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                    {project.description}
                  </p>
                  <button className="flex items-center gap-3 text-sm font-black uppercase tracking-widest group/btn">
                    Read Case Study 
                    <div className="w-10 h-10 border border-border flex items-center justify-center group-hover/btn:bg-brand-accent group-hover/btn:text-black group-hover/btn:border-brand-accent transition-all">
                      <ArrowUpRight size={18} />
                    </div>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Marquee */}
      <div className="py-24 border-y border-border bg-brand-muted/30 overflow-hidden">
        <div className="flex whitespace-nowrap gap-24 animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-24 items-center">
              <span className="text-4xl md:text-6xl font-black uppercase opacity-20 hover:opacity-100 transition-opacity cursor-default">50+ Products Shipped</span>
              <span className="text-4xl md:text-6xl font-black uppercase opacity-20 hover:opacity-100 transition-opacity cursor-default text-stroke">99.9% Retention Rate</span>
              <span className="text-4xl md:text-6xl font-black uppercase opacity-20 hover:opacity-100 transition-opacity cursor-default">$1B+ Market Value Added</span>
            </div>
          ))}
        </div>
      </div>

      <Footer />
      
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </main>
  );
}
