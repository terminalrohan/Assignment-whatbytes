"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ShoppingCart, User, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCallback, useState, useEffect } from "react";

export default function Header() {
  const { count } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const params = new URLSearchParams(searchParams.toString());
      if (query) params.set("q", query);
      else params.delete("q");
      router.push(`${pathname}?${params.toString()}`);
    },
    [query, router, pathname, searchParams]
  );

  return (
    <header className="bg-[var(--brand)] text-white sticky top-0 z-40">
      <div className="container-padded flex h-16 items-center gap-4">
        <Link href="/" className="text-xl font-semibold text-white">
          Logo
        </Link>

        <form onSubmit={onSubmit} className="flex-1 max-w-xl mx-auto hidden md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent pl-10 pr-3"
              placeholder="Search for products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </form>

        <div className="flex items-center gap-3">
          <Link href="/cart" className="relative btn bg-white/10 hover:bg-white/20 text-white border-white/20">
            <ShoppingCart className="h-5 w-5" />
            {mounted && count > 0 && (
              <span className="absolute -top-2 -right-2 h-5 min-w-5 rounded-full bg-white text-[var(--brand)] px-1 text-xs font-medium grid place-items-center">
                {count}
              </span>
            )}
          </Link>
          <button className="btn bg-white/10 hover:bg-white/20 text-white border-white/20">
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}


