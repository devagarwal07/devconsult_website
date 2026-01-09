"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TextReveal from "@/components/TextReveal";
import { Code2, Cpu, Layers, Zap, Database, Globe, ShieldCheck, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Full-Stack Engineering",
    description: "End-to-end development of complex web and mobile applications using modern frameworks and scalable architectures.",
    icon: <Code2 className="w-10 h-10" />,
    features: ["React & Next.js Experts", "Node.js & Go Backends", "TypeScript First", "Native Mobile Apps"]
  },
  {
    title: "AI & Machine Learning",
    description: "Integrating cutting-edge AI capabilities into your products to drive automation and intelligent decision making.",
    icon: <Cpu className="w-10 h-10" />,
    features: ["LLM Integration", "Predictive Analytics", "Computer Vision", "Custom Model Training"]
  },
  {
    title: "Cloud Architecture",
    description: "Designing and managing robust, elastic cloud infrastructure that grows with your business needs.",
    icon: <Layers className="w-10 h-10" />,
    features: ["AWS/GCP/Azure", "Kubernetes & Docker", "Serverless Solutions", "Infrastructure as Code"]
  },
  {
    title: "Performance Audits",
    description: "Deep-dive technical audits to identify bottlenecks and optimize for speed, SEO, and user experience.",
    icon: <Zap className="w-10 h-10" />,
    features: ["Core Web Vitals", "Database Optimization", "CDN Strategy", "Memory Leak Analysis"]
  },
  {
    title: "Database Design",
    description: "Architecting high-availability data layers for consistency, speed, and complex relational requirements.",
    icon: <Database className="w-10 h-10" />,
    features: ["SQL & NoSQL", "Data Migration", "Real-time Sync", "Sharding & Scaling"]
  },
  {
    title: "Web3 & Blockchain",
    description: "Building decentralized applications and smart contracts with security and efficiency at the core.",
    icon: <Globe className="w-10 h-10" />,
    features: ["Smart Contracts", "DeFi Protocols", "NFT Infrastructure", "Layer 2 Scaling"]
  },
  {
    title: "Security Engineering",
    description: "Hardening your digital assets against modern threats with proactive security measures and audits.",
    icon: <ShieldCheck className="w-10 h-10" />,
    features: ["Penetration Testing", "Auth Architecture", "Compliance Ready", "Encryption Standards"]
  },
  {
    title: "Mobile First",
    description: "Crafting seamless mobile experiences that leverage native capabilities and provide high performance.",
    icon: <Smartphone className="w-10 h-10" />,
    features: ["iOS & Android", "React Native", "Cross-platform", "Offline Support"]
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-20 border-b border-border">
        <div className="container mx-auto px-6">
          <Badge className="mb-6" />
          <TextReveal className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 max-w-4xl leading-[0.9]">
            Architectural Precision. Specialized Solutions.
          </TextReveal>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            We provide high-end engineering consultancy to solve the world&apos;s most complex digital challenges.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-background p-12 hover:bg-brand-accent transition-all duration-500 group"
              >
                <div className="mb-10 text-brand-accent group-hover:text-black transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black uppercase mb-6 group-hover:text-black transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-10 group-hover:text-black/80 transition-colors leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-black transition-colors">
                      <div className="w-1 h-1 bg-brand-accent group-hover:bg-black" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-accent">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black uppercase text-black mb-12">
            Ready to Build Something <br /> Extraordinary?
          </h2>
          <button className="h-20 px-12 bg-black text-brand-accent font-black uppercase text-xl hover:bg-white hover:text-black transition-all">
            Schedule a Discovery Call
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Badge() {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1 border border-brand-accent text-brand-accent text-[10px] font-black uppercase tracking-[0.3em] mb-8">
      <div className="w-2 h-2 bg-brand-accent animate-pulse" />
      Our Capabilities
    </div>
  );
}
