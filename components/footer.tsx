import Image from "next/image";
import { Github, Linkedin, Twitter } from "lucide-react";

const cols = [
  {
    h: "Product",
    l: ["Features", "Modules", "Pricing", "Changelog", "Roadmap"],
  },
  {
    h: "Modules",
    l: ["Commercial", "Inventory", "Projects", "Affiliates", "Reports"],
  },
  {
    h: "Company",
    l: ["About", "Blog", "Careers", "Contact", "Partners"],
  },
  {
    h: "Legal",
    l: ["Privacy", "Terms", "Security", "Cookies", "DPA"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-10 bg-bg/60">
      <div className="container">
        <div className="grid md:grid-cols-[1.5fr_repeat(4,1fr)] gap-10">
          <div>
            <div className="relative inline-flex">
              <span
                aria-hidden
                className="absolute -inset-4 rounded-full bg-accent/25 blur-2xl opacity-70 pointer-events-none"
              />
              <Image
                src="/gocrm-logo.png"
                alt="GoCRM"
                width={200}
                height={50}
                className="relative h-11 w-auto"
              />
            </div>
            <p className="mt-5 text-sm text-ink/55 max-w-xs">
              GoCRM — Manage. Grow. Succeed. The all-in-one CRM &amp; ERP for
              SMBs and freelancers.
            </p>
            <div className="mt-5 flex gap-3 text-ink/50">
              <a href="#" aria-label="Twitter" className="hover:text-accent"><Twitter size={16} /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-accent"><Linkedin size={16} /></a>
              <a href="#" aria-label="GitHub" className="hover:text-accent"><Github size={16} /></a>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <div className="font-mono text-[11px] uppercase tracking-widest text-ink/40 mb-4">
                {c.h}
              </div>
              <ul className="space-y-2.5 text-sm text-ink/70">
                {c.l.map((i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-ink transition-colors">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-ink/40 font-mono">
          <div>© {new Date().getFullYear()} GoCRM. All rights reserved.</div>
          <div>Built in Morocco · Made for the francophone SMB.</div>
        </div>
      </div>
    </footer>
  );
}
