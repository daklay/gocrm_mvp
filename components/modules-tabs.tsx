"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { modules } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ModulesTabs() {
  const [active, setActive] = useState(modules[0].id);
  const current = modules.find((m) => m.id === active)!;
  const Icon = current.icon;
  return (
    <section id="modules" className="py-24 md:py-32 relative">
      <div className="container">
        <div className="max-w-2xl">
          <span className="eyebrow">{"//"} Modules</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Ten modules. One coherent product.
          </h2>
          <p className="mt-4 text-ink/60 text-lg">
            Every function you actually run your business on — designed to feel
            like one app, not ten.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[280px_1fr] gap-6">
          {/* tab list */}
          <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible -mx-5 px-5 lg:mx-0 lg:px-0 pb-2 lg:pb-0">
            {modules.map((m) => {
              const I = m.icon;
              const isActive = m.id === active;
              return (
                <button
                  key={m.id}
                  onClick={() => setActive(m.id)}
                  className={cn(
                    "relative shrink-0 flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors",
                    isActive
                      ? "text-ink bg-white/5"
                      : "text-ink/60 hover:text-ink hover:bg-white/[0.03]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="modtab"
                      className="absolute inset-0 rounded-lg border border-accent/40 bg-accent/[0.06]"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                  <span className="relative flex items-center gap-3">
                    <I size={16} className={cn(isActive ? "text-accent" : "text-ink/50")} />
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div className="hairline rounded-lg bg-elev/50 min-h-[420px] p-6 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/50">
                    {current.label}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl md:text-3xl font-semibold tracking-tight">
                  {current.title}
                </h3>
                <p className="mt-3 text-ink/65 max-w-xl">{current.body}</p>
                <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">
                  {current.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-ink/75">
                      <Check size={15} className="text-accent" /> {b}
                    </li>
                  ))}
                </ul>

                {/* mock ui strip */}
                <div className="mt-8 grid grid-cols-3 gap-2.5">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="hairline hairline-soft rounded p-3 bg-bg/50 h-24">
                      <div className="h-2 w-14 rounded bg-white/10" />
                      <div className="mt-2 h-1.5 w-full rounded bg-white/5" />
                      <div className="mt-1.5 h-1.5 w-2/3 rounded bg-white/5" />
                      <div className="mt-3 h-4 w-10 rounded-full bg-accent/70" />
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
