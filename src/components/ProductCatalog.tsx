"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { products, type ProductCategory } from "@/src/data/products";
import ProductCard from "@/src/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Tab = "all" | ProductCategory;

const tabs: { value: Tab; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "medicinal", label: "Forest & Medicinal" },
  { value: "food", label: "Food Crops" },
];

const SUB_CATEGORIES: Record<ProductCategory, { value: string; label: string }[]> = {
  medicinal: [
    { value: "raw-herbs", label: "Raw Herbs" },
    { value: "roots-bark", label: "Roots & Bark" },
    { value: "seeds-fruits", label: "Seeds & Fruits" },
    { value: "resins-powders", label: "Resins & Powders" },
  ],
  food: [
    { value: "millets-grains", label: "Millets & Grains" },
    { value: "pulses-legumes", label: "Pulses & Legumes" },
    { value: "fruits-nuts", label: "Fruits & Nuts" },
    { value: "leafy-greens", label: "Leafy Greens" },
    { value: "tubers-wild-foods", label: "Tubers & Wild Foods" },
  ],
};

export default function ProductCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as Tab) || "all";

  const [tab, setTab] = useState<Tab>(
    initialCategory === "medicinal" || initialCategory === "food" ? initialCategory : "all"
  );
  const [sub, setSub] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat === "medicinal" || cat === "food") {
      setTab(cat);
      setSub("all");
    }
  }, [searchParams]);

  const visibleSubCategories = useMemo(() => {
    if (tab === "all") return [...SUB_CATEGORIES.medicinal, ...SUB_CATEGORIES.food];
    return SUB_CATEGORIES[tab];
  }, [tab]);

  const activeSubLabel = useMemo(() => {
    if (sub === "all") return "";
    return visibleSubCategories.find((item) => item.value === sub)?.label || sub;
  }, [sub, visibleSubCategories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (tab !== "all" && p.category !== tab) return false;
      if (sub !== "all" && p.subCategory !== sub) return false;
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.nameRomanized.toLowerCase().includes(q) ||
          p.nameEnglish.toLowerCase().includes(q) ||
          p.botanicalName.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.uses.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
        )
      )
        return false;
      return true;
    });
  }, [tab, sub, query]);

  return (
    <div className="container-wide pb-20">
      {/* Controls */}
      <div className="sticky top-16 z-30 -mx-4 mb-8 border-b border-forest-100 bg-cream-50/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Tabs */}
          <div role="tablist" aria-label="Product category" className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.value}
                role="tab"
                aria-selected={tab === t.value}
                onClick={() => {
                  setTab(t.value);
                  setSub("all");
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  tab === t.value
                    ? "bg-forest-700 text-cream-50 shadow"
                    : "bg-cream-100 text-forest-800 hover:bg-forest-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, botanical name, use…"
                aria-label="Search products"
                className="w-full pl-9 sm:w-72"
              />
            </div>

            {/* Currency toggle */}
            <div className="flex overflow-hidden rounded-full border border-forest-200" role="group" aria-label="Currency">
              {(["INR", "USD"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  aria-pressed={currency === c}
                  className={`px-4 py-2 text-sm font-semibold transition ${
                    currency === c
                      ? "bg-forest-700 text-cream-50"
                      : "bg-transparent text-forest-700 hover:bg-forest-100"
                  }`}
                >
                  {c === "INR" ? "₹ INR" : "$ USD"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sub-category chips */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <button
            onClick={() => setSub("all")}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
              sub === "all"
                ? "border-forest-700 bg-forest-700 text-cream-50"
                : "border-forest-100 bg-card text-forest-800 hover:bg-forest-50"
            }`}
          >
            All sub-categories
          </button>
          {visibleSubCategories.map((s) => (
            <button
              key={s.value}
              onClick={() => setSub(s.value === sub ? "all" : s.value)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                sub === s.value
                  ? "border-forest-700 bg-forest-700 text-cream-50"
                  : "border-forest-100 bg-card text-forest-800 hover:bg-forest-50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      <p className="mb-6 text-sm text-muted-foreground" role="status">
        Showing <strong>{filtered.length}</strong> of {products.length} products
        {sub !== "all" && <> in “{activeSubLabel}”</>}
        {query && <> for “{query}”</>}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} currency={currency} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-forest-300 bg-cream-100 py-20 text-center">
          <p className="font-display text-xl text-forest-800">No products found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different search term or clear the filters.
          </p>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => {
              setQuery("");
              setSub("all");
              setTab("all");
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}
