const logos = [
  "ATLAS RETAIL", "CASA STOCK", "MEDINA POS", "ORION SARL", "SAHARA & CO",
  "TANGIER GOODS", "RIF LOGISTICS", "OASIS AGENCY", "NORTH STAR", "PRISMA",
];

export function LogoMarquee() {
  return (
    <section className="py-14 border-y border-white/5 bg-bg/40">
      <div className="container">
        <p className="text-center eyebrow justify-center flex mb-8">Trusted by growing teams</p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-14 animate-marquee whitespace-nowrap">
            {[...logos, ...logos].map((l, i) => (
              <span key={i} className="text-ink/40 font-mono text-sm tracking-[0.2em]">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
