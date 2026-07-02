"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const lines = [
  { t: "POST", p: "/invoices", d: "→ status: draft" },
  { t: "PATCH", p: "/invoices/2841", d: "→ status: unsent" },
  { t: "MAIL", p: "client@atlas.co", d: "→ status: unpaid" },
  { t: "PAY", p: "partial 40%", d: "→ status: partial" },
  { t: "PAY", p: "remaining 60%", d: "→ status: paid ✓" },
];

export function WorkflowPanel() {
  return (
    <section id="workflow" className="py-24 md:py-32 relative">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="hairline rounded-lg bg-elev/70 overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 h-9 border-b border-white/5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="ml-3 font-mono text-[11px] text-ink/40">invoice.lifecycle</span>
          </div>
          <div className="p-5 font-mono text-[13px] leading-relaxed">
            {lines.map((l, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                className="flex gap-3"
              >
                <span className="text-ink/30 w-4 select-none">{i + 1}</span>
                <span className="text-accent">{l.t}</span>
                <span className="text-ink/80">{l.p}</span>
                <span className="text-ink/40">{l.d}</span>
              </motion.div>
            ))}
            <div className="mt-4 pt-4 border-t border-white/5 text-ink/40">
              {"// 6 states, one document, zero copy-paste."}
            </div>
          </div>
        </motion.div>

        <div>
          <span className="eyebrow">{"//"} Built for how you work</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            One document. Six states. Zero spreadsheets.
          </h2>
          <p className="mt-4 text-ink/65 text-lg">
            Every invoice flows through six states — draft, unsent, unpaid,
            partial, overdue, paid — with a matching audit trail. Delivery
            notes, credit notes and payments stay linked automatically.
          </p>
          <ul className="mt-6 space-y-2.5">
            {[
              "Quote → order → invoice → payment in a single thread",
              "Multi-warehouse stock deducted on delivery notes",
              "One-click PDF and e-invoice export",
              "Every action logged, exportable, reversible",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-ink/80">
                <Check size={16} className="text-accent mt-1 shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
