"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Sparkles, Ruler, MessageCircle, ShoppingBag, X, Eye } from "lucide-react";

const AtelierScene = dynamic(() => import("@/components/AtelierScene"), {
  ssr: false,
});
function Outfit3DViewer({
  image,
  backImage,
  shade,
}: {
  image?: string;
  backImage?: string;
  shade?: string;
}) {
  const [angle, setAngle] = useState<"front" | "back" | "left" | "right" | "upper">("front");
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const selectAngle = (dir: "front" | "back" | "left" | "right" | "upper") => {
    setAngle(dir);
    if (dir === "front") { setRotY(0); setRotX(0); }
    else if (dir === "back") { setRotY(180); setRotX(0); }
    else if (dir === "left") { setRotY(-45); setRotX(0); }
    else if (dir === "right") { setRotY(45); setRotX(0); }
    else if (dir === "upper") { setRotY(0); setRotX(-28); }
  };

  const activeImg =
    (Math.abs(rotY % 360) > 90 && Math.abs(rotY % 360) < 270 && backImage)
      ? backImage
      : image;

  return (
    <div
      onMouseDown={(e) => { setDragging(true); setStartX(e.clientX); }}
      onMouseMove={(e) => {
        if (!dragging) return;
        setRotY((prev) => prev + (e.clientX - startX) * 0.6);
        setStartX(e.clientX);
      }}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      className="relative w-full h-72 bg-gradient-to-b from-[#D9BDB9]/40 to-[#A87578]/20 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
      style={{ perspective: "900px" }}
    >
      <div
        className="w-44 h-56 border-2 border-[#563B43]/60 shadow-xl transition-transform duration-500 ease-out flex items-center justify-center bg-[#F7F0EC]"
        style={{
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {activeImg ? (
          <img
            src={activeImg}
            alt={shade || "NIVRA Couture"}
            className="w-full h-full object-cover pointer-events-none"
          />
        ) : (
          <span className="font-serif italic text-xl text-[#563B43]">{shade}</span>
        )}
      </div>

      <div className="absolute bottom-2 inset-x-2 flex flex-wrap justify-center gap-1 z-10">
        {(["front", "back", "left", "right", "upper"] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => selectAngle(dir)}
            className={`px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] border transition ${
              angle === dir
                ? "bg-[#563B43] text-[#F7F0EC] border-[#563B43]"
                : "bg-[#F7F0EC]/90 text-[#563B43] border-[#D9BDB9] hover:bg-[#D9BDB9]"
            }`}
          >
            {dir}
          </button>
        ))}
      </div>
    </div>
  );
}


const SUPABASE_URL = "https://iguhcbgredngdwrahmpb.supabase.co";
const SUPABASE_KEY = "sb_publishable_rnMCfiewo9SlkP0YgCMW4A_azdCChZv";




const DEFAULT_COLLECTIONS = [
  {
    id: 1,
    name: "Zoya Silk Peshwas",
    fabric: "Pure Raw Silk & Hand-Embroidered Tilla",
    pricePKR: "PKR 85,000",
    priceUSD: "$310",
    shade: "Dusty Rose",
    image: "",
  },
  {
    id: 2,
    name: "Aurelia Organza Ensemble",
    fabric: "Hand-Woven Organza with Pearl Detailing",
    pricePKR: "PKR 72,000",
    priceUSD: "$265",
    shade: "Soft Ivory",
    image: "",
  },
  {
    id: 3,
    name: "Mehrunisa Velvet Gown",
    fabric: "Micro-Silk Velvet & Zardozi Border",
    pricePKR: "PKR 115,000",
    priceUSD: "$420",
    shade: "Deep Plum",
    image: "",
  },
];

export default function HomePage() {
  const [macroMode, setMacroMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currency, setCurrency] = useState<"PKR" | "USD">("PKR");
  const [collections, setCollections] = useState(DEFAULT_COLLECTIONS);
  const [whatsappNumber, setWhatsappNumber] = useState("923000000000");
  const [selectedPiece, setSelectedPiece] = useState(DEFAULT_COLLECTIONS[0]);
  const [measurements, setMeasurements] = useState({
    chest: "",
    waist: "",
    hip: "",
    length: "",
  });

  useEffect(() => {
    async function loadLiveStore() {
      if (!SUPABASE_URL || !SUPABASE_KEY) return;
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/nivra_settings?id=eq.1&select=*`,
          {
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
            },
          }
        );
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) {
          if (rows[0].whatsapp) setWhatsappNumber(rows[0].whatsapp);
          if (Array.isArray(rows[0].outfits) && rows[0].outfits.length > 0) {
            setCollections(rows[0].outfits);
            setSelectedPiece(rows[0].outfits[0]);
          }
        }
      } catch {
        // Fallback to default collections
      }
    }
    loadLiveStore();
  }, []);

  const whatsappText = encodeURIComponent(
    `Hello NIVRA Stylist, I would like to inquire about "${selectedPiece.name}" (${selectedPiece.shade}).`
  );

  return (
    <main className="min-h-screen bg-[#F7F0EC] text-[#563B43]">
      <header className="fixed top-0 inset-x-0 z-40 bg-[#F7F0EC]/85 backdrop-blur-md border-b border-[#D9BDB9]">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <a href="#atelier" className="flex items-center gap-3.5 group">
            <img
              src="/logo.png"
              alt="NIVRA Crest"
              className="h-12 w-12 rounded-full object-cover border border-[#D9BDB9] group-hover:scale-105 transition"
            />
            <span className="flex flex-col leading-none">
              <span className="tracking-[0.32em] text-2xl font-serif font-semibold text-[#563B43]">
                NIVRA
              </span>
              <span className="text-[9px] tracking-[0.42em] uppercase text-[#A87578] mt-1">
                Couture Atelier
              </span>
            </span>
          </a>


          <span className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-[#563B43]/80">
            <a href="#atelier" className="hover:text-[#A87578] transition">3D Atelier</a>
            <a href="#collection" className="hover:text-[#A87578] transition">Couture</a>
            <button
              onClick={() => setDrawerOpen(true)}
              className="hover:text-[#A87578] transition uppercase tracking-[0.2em]"
            >
              Bespoke Sizing
            </button>
          </span>

          <span className="flex items-center gap-4">
            <button
              onClick={() => setCurrency(currency === "PKR" ? "USD" : "PKR")}
              className="text-xs px-3.5 py-1.5 rounded-full border border-[#A87578] text-[#563B43] hover:bg-[#D9BDB9]/40 transition font-medium"
            >
              {currency === "PKR" ? "PKR" : "USD"}
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2 text-[#563B43] hover:text-[#A87578] transition"
              aria-label="Bag"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
          </span>
        </nav>
      </header>
      <section id="atelier" className="pt-20 min-h-screen grid lg:grid-cols-12 items-center max-w-7xl mx-auto px-6">
        <article className="lg:col-span-5 space-y-6 py-12 z-10">
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D9BDB9]/35 border border-[#D9BDB9] text-xs uppercase tracking-[0.2em] text-[#563B43]">
            <Sparkles className="w-3.5 h-3.5 text-[#A87578]" />
            Autumn / Winter Couture
          </p>

          <h1 className="font-serif text-5xl md:text-6xl leading-[1.08] tracking-tight text-[#563B43]">
            Sculpted in <span className="italic text-[#A87578]">Dusty Rose</span> &amp; Deep Plum
          </h1>

          <p className="text-[#563B43]/80 text-base leading-relaxed max-w-md">
            Experience NIVRA&apos;s luxury formal craftsmanship in real-time 3D. Drag to rotate the silk drape or inspect intricate weave textures up close.
          </p>

          <p className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#collection"
              className="px-7 py-3.5 bg-[#563B43] text-[#F7F0EC] text-xs uppercase tracking-[0.2em] hover:bg-[#A87578] transition shadow-sm"
            >
              Explore Collection
            </a>
            <button
              onClick={() => setMacroMode(!macroMode)}
              className="px-6 py-3.5 bg-[#D9BDB9]/40 text-[#563B43] border border-[#A87578]/50 text-xs uppercase tracking-[0.2em] hover:bg-[#D9BDB9]/70 transition inline-flex items-center gap-2"
            >
              <Eye className="w-4 h-4 text-[#A87578]" />
              {macroMode ? "Reset View" : "Macro Fabric Zoom"}
            </button>
          </p>
        </article>

        <figure className="lg:col-span-7 h-[460px] md:h-[620px] relative">
          <AtelierScene macroMode={macroMode} />
          <figcaption className="absolute bottom-4 right-4 text-[11px] uppercase tracking-[0.18em] text-[#563B43] bg-[#F7F0EC]/90 px-3.5 py-1.5 rounded-full border border-[#D9BDB9]">
            Drag 360° to Inspect Drape
          </figcaption>
        </figure>
      </section>

      <section id="collection" className="py-24 bg-[#D9BDB9]/30 border-t border-[#D9BDB9]">
        <article className="max-w-7xl mx-auto px-6">
          <header className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-[#A87578]">The Signature Edit</p>
            <h2 className="font-serif text-4xl text-[#563B43]">Luxury Formal Ensembles</h2>
          </header>

          <ul className="grid md:grid-cols-3 gap-8">
            {collections.map((item) => (
              <li
                key={item.id}
                className="bg-[#F7F0EC] border border-[#D9BDB9] p-7 flex flex-col justify-between hover:border-[#A87578] transition group shadow-xs"
              >
                <article>
                  <div className="mb-6 relative border border-[#D9BDB9]">
  <Outfit3DViewer
    image={item.image}
    backImage={(item as { backImage?: string }).backImage}
    shade={item.shade}
  />
  <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.18em] bg-[#F7F0EC]/90 text-[#563B43] px-2 py-0.5 border border-[#D9BDB9]">
    360° 3D View
  </span>
  <span className="absolute top-3 right-3 text-[10px] uppercase tracking-[0.2em] bg-[#563B43] text-[#F7F0EC] px-2.5 py-1">
    Made to Order
  </span>
</div>
                  <h3 className="font-serif text-2xl text-[#563B43]">{item.name}</h3>
                  <p className="text-xs text-[#563B43]/75 mt-1">{item.fabric}</p>
                </article>

                <footer className="mt-6 pt-5 border-t border-[#D9BDB9] flex items-center justify-between">
                  <span className="font-semibold text-sm text-[#563B43]">
                    {currency === "PKR" ? item.pricePKR : item.priceUSD}
                  </span>

                  <button
                    onClick={() => {
                      setSelectedPiece(item);
                      setDrawerOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#A87578] hover:text-[#563B43] font-medium transition"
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
        href={`https://wa.me{whatsappNumber}?text=${whatsappText}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 bg-[#563B43] text-[#F7F0EC] px-5 py-3.5 rounded-full shadow-lg hover:bg-[#A87578] transition text-xs uppercase tracking-[0.18em]"
      >
        <MessageCircle className="w-4 h-4" />
        Consult a Stylist
      </a>

      {drawerOpen && (
        <aside className="fixed inset-0 z-50 bg-[#563B43]/40 backdrop-blur-xs flex justify-end">
          <section className="w-full max-w-md bg-[#F7F0EC] h-full p-8 flex flex-col justify-between overflow-y-auto border-l border-[#D9BDB9]">
            <article>
              <header className="flex items-center justify-between pb-6 border-b border-[#D9BDB9]">
                <span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A87578]">Bespoke Atelier</p>
                  <h3 className="font-serif text-2xl text-[#563B43]">{selectedPiece.name}</h3>
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 text-[#563B43]/70 hover:text-[#563B43]"
                >
                  <X className="w-5 h-5" />
                </button>
              </header>

              <p className="text-xs text-[#563B43]/80 mt-5 leading-relaxed">
                Enter your custom measurements in inches below, or leave blank for standard atelier sizing.
              </p>

              <form className="grid grid-cols-2 gap-4 mt-6" onSubmit={(e) => e.preventDefault()}>
                {(["chest", "waist", "hip", "length"] as const).map((field) => (
                  <label key={field} className="block">
                    <span className="block text-[11px] uppercase tracking-[0.15em] text-[#563B43]/80 mb-1.5">
                      {field} (in)
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. 36"
                      value={measurements[field]}
                      onChange={(e) =>
                        setMeasurements({ ...measurements, [field]: e.target.value })
                      }
                      className="w-full bg-[#D9BDB9]/30 border border-[#D9BDB9] px-3.5 py-2.5 text-sm text-[#563B43] focus:outline-none focus:border-[#A87578]"
                    />
                  </label>
                ))}
              </form>
            </article>

            <footer className="pt-6 border-t border-[#D9BDB9] space-y-4">
              <p className="flex justify-between text-sm">
                <span className="text-[#563B43]/80">Estimated Total</span>
                <span className="font-semibold text-[#563B43]">
                  {currency === "PKR" ? selectedPiece.pricePKR : selectedPiece.priceUSD}
                </span>
              </p>
              <button
                onClick={() => {
                  alert(`Custom Couture Order Saved for ${selectedPiece.name}!`);
                  setDrawerOpen(false);
                }}
                className="w-full py-3.5 bg-[#563B43] text-[#F7F0EC] text-xs uppercase tracking-[0.2em] hover:bg-[#A87578] transition"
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
