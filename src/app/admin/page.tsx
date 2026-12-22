"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Trash2, ArrowLeft, Lock, Check, Copy } from "lucide-react";

const SUPABASE_URL = "https://iguhcbgredngdwrahmpb.supabase.co";
const SUPABASE_KEY = "sb_publishable_rnMCfiewo9SlkP0YgCMW4A_azdCChZv";



export interface OutfitItem {
  id: number;
  name: string;
  fabric: string;
  pricePKR: string;
  priceUSD: string;
  shade: string;
  image?: string;
}

const DEFAULT_OUTFITS: OutfitItem[] = [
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
    shade: "Deep Plum",
  },
];

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [whatsapp, setWhatsapp] = useState("923000000000");
  const [outfits, setOutfits] = useState<OutfitItem[]>(DEFAULT_OUTFITS);
  const [savedMsg, setSavedMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    fabric: "",
    pricePKR: "",
    priceUSD: "",
    shade: "Dusty Rose",
    image: "",
    backImage:"",
  });

  useEffect(() => {
    async function fetchSettings() {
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
          if (rows[0].whatsapp) setWhatsapp(rows[0].whatsapp);
          if (Array.isArray(rows[0].outfits) && rows[0].outfits.length > 0) {
            setOutfits(rows[0].outfits);
          }
        }
      } catch {
        // Keep defaults
      }
    }
    fetchSettings();
  }, []);

    const saveAll = async (updatedOutfits: OutfitItem[], updatedWhatsapp = whatsapp) => {
    setSavedMsg("Saving to cloud...");
    const res = await fetch(`${SUPABASE_URL}/rest/v1/nivra_settings`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify({
        id: 1,
        whatsapp: updatedWhatsapp,
        outfits: updatedOutfits,
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      alert("Supabase Error: " + err);
      setSavedMsg("Save failed!");
      return;
    }
    setSavedMsg("Saved live to cloud!");
    setTimeout(() => setSavedMsg(""), 3000);
  };


  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleAddOutfit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.pricePKR) return;
    const newItem: OutfitItem = {
      id: Date.now(),
      name: form.name,
      fabric: form.fabric || "Luxury Formal Couture",
      pricePKR: form.pricePKR.startsWith("PKR") ? form.pricePKR : `PKR ${form.pricePKR}`,
      priceUSD: form.priceUSD.startsWith("$") ? form.priceUSD : `$${form.priceUSD || "250"}`,
      shade: form.shade,
      image: form.image,
    };
    const updated = [newItem, ...outfits];
    setOutfits(updated);
    saveAll(updated);
    setForm({ name: "", fabric: "", pricePKR: "", priceUSD: "", shade: "Dusty Rose", image: "", backImage: "" });

  };
  if (!unlocked) {
    return (
      <main className="min-h-screen bg-[#F7F0EC] text-[#563B43] flex items-center justify-center px-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pin === "nivra2026") setUnlocked(true);
            else alert("Wrong PIN! Default PIN: nivra2026");
          }}
          className="w-full max-w-sm bg-[#D9BDB9]/30 border border-[#D9BDB9] p-8 space-y-5 text-center"
        >
          <Lock className="w-7 h-7 mx-auto text-[#A87578]" />
          <h1 className="font-serif text-3xl">NIVRA Atelier Admin</h1>
          <p className="text-xs text-[#563B43]/75">Enter Admin PIN (default: nivra2026)</p>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Enter PIN"
            className="w-full bg-[#F7F0EC] border border-[#D9BDB9] px-4 py-2.5 text-sm text-center focus:outline-none focus:border-[#A87578]"
          />
          <button
            type="submit"
            className="w-full py-3 bg-[#563B43] text-[#F7F0EC] text-xs uppercase tracking-[0.2em] hover:bg-[#A87578] transition"
          >
            Unlock Dashboard
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F0EC] text-[#563B43] py-12 px-6">
      <section className="max-w-4xl mx-auto space-y-10">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D9BDB9]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#A87578]">Brand Control</p>
            <h1 className="font-serif text-3xl">NIVRA Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            {savedMsg && (
              <span className="inline-flex items-center gap-1 text-xs text-[#A87578] font-medium">
                <Check className="w-4 h-4" /> {savedMsg}
              </span>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#A87578] text-xs uppercase tracking-[0.15em] hover:bg-[#D9BDB9]/40 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> View Storefront
            </Link>
          </div>
        </header>

        <article className="bg-[#D9BDB9]/25 border border-[#D9BDB9] p-6 space-y-4">
          <h2 className="font-serif text-xl">1. Stylist WhatsApp Number</h2>
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="e.g. 923001234567"
              className="flex-1 min-w-[220px] bg-[#F7F0EC] border border-[#D9BDB9] px-4 py-2.5 text-sm"
            />
            <button
              onClick={() => saveAll(outfits, whatsapp)}
              className="px-6 py-2.5 bg-[#563B43] text-[#F7F0EC] text-xs uppercase tracking-[0.18em] hover:bg-[#A87578] transition"
            >
              Save Number
            </button>
          </div>
        </article>

        <form onSubmit={handleAddOutfit} className="bg-[#D9BDB9]/25 border border-[#D9BDB9] p-6 space-y-4">
          <h2 className="font-serif text-xl">2. Add New Couture Outfit</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Outfit Name (e.g. Noor Bridal Peshwas)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-[#F7F0EC] border border-[#D9BDB9] px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="Fabric & Work (e.g. Pure Organza & Tilla)"
              value={form.fabric}
              onChange={(e) => setForm({ ...form, fabric: e.target.value })}
              className="bg-[#F7F0EC] border border-[#D9BDB9] px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="PKR Price (e.g. 95,000)"
              value={form.pricePKR}
              onChange={(e) => setForm({ ...form, pricePKR: e.target.value })}
              className="bg-[#F7F0EC] border border-[#D9BDB9] px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="USD Price (e.g. 340)"
              value={form.priceUSD}
              onChange={(e) => setForm({ ...form, priceUSD: e.target.value })}
              className="bg-[#F7F0EC] border border-[#D9BDB9] px-4 py-2.5 text-sm"
            />
            <select
              value={form.shade}
              onChange={(e) => setForm({ ...form, shade: e.target.value })}
              className="bg-[#F7F0EC] border border-[#D9BDB9] px-4 py-2.5 text-sm"
            >
              <option value="Dusty Rose">Dusty Rose</option>
              <option value="Soft Ivory">Soft Ivory</option>
              <option value="Muted Mauve">Muted Mauve</option>
              <option value="Deep Plum">Deep Plum</option>
            </select>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="bg-[#F7F0EC] border border-[#D9BDB9] px-3 py-2 text-xs"
            />
            <label className="bg-[#F7F0EC] border border-[#D9BDB9] px-3 py-2 text-xs flex flex-col gap-1">
  <span className="text-[10px] uppercase tracking-wider text-[#A87578]">Front Look Photo</span>
  <input type="file" accept="image/*" onChange={handleImageUpload} />
</label>
<label className="bg-[#F7F0EC] border border-[#D9BDB9] px-3 py-2 text-xs flex flex-col gap-1">
  <span className="text-[10px] uppercase tracking-wider text-[#A87578]">Back Look Photo (Optional)</span>
  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, backImage: reader.result as string });
      reader.readAsDataURL(file);
    }}
  />
</label>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#563B43] text-[#F7F0EC] text-xs uppercase tracking-[0.2em] hover:bg-[#A87578] transition"
          >
            <Plus className="w-4 h-4" /> Add Outfit to Store
          </button>
        </form>

        <article className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl">3. Current Catalog ({outfits.length})</h2>
            <button
              onClick={() => {
                navigator.clipboard.writeText(JSON.stringify(outfits, null, 2));
                alert("Catalog JSON copied!");
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[#A87578] hover:text-[#563B43]"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Catalog Data
            </button>
          </div>
          <ul className="space-y-3">
            {outfits.map((item) => (
              <li
                key={item.id}
                className="bg-[#F7F0EC] border border-[#D9BDB9] p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="w-12 h-14 object-cover border border-[#D9BDB9]" />
                  )}
                  <div>
                    <p className="font-serif text-lg">{item.name}</p>
                    <p className="text-xs text-[#563B43]/75">
                      {item.fabric} • {item.shade} • {item.pricePKR} / {item.priceUSD}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const filtered = outfits.filter((o) => o.id !== item.id);
                    setOutfits(filtered);
                    saveAll(filtered);
                  }}
                  className="p-2 text-[#563B43]/60 hover:text-red-700 transition"
                  aria-label="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
