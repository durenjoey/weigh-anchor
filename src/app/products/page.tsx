import type { Metadata } from "next";
import { ArrowUpRight, ClipboardList, PencilRuler, BookOpen } from "lucide-react";
import DarkNav from "@/components/DarkNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Products | Construction Copilot | Weigh Anchor",
  description:
    "Construction Copilot is Weigh Anchor's software for construction: Daily Report, Drawings and short earned value lessons. It has its own site, constructioncopilot.com.",
  alternates: {
    canonical: "/products",
  },
};

const SITE = "https://www.constructioncopilot.com";

const PRODUCTS = [
  {
    href: `${SITE}/products#daily-report`,
    eyebrow: "iPhone, Android and ChatGPT",
    name: "Daily Report",
    blurb: "Speak your day. Get a signed PDF.",
    icon: ClipboardList,
  },
  {
    href: `${SITE}/drawings`,
    eyebrow: "ChatGPT",
    name: "Drawings",
    blurb: "Scaled concept plans in ChatGPT.",
    icon: PencilRuler,
  },
  {
    href: `${SITE}/blog`,
    eyebrow: "Lessons",
    name: "Earned value lessons",
    blurb: "Short lessons from the job site.",
    icon: BookOpen,
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#0d0f13] text-zinc-300">
      <DarkNav />

      <section className="relative overflow-hidden pt-28 pb-24">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-orange-600/5 rounded-full blur-[160px]" />
        </div>

        <div className="relative container mx-auto px-4 lg:px-6">
          <div className="max-w-5xl mx-auto">
            <p className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] font-mono mb-4">Products</p>
            <h1 className="text-4xl lg:text-6xl font-black text-white tracking-tighter">Construction Copilot</h1>
            <div className="flex gap-4 mt-8">
              <div className="w-1 bg-gradient-to-b from-orange-500 to-orange-500/0 rounded-full flex-shrink-0" />
              <p className="text-zinc-400 max-w-xl leading-relaxed text-lg">
                Our software for construction. It has its own site, constructioncopilot.com, and each link below opens
                it in a new tab.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {PRODUCTS.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-7 overflow-hidden transition-colors hover:border-orange-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-600 via-orange-500 to-transparent" />
                  <div className="w-12 h-12 rounded-md bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6">
                    <p.icon className="h-6 w-6 text-orange-500" aria-hidden />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{p.eyebrow}</p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">{p.name}</h2>
                  <p className="mt-3 text-zinc-500 leading-relaxed">{p.blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-xs font-bold uppercase tracking-wider text-orange-500 transition-colors group-hover:text-orange-400">
                    constructioncopilot.com
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
