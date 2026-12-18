"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Sparkles, Ruler, MessageCircle, ShoppingBag, X, Eye } from "lucide-react";

const AtelierScene = dynamic(() => import("@/components/AtelierScene"), {
  ssr: false,
});

const COLLECTIONS = [
  {
    id: 1,
    name: "Zoya Silk Peshwas",
    fabric: "Pure Raw Silk & Hand-Embroidered Tilla",
    pricePKR: "PKR 85,000",
    priceUSD: "$310",
    shade: "Dusty Rose",
  },
  {
    id: 2,
    name: "Aurelia Organza Ensemble",
    fabric: "Hand-Woven Organza with Pearl Detailing",
    pricePKR: "PKR 72,000",
    priceUSD: "$265",
    shade: "Soft Ivory",
  },
  {
    id: 3,
    name: "Mehrunisa Velvet Gown",
    fabric: "Micro-Silk Velvet & Zardozi Border",
    pricePKR: "PKR 115,000",
    priceUSD: "$420",
    shade: "Blush Clay",
  },
];

export default function HomePage() {
  const [macroMode, setMacroMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currency, setCurrency] = useState<"PKR" | "USD">("PKR");
  const [selectedPiece, setSelectedPiece] = useState(COLLECTIONS[0]);
  const [measurements, setMeasurements] = useState({
    chest: "",
    waist: "",
    hip: "",
    length: "",
  });

  const whatsappText = encodeURIComponent(
    `Hello NIVRA Stylist, I would like to inquire about "${selectedPiece.name}" (${selectedPiece.shade}).`
  );
  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2B2625]">
      <header className="fixed top-0 inset-x-0 z-40 bg-[#FAF7F2]/80 backdrop-blur-md border-b border-[#E6C7C2]/50">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="tracking-[0.28em] text-2xl font-serif font-semibold text-[#2B2625]">
            NIVRA
          </span>

          <span className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-[#7A706D]">
            <a href="#atelier" className="hover:text-[#C8968E] transition">3D Atelier</a>
            <a href="#collection" className="hover:text-[#C8968E] transition">Couture</a>
            <button
              onClick={() => setDrawerOpen(true)}
              className="hover:text-[#C8968E] transition uppercase tracking-[0.2em]"
            >
              Bespoke Sizing
            </button>
          </span>

          <span className="flex items-center gap-4">
            <button
              onClick={() => setCurrency(currency === "PKR" ? "USD" : "PKR")}
              className="text-xs px-3 py-1.5 rounded-full border border-[#C8968E]/60 text-[#2B2625] hover:bg-[#C8968E]/10 transition"
            >
              {currency === "PKR" ? "PKR" : "USD"}
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2 text-[#2B2625] hover:text-[#C8968E] transition"
              aria-label="Bag"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
          </span>
        </nav>
      </header>

      <section id="atelier" className="pt-20 min-h-screen grid lg:grid-cols-12 items-center max-w-7xl mx-auto px-6">
        <article className="lg:col-span-5 space-y-6 py-12 z-10">
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2ECE1] border border-[#E6C7C2] text-xs uppercase tracking-[0.2em] text-[#7A706D]">
            <Sparkles className="w-3.5 h-3.5 text-[#C8968E]" />
            Autumn / Winter Couture
          </p>

          <h1 className="font-serif text-5xl md:text-6xl leading-[1.1] tracking-tight text-[#2B2625]">
            Sculpted in <span className="italic text-[#C8968E]">Dusty Rose</span> &amp; Soft Ivory
          </h1>

          <p className="text-[#7A706D] text-base leading-relaxed max-w-md">
            Experience NIVRA&apos;s luxury formal craftsmanship in real-time 3D. Drag to rotate the silk drape or inspect intricate weave textures up close.
          </p>

          <p className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#collection"
              className="px-7 py-3.5 bg-[#C8968E] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#b58179] transition shadow-sm"
            >
              Explore Collection
            </a>
            <button
              onClick={() => setMacroMode(!macroMode)}
              className="px-6 py-3.5 bg-[#F2ECE1] text-[#2B2625] border border-[#E6C7C2] text-xs uppercase tracking-[0.2em] hover:border-[#C8968E] transition inline-flex items-center gap-2"
            >
              <Eye className="w-4 h-4 text-[#C8968E]" />
              {macroMode ? "Reset View" : "Macro Fabric Zoom"}
            </button>
          </p>
        </article>

        <figure className="lg:col-span-7 h-[460px] md:h-[620px] relative">
          <AtelierScene macroMode={macroMode} />
          <figcaption className="absolute bottom-4 right-4 text-[11px] uppercase tracking-[0.18em] text-[#7A706D] bg-[#FAF7F2]/85 px-3 py-1.5 rounded-full border border-[#E6C7C2]">
            Drag 360° to Inspect Drape
          </figcaption>
        </figure>
      </section>
      <section id="collection" className="py-24 bg-[#F2ECE1]/70 border-t border-[#E6C7C2]/50">
        <article className="max-w-7xl mx-auto px-6">
          <header className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-[#C8968E]">The Signature Edit</p>
            <h2 className="font-serif text-4xl text-[#2B2625]">Luxury Formal Ensembles</h2>
          </header>

          <ul className="grid md:grid-cols-3 gap-8">
            {COLLECTIONS.map((item) => (
              <li
                key={item.id}
                className="bg-[#FAF7F2] border border-[#E6C7C2]/70 p-7 flex flex-col justify-between hover:border-[#C8968E] transition group"
              >
                <article>
                  <p className="h-64 mb-6 bg-gradient-to-b from-[#F2ECE1] to-[#E6C7C2]/40 flex items-center justify-center relative overflow-hidden">
                    <span className="font-serif italic text-2xl text-[#C8968E]/80 group-hover:scale-105 transition duration-500">
                      {item.shade}
                    </span>
                    <span className="absolute top-3 right-3 text-[10px] uppercase tracking-[0.2em] bg-[#FAF7F2] px-2.5 py-1 text-[#7A706D]">
                      Made to Order
                    </span>
                  </p>

                  <h3 className="font-serif text-2xl text-[#2B2625]">{item.name}</h3>
                  <p className="text-xs text-[#7A706D] mt-1">{item.fabric}</p>
                </article>

                <footer className="mt-6 pt-5 border-t border-[#E6C7C2]/50 flex items-center justify-between">
                  <span className="font-medium text-sm">
                    {currency === "PKR" ? item.pricePKR : item.priceUSD}
                  </span>

                  <button
                    onClick={() => {
                      setSelectedPiece(item);
                      setDrawerOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C8968E] hover:text-[#2B2625] transition"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Tailor &amp; Order
                  </button>
                </footer>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <a
        href={`https://wa.me{whatsappText}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 bg-[#C8968E] text-white px-5 py-3.5 rounded-full shadow-lg hover:bg-[#b58179] transition text-xs uppercase tracking-[0.18em]"
      >
        <MessageCircle className="w-4 h-4" />
        Consult a Stylist
      </a>

      {drawerOpen && (
        <aside className="fixed inset-0 z-50 bg-black/30 backdrop-blur-xs flex justify-end">
          <section className="w-full max-w-md bg-[#FAF7F2] h-full p-8 flex flex-col justify-between overflow-y-auto border-l border-[#E6C7C2]">
            <article>
              <header className="flex items-center justify-between pb-6 border-b border-[#E6C7C2]">
                <span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C8968E]">Bespoke Atelier</p>
                  <h3 className="font-serif text-2xl">{selectedPiece.name}</h3>
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 text-[#7A706D] hover:text-[#2B2625]"
                >
                  <X className="w-5 h-5" />
                </button>
              </header>

              <p className="text-xs text-[#7A706D] mt-5 leading-relaxed">
                Enter your custom measurements in inches below, or leave blank for standard atelier sizing.
              </p>

              <form className="grid grid-cols-2 gap-4 mt-6" onSubmit={(e) => e.preventDefault()}>
                {(["chest", "waist", "hip", "length"] as const).map((field) => (
                  <label key={field} className="block">
                    <span className="block text-[11px] uppercase tracking-[0.15em] text-[#7A706D] mb-1.5">
                      {field} (in)
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. 36"
                      value={measurements[field]}
                      onChange={(e) =>
                        setMeasurements({ ...measurements, [field]: e.target.value })
                      }
                      className="w-full bg-[#F2ECE1] border border-[#E6C7C2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C8968E]"
                    />
                  </label>
                ))}
              </form>
            </article>

            <footer className="pt-6 border-t border-[#E6C7C2] space-y-4">
              <p className="flex justify-between text-sm">
                <span className="text-[#7A706D]">Estimated Total</span>
                <span className="font-semibold">
                  {currency === "PKR" ? selectedPiece.pricePKR : selectedPiece.priceUSD}
                </span>
              </p>
              <button
                onClick={() => {
                  alert(`Custom Couture Order Saved for ${selectedPiece.name}!`);
                  setDrawerOpen(false);
                }}
                className="w-full py-3.5 bg-[#C8968E] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#b58179] transition"
              >
                Reserve Bespoke Piece
              </button>
            </footer>
          </section>
        </aside>
      )}
    </main>
  );
}
