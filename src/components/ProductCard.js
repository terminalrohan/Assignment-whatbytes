"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/products";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="card overflow-hidden">
      <Link href={`/product/${product.id}`} className="block aspect-square relative bg-gray-50">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-6"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </Link>
      <div className="p-4 space-y-2">
        <Link href={`/product/${product.id}`} className="block font-medium">
          {product.title}
        </Link>
        <p className="text-sm text-gray-600">{formatCurrency(product.price)}</p>
        <button className="btn btn-primary w-full" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}


