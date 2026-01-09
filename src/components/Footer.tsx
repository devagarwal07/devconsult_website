"use client";

import React from "react";
import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-24 border-t border-border bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-foreground flex items-center justify-center">
                  <span className="text-background font-bold text-xl font-heading">D</span>
                </div>
                <span className="text-xl font-heading font-extrabold tracking-tighter uppercase">DIALOGIC.</span>
              </Link>
            <p className="text-xl text-muted-foreground max-w-sm mb-8">
              Architecting high-performance digital infrastructure for the next generation of global industry leaders.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="w-12 h-12 border border-border flex items-center justify-center hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all duration-300">
                <Twitter size={20}/>
              </Link>
              <Link href="#" className="w-12 h-12 border border-border flex items-center justify-center hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all duration-300">
                <Linkedin size={20}/>
              </Link>
              <Link href="#" className="w-12 h-12 border border-border flex items-center justify-center hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all duration-300">
                <Github size={20}/>
              </Link>
              <Link href="#" className="w-12 h-12 border border-border flex items-center justify-center hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all duration-300">
                <Mail size={20}/>
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-brand-accent">Sitemap</h4>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-muted-foreground hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">Services</Link></li>
              <li><Link href="/work" className="text-muted-foreground hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">Work</Link></li>
              <li><Link href="/process" className="text-muted-foreground hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">Process</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-brand-accent">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">Terms of Use</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-border/50 text-[10px] uppercase font-black tracking-[0.3em] text-muted-foreground">
            <p>© 2024 DIALOGIC TECH SOLUTIONS. THE FUTURE IS CODE.</p>
            <div className="mt-4 md:mt-0 opacity-50">
              EST. 2024 // GLOBAL DEPLOYMENT
            </div>
          </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-accent/5 blur-[100px] rounded-full" />
    </footer>
  );
}
