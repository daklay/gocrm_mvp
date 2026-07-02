"use client";
import { motion } from "framer-motion";
import { metrics } from "@/lib/content";

export function Metrics() {
  return (
    <section className="py-16 md:py-20 border-y border-white/5 bg-elev/30">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <motion.div
            key={m.v}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-semibold tracking-tight bg-gradient-to-br from-white to-accent bg-clip-text text-transparent">
              {m.k}
            </div>
            <div className="mt-2 text-sm text-ink/55">{m.v}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
