"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TextReveal from "@/components/TextReveal";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-20 border-b border-border">
        <div className="container mx-auto px-6">
          <TextReveal className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-8 leading-[0.8]">
            Start Your <br /> <span className="text-stroke">Evolution.</span>
          </TextReveal>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            We&apos;re currently accepting new partnership inquiries for Q3 and Q4 2024. Let&apos;s discuss your technical roadmap.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24">
            {/* Form Side */}
            <div>
              <h3 className="text-3xl font-black uppercase mb-12 flex items-center gap-4">
                Brief Us <ArrowRight className="text-brand-accent" />
              </h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Full Name</label>
                    <input type="text" className="w-full bg-brand-muted border-b border-border p-4 focus:border-brand-accent outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Email Address</label>
                    <input type="email" className="w-full bg-brand-muted border-b border-border p-4 focus:border-brand-accent outline-none transition-colors" placeholder="john@company.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Company</label>
                  <input type="text" className="w-full bg-brand-muted border-b border-border p-4 focus:border-brand-accent outline-none transition-colors" placeholder="Acme Inc." />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">How can we help?</label>
                  <textarea className="w-full bg-brand-muted border-b border-border p-4 focus:border-brand-accent outline-none transition-colors h-32 resize-none" placeholder="Tell us about your project challenges..." />
                </div>
                <Button className="w-full h-20 text-xl font-black uppercase rounded-none bg-brand-accent text-black hover:bg-white transition-colors">
                  Send Inquiry
                </Button>
              </form>
            </div>

            {/* Info Side */}
            <div className="space-y-16">
              <div>
                <h3 className="text-sm font-black uppercase tracking-[0.4em] text-brand-accent mb-8">Direct Contact</h3>
                <div className="space-y-6">
                    <a href="mailto:hello@dialogic.tech" className="group flex items-center gap-6 p-6 border border-border hover:border-brand-accent transition-colors">
                      <div className="w-12 h-12 bg-brand-muted flex items-center justify-center group-hover:bg-brand-accent group-hover:text-black transition-colors">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Email</p>
                        <p className="text-lg font-bold">hello@dialogic.tech</p>
                      </div>
                    </a>
                    <div className="group flex items-center gap-6 p-6 border border-border hover:border-brand-accent transition-colors">
                      <div className="w-12 h-12 bg-brand-muted flex items-center justify-center group-hover:bg-brand-accent group-hover:text-black transition-colors">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Phone</p>
                        <p className="text-lg font-bold">+1 (888) DIALOG-0</p>
                      </div>
                    </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-black uppercase tracking-[0.4em] text-brand-accent mb-8">Global Studios</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-black uppercase mb-2">San Francisco</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      101 Mission Street<br />
                      Suite 400<br />
                      CA 94105
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black uppercase mb-2">Berlin</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Torstraße 140<br />
                      10119 Berlin<br />
                      Germany
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
