"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all",
        scrolled ? "backdrop-blur-md bg-bg/70 border-b border-white/5" : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="relative flex items-center gap-2 group">
          <span
            aria-hidden
            className="absolute -inset-3 rounded-full bg-accent/30 blur-2xl opacity-70 group-hover:opacity-90 transition-opacity pointer-events-none"
          />
          <Image
            src="/gocrm-logo.png"
            alt="GoCRM"
            width={180}
            height={45}
            className="relative h-10 md:h-11 w-auto"
            priority
          />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-ink/70">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-ink transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="link" size="sm">Sign in</Button>
          <Button size="sm">Start free</Button>
        </div>
        <button className="md:hidden p-2 text-ink" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/5 bg-bg/95 backdrop-blur">
          <div className="container py-4 flex flex-col gap-4">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-ink/80">
                {n.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <Button variant="ghost" size="sm" className="flex-1">Sign in</Button>
              <Button size="sm" className="flex-1">Start free</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
