"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/products";
import { Suspense } from "react";

function CartInner() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();

  return (
    <main className="container-padded py-8">
      <h1 className="text-2xl font-semibold mb-6">Cart</h1>

      {!items.length ? (
        <div className="text-gray-600">Your cart is empty. <Link href="/" className="underline">Continue shopping</Link>.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="card p-4 flex items-center gap-4">
                <div className="relative h-24 w-24 bg-gray-50 rounded">
                  <Image src={item.image} alt={item.title} fill className="object-contain p-2" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-gray-600">{formatCurrency(item.price)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    className="input w-20"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Math.max(1, Number(e.target.value)))}
                  />
                  <button className="btn btn-outline" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="card p-4 h-max">
            <p className="font-semibold mb-2">Summary</p>
            <div className="flex items-center justify-between text-sm mb-4">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <button className="btn btn-primary w-full">Checkout</button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function CartPage() {
  return (
    <Suspense fallback={null}>
      <CartInner />
    </Suspense>
  );
}


