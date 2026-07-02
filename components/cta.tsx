"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function CTA() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="hairline rounded-lg bg-elev/70 p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" aria-hidden />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/30 blur-3xl rounded-full pointer-events-none" aria-hidden />
          <div className="relative">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
              Manage. <span className="sheen">Grow.</span> Succeed.
            </h2>
            <p className="mt-5 text-ink/65 max-w-xl mx-auto text-lg">
              Everything you need to run and scale your business — one platform,
              no compromises.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg">
                Start free <ArrowRight size={16} />
              </Button>
              <Button size="lg" variant="ghost">
                Book a demo
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
