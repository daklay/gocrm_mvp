"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container grid lg:grid-cols-[1fr_1.4fr] gap-14">
        <div>
          <span className="eyebrow">{"//"} FAQ</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Answers, before you ask.
          </h2>
          <p className="mt-4 text-ink/60">
            Still curious? Reach out — we reply within a business day.
          </p>
        </div>
        <div className="divide-y divide-white/5 border-y border-white/5">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left py-5 gap-4"
              >
                <span className="text-[17px] font-medium">{f.q}</span>
                <Plus
                  size={18}
                  className={cn("text-accent transition-transform shrink-0", open === i && "rotate-45")}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-8 text-ink/65 leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
