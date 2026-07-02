"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, TrendingUp, Users } from "lucide-react";

const spark = "M0,30 L15,26 L30,28 L45,20 L60,22 L75,14 L90,16 L105,8 L120,10 L135,4 L150,6";

export function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative w-full max-w-[560px] mx-auto"
    >
      {/* glow */}
      <div className="absolute -inset-10 bg-accent/20 blur-3xl rounded-full pointer-events-none" aria-hidden />

      <div className="hairline rounded-lg bg-elev/90 backdrop-blur-xl shadow-card overflow-hidden">
        {/* window chrome */}
        <div className="flex items-center gap-2 px-4 h-9 border-b border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="ml-3 font-mono text-[11px] text-ink/40">app.gocrm.io — dashboard</span>
        </div>

        <div className="p-5 grid grid-cols-2 gap-3">
          {/* KPI 1 */}
          <div className="hairline hairline-soft rounded p-4 bg-bg/60">
            <div className="flex items-center justify-between text-[11px] text-ink/50 font-mono uppercase tracking-wider">
              <span>Revenue MTD</span>
              <ArrowUpRight size={12} className="text-accent" />
            </div>
            <div className="mt-1.5 text-2xl font-semibold tracking-tight">MAD 128 400</div>
            <div className="text-[11px] text-emerald-400/90 mt-0.5">+18.2%</div>
            <svg viewBox="0 0 150 34" className="mt-2 w-full">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#FD5320" />
                  <stop offset="100%" stopColor="#FF8A5B" />
                </linearGradient>
              </defs>
              <path d={spark} fill="none" stroke="url(#g1)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          {/* KPI 2 */}
          <div className="hairline hairline-soft rounded p-4 bg-bg/60">
            <div className="flex items-center justify-between text-[11px] text-ink/50 font-mono uppercase tracking-wider">
              <span>Leads converted</span>
              <Users size={12} className="text-ink/40" />
            </div>
            <div className="mt-1.5 text-2xl font-semibold tracking-tight">237</div>
            <div className="text-[11px] text-ink/50 mt-0.5">of 412 prospects</div>
            <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full w-[57%] bg-gradient-to-r from-accent to-accent-soft" />
            </div>
          </div>

          {/* Invoices row */}
          <div className="col-span-2 hairline hairline-soft rounded p-4 bg-bg/60">
            <div className="flex items-center justify-between mb-3">
              <div className="text-[11px] text-ink/50 font-mono uppercase tracking-wider">Invoices</div>
              <div className="text-[11px] text-ink/40 font-mono">6 states</div>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {[
                { l: "Draft", c: "bg-white/10" },
                { l: "Unsent", c: "bg-white/20" },
                { l: "Unpaid", c: "bg-accent/70" },
                { l: "Partial", c: "bg-accent" },
                { l: "Overdue", c: "bg-rose-500/80" },
                { l: "Paid", c: "bg-emerald-500/80" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div className={`h-8 rounded ${s.c}`} />
                  <div className="mt-1 text-[10px] text-ink/50 font-mono">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks + projects */}
          <div className="hairline hairline-soft rounded p-4 bg-bg/60">
            <div className="text-[11px] text-ink/50 font-mono uppercase tracking-wider mb-2">Tasks today</div>
            <ul className="space-y-1.5 text-[12px]">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-emerald-400" /><span className="text-ink/80">Send Q3 invoices</span></li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-emerald-400" /><span className="text-ink/80">Confirm supplier PO</span></li>
              <li className="flex items-center gap-2"><Clock size={13} className="text-accent" /><span className="text-ink/80">Client call — Atlas Co.</span></li>
              <li className="flex items-center gap-2"><Clock size={13} className="text-ink/30" /><span className="text-ink/50">Reconcile POS journal</span></li>
            </ul>
          </div>
          <div className="hairline hairline-soft rounded p-4 bg-bg/60">
            <div className="text-[11px] text-ink/50 font-mono uppercase tracking-wider mb-2">Active projects</div>
            <div className="text-2xl font-semibold tracking-tight flex items-baseline gap-2">
              12 <TrendingUp size={14} className="text-accent" />
            </div>
            <div className="mt-2 space-y-1.5">
              {[["Website revamp", 78], ["Retail rollout", 46], ["POS migration", 22]].map(([n, p]) => (
                <div key={n as string}>
                  <div className="flex justify-between text-[11px] text-ink/60"><span>{n}</span><span>{p}%</span></div>
                  <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: `${p}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating chip */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 -top-4 hairline rounded-full bg-elev/95 px-3 py-2 text-[12px] font-mono shadow-glow hidden sm:flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        Invoice #2841 paid
      </motion.div>
    </motion.div>
  );
}
