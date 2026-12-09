import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// The three certifications, each with its official mark and the public directory where
// anyone can look the company up. The marks are shown unaltered on a white tile: SBA's
// rules for its VetCert icon allow proportional scaling only.
const CERTS = [
  {
    short: "SDVOSB",
    name: "Service-Disabled Veteran-Owned Small Business",
    issuer: "U.S. Small Business Administration",
    href: "https://search.certifications.sba.gov/",
    img: "/assets/logos/SBA-Service-Disabled-Veteran-Owned-Certified.png",
    alt: "U.S. Small Business Administration Service-Disabled Veteran-Owned Certified",
    w: 1210,
    h: 1513,
  },
  {
    short: "MBE",
    name: "Minority Business Enterprise",
    issuer: "Washington State Office of Minority and Women's Business Enterprises",
    href: "https://omwbe.diversitycompliance.com/",
    img: "/assets/logos/OMWBE-Certified-Badge.png",
    alt: "Washington State Office of Minority and Women's Business Enterprises Certified",
    w: 170,
    h: 170,
  },
  {
    short: "SCS",
    name: "Small Contractor and Supplier",
    issuer: "King County",
    href: "https://kingcounty.diversitycompliance.com/",
    img: "/assets/logos/King county scs.png",
    alt: "King County Certified Small Contractor and Supplier",
    w: 974,
    h: 338,
  },
];

export default function Certifications({ heading = "Certified." }: { heading?: string }) {
  return (
    <section id="certifications" className="scroll-mt-20 py-16 border-y-2 border-zinc-800 bg-zinc-900/30">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] font-mono mb-4">Certifications</p>
          <h2 className="text-2xl font-bold text-white tracking-tight mb-10">{heading}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {CERTS.map((c) => (
              <a
                key={c.short}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 overflow-hidden transition-colors hover:border-orange-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-600 via-orange-500 to-transparent" />
                <div className="flex h-28 items-center justify-center rounded-md bg-white p-3">
                  <Image
                    src={c.img}
                    alt={c.alt}
                    width={c.w}
                    height={c.h}
                    unoptimized
                    className="block max-h-full w-auto max-w-full object-contain"
                  />
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-orange-500">{c.short}</p>
                <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-white">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{c.issuer}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover:text-orange-400">
                  Look us up in the directory
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
