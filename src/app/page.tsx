"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowUpRight, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Zap, 
  CheckCircle2, 
  ChevronRight,
  Github,
  Twitter,
  Linkedin,
  Mail,
  Menu,
  X
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SERVICES = [
  {
    title: "Full-Stack Engineering",
    description: "Building scalable, high-performance web and mobile applications with modern tech stacks.",
    icon: <Code2 className="w-6 h-6" />,
    tags: ["React", "Next.js", "Node.js", "TypeScript"]
  },
  {
    title: "AI & ML Integration",
    description: "Embedding intelligence into your products through LLMs, computer vision, and predictive analytics.",
    icon: <Cpu className="w-6 h-6" />,
    tags: ["OpenAI", "PyTorch", "Data Science"]
  },
  {
    title: "System Architecture",
    description: "Designing robust distributed systems that handle millions of requests with zero downtime.",
    icon: <Layers className="w-6 h-6" />,
    tags: ["Microservices", "Kubernetes", "AWS"]
  },
  {
    title: "Performance Optimization",
    description: "Auditing and accelerating your existing codebase for maximum efficiency and core web vitals.",
    icon: <Zap className="w-6 h-6" />,
    tags: ["V8 Engine", "Rust", "WebAssembly"]
  }
];

const CASE_STUDIES = [
  {
    company: "Lumina Health",
    result: "40% increase in patient engagement through custom AI diagnostic platform.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
  },
  {
    company: "Vector Fintech",
    result: "Migrated legacy monolith to serverless architecture, reducing costs by 65%.",
    image: "https://images.unsplash.com/photo-1611974717484-7bc00fae5407?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function ConsultancyPage() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);

  return (
    <div className="relative min-h-screen bg-background selection:bg-brand-accent selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-foreground flex items-center justify-center">
              <span className="text-background font-bold text-xl font-heading">S</span>
            </div>
            <span className="text-xl font-heading font-extrabold tracking-tighter uppercase">SYNTAX.</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm font-medium hover:text-brand-accent transition-colors">Services</Link>
            <Link href="#work" className="text-sm font-medium hover:text-brand-accent transition-colors">Work</Link>
            <Link href="#about" className="text-sm font-medium hover:text-brand-accent transition-colors">Process</Link>
            <Button variant="outline" className="h-10 px-6 rounded-none border-foreground hover:bg-foreground hover:text-background transition-all">
              Book a Consultation
            </Button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-foreground">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden"
        >
          <div className="flex flex-col gap-6 text-2xl font-heading font-bold">
            <Link href="#services" onClick={() => setIsMenuOpen(false)}>Services</Link>
            <Link href="#work" onClick={() => setIsMenuOpen(false)}>Work</Link>
            <Link href="#about" onClick={() => setIsMenuOpen(false)}>Process</Link>
            <Button className="w-full h-14 text-lg rounded-none mt-4">Book Now</Button>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <motion.div 
          style={{ scale, opacity }}
          className="container mx-auto px-6"
        >
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-6 rounded-none border-brand-accent text-brand-accent uppercase tracking-widest px-4 py-1">
                Engineering Excellence
              </Badge>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold font-heading leading-[0.9] mb-8 uppercase tracking-tighter">
                We Build <span className="text-stroke">The Future</span> Of Digital.
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid md:grid-cols-2 gap-12 items-end"
            >
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Syntax is a high-end development consultancy specialized in solving complex engineering challenges for ambitious startups and enterprises.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-none h-14 px-8 text-lg font-bold group">
                  Start a Project
                  <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
                <Button size="lg" variant="ghost" className="rounded-none h-14 px-8 text-lg font-bold border border-transparent hover:border-foreground">
                  View Portfolio
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative Grid Background */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </section>

      {/* Stats/Marquee */}
      <div className="border-y border-border py-8 overflow-hidden bg-brand-muted/30">
        <div className="flex animate-marquee whitespace-nowrap gap-12 md:gap-24">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-12 md:gap-24 items-center">
              <span className="text-2xl font-heading font-black uppercase flex items-center gap-2">
                <CheckCircle2 className="text-brand-accent" /> 50+ Projects Delivered
              </span>
              <span className="text-2xl font-heading font-black uppercase flex items-center gap-2">
                <CheckCircle2 className="text-brand-accent" /> $500M+ Raised by Clients
              </span>
              <span className="text-2xl font-heading font-black uppercase flex items-center gap-2">
                <CheckCircle2 className="text-brand-accent" /> 99.99% Uptime SLA
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 leading-none">
                Specialized <br /><span className="text-brand-accent">Solutions</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                We don&apos;t just write code. We architect systems that drive business growth and technical resilience.
              </p>
            </div>
            <Link href="#" className="group flex items-center gap-2 text-lg font-bold uppercase tracking-tight hover:text-brand-accent transition-colors">
              Explore all capabilities <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background p-10 hover:bg-brand-accent transition-all duration-500 group"
              >
                <div className="mb-8 text-brand-accent group-hover:text-black transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase group-hover:text-black transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-8 group-hover:text-black/80 transition-colors">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-black uppercase tracking-wider px-2 py-1 border border-border group-hover:border-black/20 group-hover:text-black transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="work" className="py-24 bg-brand-muted/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 text-center">Featured Impact</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {CASE_STUDIES.map((study, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/9] overflow-hidden mb-6">
                  <img 
                    src={study.image} 
                    alt={study.company}
                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                </div>
                <h4 className="text-sm font-black uppercase text-brand-accent mb-2 tracking-widest">{study.company}</h4>
                <p className="text-2xl font-bold uppercase leading-tight mb-4 group-hover:text-brand-accent transition-colors">
                  {study.result}
                </p>
                <Button variant="link" className="p-0 h-auto font-black uppercase text-xs tracking-widest gap-2">
                  Read Full Case Study <ArrowUpRight size={14} />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="about" className="py-24 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 leading-none">
                Our <span className="text-stroke">Protocol</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Deep Audit", desc: "We start by analyzing your current infrastructure and business goals." },
                  { title: "Rapid Iteration", desc: "Weekly sprints with production-ready code delivered every 7 days." },
                  { title: "Knowledge Transfer", desc: "We don't just build; we train your team on the systems we deliver." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-heading font-black text-brand-accent opacity-30">0{i+1}</span>
                    <div>
                      <h3 className="text-xl font-bold uppercase mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-muted p-12 relative overflow-hidden">
              <Code2 className="absolute -bottom-12 -right-12 w-64 h-64 opacity-5 text-brand-accent" />
              <div className="relative z-10">
                <blockquote className="text-3xl font-heading font-medium italic mb-8 leading-tight">
                  &quot;Syntax transformed our core engine in 3 months. What we thought would take a year was done with better performance than we imagined.&quot;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-accent/20 border border-brand-accent" />
                  <div>
                    <p className="font-bold uppercase tracking-tight">Sarah Chen</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">CTO @ Vector Fintech</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-black uppercase mb-8 leading-none tracking-tighter">
              Ready to <br /><span className="text-brand-accent">Scale?</span>
            </h2>
            <p className="text-xl md:text-2xl text-background/60 mb-12 max-w-2xl mx-auto">
              We&apos;re currently accepting new projects for Q3 and Q4. Let&apos;s discuss how we can accelerate your roadmap.
            </p>
            <Button size="lg" className="rounded-none h-20 px-12 text-2xl font-black uppercase bg-brand-accent text-black hover:bg-white transition-colors">
              Get in Touch
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-foreground flex items-center justify-center">
                <span className="text-background font-bold text-sm font-heading">S</span>
              </div>
              <span className="text-lg font-heading font-extrabold tracking-tighter uppercase">SYNTAX.</span>
            </Link>
            <div className="flex gap-8">
              <Link href="#" className="hover:text-brand-accent transition-colors"><Twitter size={20}/></Link>
              <Link href="#" className="hover:text-brand-accent transition-colors"><Linkedin size={20}/></Link>
              <Link href="#" className="hover:text-brand-accent transition-colors"><Github size={20}/></Link>
              <Link href="#" className="hover:text-brand-accent transition-colors"><Mail size={20}/></Link>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border text-[10px] uppercase font-black tracking-widest text-muted-foreground">
            <p>© 2024 SYNTAX CONSULTANCY. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
