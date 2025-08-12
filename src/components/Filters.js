"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/lib/products";
import { useCallback, useEffect, useState } from "react";

function useUrlParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setParam = useCallback(
    (key, value) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === undefined || value === null || value === "") params.delete(key);
      else params.set(key, String(value));
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  return { searchParams, setParam };
}

export default function Filters() {
  const { searchParams, setParam } = useUrlParams();
  const [price, setPrice] = useState(Number(searchParams.get("priceMax")) || 1000);
  const category = searchParams.get("category") || "all";

  useEffect(() => {
    const urlPrice = Number(searchParams.get("priceMax")) || 1000;
    setPrice(urlPrice);
  }, [searchParams]);

  return (
    <aside className="p-4 rounded-lg border border-gray-100 shadow-sm bg-[var(--brand)] text-white sticky top-20 h-max">
      <p className="font-semibold mb-4 text-white">Filters</p>

      <div className="mb-6">
        <p className="text-sm mb-2 text-white opacity-90">Category</p>
        <div className="space-y-2">
          {categories.map((c) => (
            <label key={c.id} className="flex items-center gap-2 text-sm text-white cursor-pointer">
              <input
                type="radio"
                name="category"
                value={c.id}
                checked={category === c.id}
                onChange={() => setParam("category", c.id)}
                className="text-[var(--brand)]"
              />
              <span className="text-white">{c.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm mb-3 text-white opacity-90">Price</p>
        <input
          type="range"
          min="0"
          max="1000"
          value={price}
          onChange={(e) => {
            const value = Number(e.target.value);
            setPrice(value);
            setParam("priceMax", value);
          }}
          className="w-full"
        />
        <div className="flex justify-between text-xs mt-1 text-white opacity-90">
          <span>0</span>
          <span>1000</span>
        </div>
      </div>
    </aside>
  );
}


