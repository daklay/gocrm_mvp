"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { pricing } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow">{"//"} Pricing</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Fair pricing. No lock-in.
          </h2>
          <p className="mt-4 text-ink/60 text-lg">
            Start free. Upgrade when you grow. Everything is one-click export.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {pricing.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={cn(
                "hairline rounded-lg p-7 relative",
                p.highlight ? "bg-gradient-to-b from-accent/15 to-elev/70" : "bg-elev/50"
              )}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent text-white text-[11px] font-mono uppercase tracking-widest px-3 py-1">
                  Popular
                </span>
              )}
              <div className="text-sm text-ink/60">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight">
                  {p.price === "Custom" ? "Custom" : p.price}
                </span>
                {p.unit && <span className="text-sm text-ink/50">{p.unit}</span>}
              </div>
              <div className="mt-2 text-sm text-ink/55">{p.tag}</div>
              <Button size="md" variant={p.highlight ? "primary" : "ghost"} className="w-full mt-5">
                {p.cta}
              </Button>
              <ul className="mt-6 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink/75">
                    <Check size={14} className="text-accent" /> {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
