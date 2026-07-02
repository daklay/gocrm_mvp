"use client";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { HeroDashboard } from "./hero-dashboard";

export function Hero() {
  return (
    <section id="product" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" aria-hidden />
      <div className="container relative">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] text-ink/80 font-mono"
            >
              <Sparkles size={12} className="text-accent" />
              All-in-one CRM + ERP
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-5 text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.02em]"
            >
              Manage. <span className="sheen">Grow.</span> Succeed.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 text-[17px] leading-relaxed text-ink/70 max-w-xl"
            >
              GoCRM is the all-in-one CRM &amp; ERP for SMBs and freelancers.
              Centralize sales, invoicing, inventory, projects and client
              relationships — in a single, calm tool.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button size="lg">
                Start free <ArrowRight size={16} />
              </Button>
              <Button size="lg" variant="ghost">
                Book a demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex items-center gap-3 text-[13px] text-ink/50"
            >
              <span className="inline-flex -space-x-2">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="w-6 h-6 rounded-full border border-bg bg-gradient-to-br from-accent to-navy"
                  />
                ))}
              </span>
              Built for Moroccan &amp; francophone SMBs
            </motion.div>
          </div>

          <div className="relative">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}
