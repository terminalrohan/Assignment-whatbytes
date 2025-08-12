"use client";

import { useMemo } from "react";
import Filters from "@/components/Filters";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/products";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function HomeInner() {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") || "").toLowerCase();
  const category = searchParams.get("category") || "all";
  const priceMax = Number(searchParams.get("priceMax") || 1000);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "all" ? true : p.category === category;
      const matchesPrice = p.price <= priceMax;
      const matchesQuery = q
        ? p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
        : true;
      return matchesCategory && matchesPrice && matchesQuery;
    });
  }, [q, category, priceMax]);

  return (
    <main className="container-padded grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 py-8">
      <div className="hidden lg:block">
        <Filters />
      </div>
      <section>
        <h1 className="text-2xl font-semibold mb-4">Product Listing</h1>
        <div className="lg:hidden mb-4">
          <Filters />
        </div>
        <ProductGrid products={filtered} />
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeInner />
    </Suspense>
  );
}
