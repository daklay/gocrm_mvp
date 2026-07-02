"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { features } from "@/lib/content";

export function FeatureBento() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container">
        <div className="max-w-2xl">
          <span className="eyebrow">{"//"} One platform</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Every workflow, connected.
          </h2>
          <p className="mt-4 text-ink/60 text-lg">
            Stop stitching CRM, invoicing and inventory tools together. GoCRM
            covers the full operating layer of your business.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="hairline rounded-lg bg-elev/50 p-6 backdrop-blur-sm group hover:bg-elev/70 transition-colors"
            >
              <div className="h-32 rounded bg-gradient-to-br from-accent/10 via-transparent to-transparent border border-white/5 mb-6 relative overflow-hidden">
                <BentoArt index={i} />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-ink/60 text-[15px] leading-relaxed">{f.body}</p>
              <ul className="mt-5 space-y-2">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-[13px] text-ink/70">
                    <Check size={14} className="text-accent" />
                    {b}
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

function BentoArt({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 300 120" className="absolute inset-0 w-full h-full">
        {["Quote", "Order", "Invoice", "Paid"].map((s, i) => (
          <g key={s} transform={`translate(${20 + i * 70},60)`}>
            <rect x={-25} y={-14} width={50} height={28} rx={6} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
            <text x={0} y={4} textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize={9} fill={i === 3 ? "#FD5320" : "#F5F5F5"} opacity={0.8}>{s}</text>
            {i < 3 && <path d="M25,0 L45,0" stroke="#FD5320" strokeWidth={1.2} markerEnd="url(#arr)" />}
          </g>
        ))}
        <defs>
          <marker id="arr" viewBox="0 0 8 8" refX={7} refY={4} markerWidth={5} markerHeight={5} orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#FD5320" />
          </marker>
        </defs>
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 300 120" className="absolute inset-0 w-full h-full">
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={20 + (i % 8) * 32} y={20 + Math.floor(i / 8) * 28} width={26} height={22} rx={3}
            fill={i % 5 === 0 ? "#FD5320" : "rgba(255,255,255,0.05)"} stroke="rgba(255,255,255,0.08)" />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 300 120" className="absolute inset-0 w-full h-full">
      {[0, 1, 2].map((r) => (
        <g key={r} transform={`translate(20,${20 + r * 30})`}>
          <circle cx={12} cy={12} r={10} fill="rgba(253,83,32,0.15)" stroke="#FD5320" />
          <rect x={32} y={6} width={180 - r * 40} height={5} rx={2} fill="rgba(255,255,255,0.15)" />
          <rect x={32} y={16} width={110 - r * 20} height={4} rx={2} fill="rgba(255,255,255,0.06)" />
        </g>
      ))}
    </svg>
  );
}
