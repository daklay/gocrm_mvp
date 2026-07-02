"use client";
import { motion } from "framer-motion";
import { ArrowRight, Share2 } from "lucide-react";
import { Button } from "./ui/button";

export function AffiliateCard() {
  return (
    <section className="py-16">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="hairline rounded-lg bg-gradient-to-br from-accent/10 via-elev/70 to-elev/50 p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="flex items-center gap-2">
                <Share2 size={16} className="text-accent" />
                <span className="eyebrow !mb-0">Affiliates program</span>
              </div>
              <h3 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl">
                A referral engine, built into your CRM.
              </h3>
              <p className="mt-3 text-ink/65 max-w-xl">
                Manage affiliates, groups, referrals, commissions and payouts
                from a dedicated dashboard. Configure the program in minutes.
              </p>
            </div>
            <Button size="lg">
              Learn more <ArrowRight size={16} />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
