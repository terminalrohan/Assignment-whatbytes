"use client";

import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { products, formatCurrency } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useMemo, useState } from "react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return notFound();

  return (
    <main className="container-padded py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="card p-6 grid place-items-center">
        <div className="relative w-full aspect-square">
          <Image src={product.image} alt={product.title} fill className="object-contain" />
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-semibold mb-2">{product.title}</h1>
        <p className="text-lg text-gray-700 mb-4">{formatCurrency(product.price)}</p>
        <p className="text-sm text-gray-600 mb-6">{product.description}</p>
        <p className="text-sm mb-6">
          <span className="font-medium">Category:</span> {product.category}
        </p>

        <div className="flex items-center gap-3 mb-6">
          <label className="text-sm">Qty</label>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            className="input w-24"
          />
        </div>

        <button className="btn btn-primary" onClick={() => addToCart(product, qty)}>
          Add to Cart
        </button>
      </div>
    </main>
  );
}


